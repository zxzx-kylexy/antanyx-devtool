# Troubleshooting

Start with the same three checks on every operating system:

```bash
anyx --version
anyx doctor
anyx install
```

## Anyx is not found

The CLI is not on your PATH. Build it from the source workspace or add the
folder containing the `anyx` executable to PATH, then open a new terminal.

## Node.js is not found

Node.js is optional for the Rust runtime but required for Vite projects. Install
Node.js 22 or newer, then run:

```bash
anyx doctor
```

If it is installed outside a normal location, provide the executable or its
containing folder:

```bash
anyx doctor --node-path /path/to/node
```

## The desktop window does not open

Check the operating-system WebView first:

- Windows needs the Microsoft Edge WebView2 Runtime.
- macOS needs the system WKWebView and supported desktop services.
- Linux needs GTK/WebKitGTK libraries and a supported desktop session.

Anyx reports a missing runtime instead of silently switching to another browser
engine.

## Vite or frontend build fails

Confirm that Node.js is available and reinstall the project packages:

```bash
anyx doctor
anyx install
anyx run build
```

Check `package.json`, `pnpm-lock.yaml`, and the `frontend` section of
`athenyx.toml` if the error continues.

## Packaging fails

Check the following:

- `athenyx.toml` contains `schema_version = 1`.
- Frontend and backend paths are inside the project.
- The configured frontend output and backend entry actually exist.
- `format = "portable"` is set under `[package]`.
- Linux has the `zip` command available.
- Build commands and backend scripts are valid for the current operating system.

## Dialogs or shortcuts are unavailable

Linux dialogs need Zenity, KDialog, or YAD. Linux global shortcuts currently
require X11 and are not available through the Wayland backend. Tray and power
features depend on the desktop environment.

## An API call is rejected

Check the `AthenyxError.code`, the permission in `[permissions].capabilities`,
and the payload type and size. The bridge rejects unknown operations and does
not expose arbitrary shell or filesystem access.
