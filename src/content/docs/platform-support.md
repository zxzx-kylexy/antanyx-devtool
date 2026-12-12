# Platform support

Anyx targets Windows, macOS, and Linux. The `anyx` workflow is intentionally the
same everywhere:

```bash
anyx create my-app --template vanilla-js
cd my-app
anyx run dev
anyx build
anyx package
```

The desktop runtime still depends on the operating system's WebView, window
system, desktop services, and native libraries. A successful source build does
not automatically prove that every native feature works on every distribution.

## Current support matrix

| Capability | Windows | macOS | Linux |
|---|---|---|---|
| CLI commands and project files | Implemented | Implemented by shared code | Implemented by shared code |
| Native window and system WebView | WebView2 | WKWebView | WebKitGTK |
| Frontend development with Vite | Requires Node.js 22+ | Requires Node.js 22+ | Requires Node.js 22+ |
| File dialogs | Requires desktop dialog support | Requires desktop dialog support | Zenity, KDialog, or YAD may be required |
| Global shortcuts | Implemented | Implemented; native verification required | X11 only; Wayland is unsupported |
| System tray | Windows desktop services | macOS menu bar services | Requires a StatusNotifierItem host |
| Portable ZIP | Windows path validated | Build path available; native package test required | Requires `zip` and native libraries |
| Installer and signing | Not implemented | Not implemented | Not implemented |

## Operating-system prerequisites

### Windows

Install the Microsoft Edge WebView2 Runtime. The packaged app also needs the
WebView2 loader next to the executable; Anyx includes the loader when the
Windows build produces it.

### macOS

Use a supported macOS version with Xcode Command Line Tools installed. The
runtime uses Apple's WKWebView and the system window services.

### Linux

Install the GTK and WebKitGTK development/runtime packages for your
 distribution. Native dialogs may require Zenity, KDialog, or YAD. Global
shortcuts require an X11 session; Wayland does not provide the current backend.

## Validation language

"Implemented" means the shared code and platform adapter exist. "Validated"
means the behavior was exercised on that operating system. Before distributing
an app, launch and package it on the real Windows, macOS, or Linux machine where
it will run. Do not treat cross-compilation alone as a native launch test.
