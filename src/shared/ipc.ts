export const channels = {
  devicesList: "devices:list",
  devicesOverview: "devices:overview",
  devicesDiagnostics: "devices:diagnostics",
  fidoListCredentials: "fido:list-credentials",
  fidoDeleteCredential: "fido:delete-credential",
  fidoChangePin: "fido:change-pin",
  fidoReset: "fido:reset",
  interfacesGetState: "interfaces:get-state",
  interfacesUpdateState: "interfaces:update-state",
  activityList: "activity:list",
  activityClear: "activity:clear",
} as const;
