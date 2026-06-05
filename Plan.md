# Keysmith for YubiKey PRD

## Version

v0.4

## Product Name

**Keysmith for YubiKey**

## Short App Name

**Keysmith**

## One-liner

**Keysmith for YubiKey is a beautiful desktop client for managing your YubiKey.**

## Positioning

Keysmith for YubiKey is an independent, polished desktop client for YubiKey power users.

Positioning statement:

> **Keysmith for YubiKey — a beautiful desktop client for managing passkeys, authenticator codes, PINs, interfaces, and device settings on your YubiKey.**

The product should make it immediately obvious that it is for YubiKeys, while still keeping **Keysmith** as the distinct product brand.

## Brand Usage

Use the full name in external-facing contexts:

```text
Keysmith for YubiKey
```

Use the short name inside the app:

```text
Keysmith
```

Examples:

```text
Welcome to Keysmith
Insert your YubiKey to begin
No YubiKey detected
Manage your YubiKey in one place
```

Avoid names that imply the app is official:

```text
YubiKey Manager
Yubico Manager
Official YubiKey Client
YubiKey Studio
```

## Independence Disclaimer

Keysmith for YubiKey should be clearly positioned as an independent third-party client.

Recommended footer/legal language:

```text
Keysmith for YubiKey is an independent project and is not affiliated with, endorsed by, or sponsored by Yubico.
YubiKey is a trademark of Yubico.
```

## Product Thesis

The official YubiKey tools are powerful but difficult to navigate. Users often need to manage multiple YubiKey applications — FIDO2, OATH, OTP, PIV, OpenPGP, USB/NFC interfaces, PINs, and resets — but existing clients expose these concepts in ways that can feel fragmented and unintuitive.

**Keysmith for YubiKey** aims to be the best-designed desktop client for YubiKey power users: beautiful, clear, fast, local-first, and enjoyable to use.

This is not an education-first product. It is not trying to teach security from scratch. It is trying to make YubiKey management feel modern, polished, and easy to navigate.

## Core Product Goal

Build the most polished desktop client for viewing, managing, and configuring a YubiKey.

The product should feel like:

> “Raycast / Linear / 1Password, but for your YubiKey.”

## Target Users

### Primary Users

**Developers and technical users who own one or more YubiKeys**

They understand why they bought a YubiKey, but they do not want to fight the tooling every time they need to inspect or configure it.

Examples:

* Software engineers
* Security-conscious developers
* Startup founders
* IT-adjacent power users
* People using YubiKeys for GitHub, Google, OpenAI, SSH, GPG, PIV, OATH, or passkeys

### Secondary Users

**Security professionals and IT admins**

They may already use `ykman`, but they want a faster visual client for common inspection/configuration tasks.

### Not the Initial Target

* Completely non-technical consumers
* Enterprise fleet management teams
* Mobile-only users
* People who only use password-manager-managed passkeys and never touch YubiKey configuration
* Users who need an official Yubico-supported management product

## Problem

Managing a YubiKey today feels more complicated than it needs to be.

Current pain points:

* The official app is hard to navigate.
* YubiKey features are grouped by internal/security concepts rather than user workflows.
* Some tasks require switching between Yubico Authenticator, old YubiKey Manager GUI, browser settings, OS settings, and the `ykman` CLI.
* It is hard to quickly answer: “What is on this YubiKey?”
* It is hard to manage multiple YubiKeys cleanly.
* Some destructive operations are scary because the UI does not make consequences obvious.
* Advanced users often fall back to CLI because the GUI does not feel powerful enough.
* The app experience does not feel as polished as modern developer tools like Linear, Raycast, Arc, 1Password, or TablePlus.

## Product Principles

### 1. Beautiful by Default

The app should feel premium. Hardware security tools usually feel utilitarian. Keysmith should feel like a modern developer product.

### 2. YubiKey-first

The initial product should be explicitly designed around YubiKeys, not generic security keys.

Future support for other hardware keys can be considered later, but the MVP should optimize for YubiKey-specific workflows and terminology.

### 3. Local-first and Privacy-first

No cloud account required. No telemetry by default. No secrets leave the machine.

### 4. Workflow-first Navigation

Users should not need to know the exact YubiKey subsystem before finding a task.

Bad:

* FIDO2
* OATH
* OTP
* PIV
* OpenPGP

Better:

* Passkeys
* Authenticator Codes
* Login Slots
* Certificates
* Interfaces
* PINs & Resets

### 5. Power-user Friendly

The UI should be simple, but not dumbed down. Advanced users should be able to see raw details, equivalent `ykman` commands, logs, and device capabilities.

### 6. Safe Destructive Actions

Deleting credentials, resetting applications, overwriting slots, and changing PINs should have excellent confirmation flows.

### 7. Multi-key Awareness

Many users have a primary YubiKey and a backup YubiKey. The app should make managing multiple YubiKeys feel natural.

## Non-Goals

For v1, Keysmith for YubiKey should not try to be:

* A password manager
* A cloud passkey manager
* An enterprise fleet management platform
* A mobile authenticator app
* A full replacement for every possible `ykman` command
* A beginner security course
* A tool that bypasses YubiKey security restrictions
* A way to extract private keys or secrets that are intentionally non-exportable
* An official Yubico replacement product
* A generic hardware security key manager from day one

## Main Use Cases

### Use Case 1: See What Is on My YubiKey

As a user, I want to plug in my YubiKey and immediately see what capabilities, credentials, and configurations exist on it.

Important information:

* Device model
* Serial number
* Firmware version
* USB/NFC interfaces
* Enabled applications
* FIDO2 PIN status
* Discoverable passkeys
* OATH accounts
* OTP slot configuration
* PIV status
* Fingerprint enrollment status for YubiKey Bio Series keys
* OpenPGP status
* YubiHSM Auth interface status where supported
* Whether management keys/PINs are default or customized, where detectable

### Use Case 2: Manage Passkeys

As a user, I want to view and delete discoverable passkeys stored on my YubiKey.

Features:

* List resident/discoverable credentials
* Group credentials by relying party
* Search by service/account
* Show account labels where available
* Delete a credential
* Show when PIN is required
* Handle PIN prompts gracefully
* Create or change the FIDO2 PIN
* Show FIDO2 PIN attempt state where available
* Enable persistent read-only credential management access where supported
* Check and enable Enterprise Attestation where supported

Limitations to communicate:

* Non-discoverable credentials cannot necessarily be listed.
* Some accounts may use the YubiKey without appearing in the resident credential list.

### Use Case 3: Manage Authenticator Codes

As a user, I want to manage OATH/TOTP credentials in a nicer interface than the official app.

Features:

* View TOTP and HOTP codes
* Search accounts
* Add account from secret
* Add account from QR code screenshot/image
* Import Google Authenticator transfer QR codes
* Delete account
* Rename account if supported
* Copy code
* Auto-refresh countdown
* Organize by issuer
* Pin frequently used accounts
* Configure issuer, account name, OTP type, algorithm, period, digit length, and touch requirement
* Support manual calculation for touch-required TOTP and HOTP accounts
* Set, change, remove, remember, and forget the OATH application password
* Support custom account icons through icon packs

### Use Case 4: Configure Interfaces

As a user, I want to enable or disable YubiKey applications over USB and NFC.

Features:

* Clear toggles for USB and NFC
* Show enabled/disabled apps
* Briefly explain impact without turning product into a tutorial
* Confirmation before disabling critical interfaces

Example apps:

* FIDO2
* U2F
* OTP
* OATH
* PIV
* OpenPGP
* YubiHSM Auth

### Use Case 5: Manage PINs and Resets

As a user, I want one place to manage YubiKey PINs, reset applications, and handle destructive operations safely.

Features:

* Change FIDO2 PIN
* Change PIV PIN
* Change PIV PUK
* Unblock PIV PIN with PUK where supported
* Show PIV PIN/PUK retries remaining where available
* Change PIV management key and management key algorithm
* Configure PIV “Protect with PIN” behavior
* Change OATH password if applicable
* Remember or forget OATH password locally on trusted devices
* Reset FIDO2
* Reset OATH
* Reset PIV
* Reset OpenPGP where supported
* Put FIDO2, OATH, and PIV applications into FIPS approved mode where supported
* Show strong confirmation UI for resets

### Use Case 6: Manage OTP Slots

As a user, I want to inspect and configure YubiKey OTP slots.

