import { useMemo, useState } from "react";
import { Eye, Search, Trash2 } from "lucide-react";
import { Page, RefreshButton } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useAppPreferences } from "../hooks/use-app-preferences";
import {
  useDeviceOverview,
  useRefreshDeviceState,
} from "../hooks/use-keysmith";
import type { FidoCredential } from "../../../shared/types";

export function PasskeysPage() {
  const [pinDraft, setPinDraft] = useState("");
  const [search, setSearch] = useState("");
  const [unlockedRows, setUnlockedRows] = useState<FidoCredential[] | undefined>();
  const [unlockError, setUnlockError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [unlocking, setUnlocking] = useState(false);
  const [deletingCredentialId, setDeletingCredentialId] = useState<string | undefined>();
  const [selectedCredentialId, setSelectedCredentialId] = useState<string | undefined>();
  const { advancedMode } = useAppPreferences();
  const overview = useDeviceOverview();
  const serial = overview.data?.device?.serial;
  const refreshDeviceState = useRefreshDeviceState();
  const rows = unlockedRows ?? [];
  const filteredRows = useMemo(
    () =>
      rows.filter((credential) => {
        const query = search.trim().toLowerCase();
        if (!query) {
          return true;
        }
        return [
          credential.relyingParty,
          credential.userName ?? "",
          credential.credentialId,
        ].some((value) => value.toLowerCase().includes(query));
      }),
    [rows, search],
  );
  const selectedCredential =
    filteredRows.find((credential) => credential.id === selectedCredentialId) ??
    filteredRows.at(0);
  const fidoPinStatus = overview.data?.security.fido2Pin ?? "unknown";
  const isBusy = unlocking;

  const unlockWithPin = async () => {
    if (!serial || !pinDraft || isBusy) {
      return;
    }

    const pin = pinDraft;
    setPinDraft("");
    setUnlockError("");
    setDeleteError("");
    setUnlocking(true);

    try {
      const result = await window.keysmith.fido.listCredentials({ serial, pin });
      setUnlockedRows(result);
    } catch (error) {
      setUnlockedRows(undefined);
      setUnlockError(
        error instanceof Error ? error.message : "Unable to unlock FIDO2 credentials.",
      );
    } finally {
      setUnlocking(false);
    }
  };

  const handleDeleteCredential = async (credentialId: string) => {
    if (!serial) {
      return;
    }

    if (!pinDraft) {
      setUnlockError("Enter the FIDO2 PIN before deleting a credential.");
      return;
    }

    const pin = pinDraft;
    setPinDraft("");
    setUnlockError("");
    setDeleteError("");
    setDeletingCredentialId(credentialId);
    try {
      const result = await window.keysmith.fido.deleteCredential({
        serial,
        credentialId,
        pin,
      });
      if (!result.deleted) {
        return;
      }

      setUnlockedRows((current) =>
        current?.filter((credential) => credential.credentialId !== credentialId),
      );
      await refreshDeviceState();
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "Unable to delete this passkey.",
      );
    } finally {
      setDeletingCredentialId(undefined);
    }
  };

  return (
    <Page
      eyebrow="Stored credentials"
      title="Passkeys"
      actions={
        <>
          <RefreshButton
            onClick={() => {
              setUnlockedRows(undefined);
              setUnlockError("");
              setDeleteError("");
              void refreshDeviceState();
            }}
          />
          <Button
            disabled={!serial || !pinDraft || isBusy}
            onClick={() => void unlockWithPin()}
            variant="primary"
          >
            {unlocking ? "Unlocking" : "Unlock with PIN"}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-6">
        <Card className="bg-gold text-ink">
          <div className="text-sm">Credential count</div>
          <div className="mt-5 font-mono text-3xl">
            {unlockedRows ? `${filteredRows.length} discoverable` : "Locked"}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-muted">FIDO2 PIN</div>
          <div className="mt-5 text-3xl capitalize">
            {unlockedRows ? "Unlocked" : fidoPinStatus}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-muted">Search scope</div>
          <div className="mt-5 text-3xl">
            {search ? "Filtered" : "All passkeys"}
          </div>
        </Card>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_268px] gap-6">
        <Card>
          <div className="flex h-11 items-center gap-3 rounded-pill bg-raised px-5 text-sm text-muted">
            <Search className="h-4 w-4" />
            <input
              className="h-full min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-muted"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search service, account, or credential ID"
              value={search}
            />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <input
              className="h-11 w-[260px] rounded-pill border border-hairline bg-transparent px-5 text-sm text-white outline-none placeholder:text-muted"
              onChange={(event) => setPinDraft(event.target.value)}
              placeholder="FIDO2 PIN for unlock or delete"
              type="password"
              value={pinDraft}
            />
            <Button
              disabled={!serial || !pinDraft || isBusy}
              onClick={() => void unlockWithPin()}
              variant="secondary"
            >
              {unlocking ? "Unlocking" : "Unlock"}
            </Button>
            {unlockedRows ? (
              <Button
                onClick={() => {
                  setUnlockedRows(undefined);
                  setUnlockError("");
                  setDeleteError("");
                }}
                variant="ghost"
              >
                Clear unlocked view
              </Button>
            ) : null}
          </div>
          {unlockError ? (
            <div className="mt-3 text-sm font-semibold text-danger">{unlockError}</div>
          ) : null}
          {deleteError ? (
            <div className="mt-3 text-sm font-semibold text-danger">{deleteError}</div>
          ) : null}
          <div className="mt-7 grid grid-cols-[210px_250px_1fr_80px] text-xs font-semibold uppercase tracking-[0.04em] text-muted">
            <div>Service</div>
            <div>Account</div>
            <div>Credential ID</div>
            <div className="text-right">Action</div>
          </div>
          <div className="mt-4 border-t border-hairline">
            {filteredRows.length > 0 ? (
              filteredRows.map((credential) => (
                <div
                  key={credential.id}
                  className={`grid grid-cols-[210px_250px_1fr_80px] items-center border-b border-hairline py-4 ${
                    selectedCredential?.id === credential.id ? "bg-raised/40" : ""
                  }`}
                  onClick={() => setSelectedCredentialId(credential.id)}
                >
                  <div className="font-semibold">{credential.relyingParty}</div>
                  <div className="text-sm text-muted">{credential.userName ?? "User handle"}</div>
                  <div className="truncate font-mono text-sm text-muted">{credential.credentialId}</div>
                  <button
                    className="inline-flex items-center justify-end gap-1 text-sm font-semibold text-danger disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={deletingCredentialId === credential.credentialId || !serial}
                    onClick={(event) => {
                      event.stopPropagation();
                      void handleDeleteCredential(credential.credentialId);
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {deletingCredentialId === credential.credentialId ? "Deleting" : "Delete"}
                  </button>
                </div>
              ))
            ) : (
              <div className="flex min-h-[220px] items-center justify-center text-center">
                <div>
                  <div className="text-xl font-semibold">
                    {unlockedRows ? "No discoverable passkeys" : "Unlock to list passkeys"}
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                    {unlockedRows
                      ? "No resident FIDO2 credentials were reported by ykman."
                      : "Enter the FIDO2 PIN to read resident credentials from this YubiKey."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
        <div className="flex flex-col gap-4">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Selected
            </div>
            <div className="mt-4 text-3xl">
              {selectedCredential?.relyingParty ?? "None"}
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              Relying party: {selectedCredential?.relyingParty ?? "No credential selected"}
              <br />
              {selectedCredential?.userName ? "User handle present" : "No user handle"}
              <br />
              {selectedCredential?.discoverable ? "Discoverable credential" : "Awaiting selection"}
            </p>
            {selectedCredential ? (
              <Button
                className="mt-5 w-full"
                onClick={() => setSelectedCredentialId(selectedCredential.id)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Inspect
              </Button>
            ) : null}
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Command preview</h2>
            <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-5 text-muted">
              {serial
                ? `ykman --device ${serial} fido credentials list --csv\n` +
                  `ykman --device ${serial} fido credentials delete --force [credential-id]`
                : "Connect a YubiKey to preview commands."}
            </pre>
          </Card>
          {advancedMode && selectedCredential ? (
            <Card>
              <h2 className="text-lg font-semibold">Raw credential</h2>
              <pre className="mt-4 max-h-[180px] overflow-auto whitespace-pre-wrap font-mono text-xs leading-5 text-muted">
                {JSON.stringify(selectedCredential, null, 2)}
              </pre>
            </Card>
          ) : null}
          <Card>
            <p className="text-sm leading-6 text-muted">
              Some websites may use this YubiKey with non-discoverable credentials that
              cannot be listed here.
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
