import type {
  InterfaceState,
  UpdateInterfaceStateInput,
  YubiKeyApplication,
} from "../../shared/types";
import {
  createEmptyInterfaceState,
  parseApplicationInterfaceState,
  yubikeyApplications,
} from "./applications";
import { runYkman } from "./ykman";

const transports = new Set(["usb", "nfc"]);
const ykmanApplicationArguments: Record<YubiKeyApplication, string> = {
  FIDO2: "FIDO2",
  U2F: "U2F",
  OATH: "OATH",
  OTP: "OTP",
  PIV: "PIV",
  OpenPGP: "OPENPGP",
  "YubiHSM Auth": "HSMAUTH",
};

class InterfaceService {
  async getState(serial?: string): Promise<InterfaceState> {
    if (!serial) {
      return createEmptyInterfaceState();
    }

    const result = await runYkman(["--device", serial, "info"]);
    return parseApplicationInterfaceState(result.stdout);
  }

  async updateState(input: UpdateInterfaceStateInput): Promise<void> {
    if (!transports.has(input.transport) || !yubikeyApplications.includes(input.application)) {
      throw new Error("Invalid interface update request.");
    }

    const action = input.enabled ? "--enable" : "--disable";
    await runYkman([
      "--device",
      input.serial,
      "config",
      input.transport,
      action,
      ykmanApplicationArguments[input.application],
      "--force",
    ]);
  }
}

export const interfaceService = new InterfaceService();
