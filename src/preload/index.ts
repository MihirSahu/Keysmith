import { contextBridge, ipcRenderer } from "electron";
import { channels } from "../shared/ipc";
import type {
  ChangeFidoPinInput,
  DeleteFidoCredentialInput,
  DeleteFidoCredentialResult,
  KeysmithApi,
  ListFidoCredentialsInput,
  ResetFidoInput,
  UpdateInterfaceStateInput,
} from "../shared/types";

const api: KeysmithApi = {
  devices: {
    list: () => ipcRenderer.invoke(channels.devicesList),
    getOverview: (serial?: string) => ipcRenderer.invoke(channels.devicesOverview, serial),
    diagnostics: () => ipcRenderer.invoke(channels.devicesDiagnostics),
  },
  fido: {
    listCredentials: (input: ListFidoCredentialsInput) =>
      ipcRenderer.invoke(channels.fidoListCredentials, input),
    deleteCredential: (input: DeleteFidoCredentialInput) =>
      ipcRenderer.invoke(channels.fidoDeleteCredential, input) as Promise<DeleteFidoCredentialResult>,
    changePin: (input: ChangeFidoPinInput) =>
      ipcRenderer.invoke(channels.fidoChangePin, input),
    reset: (input: ResetFidoInput) => ipcRenderer.invoke(channels.fidoReset, input),
  },
  interfaces: {
    getState: (serial?: string) => ipcRenderer.invoke(channels.interfacesGetState, serial),
    updateState: (input: UpdateInterfaceStateInput) =>
      ipcRenderer.invoke(channels.interfacesUpdateState, input),
  },
  activity: {
    list: () => ipcRenderer.invoke(channels.activityList),
    clear: () => ipcRenderer.invoke(channels.activityClear),
  },
};

contextBridge.exposeInMainWorld("keysmith", api);
