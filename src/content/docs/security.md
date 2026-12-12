# Security model

Anyx keeps native capabilities explicit. The frontend can request only known
operations, each with validation and a separate permission.

## Native bridge

JavaScript requests are size-limited, validated, correlated by request ID, and
restricted to known commands. Unknown commands, malformed payloads, and missing
permissions fail with structured errors.

| API group | Capability |
|---|---|
| `app.getInfo()`, `app.ping()` | `AppRead` |
| Clipboard read/write | `ClipboardRead`, `ClipboardWrite` |
| Open/save dialogs | `DialogOpen`, `DialogSave` |
| Dialog-selected text files | `FileRead`, `FileWrite` |
| App data | `AppDataRead`, `AppDataWrite` |
| Notifications, display | `NotificationSend`, `DisplayRead` |
| Visibility, windows | `LifecycleControl` |
| Tray, shortcuts, power | `TrayControl`, `ShortcutRegister`, `PowerControl` |

File APIs are limited to paths selected through the native dialog or to the
application data directory. The bridge does not expose arbitrary shell commands
or unrestricted filesystem access.

## WebView policy

The runtime loads local frontend files. HTTP navigation is limited to the exact
approved loopback origin, remote navigation is denied, downloads are denied,
and browser permission requests are denied by default.

## Build commands are executable code

`anyx build` and `anyx package` run configured frontend, backend, and custom build
commands. `anyx run` also executes project scripts. Only run projects whose
configuration and scripts you trust.

Package installation disables dependency lifecycle scripts, but explicit build
and run commands remain developer-authorized code execution.

## Package boundaries

Project paths reject parent traversal and unsafe absolute paths. Symbolic links
are refused during assembly. Portable packages are unsigned and do not prove a
publisher identity; inspect an archive before launching it.

## Known gaps

Signing, notarization, installer trust chains, automatic updates, a standard
backend IPC protocol, WebView crash recovery, and a dependency vulnerability
database check are not implemented in this pre-release.
