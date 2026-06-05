import { Link, useLocation } from "@tanstack/react-router";
import {
  Activity,
  BadgeCheck,
  CircleDot,
  Fingerprint,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  Radio,
  ScrollText,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { useEffect } from "react";
import type { PropsWithChildren } from "react";
import { CommandPalette } from "./command-palette";
import { useAppPreferences } from "../hooks/use-app-preferences";
import { useDeviceOverview, useDevices } from "../hooks/use-keysmith";
import { cn } from "../lib/utils";

const navigation = [
  { label: "Overview", to: "/", icon: LayoutDashboard },
  { label: "Passkeys", to: "/passkeys", icon: KeyRound },
  { label: "Fingerprints", to: "/fingerprints", icon: Fingerprint },
  { label: "Authenticator Codes", to: "/authenticator-codes", icon: CircleDot },
  { label: "OTP Slots", to: "/otp-slots", icon: Radio },
  { label: "Certificates", to: "/certificates", icon: BadgeCheck },
  { label: "OpenPGP", to: "/openpgp", icon: ShieldCheck },
  { label: "Interfaces", to: "/interfaces", icon: ScrollText },
  { label: "PINs & Resets", to: "/pins-and-resets", icon: LockKeyhole },
  { label: "Activity", to: "/activity", icon: Activity },
  { label: "Settings", to: "/settings", icon: Settings },
];

export function Layout({ children }: PropsWithChildren) {
  const location = useLocation();
  const overview = useDeviceOverview();
  const devices = useDevices();
  const { selectedSerial, setSelectedSerial } = useAppPreferences();
  const device = overview.data?.device;
  const deviceRows = devices.data ?? [];
  const selectedSerialConnected =
    selectedSerial === undefined ||
    deviceRows.some((row) => (row.serial ?? row.id) === selectedSerial);

  useEffect(() => {
    if (devices.data && selectedSerial && !selectedSerialConnected) {
      setSelectedSerial(undefined);
    }
  }, [devices.data, selectedSerial, selectedSerialConnected, setSelectedSerial]);

  return (
    <div className="flex min-h-screen bg-canvas text-white">
      <aside className="flex w-[292px] shrink-0 flex-col border-r border-hairline px-6 py-8">
        <div className="flex h-11 items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-lg font-semibold text-ink">
            K
          </div>
          <div>
            <div className="text-lg font-semibold leading-5">Keysmith</div>
            <div className="text-[13px] leading-5 text-muted">
              {device ? device.model : "for YubiKey"}
            </div>
          </div>
        </div>

        <nav className="mt-12 flex flex-col gap-1">
          {navigation.map((item) => {
            const active = location.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-pill px-4 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-white",
                  active && "bg-elevated text-white",
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-card bg-elevated p-5">
          <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
            Device
          </div>
          <div className="mt-3 text-base font-semibold">
            {device ? device.model : "No YubiKey"}
          </div>
          <div className="mt-2 text-sm leading-5 text-muted">
            {device?.serial ? `Serial ${device.serial}` : "Waiting for USB or NFC reader."}
          </div>
          {deviceRows.length > 1 || selectedSerial ? (
            <select
              className="mt-4 h-10 w-full rounded-xl border border-hairline bg-canvas px-3 text-sm text-white outline-none"
              onChange={(event) => setSelectedSerial(event.target.value || undefined)}
              value={selectedSerial ?? ""}
            >
              <option value="">Auto select</option>
              {deviceRows.map((row) => (
                <option key={row.id} value={row.serial ?? row.id}>
                  {row.serial ?? row.id}
                </option>
              ))}
            </select>
          ) : null}
        </div>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
      <CommandPalette />
    </div>
  );
}