Features:

* View Slot 1 and Slot 2 state
* Configure static password
* Configure Yubico OTP
* Configure challenge-response where supported
* Configure OATH HOTP in OTP slots
* Configure slot-specific fields such as public ID, private ID, secret key, token ID, OTP length, counter, keyboard layout, append behavior, and touch requirement where applicable
* Generate random valid values for supported slot secrets and identifiers
* Support OTP access codes where supported
* Swap or clear slots
* Delete a slot configuration
* Explain short-touch and long-touch behavior
* Support NFC OTP behavior settings where applicable
* Warn before overwriting a slot

### Use Case 7: Manage PIV / Certificates

As a technical user, I want a clean UI for inspecting and managing PIV keys and certificates.

Features:

* View slots
* View certificate metadata
* Import certificate
* Import certificate and private key
* Generate key
* Generate CSR
* Delete certificate
* Delete or move keys where supported
* Change PIN/PUK/management key
* Choose supported management key algorithms
* Generate random management keys
* Configure “Protect with PIN”
* Unblock PIN with PUK where supported
* Show PIN/PUK retry counts
* Detect default management key where possible
* Support common slots like authentication, signature, key management, and card authentication
* Support retired key slots where supported
* Warn clearly when operations require the management key or will remove private key material

### Use Case 8: Manage YubiKey Bio Fingerprints

As a YubiKey Bio user, I want to enroll, rename, and delete fingerprints used for FIDO authentication.

Features:

* Detect when a connected key supports biometric enrollment
* Create or change the FIDO2 PIN before fingerprint enrollment
* Enroll up to the supported number of fingerprints
* Rename fingerprints
* Delete fingerprints
* Show clear guidance for repeated touch/capture steps
* Explain that FIDO2 resets remove fingerprints

### Use Case 9: Advanced Command Preview

As a power user, I want to see the equivalent `ykman` command for actions.

Features:

* Show command preview before applying changes
* Copy command
* Optional command log
* Advanced mode toggle

This makes the app more trustworthy without making education the main product.

## MVP Strategy

The first version of Keysmith for YubiKey should optimize for one reaction:

> “Oh, this is much nicer than the official app.”

The MVP does not need full feature parity. It needs to prove that Keysmith can detect a YubiKey, display useful device state, and make one or two workflows feel dramatically better.

## Recommended MVP Wedge

Start with:

```text
Dashboard + Passkeys + Device Interfaces
```

Do not start with every YubiKey feature.

### Why This Wedge

Passkeys and device inspection are the most differentiated areas because:

* They are increasingly relevant to modern users.
* They are confusing in official tooling.
* They create a strong “what is on my key?” moment.
* They are visually interesting.
* They make the app feel immediately useful to developers.

OATH/TOTP can come soon after, but it should not be the first wedge because Yubico Authenticator already does that reasonably well.

## Agreed Implementation Priorities

Build the first version around the core product loop:

> Plug in YubiKey, understand it, safely manage passkeys/interfaces, and trust the app.

This priority list should guide implementation order unless new technical discoveries force a change.

### Implement Now

1. **Electron + React app shell**

   Sidebar, routes, theme, settings stub, empty “No YubiKey detected” state, and polished layout.

2. **Secure Electron architecture**

   Main-process-only device access, preload bridge, no renderer command execution, and typed service APIs.

3. **`ykman` tool adapter**

   `DeviceService`, `PasskeyService`, `InterfaceService`, and `PinService`, with allowlisted operations and redacted logging.

4. **Tool/runtime diagnostics**

   Detect missing `ykman`, unsupported OS/device state, PC/SC/smart-card/HID issues, and permissions problems.

5. **Device overview**

   Connected/disconnected state, model, serial, firmware, form factor, enabled apps, USB/NFC state, and capabilities.

6. **Passkeys / FIDO2**

   PIN prompt, list discoverable credentials, search/filter, details drawer, delete credential, and explain non-discoverable credentials.

7. **FIDO2 PIN and reset**

   Change PIN, reset FIDO2, explicit destructive confirmation, and refresh state afterward.

8. **Interfaces**

   USB/NFC toggles for FIDO2, U2F, OTP, OATH, PIV, OpenPGP, and YubiHSM Auth where supported, with risk confirmations.

9. **Activity log**

   Local-only, redacted record of device detection, reads, deletes, PIN changes, resets, and interface updates.

10. **Command preview**

    Show equivalent `ykman` command where it is clean and safe. Redact sensitive inputs.

### Explore Later

1. **OATH / Authenticator Codes**

   TOTP/HOTP display, add/delete/rename/pin, QR import, Google Authenticator import, OATH password flows, and icon packs.

2. **OTP slots**

   Static password, Yubico OTP, challenge-response, HOTP, swap/delete slots, access codes, and NFC OTP behavior.

3. **PIV / certificates**

   Certificate/key import, key generation, CSR generation, management key, retry counts, PIN unblock, and Protect with PIN.

4. **YubiKey Bio fingerprints**

   Enrollment, rename, delete, repeated-touch UX, and model/firmware gating.

5. **Enterprise Attestation and persistent FIDO2 access**

   Valuable, but niche enough to defer until the core passkey UX works.

6. **SDK/helper migration**

   Keep the MVP on `ykman`; later move fragile flows to Python `yubikey-manager` / `yubikit`, the .NET SDK, `libfido2`, or `libykpiv`.

7. **Full parity registry**

   Capability matrix showing supported, deferred, or unsupported status by model, firmware, OS, transport, and backend.

8. **Advanced settings**

   App language, NFC reader visibility, icon packs, device label/color, and menu bar/system tray OATH behavior.

9. **Backup-key comparison**

   Differentiated, but it depends on having passkeys/OATH/PIV inventory working well first.

10. **Distribution hardening**

    Bundled `ykman`, signing, notarization, reproducible builds, update flow, and security disclosure policy.

## MVP Scope

### Must Have

#### Device Overview

* Detect connected YubiKey
* Show model, serial, firmware
* Show enabled applications
* Show USB/NFC interfaces
* Support reconnect/disconnect state
* Support multiple connected YubiKeys, if technically feasible

#### Passkeys / FIDO2

* Prompt for FIDO2 PIN
* List discoverable credentials
* Search/filter credentials
* Delete credential
* Reset FIDO2 with strong confirmation

#### Interfaces

* View USB/NFC app states
* Enable/disable app interfaces
* Confirm risky changes

#### PINs & Resets

* Change FIDO2 PIN
* Basic reset flow for FIDO2

#### App Shell

* Polished desktop UI
* Sidebar navigation
* Device status header
* Command palette
* Light/dark mode
* Local-only by default
* No account creation

### Should Have

* OATH account listing
* OATH code display
* Add/delete OATH accounts
* QR code scanning from image/screenshot for OATH setup
* Rename and pin OATH accounts
* OATH password create/change/remove/remember/forget flows
* HOTP support and touch-required OATH account calculation
* Multiple YubiKey profiles
* Friendly backup-key comparison
* `ykman` command preview
* Activity log
* Export non-secret device report
* Keyboard shortcuts
* Advanced mode toggle

### Could Have

* PIV certificate management
* PIV private key import/delete/move workflows
* PIV PIN unblock and retry-count display
* OpenPGP management
* YubiKey Bio fingerprint enrollment and management
* FIDO2 Enterprise Attestation management
* Persistent FIDO2 credential management read-only access
* Custom icon packs for OATH accounts and passkeys
* Google Authenticator transfer QR import
* SSH key helper
* Backup key sync checklist
* Menu bar app
* CLI companion
* Browser extension integration
* 1Password/Bitwarden import helpers for TOTP migration
* App notarization/signing status page
* Reproducible builds

### Full Yubico Authenticator Parity Targets

Keysmith does not need to ship all of these in the first MVP, but the product plan should explicitly track them so it can reach feature parity with Yubico Authenticator over time.

#### OATH / Authenticator Codes

* Add OATH credentials via QR code, Google Authenticator transfer QR code, or manual entry
* Support TOTP and HOTP
* Configure issuer, account name, algorithm, period, digit length, counter, and touch requirement where applicable
* Generate, display, calculate, and copy OTP codes
* Support pinned accounts
* Rename and delete OATH accounts
* Set, change, remove, remember, and forget OATH application passwords
* Support custom icon packs for OATH accounts

