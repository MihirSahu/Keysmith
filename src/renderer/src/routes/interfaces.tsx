import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useDeviceOverview, useInterfaceState } from "../hooks/use-keysmith";
import { appNames } from "../lib/sample-data";

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <div
      className={`flex h-7 w-[52px] items-center rounded-pill p-1 ${
        enabled ? "justify-end bg-gold" : "justify-start bg-raised"
      }`}
    >
      <div className="h-[22px] w-[22px] rounded-full bg-white" />
    </div>
  );
}

export function InterfacesPage() {
  const overview = useDeviceOverview();
  const serial = overview.data?.device?.serial;
  const interfaces = useInterfaceState(serial);
  const state = interfaces.data;
  const usbEnabledCount = state ? appNames.filter((app) => state.usb[app]).length : 0;
  const nfcEnabledCount = state ? appNames.filter((app) => state.nfc[app]).length : 0;
  const usbStatus = interfaces.isError
    ? "Unavailable"
    : state
      ? `${usbEnabledCount} enabled`
      : serial
        ? "Loading"
        : "No device";
  const nfcStatus = interfaces.isError
    ? "Unavailable"
    : state
      ? `${nfcEnabledCount} enabled`
      : serial
        ? "Loading"
        : "No device";
  const interfaceRowsDisabled = interfaces.isError || !state;

  return (
    <Page
      eyebrow="Device settings"
      title="Interfaces"
      actions={<Button onClick={() => interfaces.refetch()}>Refresh state</Button>}
    >
      <div className="grid flex-1 grid-cols-[1fr_348px] gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-normal">USB applications</h2>
            <div className="text-sm font-semibold text-muted">
              {usbStatus}
            </div>
          </div>
          <div className="mt-6">
            {interfaces.isError ? (
              <div className="border-t border-hairline py-8 text-sm leading-6 text-muted">
                Unable to read USB interface state from ykman.
              </div>
            ) : (
              appNames.map((app) => (
                <div
                  key={app}
                  className="grid grid-cols-[170px_1fr_52px] items-center border-t border-hairline py-4"
                >
                  <div className="font-semibold">{app}</div>
                  <div className="text-sm text-muted">
                    {app === "FIDO2"
                      ? "Passkeys and resident credentials"
                      : app === "OATH"
                        ? "Authenticator codes"
                        : "YubiKey application interface"}
                  </div>
                  <Toggle enabled={!interfaceRowsDisabled && Boolean(state?.usb[app])} />
                </div>
              ))
            )}
          </div>
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-normal">NFC applications</h2>
              <div className="text-sm font-semibold text-muted">
                {nfcStatus}
              </div>
            </div>
            <div className="mt-6 space-y-5">
              {interfaces.isError ? (
                <div className="text-sm leading-6 text-muted">
                  Unable to read NFC interface state from ykman.
                </div>
              ) : (
                appNames.map((app) => (
                  <div key={app} className="flex items-center justify-between">
                    <div className="font-semibold">{app}</div>
                    <Toggle enabled={!interfaceRowsDisabled && Boolean(state?.nfc[app])} />
                  </div>
                ))
              )}
            </div>
          </Card>
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Interface changes
            </div>
            <div className="mt-5 text-3xl leading-tight">Read-only for now</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Keysmith can read interface state in this build. Enabling and disabling
              applications will be wired with a confirmation step before release.
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
