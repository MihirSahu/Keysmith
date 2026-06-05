import { Link } from "@tanstack/react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Page, RefreshButton } from "../components/page";
import { YubiKeyViewport } from "../components/yubikey-viewport";
import { useAppPreferences } from "../hooks/use-app-preferences";
import { useActivity, useDeviceOverview } from "../hooks/use-keysmith";

export function OverviewPage() {
  const overview = useDeviceOverview();
  const activity = useActivity();
  const { advancedMode, setCommandPaletteOpen } = useAppPreferences();
  const data = overview.data;
  const device = data?.device;
  const recentActivity = activity.data?.slice(0, 3) ?? [];

  if (!device) {
    return (
      <Page
        eyebrow="Local-first YubiKey management"
        title="Insert your YubiKey to begin"
        actions={
          <Link
            to="/settings"
            className="inline-flex h-11 items-center justify-center rounded-pill bg-raised px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2A2D34]"
          >
            Open settings
          </Link>
        }
      >
        <Card className="flex min-h-[620px] items-center justify-between overflow-hidden">
          <div className="max-w-[560px]">
            <div className="mb-8 inline-flex h-9 items-center rounded-pill bg-raised px-7 text-xs font-semibold uppercase tracking-[0.04em] text-white">
              First launch
            </div>
            <p className="text-lg leading-8 text-muted">
              Keysmith detects connected YubiKeys automatically. No account, no
              telemetry, and no secrets leave this machine.
            </p>
            <div className="mt-8 flex gap-3">
              <Button variant="primary" onClick={() => overview.refetch()}>
                Refresh device
              </Button>
              <Link
                to="/settings"
                className="inline-flex h-11 items-center justify-center rounded-pill bg-raised px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2A2D34]"
              >
                View diagnostics
              </Link>
            </div>
          </div>
          <div className="relative h-[360px] w-[430px]">
            <div className="absolute right-5 top-12 h-[230px] w-[330px] rotate-3 rounded-card border border-hairline bg-canvas" />
            <div className="absolute bottom-16 left-2 flex h-[230px] w-[360px] flex-col gap-7 rounded-card border border-hairline bg-[#20232B] p-8">
              <div className="h-14 w-24 rounded-[14px] bg-gold" />
              <div className="h-3.5 w-56 rounded-pill bg-white" />
              <div className="h-3.5 w-40 rounded-pill bg-muted" />
            </div>
          </div>
        </Card>
      </Page>
    );
  }

  return (
    <Page
      eyebrow="Connected device"
      title={device.model}
      actions={
        <>
          <RefreshButton onClick={() => overview.refetch()} />
          <Button onClick={() => setCommandPaletteOpen(true)} variant="primary">
            Command palette
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <div className="text-sm text-muted">Model</div>
          <div className="mt-5 text-3xl">{device.model}</div>
          <div className="mt-4 text-sm text-muted">
            Firmware {device.firmware ?? "unknown"} - {device.transport.toUpperCase()}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-muted">Stored items</div>
          <div className="mt-5 font-mono text-3xl">
            {data.counts.passkeys === null
              ? "Unlock to count"
              : `${data.counts.passkeys} passkeys`}
          </div>
          <div className="mt-4 text-sm text-muted">
            {data.counts.oathAccounts ?? "?"} OATH - {data.counts.otpSlotsConfigured ?? "?"} OTP
            slots - {data.counts.pivCertificates ?? "?"} PIV certs
          </div>
        </Card>
        <Card className="bg-gold text-ink">
          <div className="text-sm">Security state</div>
          <div className="mt-5 text-3xl">
            {data.security.fido2Pin === "unknown" ? "Unknown" : "Reported"}
          </div>
          <div className="mt-4 text-sm">
            FIDO2 PIN {data.security.fido2Pin} - PIV key {data.security.pivManagementKey}
          </div>
        </Card>
      </div>

      <div className="grid flex-1 grid-cols-[1fr_328px] gap-6">
        <YubiKeyViewport device={device} />
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Next action
            </div>
            <div className="mt-6 text-4xl leading-tight">Review stored passkeys</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Discoverable credentials stored on this key can be inspected and deleted.
            </p>
            <Link
              to="/passkeys"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-pill bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-[#E0B04B]"
            >
              Open passkeys
            </Link>
          </Card>
          <Card>
          <h2 className="text-2xl font-normal">Application inventory</h2>
          <div className="mt-7 flex flex-wrap gap-3">
            {data.enabledApplications.length > 0 ? (
              data.enabledApplications.map((app) => (
                <span key={app} className="rounded-pill bg-raised px-4 py-2 text-sm font-semibold">
                  {app}
                </span>
              ))
            ) : (
              <span className="text-sm text-muted">No enabled applications reported.</span>
            )}
          </div>
          <div className="mt-7 border-t border-hairline pt-8">
            {[
              ["FIDO2 PIN", data.security.fido2Pin],
              ["OATH password", data.security.oathPassword],
              ["PIV key", data.security.pivManagementKey],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[180px_1fr_120px] py-4 text-sm">
                <div className="font-semibold text-white">{label}</div>
                <div className="text-muted">{value}</div>
                <div className="text-right font-semibold text-muted">
                  {value === "unknown" ? "Unknown" : "Reported"}
                </div>
              </div>
            ))}
          </div>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold">Recent activity</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-6 text-muted">
              {recentActivity.length > 0
                ? recentActivity.map((entry) => entry.title).join("\n")
                : "No activity yet."}
            </p>
          </Card>
          {advancedMode ? (
            <Card>
              <h2 className="text-lg font-semibold">Raw capability map</h2>
              <pre className="mt-4 max-h-[180px] overflow-auto whitespace-pre-wrap font-mono text-xs leading-5 text-muted">
                {JSON.stringify(
                  {
                    usb: data.usbApplications,
                    nfc: data.nfcApplications,
                    formFactor: device.formFactor,
                    diagnostics: data.diagnostics,
                  },
                  null,
                  2,
                )}
              </pre>
            </Card>
          ) : null}
        </div>
      </div>
    </Page>
  );
}
