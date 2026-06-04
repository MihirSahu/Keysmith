# Keysmith for YubiKey

Keysmith for YubiKey is an independent, local-first desktop client for managing
YubiKeys.

The goal is to make YubiKey management feel like a modern developer tool:
beautiful, fast, clear, and safe for sensitive operations. Think Raycast,
Linear, or 1Password, but for inspecting and configuring the hardware key on
your desk.

> Keysmith for YubiKey is an independent project and is not affiliated with,
> endorsed by, or sponsored by Yubico. YubiKey is a trademark of Yubico.

## Status

This repository now contains the initial Electron app foundation.

- Product requirements live in [Plan.md](Plan.md).
- The visual system lives in [DESIGN.md](DESIGN.md).
- Desktop web-view artboards have been created in Paper for the planned app
  screens.
- The app shell, route structure, secure preload bridge, typed IPC surface, and
  initial `ykman` adapter foundation are implemented.

## Product Principles

- **YubiKey-first:** optimize for YubiKey workflows and terminology before
  supporting generic security keys.
- **Local-first:** no cloud account required, no telemetry by default, and no
  secrets leaving the machine.
- **Workflow-first:** organize the app around user tasks like Passkeys,
  Authenticator Codes, Interfaces, and PINs & Resets.
- **Power-user friendly:** expose raw details, diagnostics, command previews,
  and device capability information where useful.
- **Safe by default:** destructive actions should be explicit, reversible where
  possible, and followed by a fresh device-state refresh.

## Planned MVP

The first version should prove the core loop:

> Plug in a YubiKey, understand it, safely manage passkeys and interfaces, and
> trust what the app is doing.

Initial scope:

- Electron + React desktop app shell
- Secure Electron architecture with privileged device access isolated to the
  main process
- `ykman` tool adapter with allowlisted operations and redacted logging
- Tool/runtime diagnostics for `ykman`, PC/SC, HID permissions, smart-card
  services, unsupported devices, and missing transports
- Device overview with model, serial, firmware, applications, interfaces, and
  capabilities
- Passkey/FIDO2 listing, search, details, PIN prompt, deletion, PIN change, and
  FIDO2 reset
- USB/NFC interface toggles with risk confirmations
- Local-only activity log
- Equivalent `ykman` command previews where safe

## Explore Later

These features are planned, but should come after the dashboard, passkey, and
interface-management wedge is solid:

- OATH/TOTP authenticator codes, QR import, Google Authenticator transfer QR
  import, OATH password flows, and icon packs
- OTP slot configuration for static password, Yubico OTP, challenge-response,
  HOTP, access codes, slot swapping, and NFC OTP behavior
- PIV certificate/key management, CSR generation, management key workflows, PIN
  unblock, and retry counts
- YubiKey Bio fingerprint enrollment, rename, and deletion
- Enterprise Attestation and persistent FIDO2 credential-management access
- Backup-key comparison
- Distribution hardening, including bundled tooling, signing, notarization,
  updates, reproducible builds, and a security disclosure policy

## Architecture Direction

The planned stack is:

```text
Electron + Vite + React + TypeScript
TanStack Router + TanStack Query
shadcn/ui + Tailwind CSS
pnpm
```

YubiKey access should never run in the renderer process. The renderer should
call typed APIs exposed through a preload bridge. The Electron main process, or
a trusted helper process, owns all device communication and tool execution.

For the MVP, Keysmith should use a typed adapter around Yubico's open-source
`ykman` CLI. That keeps the first version aligned with official Yubico behavior
while allowing the UI to ship quickly.

Longer term, fragile CLI-backed flows can move behind the same internal service
interfaces to Python `yubikey-manager` / `yubikit`, the .NET YubiKey SDK,
`libfido2`, or `libykpiv` where those integrations are a better fit.

## Design Direction

The current design system is a dark, editorial desktop product UI inspired by
institutional crypto tooling:

- Near-black canvas
- Elevated dark panels
- Pill-shaped primary actions
- Calm, low-weight display typography
- Monospace numbers and command previews
- Red and green reserved for semantic status

The selected accent color is **Contact Pad Gold** (`#D6A23A`), inspired by the
metal contact pads on a YubiKey. Filled gold controls use near-black text for
contrast. Green and red are reserved for semantic status and destructive states.

## Development Notes

When the app is scaffolded, use `pnpm` for Node package management. In this
workspace, run pnpm through `sfw`:

```sh
sfw pnpm install
sfw pnpm dev
sfw pnpm build
```

## Non-Goals

Keysmith is not intended to be:

- A password manager
- A cloud passkey manager
- An enterprise fleet-management platform
- A mobile authenticator app
- A full replacement for every possible `ykman` command
- A tool that extracts non-exportable secrets or bypasses YubiKey security
  restrictions
- An official Yubico product
