import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useAppPreferences } from "../hooks/use-app-preferences";
import { useDeviceOverview } from "../hooks/use-keysmith";
import { cn } from "../lib/utils";

export function SettingsPage() {
  const overview = useDeviceOverview();
  const diagnostics = overview.data?.diagnostics;
  const { advancedMode, setAdvancedMode, setTheme, theme } = useAppPreferences();
  const report = overview.data
    ? JSON.stringify(
        {
          device: overview.data.device,
          enabledApplications: overview.data.enabledApplications,
          usbApplications: overview.data.usbApplications,
          nfcApplications: overview.data.nfcApplications,
          security: overview.data.security,
          diagnostics: overview.data.diagnostics,
        },
        null,
        2,
      )
    : "No device report available.";

  return (
    <Page
      eyebrow="Preferences"
      title="Settings"
      actions={<Button onClick={() => void overview.refetch()}>Refresh diagnostics</Button>}
    >
      <div className="grid flex-1 grid-cols-[1fr_268px] gap-6">
        <div className="flex flex-col gap-6">
          <Card>
            <h2 className="text-2xl font-normal">Appearance</h2>
            <div className="mt-5 flex gap-3">
              {(["dark", "system", "light"] as const).map((option) => (
                <Button
                  key={option}
                  onClick={() => setTheme(option)}
                  variant={theme === option ? "primary" : "secondary"}
                >
                  {option[0].toUpperCase() + option.slice(1)}
                </Button>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-normal">Advanced mode</h2>
            <div className="mt-5 flex items-center justify-between border-t border-hairline py-4">
              <div>
                <div className="font-semibold">Raw details and command previews</div>
                <div className="mt-1 text-sm text-muted">
                  Show deeper diagnostics and equivalent safe `ykman` commands.
                </div>
              </div>
              <button
                aria-label="Toggle advanced mode"
                aria-pressed={advancedMode}
                className={cn(
                  "flex h-7 w-[52px] items-center rounded-pill p-1 transition-colors",
                  advancedMode ? "justify-end bg-gold" : "justify-start bg-raised",
                )}
                onClick={() => setAdvancedMode(!advancedMode)}
              >
                <span className="h-[22px] w-[22px] rounded-full bg-white" />
              </button>
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-normal">Device labels</h2>
            {[
              ["Device labels", "Local names and color labels are queued for polish"],
              ["Backup comparison", "Compare primary and backup keys after core flows"],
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
              ["ykman path", diagnostics?.ykman.path ?? "Not resolved"],
            ].map(([label, state]) => (
              <div
                key={label}
                className="flex items-center justify-between border-t border-hairline py-4"
              >
                <div className="font-semibold">{label}</div>
                <div className="font-semibold text-muted">{state}</div>
              </div>
            ))}
            {diagnostics?.notes.length ? (
              <div className="border-t border-hairline pt-4">
                <div className="text-sm font-semibold text-white">Runtime notes</div>
                <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted">
                  {diagnostics.notes.join("\n")}
                </p>
              </div>
            ) : null}
          </Card>
          {advancedMode ? (
            <Card>
              <h2 className="text-2xl font-normal">Non-secret device report</h2>
              <pre className="mt-5 max-h-[260px] overflow-auto rounded-xl bg-canvas p-4 font-mono text-xs leading-5 text-muted">
                {report}
              </pre>
            </Card>
          ) : null}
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
              {advancedMode
                ? "Raw details are visible. Sensitive values are still excluded."
                : "Enable advanced mode to show command previews and raw capability details."}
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
