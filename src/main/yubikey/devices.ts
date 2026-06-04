import type {
  DeviceOverview,
  RuntimeDiagnostics,
  YubiKeyDevice,
} from "../../shared/types";
import { activityService } from "../services/activity-service";
import {
  getEnabledApplications,
  parseApplicationInterfaceState,
} from "./applications";
import { getYkmanDiagnostics, runYkman } from "./ykman";

function parseInfoValue(info: string, label: string): string | undefined {
  const line = info
    .split("\n")
    .find((candidate) => candidate.toLowerCase().startsWith(label.toLowerCase()));
  return line?.split(":").slice(1).join(":").trim() || undefined;
}

class DeviceService {
  private seenSerials = new Set<string>();

  async diagnostics(): Promise<RuntimeDiagnostics> {
    const ykman = await getYkmanDiagnostics();

    return {
      ykman,
      pcsc: "unknown",
      hid: ykman.available ? "unknown" : "blocked",
      notes: ykman.available
        ? ["ykman is available. Connect a YubiKey and refresh device state."]
        : ["Install YubiKey Manager CLI or bundle ykman with the app build."],
    };
  }

  async list(): Promise<YubiKeyDevice[]> {
    try {
      const result = await runYkman(["list", "--serials"]);
      const serials = result.stdout
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      if (serials.length === 0) {
        this.seenSerials.clear();
        return [];
      }

      const newlySeenSerials = serials.filter((serial) => !this.seenSerials.has(serial));
      if (newlySeenSerials.length > 0) {
        activityService.add("YubiKey detected", "device");
      }
      this.seenSerials = new Set(serials);

      return serials.map((serial) => ({
        id: serial,
        serial,
        model: "YubiKey",
        transport: "usb",
      }));
    } catch {
      this.seenSerials.clear();
      return [];
    }
  }

  async getOverview(serial?: string): Promise<DeviceOverview> {
    const diagnostics = await this.diagnostics();
    const devices = await this.list();
    const selected = serial
      ? devices.find((device) => device.serial === serial)
      : devices.at(0);

    if (!selected) {
      return {
        device: null,
        enabledApplications: [],
        usbApplications: [],
        nfcApplications: [],
        security: {
          fido2Pin: "unknown",
          oathPassword: "unknown",
          pivManagementKey: "unknown",
        },
        counts: {
          passkeys: null,
          oathAccounts: null,
          otpSlotsConfigured: null,
          pivCertificates: null,
        },
        diagnostics,
      };
    }

    try {
      const result = await runYkman(["--device", selected.serial ?? selected.id, "info"]);
      const info = result.stdout;
      const applicationState = parseApplicationInterfaceState(info);
      const enabledApplications = getEnabledApplications(applicationState);

      return {
        device: {
          ...selected,
          model: parseInfoValue(info, "Device type") ?? selected.model,
          firmware: parseInfoValue(info, "Firmware version"),
          formFactor: parseInfoValue(info, "Form factor"),
        },
        enabledApplications,
        usbApplications: enabledApplications.filter((app) => applicationState.usb[app]),
        nfcApplications: enabledApplications.filter((app) => applicationState.nfc[app]),
        security: {
          fido2Pin: info.toLowerCase().includes("fido2 pin configured")
            ? "set"
            : "unknown",
          oathPassword: "unknown",
          pivManagementKey: "unknown",
        },
        counts: {
          passkeys: null,
          oathAccounts: null,
          otpSlotsConfigured: null,
          pivCertificates: null,
        },
        diagnostics,
      };
    } catch {
      return {
        device: selected,
        enabledApplications: [],
        usbApplications: [],
        nfcApplications: [],
        security: {
          fido2Pin: "unknown",
          oathPassword: "unknown",
          pivManagementKey: "unknown",
        },
        counts: {
          passkeys: null,
          oathAccounts: null,
          otpSlotsConfigured: null,
          pivCertificates: null,
        },
        diagnostics,
      };
    }
  }
}

export const deviceService = new DeviceService();
