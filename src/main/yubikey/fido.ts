import type {
  ChangeFidoPinInput,
  DeleteFidoCredentialInput,
  FidoCredential,
  ListFidoCredentialsInput,
  ResetFidoInput,
} from "../../shared/types";
import { activityService } from "../services/activity-service";
import { runYkman, runYkmanWithInput } from "./ykman";

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    const nextCharacter = line[index + 1];

    if (character === '"' && inQuotes && nextCharacter === '"') {
      current += '"';
      index += 1;
      continue;
    }
    if (character === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (character === "," && !inQuotes) {
      values.push(current);
      current = "";
      continue;
    }

    current += character;
  }

  values.push(current);
  return values;
}

function isCredentialsCsvHeader(line: string): boolean {
  const [credentialId, relyingParty] = parseCsvLine(line).map((value) =>
    value.trim().toLowerCase(),
  );
  return credentialId === "credential_id" && relyingParty === "rp_id";
}

class FidoService {
  async listCredentials(input: ListFidoCredentialsInput): Promise<FidoCredential[]> {
    if (!input.pin) {
      throw new Error("FIDO2 PIN is required to list resident credentials.");
    }

    const args = ["--device", input.serial, "fido", "credentials", "list", "--csv"];
    const result = await runYkmanWithInput(args, [input.pin]);
    const credentials = result.stdout
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .filter((line) => !isCredentialsCsvHeader(line))
      .map((line, index) => {
        const [credentialId, relyingParty, userName, userDisplayName] = parseCsvLine(line);
        return {
          id: credentialId || `${index}-${line}`,
          relyingParty: relyingParty || line.split(/\s+/)[0] || "Unknown",
          userName: userName || userDisplayName || undefined,
          credentialId: credentialId || line,
          discoverable: true,
        };
      });
    activityService.add("FIDO2 credentials listed", "read");
    return credentials;
  }

  async deleteCredential(input: DeleteFidoCredentialInput): Promise<void> {
    if (!input.pin) {
      throw new Error("FIDO2 PIN is required to delete a credential.");
    }

    await runYkmanWithInput([
      "--device",
      input.serial,
      "fido",
      "credentials",
      "delete",
      "--force",
      input.credentialId,
    ], [input.pin]);
  }

  async changePin(input: ChangeFidoPinInput): Promise<void> {
    const inputLines = input.currentPin
      ? [input.currentPin, input.newPin, input.newPin]
      : [input.newPin, input.newPin];

    await runYkmanWithInput(
      ["--device", input.serial, "fido", "access", "change-pin"],
      inputLines,
    );
  }

  async reset(input: ResetFidoInput): Promise<void> {
    await runYkman(["--device", input.serial, "fido", "reset", "--force"]);
  }
}

export const fidoService = new FidoService();
