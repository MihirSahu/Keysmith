import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  useDeviceOverview,
  useInterfaceState,
  useUpdateInterfaceState,
} from "../hooks/use-keysmith";
import { appNames } from "../lib/sample-data";
import type { YubiKeyApplication } from "../../../shared/types";

function Toggle({
  label,
  disabled,
  enabled,
  onClick,
}: {
  label: string;
  disabled?: boolean;
  enabled: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      aria-label={label}
      aria-pressed={enabled}
      className={`flex h-7 w-[52px] items-center rounded-pill p-1 ${
        enabled ? "justify-end bg-gold" : "justify-start bg-raised"
      } disabled:cursor-not-allowed disabled:opacity-50`}
      disabled={disabled}
      onClick={onClick}
    >
      <div className="h-[22px] w-[22px] rounded-full bg-white" />
    </button>
  );
}

export function InterfacesPage() {
  const overview = useDeviceOverview();
  const serial = overview.data?.device?.serial;
  const interfaces = useInterfaceState(serial);
  const updateInterface = useUpdateInterfaceState();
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
  const handleToggle = (
    transport: "usb" | "nfc",
    application: YubiKeyApplication,
    enabled: boolean,
  ) => {
    if (!serial || updateInterface.isPending) {
      return;
    }

    updateInterface.mutate({
      serial,
      transport,
      application,
      enabled: !enabled,
    });
  };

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
                  <Toggle
                    label={`${state?.usb[app] ? "Disable" : "Enable"} ${app} over USB`}
                    disabled={interfaceRowsDisabled || updateInterface.isPending || !serial}
                    enabled={!interfaceRowsDisabled && Boolean(state?.usb[app])}
                    onClick={() => handleToggle("usb", app, Boolean(state?.usb[app]))}
                  />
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
                    <Toggle
                      label={`${state?.nfc[app] ? "Disable" : "Enable"} ${app} over NFC`}
                      disabled={interfaceRowsDisabled || updateInterface.isPending || !serial}
                      enabled={!interfaceRowsDisabled && Boolean(state?.nfc[app])}
                      onClick={() => handleToggle("nfc", app, Boolean(state?.nfc[app]))}
                    />
                  </div>
                ))
              )}
            </div>
          </Card>
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Interface changes
            </div>
            <div className="mt-5 text-3xl leading-tight">
              {updateInterface.isPending ? "Applying change" : "Confirm before applying"}
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Toggling an application opens a native confirmation before `ykman`
              changes the hardware interface. Dashboard and interface state refresh
              after success.
            </p>
            <pre className="mt-5 whitespace-pre-wrap rounded-xl bg-canvas p-4 font-mono text-xs leading-5 text-muted">
              ykman --device {serial ?? "[serial]"} config [usb|nfc] --enable [app] --force
              {"\n"}
              ykman --device {serial ?? "[serial]"} config [usb|nfc] --disable [app] --force
            </pre>
            {updateInterface.isError ? (
              <div className="mt-4 text-sm font-semibold text-danger">
                {updateInterface.error instanceof Error
                  ? updateInterface.error.message
                  : "Unable to update this interface."}
              </div>
            ) : null}
          </Card>
        </div>
      </div>
    </Page>
  );
}