#### Passkeys / FIDO2

* View and delete discoverable passkeys
* Create and change FIDO2 PINs
* Show PIN attempt state and PIN complexity requirements where available
* Enable persistent read-only credential management access where supported
* Check and enable Enterprise Attestation where supported
* Support custom icon packs for passkeys

#### Fingerprints / FIDO2 Bio

* Detect YubiKey Bio Series keys
* Enroll fingerprints
* Rename fingerprints
* Delete fingerprints
* Explain that FIDO2 resets remove fingerprints and passkeys

#### PIV / Certificates

* View PIV slots and certificate metadata
* Import certificates and certificate/private-key bundles
* Generate keys and CSRs
* Delete certificates and keys
* Move/delete keys where supported
* Manage retired key slots where supported
* Change PIV PIN, PUK, and management key
* Choose supported management key algorithms
* Configure “Protect with PIN”
* Unblock PIN with PUK where supported
* Show PIN/PUK retries remaining
* Reset PIV with clear destructive confirmation

#### Yubico OTP Slots

* Configure short-touch and long-touch OTP slots
* Configure Yubico OTP, static password, challenge-response, and OATH HOTP credentials
* Support required slot fields such as public ID, private ID, secret key, token ID, counter, OTP length, keyboard layout, append behavior, and touch requirement
* Generate valid random identifiers and secrets where supported
* Support OTP access codes where supported
* Swap slot configurations
* Delete slot configurations
* Support NFC OTP behavior settings where applicable

#### Device, Interfaces, and Settings

* Toggle Yubico OTP, PIV, OATH, OpenPGP, FIDO U2F, FIDO2, and YubiHSM Auth over USB and NFC where supported
* Reset individual FIDO2, OATH, and PIV applications where supported
* Put FIDO2, OATH, and PIV applications into FIPS approved mode where supported
* Switch between multiple connected YubiKeys
* Customize local YubiKey label and color
* Change app theme
* Load and remove icon packs
* Configure app language when localization exists
* Show or hide NFC smart card readers
* Reset application settings
* Support menu bar or system tray generation for pinned OATH accounts

### Won’t Have Initially

* Cloud sync
* Enterprise device fleet management
* Mobile apps
* Password manager functionality
* Automatic account rotation
* Remote wipe
* Secret extraction
* Full parity with every `ykman` feature
* Support for non-YubiKey security keys

## Information Architecture

```text
Keysmith
├── Overview
├── Passkeys
├── Fingerprints
├── Authenticator Codes
├── OTP Slots
├── Certificates
├── OpenPGP
├── Interfaces
├── PINs & Resets
├── Activity
└── Settings
```

Alternative task-first structure:

```text
Keysmith
├── Dashboard
├── Stored Credentials
│   ├── Passkeys
│   ├── Fingerprints
│   └── Authenticator Codes
├── Login Methods
│   ├── OTP Slots
│   ├── Certificates
│   └── OpenPGP
├── Device Settings
│   ├── Interfaces
│   ├── PINs
│   └── Resets
└── Advanced
```

Recommended MVP navigation:

```text
Keysmith
├── Overview
├── Passkeys
├── Fingerprints
├── Interfaces
├── PINs & Resets
├── Activity
└── Settings
```

Fingerprints, Authenticator Codes, OTP Slots, Certificates, OpenPGP, and advanced parity settings can exist as disabled/coming-soon routes or be hidden until implemented.

## Dashboard Concept

The dashboard should answer:

1. Which YubiKey is connected?
2. What is enabled?
3. What credentials are stored?
4. What needs attention?
5. What actions are available?

Example dashboard cards:

```text
Connected Device
YubiKey 5C NFC
Serial: 12345678
Firmware: 5.7.x

Enabled Interfaces
USB: FIDO2, OTP, OATH, PIV
NFC: FIDO2, OATH

Stored Items
Passkeys: 7 discoverable credentials
Authenticator Codes: 14 accounts
OTP Slots: 1 configured, 1 empty
PIV Certificates: 2 slots populated

Security State
FIDO2 PIN: Set
OATH Password: Not set
PIV Management Key: Customized / Default / Unknown
```

## Core Screens

### 1. No YubiKey Detected

Purpose:

* Give the user a clean starting point.
* Make the app feel polished before any device is connected.

Content:

```text
No YubiKey detected

Insert your YubiKey to begin.
Keysmith will detect it automatically.
```

Actions:

* Refresh
* Learn about supported YubiKeys
* Open Settings

### 2. Overview

Purpose:

* Show the user everything important about the connected YubiKey at a glance.

Sections:

* Device identity
* Enabled applications
* USB/NFC interface state
* Stored item counts
* Security state
* Quick actions

Example quick actions:

* View Passkeys
* Manage Interfaces
* Change FIDO2 PIN
* Reset FIDO2
* Refresh Device

### 3. Passkeys

Purpose:

* Let the user view and delete discoverable passkeys stored on the YubiKey.

States:

* Locked / PIN required
* Loading credentials
* Credentials found
* No credentials found
* Error reading credentials

Passkey table columns:

```text
Service
Account
Credential ID
Actions
```

Possible detail drawer:

* Relying party ID
* User handle/account label
* Credential ID
* Discoverable credential metadata
* FIDO2 PIN state
* Persistent read-only access state where supported
* Enterprise Attestation state where supported
* Delete action
* Equivalent command where possible

Empty state:

```text
No discoverable passkeys found on this YubiKey.

Some websites may still use this YubiKey with non-discoverable credentials that cannot be listed here.
```

### 4. Fingerprints

Purpose:

* Let YubiKey Bio users enroll, rename, and delete fingerprints.

States:

* Unsupported key
* FIDO2 PIN required
* No fingerprints enrolled
* Fingerprints enrolled
* Enrollment in progress

Actions:

* Set or change FIDO2 PIN
* Add fingerprint
* Rename fingerprint
* Delete fingerprint

### 5. Authenticator Codes

Purpose:

* Let the user generate and manage OATH TOTP/HOTP codes stored on the YubiKey.

Actions:

* Search, pin, rename, and delete accounts
* Add account manually, from QR code, or from Google Authenticator transfer QR
* Configure OTP type, algorithm, period, digit length, counter, and touch requirement
* Calculate touch-required codes
* Copy code
* Manage OATH password
* Load custom icon packs

### 6. OTP Slots

Purpose:

* Let the user configure the short-touch and long-touch Yubico OTP application slots.

Actions:

* Configure Yubico OTP, static password, challenge-response, or OATH HOTP
* Swap slots
* Delete slot configuration
* Configure access codes, keyboard layout, append behavior, and NFC behavior where applicable

### 7. Certificates

Purpose:

* Let the user inspect and manage PIV keys and certificates.

Actions:

* Import certificate or certificate/private-key bundle
* Generate key or CSR
* Delete certificate or key
* Move keys where supported
* Change PIN, PUK, and management key
* Configure management key algorithm and Protect with PIN
* Unblock PIN and show retry counts where supported

### 8. Interfaces

Purpose:

* Let the user see and change which YubiKey applications are enabled over USB and NFC.

Layout:

```text
USB
[ ] OTP
[ ] FIDO U2F
[ ] FIDO2
[ ] OATH
[ ] PIV
[ ] OpenPGP
[ ] YubiHSM Auth

NFC
[ ] OTP
[ ] FIDO U2F
[ ] FIDO2
[ ] OATH
[ ] PIV
[ ] OpenPGP
[ ] YubiHSM Auth
```

Risky confirmation example:

```text
Disable FIDO2 over USB?

This may prevent this YubiKey from working as a passkey/security key over USB until you re-enable it.

Cancel / Disable FIDO2
```

### 9. PINs & Resets

Purpose:

* Centralize sensitive YubiKey operations.

MVP functions:

* Change FIDO2 PIN
* Reset FIDO2

Future functions:

* Change PIV PIN
* Change PIV PUK
* Unblock PIV PIN
* Show PIV retry counts
* Change PIV management key
* Change OATH password
* Remember or forget OATH password
* Reset OATH
* Reset PIV
* Reset OpenPGP
* Manage FIPS approved mode where supported

Destructive confirmation example:

```text
Reset FIDO2?

This will delete discoverable passkeys stored on this YubiKey and reset the FIDO2 PIN.

Type RESET FIDO2 to continue.
```

### 10. Activity

Purpose:

* Provide local transparency into what the app has done.

