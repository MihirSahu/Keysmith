import { Search, Trash2 } from "lucide-react";
import { Page, RefreshButton } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  useDeleteFidoCredential,
  useDeviceOverview,
  useFidoCredentials,
  useRefreshDeviceState,
} from "../hooks/use-keysmith";

export function PasskeysPage() {
  const overview = useDeviceOverview();
  const serial = overview.data?.device?.serial;
  const credentials = useFidoCredentials(serial);
  const deleteCredential = useDeleteFidoCredential();
  const refreshDeviceState = useRefreshDeviceState();
  const rows = credentials.data ?? [];
  const selectedCredential = rows.at(0);
  const fidoPinStatus = overview.data?.security.fido2Pin ?? "unknown";

  const handleDeleteCredential = (credentialId: string) => {
    if (!serial) {
      return;
    }

    const confirmed = window.confirm(
      "Delete this discoverable passkey from the connected YubiKey?",
    );
    if (!confirmed) {
      return;
    }

    deleteCredential.mutate({
      serial,
      credentialId,
    });
  };

  return (
    <Page
      eyebrow="Stored credentials"
      title="Passkeys"
      actions={
        <>
          <RefreshButton onClick={() => void refreshDeviceState()} />
          <Button disabled variant="primary">Unlock with PIN</Button>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-6">
        <Card className="bg-gold text-ink">
          <div className="text-sm">Credential count</div>
          <div className="mt-5 font-mono text-3xl">
            {credentials.isError ? "Unavailable" : `${rows.length} discoverable`}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-muted">FIDO2 PIN</div>
          <div className="mt-5 text-3xl capitalize">{fidoPinStatus}</div>
        </Card>
        <Card>
          <div className="text-sm text-muted">Enterprise Attestation</div>
          <div className="mt-5 text-3xl">Explore later</div>
        </Card>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1fr_268px] gap-6">
        <Card>
          <div className="flex h-11 items-center gap-3 rounded-pill bg-raised px-5 text-sm text-muted">
            <Search className="h-4 w-4" />
            Search service or account
          </div>
          <div className="mt-7 grid grid-cols-[210px_250px_1fr_80px] text-xs font-semibold uppercase tracking-[0.04em] text-muted">
            <div>Service</div>
            <div>Account</div>
            <div>Credential ID</div>
            <div className="text-right">Action</div>
          </div>
          <div className="mt-4 border-t border-hairline">
            {credentials.isError ? (
              <div className="flex min-h-[220px] items-center justify-center text-center">
                <div>
                  <div className="text-xl font-semibold">Unable to list passkeys</div>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                    Unlock may be required, or ykman could not read resident credentials.
                  </p>
                </div>
              </div>
            ) : rows.length > 0 ? (
              rows.map((credential) => (
                <div
                  key={credential.id}
                  className="grid grid-cols-[210px_250px_1fr_80px] items-center border-b border-hairline py-4"
                >
                  <div className="font-semibold">{credential.relyingParty}</div>
                  <div className="text-sm text-muted">{credential.userName ?? "User handle"}</div>
                  <div className="font-mono text-sm text-muted">{credential.credentialId}</div>
                  <button
                    className="inline-flex items-center justify-end gap-1 text-sm font-semibold text-danger disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={deleteCredential.isPending || !serial}
                    onClick={() => handleDeleteCredential(credential.credentialId)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <div className="flex min-h-[220px] items-center justify-center text-center">
                <div>
                  <div className="text-xl font-semibold">No discoverable passkeys</div>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                    Connect a YubiKey and refresh to list resident FIDO2 credentials.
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
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Command preview</h2>
            <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-5 text-muted">
              ykman fido credentials list{"\n"}ykman fido credentials delete [id]
            </pre>
          </Card>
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
