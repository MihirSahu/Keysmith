import { useState } from "react";
import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useDeviceOverview, useResetFido } from "../hooks/use-keysmith";

const FIDO_RESET_CONFIRMATION = "RESET FIDO2";

export function PinsResetsPage() {
  const [confirmation, setConfirmation] = useState("");
  const overview = useDeviceOverview();
  const resetFido = useResetFido();
  const serial = overview.data?.device?.serial;
  const fidoPinStatus = overview.data?.security.fido2Pin ?? "unknown";
  const fidoPinCopy =
    fidoPinStatus === "set" ? "Set" : fidoPinStatus === "not-set" ? "Not set" : "Unknown";
  const canResetFido =
    Boolean(serial) && confirmation === FIDO_RESET_CONFIRMATION && !resetFido.isPending;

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
              ["FIDO2 PIN", fidoPinCopy, "Change PIN", true],
              ["PIV PIN", "Explore later", "Later", false],
              ["OATH password", "No password set", "Explore later", false],
            ].map(([label, copy, action, primary]) => (
              <div
                key={label as string}
                className="grid grid-cols-[180px_1fr_150px] items-center border-t border-hairline py-4"
              >
                <div className="font-semibold">{label}</div>
                <div className="text-sm text-muted">{copy}</div>
                <Button disabled variant={primary ? "primary" : "secondary"}>
                  {action}
                </Button>
              </div>
            ))}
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
                  resetFido.mutate({ serial });
                }
              }}
              variant="danger"
            >
              Reset FIDO2
            </Button>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Safety rules</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-6 text-muted">
              Never store PINs{"\n"}Never log secrets{"\n"}Refresh device state after reset
              {"\n"}Show equivalent command before applying
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