Examples:

* YubiKey detected
* Device info refreshed
* FIDO2 credentials listed
* Enterprise Attestation state checked
* Fingerprint enrolled
* OATH code copied
* OTP slot updated
* PIV certificate imported
* Interface settings updated
* Credential deleted
* FIDO2 PIN changed
* FIDO2 reset performed

Rules:

* Never log PINs.
* Never log OATH secrets.
* Never log private key material.
* Keep logs local only.
* Allow clearing activity.

### 11. Settings

Purpose:

* Configure app-level preferences.

Settings:

* Theme: system/light/dark
* Advanced mode
* Device nicknames
* Device label and color
* Custom icon packs
* App language/localization
* NFC smart card reader visibility
* Menu bar or system tray OATH behavior
* Check for updates
* Privacy/network behavior
* Diagnostic logs
* Reset application settings
* About Keysmith
* Independent/unofficial disclaimer

## UX Ideas

### Command Palette

A command palette would make the app feel modern and fast.

Examples:

* “View passkeys”
* “Change FIDO2 PIN”
* “Disable NFC”
* “Reset FIDO2”
* “Reset OATH”
* “Copy code for GitHub”
* “Show device info”
* “Open advanced logs”

### Device Switcher

For users with multiple YubiKeys:

```text
Primary YubiKey
Backup YubiKey
Work YubiKey
```

Allow users to nickname YubiKeys locally.

### Backup Key Comparison

A compelling future feature:

```text
Compare Primary vs Backup

Passkeys
GitHub: present on both
Google: present on primary only
OpenAI: present on both

OATH
Stripe: primary only
Discord: both

Interfaces
Primary: NFC enabled
Backup: NFC disabled
```

This may be technically limited because not every credential type is enumerable, but even partial comparison is valuable.

### Advanced Mode

Default UI should be clean. Advanced mode reveals:

* Raw YubiKey application names
* Equivalent `ykman` commands
* Firmware capability flags
* Debug logs
* Additional technical metadata

### Command Preview

Before applying a configuration:

```text
Equivalent command:

ykman fido access change-pin
```

This makes the app feel transparent and trustworthy.

## Visual Direction

Desired feel:

* Premium developer tool
* Minimal but not empty
* Dark mode first, excellent light mode
* Calm security aesthetic, not hacker cliché
* Similar polish level to Linear, Raycast, 1Password, Arc, TablePlus, and Vercel dashboard

### Selected Accent Direction: Contact Pad Gold

The selected visual direction uses **Contact Pad Gold** as the primary accent color.

```text
Contact Pad Gold: #D6A23A
Accent text on filled gold: #0A0B0D
Dark canvas: #0A0B0D
Dark elevated surface: #16181C
Primary text on dark: #FFFFFF
Muted text on dark: #A8ACB3
```

This was chosen after comparing three Paper design rows:

* Original blue
* YubiKey green: `#84BD00`
* Contact Pad Gold: `#D6A23A`

Contact Pad Gold should be the default accent for the product because it feels specific to the physical YubiKey object without making the interface look too loud. It references the metal contact pads on a YubiKey, reads as premium on the dark UI, and feels more hardware/security-oriented than generic fintech blue.

Use Contact Pad Gold for:

* Primary action buttons
* Active toggles
* Selected segmented controls
* Progress indicators
* App/logo mark accents
* Small product-UI emphasis moments

Use dark text (`#0A0B0D`) on filled gold buttons, badges, toggles, and large accent cards for contrast.

Use Contact Pad Gold sparingly on large panels. It works well for emphasis cards, but the product should still mostly read as a restrained dark interface with gold as the hardware accent, not as a gold-themed dashboard.

Do not use gold for warnings or destructive states. Keep:

* Green for semantic success/healthy/running/present text
* Red for destructive or dangerous text
* Neutral dark surfaces for secondary buttons and most cards

YubiKey green remains useful as a semantic or secondary exploration color, but it should not be the default brand/action accent for the MVP.

### Overview 3D Hardware Viewport

The Overview page should eventually include an interactive 3D YubiKey viewport instead of a flat decorative device illustration.

Design intent:

* Show the inserted YubiKey as a glowing 3D hardware object.
* Let users orbit, pan, and inspect the model.
* Render different physical models based on the inserted product or detected form factor.
* Use Contact Pad Gold as the physical glow source from the contact pads, not as generic decoration.
* Use subtle animation states to communicate device status:
  * Inserted: model rotates into view, contact pads glow, active transports pulse.
  * Requires touch: gold ring tightens around the key and the touch target breathes slowly.
  * Locked: model remains visible but contact glow is dimmed.
  * Removed: model dissolves to a dark silhouette while diagnostics remain visible.
* Keep the viewport useful and calm. It should feel like an instrument-panel hardware view, not a flashy game scene.

Paper now includes an exploratory artboard named **02 Overview - 3D YubiKey Stage** showing this direction.

#### 3D Model Asset Strategy

Yubico does not appear to provide official public 3D model files for every YubiKey product. Community CAD/STL files exist, but they vary in accuracy, license quality, and whether they model the actual key or only a case, sleeve, cap, holder, or mount.

Useful discovered leads:

* **YubiKey 5C / USB-C body:** Printables/STLFinder list a `yubico YubiKey 5C model` with references to STP and FreeCAD files.
* **YubiKey 5C NFC:** Marathon OS lists a free STEP model with published dimensions around `21.10 mm x 6.90 mm x 54.00 mm`, but notes that the file may not be fully production accurate.
* **YubiKey 5 NFC / USB-A NFC body:** STLFinder references a GrabCAD `Yubikey 5 NFC` model.
* **Nano models:** Available files are mostly brackets, covers, keychain attachments, or removal tools rather than clean standalone keys.
* **5Ci:** Available files are mostly sleeves/cases, not a strong standalone device model.
* **Security Key NFC / Security Key C NFC:** Available files are mostly TPU holders or cases. These should be treated as dimensional references only.
* **Bio / C Bio:** Available files are mostly protective cases. The Bio form factor should likely be modeled directly from official dimensions and product imagery.

Recommended approach:

1. Treat community CAD/STL files as reference material only unless the license is clearly compatible with the app.
2. Build a first-party parametric GLB model set for Keysmith so visual quality, materials, and licensing are consistent.
3. Use official Yubico dimensions and product photos to drive proportions wherever possible.
4. Convert any approved CAD reference files through Blender or FreeCAD, then simplify and re-materialize them for Three.js.
5. Keep all app-facing assets as optimized `.glb` files with named material regions for:
   * Black reinforced-plastic body
   * Contact pad gold
   * USB-A or USB-C connector metal
   * Touch sensor area
   * Fingerprint sensor, where applicable
   * NFC glow ring or field visualization, where applicable

Model variants to create:

* Base USB-A NFC body: covers YubiKey 5 NFC, 5 NFC FIPS, 5 NFC CSPN, Enhanced PIN USB-A, Security Key NFC, and other same-shell variants.
* Base USB-C NFC body: covers YubiKey 5C NFC, 5C NFC FIPS, 5C NFC CSPN, Enhanced PIN USB-C, Security Key C NFC, and other same-shell variants.
* USB-C non-NFC body: YubiKey 5C.
* USB-A Nano: YubiKey 5 Nano.
* USB-C Nano: YubiKey 5C Nano.
* Dual connector body: YubiKey 5Ci.
* Bio USB-A body: YubiKey Bio and Bio Multi-protocol USB-A.
* Bio USB-C body: YubiKey C Bio and C Bio Multi-protocol.

Implementation notes:

* Use Three.js for the runtime viewport.
* Use `OrbitControls` with constrained rotation, disabled excessive zoom, and a reset-view control.
* Select the model from `ykman info` / device metadata when possible; otherwise fall back to the closest connector and NFC-capability shape.
* Do not block MVP functionality on perfect physical accuracy. A polished parametric model that clearly distinguishes connector, NFC, Nano, 5Ci, and Bio shapes is better than inconsistent community meshes.
* Keep model files small enough for instant startup and cache them locally with the app bundle.

Possible UI style:

* Left sidebar
* Device status top bar
* Main content cards
* Detail drawers
* Command palette
* Inline confirmations
* Toasts for successful operations
* Local activity log

Avoid:

* Dense settings panels
* Security jargon overload
* Wizard-only flows
* Clunky native-looking controls
* Alert fatigue
* Too many tabs

