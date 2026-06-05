import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  Radio,
  RefreshCw,
  ScrollText,
  Settings,
} from "lucide-react";
import { useDeviceOverview, useRefreshDeviceState } from "../hooks/use-keysmith";
import { useAppPreferences } from "../hooks/use-app-preferences";

const commands = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Passkeys", path: "/passkeys", icon: KeyRound },
  { label: "Interfaces", path: "/interfaces", icon: ScrollText },
  { label: "PINs & Resets", path: "/pins-and-resets", icon: LockKeyhole },
  { label: "Activity", path: "/activity", icon: Activity },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function CommandPalette() {
  const navigate = useNavigate();
  const overview = useDeviceOverview();
  const refreshDeviceState = useRefreshDeviceState();
  const {
    advancedMode,
    commandPaletteOpen,
    setAdvancedMode,
    setCommandPaletteOpen,
  } = useAppPreferences();

  if (!commandPaletteOpen) {
    return null;
  }

  const close = () => setCommandPaletteOpen(false);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/58 px-6 pt-[104px] backdrop-blur-sm">
      <div
        aria-modal="true"
        className="w-full max-w-[640px] overflow-hidden rounded-card border border-hairline bg-elevated shadow-panel"
        role="dialog"
      >
        <div className="border-b border-hairline px-6 py-5">
          <div className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Command palette
          </div>
          <div className="mt-2 text-2xl font-normal">Jump, refresh, and reveal details</div>
        </div>
        <div className="p-3">
          {commands.map((command) => {
            const Icon = command.icon;
            return (
              <button
                className="flex h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-white hover:bg-raised"
                key={command.path}
                onClick={() => {
                  void navigate({ to: command.path });
                  close();
                }}
              >
                <Icon className="h-4 w-4 text-muted" />
                {command.label}
              </button>
            );
          })}
          <button
            className="flex h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-white hover:bg-raised"
            onClick={() => {
              void refreshDeviceState();
              close();
            }}
          >
            <RefreshCw className="h-4 w-4 text-muted" />
            Refresh device state
          </button>
          <button
            className="flex h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-white hover:bg-raised"
            onClick={() => setAdvancedMode(!advancedMode)}
          >
            <Radio className="h-4 w-4 text-muted" />
            {advancedMode ? "Hide advanced details" : "Show advanced details"}
          </button>
        </div>
        <div className="flex items-center justify-between border-t border-hairline px-6 py-4 text-sm text-muted">
          <span>
            {overview.data?.device
              ? `Connected: ${overview.data.device.model}`
              : "No YubiKey detected"}
          </span>
          <span className="font-mono">Esc</span>
        </div>
      </div>
    </div>
  );
}
