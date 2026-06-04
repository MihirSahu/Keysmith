import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useDeviceOverview } from "../hooks/use-keysmith";

export function SettingsPage() {
  const overview = useDeviceOverview();
  const diagnostics = overview.data?.diagnostics;

  return (
    <Page eyebrow="Preferences" title="Settings" actions={<Button disabled>Reset app settings</Button>}>
      <div className="grid flex-1 grid-cols-[1fr_268px] gap-6">
        <div className="flex flex-col gap-6">
          <Card>
            <h2 className="text-2xl font-normal">Appearance</h2>
            <div className="mt-5 flex gap-3">
              <Button disabled variant="primary">Dark</Button>
              <Button disabled>System</Button>
              <Button disabled>Light</Button>
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-normal">Device labels</h2>
            {[
              ["Device labels", "Assign local names and color labels"],
              ["Backup comparison", "Compare primary and backup keys"],
            ].map(([label, copy]) => (
              <div
                key={label}
                className="grid grid-cols-[190px_1fr_50px] border-t border-hairline py-4"
              >
                <div className="font-semibold">{label}</div>
                <div className="text-sm text-muted">{copy}</div>
                <div className="font-semibold text-muted">Later</div>
              </div>
            ))}
          </Card>
          <Card>
            <h2 className="text-2xl font-normal">Diagnostics</h2>
            {[
              [
                "ykman runtime",
                diagnostics?.ykman.available
                  ? diagnostics.ykman.version ?? "Available"
                  : "Unavailable",
              ],
              ["PC/SC service", diagnostics?.pcsc ?? "Unknown"],
              ["HID permissions", diagnostics?.hid ?? "Unknown"],
            ].map(([label, state]) => (
              <div
                key={label}
                className="flex items-center justify-between border-t border-hairline py-4"
              >
                <div className="font-semibold">{label}</div>
                <div className="font-semibold text-muted">{state}</div>
              </div>
            ))}
          </Card>
        </div>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Privacy
            </div>
            <div className="mt-5 text-3xl leading-tight">No telemetry by default</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              No cloud account. No secrets leave the machine. Device info stays local
              unless exported.
            </p>
          </Card>
          <Card className="bg-gold text-ink">
            <div className="text-2xl">Advanced mode</div>
            <p className="mt-5 text-sm leading-6">
              Show equivalent ykman commands, raw capability details, and deeper
              diagnostics.
            </p>
          </Card>
          <Card>
            <p className="whitespace-pre-line text-sm leading-6 text-muted">
              Future preferences{"\n"}Icon packs{"\n"}App language{"\n"}NFC reader visibility
              {"\n"}Menu bar OATH codes{"\n"}Backup-key comparison
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
