import { BrowserWindow, dialog, ipcMain } from "electron";
import type { IpcMainInvokeEvent, MessageBoxOptions } from "electron";
import { channels } from "../../shared/ipc";
import type {
  ChangeFidoPinInput,
  DeleteFidoCredentialInput,
  ResetFidoInput,
  UpdateInterfaceStateInput,
} from "../../shared/types";
import { activityService } from "../services/activity-service";
import { deviceService } from "../yubikey/devices";
import { fidoService } from "../yubikey/fido";
import { interfaceService } from "../yubikey/interfaces";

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
  ipcMain.handle(channels.devicesOverview, (_event, serial?: string) =>
    deviceService.getOverview(serial),
  );
  ipcMain.handle(channels.devicesDiagnostics, () => deviceService.diagnostics());

  ipcMain.handle(channels.fidoListCredentials, (_event, serial?: string) =>
    fidoService.listCredentials(serial),
  );
  ipcMain.handle(
    channels.fidoDeleteCredential,
    async (event, input: DeleteFidoCredentialInput) => {
      const confirmed = await confirmDestructiveAction(event, {
        title: "Delete passkey?",
        message: "Delete this discoverable passkey from the connected YubiKey?",
        detail: "This removes the credential from the hardware key and cannot be undone from Keysmith.",
        confirmLabel: "Delete Passkey",
      });
      if (!confirmed) {
        return;
      }

      await fidoService.deleteCredential(input);
      activityService.add("Credential deleted", "destructive");
    },
  );
  ipcMain.handle(channels.fidoChangePin, async (_event, input: ChangeFidoPinInput) => {
    await fidoService.changePin(input);
    activityService.add("FIDO2 PIN changed", "sensitive");
  });
  ipcMain.handle(channels.fidoReset, async (event, input: ResetFidoInput) => {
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

  ipcMain.handle(channels.interfacesGetState, (_event, serial?: string) =>
    interfaceService.getState(serial),
  );
  ipcMain.handle(
    channels.interfacesUpdateState,
    async (event, input: UpdateInterfaceStateInput) => {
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