## Confirmed Technical Direction

The MVP will use **Electron + React directly**, rather than embedding Next.js inside Electron.

The app will be built as a local-first desktop application where Electron owns the privileged system/device layer and React owns the user interface.

## Chosen Stack

```text
Electron
Vite
React
TypeScript
TanStack Router
TanStack Query
shadcn/ui
Tailwind CSS
pnpm
```

## Package Manager

The project will use **pnpm** as the package manager.

Reasons:

* Fast installs
* Efficient disk usage
* Strong monorepo support
* Good fit for a modern TypeScript/Electron project
* Cleaner dependency management than npm for larger desktop apps

## Frontend Architecture

The renderer will be a standard React app built with Vite.

Responsibilities:

* App shell
* Routing
* Dashboard UI
* Passkeys UI
* Authenticator codes UI
* OTP slots UI
* Interfaces UI
* PINs and resets UI
* Settings UI
* Command palette
* Local app state

The renderer should not directly access Node APIs, the filesystem, shell commands, or YubiKey operations.

## Routing

The app will use **TanStack Router** for client-side routing.

Initial route structure:

```text
/
├── overview
├── passkeys
├── authenticator-codes
├── otp-slots
├── certificates
├── openpgp
├── interfaces
├── pins-and-resets
├── activity
└── settings
```

Suggested file structure:

```text
src/renderer/routes
├── __root.tsx
├── overview.tsx
├── passkeys.tsx
├── authenticator-codes.tsx
├── otp-slots.tsx
├── certificates.tsx
├── openpgp.tsx
├── interfaces.tsx
├── pins-and-resets.tsx
├── activity.tsx
└── settings.tsx
```

## Data Fetching and Server State

The app will use **TanStack Query** to manage async device state and YubiKey operations.

TanStack Query will be used for:

* Listing connected YubiKeys
* Loading device overview data
* Loading resident passkeys
* Loading OATH accounts
* Loading OTP slot state
* Loading interface state
* Refreshing device state after mutations
* Handling loading/error states
* Retrying safe read operations
* Invalidating stale data after write operations

Example query model:

```text
Query: connectedDevices
Query: deviceOverview(serial)
Query: fidoCredentials(serial)
Query: oathAccounts(serial)
Query: interfaceState(serial)
Query: otpSlots(serial)

Mutation: deleteFidoCredential
Mutation: resetFido2
Mutation: addOathAccount
Mutation: deleteOathAccount
Mutation: updateInterfaces
Mutation: changeFidoPin
```

## Electron Process Architecture

```text
Electron Main Process
  ├── App lifecycle
  ├── Window creation
  ├── Native menus
  ├── Secure IPC handlers
  ├── ykman/native wrapper calls
  ├── Child process execution
  └── Local app config storage

Preload Script
  ├── Exposes safe window.keysmith API
  ├── Uses contextBridge
  └── Prevents direct Node access from renderer

React Renderer
  ├── UI
  ├── TanStack Router
  ├── TanStack Query
  ├── shadcn/ui components
  └── Calls window.keysmith APIs
```

## IPC Boundary

The renderer should call a narrow, typed API exposed through the preload script.

Example API shape:

```ts
window.keysmith = {
  devices: {
    list: () => Promise<YubiKeyDevice[]>
    getOverview: (serial: string) => Promise<DeviceOverview>
  },

  fido: {
    listCredentials: (serial: string) => Promise<FidoCredential[]>
    deleteCredential: (input: DeleteFidoCredentialInput) => Promise<void>
    changePin: (input: ChangeFidoPinInput) => Promise<void>
    reset: (serial: string) => Promise<void>
  },

  oath: {
    listAccounts: (serial: string) => Promise<OathAccount[]>
    getCode: (input: GetOathCodeInput) => Promise<OathCode>
    addAccount: (input: AddOathAccountInput) => Promise<void>
    deleteAccount: (input: DeleteOathAccountInput) => Promise<void>
  },

  interfaces: {
    getState: (serial: string) => Promise<InterfaceState>
    updateState: (input: UpdateInterfaceStateInput) => Promise<void>
  },

  otp: {
    getSlots: (serial: string) => Promise<OtpSlotState[]>
    clearSlot: (input: ClearOtpSlotInput) => Promise<void>
  }
}
```

## Security Model

The Electron app should follow a strict separation between UI and privileged operations.

Requirements:

* `contextIsolation: true`
* `nodeIntegration: false`
* `sandbox: true` where feasible
* All YubiKey operations happen in the main process
* Renderer communicates only through typed IPC
* No arbitrary shell command execution from renderer
* No secrets stored in renderer state longer than necessary
* PINs should never be logged
* Sensitive mutation inputs should be cleared immediately after use
* No telemetry by default
* No network calls required for core app usage

## Recommended Project Structure

```text
keysmith/
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── electron.vite.config.ts
├── tsconfig.json
├── src/
│   ├── main/
│   │   ├── index.ts
│   │   ├── windows/
│   │   │   └── main-window.ts
│   │   ├── ipc/
│   │   │   ├── index.ts
│   │   │   ├── devices.ipc.ts
│   │   │   ├── fido.ipc.ts
│   │   │   ├── oath.ipc.ts
│   │   │   ├── interfaces.ipc.ts
│   │   │   └── otp.ipc.ts
│   │   ├── yubikey/
│   │   │   ├── ykman.ts
│   │   │   ├── devices.ts
│   │   │   ├── fido.ts
│   │   │   ├── oath.ts
│   │   │   ├── interfaces.ts
│   │   │   └── otp.ts
│   │   └── config/
│   │       └── store.ts
│   │
│   ├── preload/
│   │   ├── index.ts
│   │   └── keysmith-api.ts
│   │
│   └── renderer/
│       ├── main.tsx
│       ├── router.tsx
│       ├── routes/
│       ├── components/
│       │   ├── ui/
│       │   ├── layout/
│       │   └── command-palette/
│       ├── features/
│       │   ├── overview/
│       │   ├── passkeys/
│       │   ├── authenticator-codes/
│       │   ├── otp-slots/
│       │   ├── interfaces/
│       │   ├── pins-and-resets/
│       │   └── settings/
│       ├── lib/
│       │   ├── query-client.ts
│       │   └── utils.ts
│       └── styles/
│           └── globals.css
└── resources/
```

## Recommended Build Tooling

Use **electron-vite** or a similar Electron + Vite setup.

The app should support:

* Fast local dev server
* HMR for renderer development
* TypeScript across main/preload/renderer
* Separate builds for main, preload, and renderer
* Production packaging later through Electron Builder or Electron Forge

## UI Component System

Use **shadcn/ui** as the base component system.

Reasons:

* High-quality primitives
* Easy to customize
* Good fit for a premium developer-tool aesthetic
* Works naturally with Tailwind
* Avoids heavy black-box component libraries

Core components needed early:

* Sidebar
* Button
* Card
* Dialog
* Alert Dialog
* Input
* Badge
* Tabs
* Dropdown Menu
* Command
* Tooltip
* Toast/Sonner
* Table
* Sheet/Drawer
* Skeleton
* Switch

## State Management

Use:

```text
TanStack Query → async device/server state
React local state → ephemeral UI state
Optional Zustand → global UI preferences only
```

Avoid putting YubiKey data into a large global client store unless needed.

Good candidates for local/global UI state:

* Selected YubiKey serial
* Sidebar collapsed state
* Theme
* Command palette open/closed
* Advanced mode enabled
* Locally saved YubiKey nicknames

## Trust & Security Requirements

Because this app manages YubiKeys, trust is a core product requirement.

### Requirements

* Open source
* No telemetry by default
* No network access by default
* No cloud account required
* Clear privacy policy
* Signed desktop releases
* macOS notarization
* Windows code signing
* Linux packages where possible
* Never store PINs
* Never log secrets
* Never transmit device information unless user explicitly opts in
* Local-only nicknames/settings
* Clear build instructions
* Clear dependency list
* Security disclosure policy
* Clear independent/unofficial product disclaimer

### Nice to Have

* Reproducible builds
* Public roadmap
* External security review
* Sandboxed architecture
* Permission audit
* Network access disabled at app level where possible

## Technical Architecture

### Yubico SDK and Tooling Strategy

