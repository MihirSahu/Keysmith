import { useEffect, useState } from "react";
import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useDeviceOverview, useRefreshDeviceState, useResetFido } from "../hooks/use-keysmith";

const FIDO_RESET_CONFIRMATION = "RESET FIDO2";

export function PinsResetsPage() {
  const [pinMode, setPinMode] = useState<"set" | "change">("change");
  const [confirmation, setConfirmation] = useState("");
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [newPinConfirmation, setNewPinConfirmation] = useState("");
  const [changingPin, setChangingPin] = useState(false);
  const [pinError, setPinError] = useState("");
  const overview = useDeviceOverview();
  const refreshDeviceState = useRefreshDeviceState();
  const resetFido = useResetFido();
  const serial = overview.data?.device?.serial;
  const fidoPinStatus = overview.data?.security.fido2Pin ?? "unknown";
  const fidoPinCopy =
    fidoPinStatus === "set" ? "Set" : fidoPinStatus === "not-set" ? "Not set" : "Unknown";
  const canResetFido =
    Boolean(serial) && confirmation === FIDO_RESET_CONFIRMATION && !resetFido.isPending;
  const canChangePin =
    Boolean(serial) &&
    (pinMode === "set" || currentPin.length > 0) &&
    newPin.length >= 4 &&
    newPin === newPinConfirmation &&
    !changingPin;

  useEffect(() => {
    if (fidoPinStatus === "not-set") {
      setPinMode("set");
    }
  }, [fidoPinStatus]);

  const submitPinChange = async () => {
    if (!serial || !canChangePin) {
      return;
    }

    const input = {
      serial,
      currentPin: pinMode === "change" ? currentPin : undefined,
      newPin,
    };
    setCurrentPin("");
    setNewPin("");
    setNewPinConfirmation("");
    setPinError("");
    setChangingPin(true);

    try {
      await window.keysmith.fido.changePin(input);
      await refreshDeviceState();
    } catch (error) {
      setPinError(error instanceof Error ? error.message : "Unable to change FIDO2 PIN.");
    } finally {
      setChangingPin(false);
    }
  };

  return (
    <Page
      eyebrow="Sensitive operations"
      title="PINs & Resets"
      actions={<Button onClick={() => overview.refetch()}>Refresh state</Button>}
    >
      <div className="grid flex-1 grid-cols-[1fr_338px] gap-6">
        <div className="flex flex-col gap-6">
          <Card>
            <h2 className="text-2xl font-normal">PIN management</h2>
            {[
              ["FIDO2 PIN", fidoPinCopy, pinMode === "set" ? "Set PIN" : "Change", true],
              ["PIV PIN", "Queued for PIV support", "Later", false],
              ["OATH password", "Queued for OATH support", "Later", false],
            ].map(([label, copy, action, primary]) => (
              <div
                key={label as string}
                className="grid grid-cols-[180px_1fr_150px] items-center border-t border-hairline py-4"
              >
                <div className="font-semibold">{label}</div>
                <div className="text-sm text-muted">{copy}</div>
                <Button disabled={!primary} variant={primary ? "primary" : "secondary"}>
                  {action}
                </Button>
              </div>
            ))}
          </Card>
          <Card>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-normal">
                {pinMode === "set" ? "Set FIDO2 PIN" : "Change FIDO2 PIN"}
              </h2>
              <div className="flex rounded-pill bg-raised p-1">
                {(["set", "change"] as const).map((mode) => (
                  <button
                    aria-pressed={pinMode === mode}
                    className={`h-9 rounded-pill px-4 text-sm font-semibold ${
                      pinMode === mode ? "bg-gold text-ink" : "text-muted"
                    }`}
                    key={mode}
                    onClick={() => {
                      setPinMode(mode);
                      setCurrentPin("");
                      setPinError("");
                    }}
                  >
                    {mode === "set" ? "Set" : "Change"}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-hairline pt-5">
              {pinMode === "change" ? (
                <input
                  className="h-12 rounded-xl border border-hairline bg-transparent px-4 text-sm text-white outline-none placeholder:text-muted"
                  onChange={(event) => setCurrentPin(event.target.value)}
                  placeholder="Current PIN"
                  type="password"
                  value={currentPin}
                />
              ) : (
                <div className="flex h-12 items-center rounded-xl border border-hairline bg-raised px-4 text-sm text-muted">
                  No current PIN required
                </div>
              )}
              <input
                className="h-12 rounded-xl border border-hairline bg-transparent px-4 text-sm text-white outline-none placeholder:text-muted"
                onChange={(event) => setNewPin(event.target.value)}
                placeholder="New PIN"
                type="password"
                value={newPin}
              />
              <input
                className="h-12 rounded-xl border border-hairline bg-transparent px-4 text-sm text-white outline-none placeholder:text-muted"
                onChange={(event) => setNewPinConfirmation(event.target.value)}
                placeholder="Confirm new PIN"
                type="password"
                value={newPinConfirmation}
              />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-sm leading-6 text-muted">
                PINs are sent to `ykman` over stdin and cleared from the UI before
                the command runs.
              </p>
              <Button disabled={!canChangePin} onClick={() => void submitPinChange()} variant="primary">
                {changingPin ? "Applying" : pinMode === "set" ? "Set PIN" : "Change PIN"}
              </Button>
            </div>
            {pinError ? (
              <div className="mt-3 text-sm font-semibold text-danger">{pinError}</div>
            ) : null}
            {newPin && newPin.length < 4 ? (
              <div className="mt-3 text-sm font-semibold text-danger">
                FIDO2 PINs must be at least 4 characters.
              </div>
            ) : null}
            {newPin && newPinConfirmation && newPin !== newPinConfirmation ? (
              <div className="mt-3 text-sm font-semibold text-danger">
                New PIN values do not match.
              </div>
            ) : null}
          </Card>
          <Card>
            <h2 className="text-2xl font-normal">Application resets</h2>
            {[
              ["FIDO2", "Deletes discoverable passkeys and resets PIN", "Reset"],
              ["OATH", "Deletes authenticator accounts", "Later"],
              ["PIV", "Deletes certificates and keys", "Later"],
            ].map(([label, copy, action]) => (
              <div
                key={label}
                className="grid grid-cols-[180px_1fr_80px] items-center border-t border-hairline py-4"
              >
                <div className="font-semibold">{label}</div>
                <div className="text-sm text-muted">{copy}</div>
                <div className={action === "Reset" ? "font-semibold text-danger" : "font-semibold text-muted"}>
                  {action}
                </div>
              </div>
            ))}
          </Card>
        </div>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Destructive confirmation
            </div>
            <div className="mt-5 text-3xl">Reset FIDO2?</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              This will delete discoverable passkeys stored on this YubiKey and reset
              the FIDO2 PIN.
            </p>
            <input
              className="mt-5 h-12 w-full rounded-xl border border-hairline bg-transparent px-4 text-sm text-white outline-none placeholder:text-muted"
              onChange={(event) => setConfirmation(event.target.value)}
              placeholder="Type RESET FIDO2 to continue"
              value={confirmation}
            />
            <Button
              className="mt-5 w-full"
              disabled={!canResetFido}
              onClick={() => {
                if (serial) {
                  resetFido.mutate(
                    { serial },
                    {
                      onSuccess: () => setConfirmation(""),
                    },
                  );
                }
              }}
              variant="danger"
            >
              {resetFido.isPending ? "Resetting FIDO2" : "Reset FIDO2"}
            </Button>
            {resetFido.isError ? (
              <div className="mt-3 text-sm font-semibold text-danger">
                {resetFido.error instanceof Error
                  ? resetFido.error.message
                  : "Unable to reset FIDO2."}
              </div>
            ) : null}
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Command preview</h2>
            <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-5 text-muted">
              ykman --device {serial ?? "[serial]"} fido access change-pin
              {"\n"}
              ykman --device {serial ?? "[serial]"} fido reset --force
            </pre>
          </Card>
        </div>
      </div>
    </Page>
  );
}
