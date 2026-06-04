import type { InterfaceState, YubiKeyApplication } from "../../shared/types";

export const yubikeyApplications: YubiKeyApplication[] = [
  "FIDO2",
  "U2F",
  "OATH",
  "OTP",
  "PIV",
  "OpenPGP",
  "YubiHSM Auth",
];

const applicationAliases: Record<YubiKeyApplication, string[]> = {
  FIDO2: ["FIDO2"],
  U2F: ["FIDO U2F", "U2F"],
  OATH: ["OATH"],
  OTP: ["Yubico OTP", "OTP"],
  PIV: ["PIV"],
  OpenPGP: ["OpenPGP"],
  "YubiHSM Auth": ["YubiHSM Auth"],
};

const applicationAliasEntries = yubikeyApplications
  .flatMap((application) =>
    applicationAliases[application].map((alias) => ({ application, alias })),
  )
  .sort((left, right) => right.alias.length - left.alias.length);

const emptyApplicationState = (): Record<YubiKeyApplication, boolean> =>
  Object.fromEntries(
    yubikeyApplications.map((application) => [application, false]),
  ) as Record<YubiKeyApplication, boolean>;

export function createEmptyInterfaceState(): InterfaceState {
  return {
    usb: emptyApplicationState(),
    nfc: emptyApplicationState(),
  };
}

function matchApplicationLine(line: string):
  | {
      application: YubiKeyApplication;
      alias: string;
    }
  | undefined {
  const lower = line.trim().toLowerCase();

  return applicationAliasEntries.find(({ alias }) => {
    const aliasLower = alias.toLowerCase();
    if (!lower.startsWith(aliasLower)) {
      return false;
    }

    const nextCharacter = lower.at(aliasLower.length);
    return nextCharacter === undefined || /\s|:/.test(nextCharacter);
  });
}

function listIncludesApplication(list: string, application: YubiKeyApplication): boolean {
  const normalizedSegments = list
    .split(/[,;]/)
    .map((segment) => segment.trim().toLowerCase())
    .filter(Boolean);

  return applicationAliases[application].some((alias) =>
    normalizedSegments.includes(alias.toLowerCase()),
  );
}

export function parseApplicationInterfaceState(output: string): InterfaceState {
  const state = createEmptyInterfaceState();

  for (const line of output.split("\n")) {
    const listMatch = line.match(
      /^\s*(?:enabled\s+)?(usb|nfc)\s+(?:applications|apps):\s*(.+)$/i,
    );
    if (listMatch?.[1] && listMatch[2]) {
      const transport = listMatch[1].toLowerCase() as "usb" | "nfc";
      for (const application of yubikeyApplications) {
        state[transport][application] = listIncludesApplication(
          listMatch[2],
          application,
        );
      }
      continue;
    }

    const applicationLine = matchApplicationLine(line);
    if (!applicationLine) {
      continue;
    }

    const remainder = line.trim().slice(applicationLine.alias.length);
    const statuses = [...remainder.matchAll(/\b(enabled|disabled)\b/gi)].map(
      (match) => match[1].toLowerCase() === "enabled",
    );

    if (statuses[0] !== undefined) {
      state.usb[applicationLine.application] = statuses[0];
    }
    if (statuses[1] !== undefined) {
      state.nfc[applicationLine.application] = statuses[1];
    }
  }

  return state;
}

export function getEnabledApplications(state: InterfaceState): YubiKeyApplication[] {
  return yubikeyApplications.filter(
    (application) => state.usb[application] || state.nfc[application],
  );
}
