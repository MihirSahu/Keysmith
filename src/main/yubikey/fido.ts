import type {
  ChangeFidoPinInput,
  DeleteFidoCredentialInput,
  FidoCredential,
  ResetFidoInput,
} from "../../shared/types";
import { runYkman, runYkmanWithInput } from "./ykman";

class FidoService {
  async listCredentials(serial?: string): Promise<FidoCredential[]> {
    if (!serial) {
      return [];
    }

    const result = await runYkman(["--device", serial, "fido", "credentials", "list"]);
    return result.stdout
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, index) => ({
        id: `${index}-${line}`,
        relyingParty: line.split(/\s+/)[0] ?? "Unknown",
        credentialId: line,
        discoverable: true,
      }));
  }

  async deleteCredential(input: DeleteFidoCredentialInput): Promise<void> {
    await runYkman([
      "--device",
      input.serial,
      "fido",
      "credentials",
      "delete",
      input.credentialId,
    ]);
  }

  async changePin(input: ChangeFidoPinInput): Promise<void> {
    await runYkmanWithInput(
      ["--device", input.serial, "fido", "access", "change-pin"],
      [input.currentPin, input.newPin, input.newPin],
    );
  }

  async reset(input: ResetFidoInput): Promise<void> {
    await runYkman(["--device", input.serial, "fido", "reset", "--force"]);
  }
}

export const fidoService = new FidoService();
