export type Transport = "usb" | "nfc" | "unknown";

export type YubiKeyApplication =
  | "FIDO2"
  | "U2F"
  | "OATH"
  | "OTP"
  | "PIV"
  | "OpenPGP"
  | "YubiHSM Auth";

export interface YubiKeyDevice {
  id: string;
  model: string;
  serial?: string;
  firmware?: string;
  transport: Transport;
  formFactor?: string;
}

export interface DeviceOverview {
  device: YubiKeyDevice | null;
  enabledApplications: YubiKeyApplication[];
  usbApplications: YubiKeyApplication[];
  nfcApplications: YubiKeyApplication[];
  security: {
    fido2Pin: "set" | "not-set" | "unknown";
    oathPassword: "set" | "not-set" | "unknown";
    pivManagementKey: "default" | "customized" | "unknown";
  };
  counts: {
    passkeys: number | null;
    oathAccounts: number | null;
    otpSlotsConfigured: number | null;
    pivCertificates: number | null;
  };
  diagnostics: RuntimeDiagnostics;
}

export interface RuntimeDiagnostics {
  ykman: {
    available: boolean;
    version?: string;
    path?: string;
    error?: string;
  };
  pcsc: "unknown" | "running" | "unavailable";
  hid: "unknown" | "available" | "blocked";
  notes: string[];
}

export interface FidoCredential {
  id: string;
  relyingParty: string;
  userName?: string;
  credentialId: string;
  discoverable: boolean;
}

export interface InterfaceState {
  usb: Record<YubiKeyApplication, boolean>;
  nfc: Record<YubiKeyApplication, boolean>;
}

export interface ActivityEntry {
  id: string;
  time: string;
  title: string;
  kind: "device" | "read" | "mutation" | "destructive" | "sensitive";
}

export interface CommandPreview {
  command: string[];
  redactedCommand: string;
}

export interface DeleteFidoCredentialInput {
  serial: string;
  credentialId: string;
  pin: string;
}

export interface DeleteFidoCredentialResult {
  deleted: boolean;
}

export interface ListFidoCredentialsInput {
  serial: string;
  pin: string;
}

export interface ChangeFidoPinInput {
  serial: string;
  currentPin?: string;
  newPin: string;
}

export interface ResetFidoInput {
  serial: string;
}

export interface UpdateInterfaceStateInput {
  serial: string;
  transport: "usb" | "nfc";
  application: YubiKeyApplication;
  enabled: boolean;
}

export interface KeysmithApi {
  devices: {
    list: () => Promise<YubiKeyDevice[]>;
    getOverview: (serial?: string) => Promise<DeviceOverview>;
    diagnostics: () => Promise<RuntimeDiagnostics>;
  };
  fido: {
    listCredentials: (input: ListFidoCredentialsInput) => Promise<FidoCredential[]>;
    deleteCredential: (
      input: DeleteFidoCredentialInput,
    ) => Promise<DeleteFidoCredentialResult>;
    changePin: (input: ChangeFidoPinInput) => Promise<void>;
    reset: (input: ResetFidoInput) => Promise<void>;
  };
  interfaces: {
    getState: (serial?: string) => Promise<InterfaceState>;
    updateState: (input: UpdateInterfaceStateInput) => Promise<void>;
  };
  activity: {
    list: () => Promise<ActivityEntry[]>;
    clear: () => Promise<void>;
  };
}
