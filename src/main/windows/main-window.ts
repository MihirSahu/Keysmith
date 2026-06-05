import { app, BrowserWindow, shell } from "electron";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

function isAllowedNavigation(url: string, rendererFileUrl: string): boolean {
  if (url.startsWith("file://")) {
    return url === rendererFileUrl || url.startsWith(`${rendererFileUrl}#`);
  }

  const rendererUrl = process.env.ELECTRON_RENDERER_URL;
  if (!app.isPackaged && rendererUrl) {
    try {
      return new URL(url).origin === new URL(rendererUrl).origin;
    } catch {
      return false;
    }
  }

  return false;
}

export function createMainWindow(): BrowserWindow {
  const rendererFilePath = join(__dirname, "../renderer/index.html");
  const rendererFileUrl = pathToFileURL(rendererFilePath).toString();
  const window = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1120,
    minHeight: 760,
    title: "Keysmith for YubiKey",
    backgroundColor: "#0A0B0D",
    show: false,
    webPreferences: {
      preload: join(__dirname, "../preload/index.mjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  window.once("ready-to-show", () => window.show());
  window.webContents.session.setPermissionRequestHandler(
    (_webContents, _permission, callback) => {
      callback(false);
    },
  );

  window.webContents.on("will-navigate", (event, url) => {
    if (isAllowedNavigation(url, rendererFileUrl)) {
      return;
    }

    event.preventDefault();
    try {
      const parsedUrl = new URL(url);
      if (["https:", "http:"].includes(parsedUrl.protocol)) {
        void shell.openExternal(parsedUrl.toString());
      }
    } catch {
      // Ignore malformed external navigation attempts.
    }
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const parsedUrl = new URL(url);
      if (["https:", "http:"].includes(parsedUrl.protocol)) {
        shell.openExternal(parsedUrl.toString());
      }
    } catch {
      return { action: "deny" };
    }
    return { action: "deny" };
  });

  if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) {
    window.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    window.loadFile(rendererFilePath);
  }

  return window;
}