Yubico provides SDKs and open-source libraries, but it does not provide a first-party Node/Electron SDK. Keysmith should avoid putting privileged YubiKey access in the renderer process. All device communication should happen in the Electron main process or in a trusted helper process.

#### Available Yubico SDKs and Libraries

##### `ykman` / YubiKey Manager

`ykman` is the best MVP integration surface.

Use it for:

* Device discovery and device info
* USB/NFC application configuration
* FIDO2/passkeys/PIN/reset/fingerprints/Enterprise Attestation where exposed
* OATH accounts, codes, password management, import, rename, delete, and reset
* OTP slots
* PIV keys, certificates, PIN/PUK/management key, and reset
* OpenPGP management
* YubiHSM Auth management

Implementation guidance:

* Spawn `ykman` from the Electron main process.
* Use argument arrays, not shell strings.
* Prefer structured output where available.
* Parse CLI output in a narrow adapter layer only.
* Never pass PINs, passwords, management keys, OATH secrets, or private key material through shell interpolation.
* Redact all sensitive arguments and outputs before logging.
* Detect whether `ykman` is bundled with the app or installed externally.
* Expose typed app-level operations over the preload bridge, not raw command execution.

##### Python `yubikey-manager` / `yubikit`

The `yubikey-manager` project includes Python library APIs used by `ykman`.

Use it when:

* CLI parsing becomes brittle.
* A workflow needs better structured results.
* The app needs tighter control over prompts, sessions, or multi-step operations.
* The implementation should mirror `ykman` behavior without shelling out for every action.

Recommended shape:

```text
Electron main process
        ↓
local helper process over stdio/IPC
        ↓
Python yubikey-manager / yubikit
        ↓
YubiKey
```

This can replace fragile CLI flows while keeping the React/Electron app architecture intact.

##### .NET YubiKey SDK

Yubico provides an official desktop SDK through the `Yubico.YubiKey` NuGet package.

Use it when:

* A packaged native helper is preferable to Python.
* Stronger typed APIs are worth the additional runtime/build complexity.
* The app needs direct desktop SDK access for OATH, PIV, OTP, FIDO2, or device-management workflows.

Recommended shape:

```text
Electron main process
        ↓
local helper process over stdio/IPC
        ↓
.NET Yubico.YubiKey SDK
        ↓
YubiKey
```

##### `libfido2`

`libfido2` is useful for FIDO2-specific features, but it is not a full YubiKey management surface.

Use it for:

* Lower-level FIDO2/passkey operations if `ykman` or a helper process is insufficient
* Future native integration work around FIDO2

Do not rely on it for OATH, OTP slots, PIV, OpenPGP, interfaces, or full parity.

##### `yubico-piv-tool` / `libykpiv`

Use this as a PIV-specific fallback or reference for advanced PIV workflows.

Good candidates:

* PIV key generation/import
* Certificate import/export
* PIV attestation
* PKCS#11-related workflows
* Edge cases not cleanly covered by `ykman`

##### YubiKit Swift and YubiKit Android

These are useful for native mobile or platform-specific apps, not as the primary Electron integration path.

Use them only if Keysmith later grows native iOS, macOS Swift, or Android clients.

##### Yubico Authenticator Source

Yubico Authenticator is open source and should be used as a reference implementation for:

* Feature parity behavior
* Edge cases by YubiKey model, firmware, platform, and transport
* OATH UX details
* PIV and OTP workflows
* Device labels, colors, settings, and localization behavior

Do not fork it for the MVP unless the product direction changes.

#### Recommended Integration Roadmap

##### Stage 1: CLI-first MVP

Use `ykman` through an Electron main-process adapter.

Benefits:

* Fastest route to broad YubiKey functionality
* Easiest way to preview equivalent commands
* Strong alignment with official Yubico behavior
* Avoids prematurely building native bindings

Risks:

* CLI parsing can be brittle
* Packaging and dependency detection need care
* Some sensitive flows are awkward through command execution
* Multi-step operations may need careful prompt/session handling

##### Stage 2: Typed Tool Adapter

Create a stable internal interface that hides whether a feature is backed by `ykman`, Python, .NET, or a native library.

Example:

```text
DeviceService
PasskeyService
OathService
OtpSlotService
PivService
InterfaceService
FingerprintService
```

Each service should return typed data structures to React through the preload bridge.

##### Stage 3: Helper Process for Fragile Flows

Move high-friction workflows from direct CLI calls into a helper process using Python `yubikey-manager` / `yubikit` or the .NET YubiKey SDK.

Good migration candidates:

* OATH account import and password workflows
* Long-running fingerprint enrollment
* PIV key/certificate workflows
* FIDO2 persistent read-only access
* Feature and firmware capability detection
* Operations that need structured errors

##### Stage 4: Native/Library Integrations Where Worth It

Only add direct native integrations when they clearly improve reliability, packaging, speed, or UX.

Good candidates:

* `libfido2` for focused FIDO2 work
* `libykpiv` or `yubico-piv-tool` for advanced PIV
* Platform-specific helpers for NFC, smart card readers, or system tray behavior

#### Packaging Decision

The MVP must decide whether `ykman` is:

* bundled with Keysmith,
* installed as a managed dependency during setup, or
* required as an external dependency detected at runtime.

Recommended default:

* Bundle or vendor a known compatible `ykman` runtime for production builds when licensing and packaging permit.
* During development, allow using the system `ykman`.
* Always show clear diagnostics when `ykman`, PC/SC, HID permissions, or smart card services are unavailable.

#### Security Rules for Tool Execution

* All tool execution happens in the Electron main process or a helper process.
* The renderer never receives a generic “run command” API.
* Use allowlisted operations, not arbitrary command passthrough.
* Use argument arrays, not shell strings.
* Never log PINs, passwords, OATH secrets, management keys, private keys, or raw APDU traffic by default.
* Redact command previews when arguments contain secrets.
* Prefer temporary files or secure stdin for private key/certificate material when unavoidable.
* Clean up temporary files immediately after use.
* Keep dependency versions visible in diagnostics.

### Technical Architecture Options Considered

#### Option A: Electron + Vite + React + `ykman` CLI

This is the selected MVP architecture.

```text
React / TypeScript UI
        ↓
Electron preload bridge
        ↓
Electron main process
        ↓
Local ykman CLI calls
        ↓
YubiKey
```

Pros:

* Fast to build
* Great desktop UX
* Easy to use React and shadcn/ui
* Easy to show command previews
* Can reuse official CLI behavior
* Good fit for local YubiKey interaction

Cons:

* Requires bundling or detecting `ykman`
* CLI parsing can be brittle
* Cross-platform device permission issues
* Some flows may be awkward through CLI

#### Option B: Electron + Native Rust/Node Integrations

Potential long-term architecture.

Pros:

* Cleaner app distribution
* Better type safety if done in Rust
* Better integration
* No Python runtime issues

Cons:

* More implementation complexity
* May require lower-level protocol handling
* Harder to reach parity with `ykman`

#### Option C: Embedded Next.js Inside Electron

Rejected for MVP.

Pros:

* Useful if sharing a desktop app and web app
* Familiar file routing
* Access to Next ecosystem

Cons:

* Adds unnecessary complexity
* Local Next server is overkill
* SSR/RSC/API routes are not needed
* More moving parts for a security-sensitive desktop app

#### Option D: Fork Yubico Authenticator

Rejected for MVP.

Pros:

* Existing YubiKey integrations
* Official open-source base
* Faster feature parity

Cons:

* Flutter may constrain desired UX
* Harder to create a truly distinct product
* Upstream complexity
* Might feel like reskinning rather than rethinking

## Recommended Technical Path

Start with:

```text
Electron + Vite + React + TypeScript + TanStack Router + TanStack Query + shadcn/ui + Tailwind + pnpm
```

Use a main-process wrapper around `ykman` CLI for the MVP.

Build the wrapper as a typed tool adapter from day one so individual workflows can later move from `ykman` CLI calls to Python `yubikey-manager` / `yubikit`, the .NET YubiKey SDK, `libfido2`, or `libykpiv` without changing the React UI contract.

Later, replace fragile CLI interactions with helper-process or direct library/native integrations where needed.

## MVP Epics

## Epic 1: App Foundation

### Goal

Create a polished, secure Electron app shell with routing, layout, and placeholder screens.

### Requirements

