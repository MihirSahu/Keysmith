import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import type { RuntimeDiagnostics } from "../../shared/types";

const execFileAsync = promisify(execFile);
const DEFAULT_TIMEOUT_MS = 12_000;
const SENSITIVE_FLAGS = new Set([
  "--pin",
  "--new-pin",
  "--current-pin",
  "--password",
  "--secret",
  "--management-key",
]);

export interface YkmanResult {
  stdout: string;
  stderr: string;
  redactedCommand: string;
}

function redactArgs(args: string[]): string {
  const safeArgs = args.map((arg, index) => {
    const previous = args[index - 1];
    if (previous && SENSITIVE_FLAGS.has(previous)) {
      return "[redacted]";
    }
    if (arg.includes("pin=") || arg.includes("secret=")) {
      return "[redacted]";
    }
    return arg;
  });

  return ["ykman", ...safeArgs].join(" ");
}

export async function runYkman(args: string[]): Promise<YkmanResult> {
  const { stdout, stderr } = await execFileAsync("ykman", args, {
    timeout: DEFAULT_TIMEOUT_MS,
    windowsHide: true,
    shell: false,
  });

  return {
    stdout: String(stdout),
    stderr: String(stderr),
    redactedCommand: redactArgs(args),
  };
}

export async function runYkmanWithInput(
  args: string[],
  inputLines: string[],
): Promise<YkmanResult> {
  return new Promise((resolve, reject) => {
    const child = spawn("ykman", args, {
      shell: false,
      windowsHide: true,
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";

    const timeout = setTimeout(() => {
      child.kill();
      reject(new Error(`ykman timed out after ${DEFAULT_TIMEOUT_MS}ms`));
    }, DEFAULT_TIMEOUT_MS);

    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    child.on("close", (code) => {
      clearTimeout(timeout);
      if (code === 0) {
        resolve({
          stdout,
          stderr,
          redactedCommand: redactArgs(args),
        });
        return;
      }

      reject(new Error(stderr.trim() || `ykman exited with code ${code ?? "unknown"}`));
    });

    child.stdin.end(`${inputLines.join("\n")}\n`);
  });
}

export async function getYkmanDiagnostics(): Promise<RuntimeDiagnostics["ykman"]> {
  try {
    const result = await runYkman(["--version"]);
    let path: string | undefined;
    try {
      const whichResult = await execFileAsync("which", ["ykman"], {
        timeout: DEFAULT_TIMEOUT_MS,
        windowsHide: true,
        shell: false,
      });
      path = String(whichResult.stdout).trim() || undefined;
    } catch {
      path = undefined;
    }

    return {
      available: true,
      version: result.stdout.trim() || result.stderr.trim() || "unknown",
      path,
    };
  } catch (error) {
    return {
      available: false,
      error: error instanceof Error ? error.message : "Unable to execute ykman",
    };
  }
}
