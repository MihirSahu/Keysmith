import { BrowserWindow, dialog, ipcMain } from "electron";
import type { IpcMainInvokeEvent, MessageBoxOptions } from "electron";
import { channels } from "../../shared/ipc";
import type {
  ChangeFidoPinInput,
  DeleteFidoCredentialInput,
  ListFidoCredentialsInput,
  ResetFidoInput,
  UpdateInterfaceStateInput,
  YubiKeyApplication,
} from "../../shared/types";
import { activityService } from "../services/activity-service";
import { yubikeyApplications } from "../yubikey/applications";
import { deviceService } from "../yubikey/devices";
import { fidoService } from "../yubikey/fido";
import { interfaceService } from "../yubikey/interfaces";

const applications: ReadonlySet<YubiKeyApplication> = new Set(yubikeyApplications);
const transports: ReadonlySet<UpdateInterfaceStateInput["transport"]> = new Set([
  "usb",
  "nfc",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function nonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isTransport(value: unknown): value is UpdateInterfaceStateInput["transport"] {
  return typeof value === "string" && transports.has(value as UpdateInterfaceStateInput["transport"]);
}

function isYubiKeyApplication(value: unknown): value is YubiKeyApplication {
  return typeof value === "string" && applications.has(value as YubiKeyApplication);
}

function assertOptionalSerial(input: unknown): string | undefined {
  if (input === undefined || input === null || input === "") {
    return undefined;
  }
  if (!nonEmptyString(input)) {
    throw new Error("Invalid YubiKey serial request.");
  }
  return input;
}

function assertListFidoCredentialsInput(
  input: unknown,
): ListFidoCredentialsInput {
  if (!isRecord(input) || !nonEmptyString(input.serial) || !nonEmptyString(input.pin)) {
    throw new Error("Invalid FIDO credential list request.");
  }

  return {
    serial: input.serial,
    pin: input.pin,
  };
}

function assertDeleteFidoCredentialInput(input: unknown): DeleteFidoCredentialInput {
  if (
    !isRecord(input) ||
    !nonEmptyString(input.serial) ||
    !nonEmptyString(input.credentialId) ||
    !nonEmptyString(input.pin)
  ) {
    throw new Error("Invalid FIDO credential delete request.");
  }

  return {
    serial: input.serial,
    credentialId: input.credentialId,
    pin: input.pin,
  };
}

function assertChangeFidoPinInput(input: unknown): ChangeFidoPinInput {
  if (
    !isRecord(input) ||
    !nonEmptyString(input.serial) ||
    !nonEmptyString(input.newPin)
  ) {
    throw new Error("Invalid FIDO PIN change request.");
  }

  return {
    serial: input.serial,
    currentPin: nonEmptyString(input.currentPin) ? input.currentPin : undefined,
    newPin: input.newPin,
  };
}

function assertResetFidoInput(input: unknown): ResetFidoInput {
  if (!isRecord(input) || !nonEmptyString(input.serial)) {
    throw new Error("Invalid FIDO reset request.");
  }

  return {
    serial: input.serial,
  };
}

function assertUpdateInterfaceStateInput(input: unknown): UpdateInterfaceStateInput {
  if (!isRecord(input)) {
    throw new Error("Invalid interface update request.");
  }

  const candidate = input as Partial<UpdateInterfaceStateInput>;
  if (
    !nonEmptyString(candidate.serial) ||
    typeof candidate.enabled !== "boolean" ||
    !isTransport(candidate.transport) ||
    !isYubiKeyApplication(candidate.application)
  ) {
    throw new Error("Invalid interface update request.");
  }

  return {
    serial: candidate.serial,
    transport: candidate.transport,
    application: candidate.application,
    enabled: candidate.enabled,
  };
}

async function confirmDestructiveAction(
  event: IpcMainInvokeEvent,
  options: Pick<MessageBoxOptions, "title" | "message" | "detail"> & {
    confirmLabel: string;
  },
): Promise<boolean> {
  const window = BrowserWindow.fromWebContents(event.sender) ?? undefined;
  const messageBoxOptions: MessageBoxOptions = {
    type: "warning",
    buttons: ["Cancel", options.confirmLabel],
    defaultId: 0,
    cancelId: 0,
    noLink: true,
    title: options.title,
    message: options.message,
    detail: options.detail,
  };
  const result = window
    ? await dialog.showMessageBox(window, messageBoxOptions)
    : await dialog.showMessageBox(messageBoxOptions);

  return result.response === 1;
}

export function registerIpcHandlers(): void {
  ipcMain.handle(channels.devicesList, () => deviceService.list());
  ipcMain.handle(channels.devicesOverview, (_event, rawSerial?: unknown) =>
    deviceService.getOverview(assertOptionalSerial(rawSerial)),
  );
  ipcMain.handle(channels.devicesDiagnostics, () => deviceService.diagnostics());

  ipcMain.handle(channels.fidoListCredentials, (_event, rawInput?: unknown) =>
    fidoService.listCredentials(assertListFidoCredentialsInput(rawInput)),
  );
  ipcMain.handle(
    channels.fidoDeleteCredential,
    async (event, rawInput: unknown) => {
      const input = assertDeleteFidoCredentialInput(rawInput);
      const confirmed = await confirmDestructiveAction(event, {
        title: "Delete passkey?",
        message: "Delete this discoverable passkey from the connected YubiKey?",
        detail: "This removes the credential from the hardware key and cannot be undone from Keysmith.",
        confirmLabel: "Delete Passkey",
      });
      if (!confirmed) {
        return { deleted: false };
      }

      await fidoService.deleteCredential(input);
      activityService.add("Credential deleted", "destructive");
      return { deleted: true };
    },
  );
  ipcMain.handle(channels.fidoChangePin, async (_event, rawInput: unknown) => {
    const input = assertChangeFidoPinInput(rawInput);
    await fidoService.changePin(input);
    activityService.add("FIDO2 PIN changed", "sensitive");
  });
  ipcMain.handle(channels.fidoReset, async (event, rawInput: unknown) => {
    const input = assertResetFidoInput(rawInput);
    const confirmed = await confirmDestructiveAction(event, {
      title: "Reset FIDO2?",
      message: "Reset FIDO2 on this YubiKey?",
      detail: "This deletes discoverable passkeys, resets the FIDO2 PIN, and cannot be undone.",
      confirmLabel: "Reset FIDO2",
    });
    if (!confirmed) {
      return;
    }

    await fidoService.reset(input);
    activityService.add("FIDO2 reset", "destructive");
  });

  ipcMain.handle(channels.interfacesGetState, (_event, rawSerial?: unknown) =>
    interfaceService.getState(assertOptionalSerial(rawSerial)),
  );
  ipcMain.handle(
    channels.interfacesUpdateState,
    async (event, rawInput: unknown) => {
      const input = assertUpdateInterfaceStateInput(rawInput);
      const confirmed = await confirmDestructiveAction(event, {
        title: "Change YubiKey interface?",
        message: `${input.enabled ? "Enable" : "Disable"} ${input.application} over ${input.transport.toUpperCase()}?`,
        detail: "Changing interfaces can affect how this YubiKey works with existing services.",
        confirmLabel: "Apply Change",
      });
      if (!confirmed) {
        return;
      }

      await interfaceService.updateState(input);
      activityService.add("Interface settings updated", "mutation");
    },
  );

  ipcMain.handle(channels.activityList, () => activityService.list());
  ipcMain.handle(channels.activityClear, () => activityService.clear());
}