* Electron + Vite + React + TypeScript
* pnpm setup
* shadcn/ui + Tailwind
* TanStack Router
* TanStack Query
* Secure preload bridge
* `window.keysmith` API placeholder
* Sidebar navigation
* Top device status bar
* Light/dark mode
* Empty state for no YubiKey detected

### Acceptance Criteria

* App launches locally.
* App has working navigation.
* App has a premium-looking shell.
* Renderer has no direct Node access.
* Preload exposes only typed Keysmith APIs.
* No YubiKey functionality required yet.

## Epic 2: YubiKey Detection

### Goal

Detect connected YubiKeys and show basic device information.

### Requirements

* Detect connected YubiKey through `ykman`
* Show device model
* Show serial number
* Show firmware version
* Show form factor if available
* Show supported applications
* Show enabled USB/NFC applications
* Show disconnected/connected state
* Add manual refresh button

### Dashboard Information

```text
Device
- Model
- Serial
- Firmware
- Connection type
- Form factor

Applications
- FIDO2
- U2F
- OATH
- OTP
- PIV
- OpenPGP
- YubiHSM Auth

Interfaces
- USB
- NFC
```

### Acceptance Criteria

* Plugging in a YubiKey updates the UI.
* Removing the YubiKey shows a clean empty/disconnected state.
* Refresh reloads device state.
* Errors are shown in human-readable language.

## Epic 3: Passkey Management

### Goal

Allow users to view and delete discoverable FIDO2 credentials stored on their YubiKey.

### Requirements

* Prompt for FIDO2 PIN when needed
* List resident/discoverable credentials
* Group credentials by relying party
* Show account/user label where available
* Search credentials
* Delete credential
* Refresh after deletion
* Show command preview where possible
* Explain that non-discoverable credentials may not appear

### Acceptance Criteria

* User can unlock FIDO2 credential management with PIN.
* User can see stored discoverable credentials.
* User can search credentials.
* User can delete a selected credential.
* UI refreshes after deletion.
* PIN is never logged or persisted.

## Epic 4: Interface Management

### Goal

Allow users to view and toggle YubiKey application interfaces over USB and NFC.

### Requirements

* Show enabled applications for USB
* Show enabled applications for NFC
* Allow toggling supported applications
* Confirm risky changes
* Prevent users from accidentally disabling access they may need
* Refresh dashboard after changes

### Acceptance Criteria

* User can see current interface state.
* User can update interface state.
* Dangerous changes require confirmation.
* Dashboard updates after successful mutation.

## Epic 5: FIDO2 PIN and Reset

### Goal

Create safe flows for changing the FIDO2 PIN and resetting FIDO2.

### Requirements

* Change FIDO2 PIN
* Reset FIDO2
* Require explicit confirmation before reset
* Show clear consequences of reset
* Never persist PINs
* Never log PINs

### Acceptance Criteria

* User can change FIDO2 PIN through the app.
* User cannot accidentally reset FIDO2.
* Reset flow requires explicit confirmation phrase.
* App refreshes device/passkey state after reset.

## Epic 6: OATH / Authenticator Codes

### Goal

Add authenticator-code management after the initial dashboard/passkey wedge, then grow it to Yubico Authenticator parity.

### Requirements

* List OATH accounts
* Display TOTP and HOTP codes
* Search accounts
* Copy codes
* Add account manually
* Add account by scanning a QR code
* Import Google Authenticator transfer QR codes
* Configure issuer, account name, OTP type, algorithm, period, digit length, counter, and touch requirement where applicable
* Calculate touch-required OATH codes
* Rename accounts
* Pin accounts
* Delete account
* Set, change, remove, remember, and forget OATH application passwords
* Load custom icon packs for accounts

### Acceptance Criteria

* User can view OATH accounts.
* User can copy TOTP and HOTP codes.
* User can add, rename, pin, and delete accounts.
* User can manage the OATH application password safely.
* OATH secrets are never logged.

## Epic 7: Yubico Authenticator Parity

### Goal

Close the remaining feature gaps with Yubico Authenticator while keeping Keysmith’s UI calmer and more power-user friendly.

### Requirements

* Add YubiKey Bio fingerprint enrollment, rename, and delete flows
* Add FIDO2 Enterprise Attestation status and enablement where supported
* Add persistent FIDO2 credential management read-only access where supported
* Add PIV private key and certificate import workflows
* Add PIV PIN unblock, retry display, management key algorithm, and “Protect with PIN” flows
* Add OTP slot setup for Yubico OTP, static password, challenge-response, and OATH HOTP
* Add OTP slot swap, delete, access-code, keyboard layout, append behavior, and NFC behavior settings where applicable
* Add FIPS approved mode flows for FIDO2, OATH, and PIV where supported
* Add app language, NFC reader visibility, icon pack, label/color, and menu bar/system tray OATH settings

### Acceptance Criteria

* Every Yubico Authenticator desktop feature has an explicit supported, unsupported, or deferred status.
* Platform- and model-specific limitations are shown in the UI before the user attempts an unavailable action.
* Feature parity work does not require cloud accounts or telemetry.

## Epic 8: Polish and Trust

### Goal

Make the app feel premium and trustworthy enough for people to use with real YubiKeys.

### Requirements

* Command palette
* Activity log
* Device nicknames
* Better empty states
* Better error states
* About page
* Independent/unofficial disclaimer
* No telemetry by default
* Signed releases later

### Acceptance Criteria

* App feels like a polished developer tool.
* User can understand what changed after each operation.
* The app clearly communicates that it is independent and local-first.

## MVP User Flow

### First Launch

1. App opens.
2. Empty state says: “Insert a YubiKey to begin.”
3. User inserts YubiKey.
4. App detects device.
5. Dashboard appears.

### Viewing Passkeys

1. User clicks “Passkeys.”
2. App asks for FIDO2 PIN if required.
3. User enters PIN.
4. App lists resident credentials.
5. User can search, inspect, or delete.

### Viewing Authenticator Codes

1. User clicks “Authenticator Codes.”
2. App lists OATH accounts.
3. Codes refresh automatically.
4. User can copy code, search, add, or delete.

### Changing Interfaces

1. User clicks “Interfaces.”
2. User toggles NFC FIDO2 off.
3. App previews change.
4. User confirms.
5. App applies change and updates state.

### Resetting FIDO2

1. User clicks “PINs & Resets.”
2. User selects “Reset FIDO2.”
3. App shows destructive warning.
4. User types confirmation phrase.
5. App performs reset.

## MVP Technical Plan

### Phase 1: Electron Shell

Goal: create the app foundation.

Tasks:

* Set up Electron + Vite + React + TypeScript
* Configure pnpm
* Add shadcn/ui and Tailwind
* Add TanStack Router
* Add TanStack Query
* Create app shell with sidebar and routes
* Add secure preload bridge
* Add placeholder `window.keysmith` API

### Phase 2: Device Detection

Goal: prove the app can detect a connected YubiKey and present a beautiful dashboard.

Tasks:

* Implement main-process wrapper around `ykman`
* Create typed tool adapter services for device, passkeys, OATH, OTP slots, PIV, interfaces, and fingerprints
* Decide whether development builds use system `ykman` while production builds bundle or vendor a known compatible runtime
* Add diagnostics for missing `ykman`, PC/SC, HID permissions, smart card services, and unsupported transports
* Detect connected YubiKeys
* Return model, serial, firmware, and capabilities
* Display device overview in the dashboard
* Add the Overview 3D hardware viewport foundation with a first-party parametric GLB model strategy
* Add loading/error states through TanStack Query
* Add manual refresh

### Phase 3: Passkeys

Goal: make the first genuinely useful workflow.

Tasks:

* Add FIDO2 credential listing
* Add PIN prompt flow
* Add credential search
* Add delete credential mutation
* Invalidate credential query after deletion
* Add reset FIDO2 flow with confirmation
* Add command preview

### Phase 4: Interfaces

Goal: add the second core YubiKey management workflow.

Tasks:

* Read USB/NFC app state
* Add interface toggles
* Add confirmation flow for risky changes
* Invalidate overview and interface queries after updates

### Phase 5: PINs and Resets

Goal: make sensitive operations safer than official tooling.

Tasks:

* Implement FIDO2 PIN change
* Implement FIDO2 reset
* Add explicit confirmation phrase
* Add strong warnings
* Add activity log entries without logging sensitive data

### Phase 6: OATH

Goal: compete with authenticator app basics and provide a path to full OATH parity.

Tasks:

* List OATH accounts
* Display TOTP and HOTP codes
* Add search
* Add manual account creation
* Add QR-code account creation
* Add Google Authenticator transfer QR import
* Add issuer/account/type/algorithm/period/digit/counter/touch configuration
* Add touch-required calculation flow
* Add rename, pin, and delete mutations
* Add OATH password set/change/remove/remember/forget flows
* Add custom icon pack support

### Phase 7: Remaining Authenticator Parity

Goal: close the remaining Yubico Authenticator feature gaps.

Tasks:

* Add YubiKey Bio fingerprint enrollment, rename, and delete
* Add FIDO2 Enterprise Attestation and persistent read-only access support
* Add PIV key/certificate import, delete, move, PIN unblock, retry display, management key algorithm, and Protect with PIN support
* Add OTP slot configuration for Yubico OTP, static password, challenge-response, and OATH HOTP
* Add OTP slot swap/delete/access-code/keyboard-layout/append/NFC behavior support where applicable
* Add FIPS approved mode support for FIDO2, OATH, and PIV where applicable
* Add local key label/color, app language, NFC reader visibility, icon pack, and menu bar/system tray settings

### Phase 8: Polish

Goal: make it feel like a premium product.

Tasks:

* Command palette
* Device nicknames
* Activity log
* Backup-key comparison
* Better empty/error states
* Signed releases
* Public website

## Success Metrics

Since this could start as an open-source developer tool, early success metrics should be practical.

### Adoption

* GitHub stars
* Downloads
* Repeat launches
* Issues/discussions from real users
* Mentions on Hacker News, Reddit, X, security/dev communities

### Product Quality

* Time to find passkeys
* Time to change PIN
* Time to disable interface
* Number of confusing screens
* Number of failed operations
* User-reported trust/confidence

### Trust

* Users willing to run the app with their real YubiKey
* Community review of source code
* No reports of unsafe behavior
* Clean security posture

## Competitive Landscape

### Official Yubico Authenticator

Strengths:

* Official
* Trusted
* Actively supported
* Cross-platform
* Handles OATH and other key features

Weaknesses:

* Navigation can be confusing
* Not designed like a premium developer tool
* May not expose workflows in the clearest way
* Not optimized around multi-key management or power-user inspection

### YubiKey Manager GUI

Strengths:

* Official historical tool
* Covered configuration tasks

Weaknesses:

* Deprecated / no longer the future
* Older UI
* Not modern

### `ykman` CLI

Strengths:

* Powerful
* Scriptable
* Official
* Great for advanced users

Weaknesses:

* CLI-first
* Not visually discoverable
* Easy to forget commands
* Not ideal for casual inspection

### Browser / OS Passkey Managers

Strengths:

* Built into existing user flows
* Good for account-level passkey management

Weaknesses:

* Not YubiKey-specific
* Fragmented
* Does not manage all YubiKey applications

## Differentiation

Keysmith for YubiKey wins on:

1. Visual polish
2. Clear navigation
3. Unified YubiKey overview
4. Fast workflows
5. Multi-key management
6. Command palette
7. Local-first trust
8. Power-user affordances
9. Better destructive-action UX
10. Better backup-key comparison
11. Clearer YubiKey-specific positioning than generic security-key tools

## Open Questions

### Product

* Is this primarily for developers or broader power users?
* Should the product stay YubiKey-only long-term?
* Is the core wedge passkey management, authenticator codes, or whole-device overview?
* Should the initial release be positioned as “YubiKey-focused” or “YubiKey-only”?
* Should the app include education only as hover/help text, or avoid it almost entirely?
* How much should command previews be emphasized?
* How prominent should the independent/unofficial disclaimer be?

### Technical

* Can all MVP features be implemented cleanly through `ykman` CLI?
* Should `ykman` be bundled or required as a dependency?
* What permissions are required on macOS, Windows, and Linux?
* How hard is packaging with Python dependencies?
* How much of FIDO2 credential management is exposed consistently?
* What device operations require touch/PIN?
* Can OATH QR import be implemented cleanly?
* Can multiple connected YubiKeys be reliably identified and selected?
* Should the app start macOS-only or cross-platform from day one?
* Should direct native integration replace `ykman` after the MVP?

### Trust

* How do we convince users to trust a third-party YubiKey client?
* Should the app have network access disabled entirely?
* Should builds be reproducible?
* Should there be a “paranoid mode” that disables all analytics, updates, and outbound requests?
* How should auto-updates work without harming trust?
* What wording makes the YubiKey focus obvious without making the app seem official?

## Risks

### Trust Barrier

Users may hesitate to use a third-party app with a YubiKey.

Mitigation:

* Open source
* Signed releases
* No telemetry
* No network by default
* Clear technical docs
* Command previews
* Community audits
* Clear independent/unofficial disclaimer

### Trademark / Brand Confusion

Using “YubiKey” in the product name or positioning could create trademark concerns or make users think the app is official.

Mitigation:

* Use “Keysmith” as the distinct product brand
* Use “for YubiKey” as descriptive positioning
* Include clear independent project disclaimer
* Avoid “official,” “Yubico,” or “YubiKey Manager” naming
* Review trademark guidelines before launch

### Official App Competition

Yubico could improve its official app.

Mitigation:

* Move faster on UX
* Serve power users deeply
* Build workflows official tools are unlikely to prioritize
* Focus on premium desktop UX and multi-key workflows

### Technical Limitations

Some credentials cannot be listed or managed.

Mitigation:

* Be clear about what is and is not visible
* Avoid overpromising
* Design around actual YubiKey capabilities

### Packaging Complexity

Cross-platform hardware access may be annoying.

Mitigation:

* Start with macOS first
* Use `ykman` CLI for MVP
* Add Windows/Linux after core UX is validated

### Security Mistakes

A bad bug could damage user trust permanently.

Mitigation:

* Keep scope small
* Avoid storing secrets
* Use official tooling where possible
* Add tests for destructive flows
* Make dangerous actions hard to trigger accidentally

## Design Inspiration

Reference products:

* Raycast
* Linear
* 1Password
* Arc
* TablePlus
* Vercel dashboard
* Things
* CleanMyMac
* Ledger Live visually, but more trustworthy and local-first

Design language:

* Calm
* Minimal
* Premium
* Developer-oriented
* Security-conscious without being intimidating
* Dark by default with Contact Pad Gold accents
* Hardware-specific without implying the app is official

## Possible Landing Page Copy

### Hero

**A better desktop client for your YubiKey.**

Manage passkeys, authenticator codes, interfaces, PINs, and device settings in a polished local-first app.

### Subheadline

The official tools are powerful, but hard to navigate. Keysmith for YubiKey gives you a cleaner, faster way to inspect and manage your YubiKey.

### Feature Bullets

* View everything on your YubiKey in one dashboard
* Manage discoverable passkeys
* Access and organize authenticator codes
* Configure USB and NFC interfaces
* Change PINs and reset applets safely
* Preview equivalent `ykman` commands
* No cloud account, no telemetry, no secrets leaving your machine

### Footer Disclaimer

```text
Keysmith for YubiKey is an independent project and is not affiliated with, endorsed by, or sponsored by Yubico.
YubiKey is a trademark of Yubico.
```

## Initial Recommendation

Start with **dashboard + passkeys + interfaces**, not OATH.

OATH makes Keysmith compete directly with Yubico Authenticator. Passkey/device inspection is where a polished UI can feel immediately differentiated.

The first impressive demo should be:

1. Plug in a YubiKey.
2. Keysmith detects it.
3. Dashboard appears.
4. User opens Passkeys.
5. User enters PIN.
6. Resident credentials appear in a beautiful searchable table.
7. User can inspect or delete a credential.
8. User can open Interfaces and see USB/NFC application state.
9. Advanced users can see the equivalent `ykman` command.

## Next Decisions

The next product decisions to make:

1. Pick target platform for MVP: macOS only or cross-platform from day one.
2. Decide whether `ykman` is bundled or required as an external dependency.
3. Decide whether Keysmith is YubiKey-only long-term or just YubiKey-first.
4. Create first UI mockups.
5. Validate which `ykman` commands cover the MVP.
6. Build a thin prototype that reads device info and lists resident credentials.
7. Decide how visible command previews should be in the default UI.
8. Decide whether to expose unimplemented sections as “coming soon” or hide them until ready.
