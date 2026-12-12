# Installation

Anyx is currently a source-built pre-release developer tool. There is no signed
installer yet. The workflow below is intentionally simple and works from a
terminal on Windows, macOS, or Linux.

## Requirements

| Operating system | What you need |
|---|---|
| Windows 10/11 | Rust and Cargo, the Microsoft Edge WebView2 Runtime, and the Windows build tools required by your Rust target. |
| macOS | Rust and Cargo, Xcode Command Line Tools, and the system WKWebView. |
| Linux | Rust and Cargo, GTK/WebKitGTK development libraries, a supported desktop session, and a native dialog utility such as Zenity, KDialog, or YAD for file dialogs. |

Node.js 22 or newer is optional for the native runtime but required by Vite-based
frontend commands. Anyx can discover Node.js and reports the result through
`anyx doctor`. Anyx manages frontend packages through pnpm; you do not need to
install pnpm separately for the normal project workflow.

## Build the developer tools from source

From the Athenyx source folder:

```bash
cargo build --package athenyx-cli --release --locked
```

The executable is created at `target/release/anyx` on macOS and Linux, or
`target/release/anyx.exe` on Windows.

You can also run the CLI directly from the source folder before placing it on
your PATH:

```bash
cargo run --package athenyx-cli -- --help
cargo run --package athenyx-cli -- doctor
```

## Put `anyx` on your PATH

The exact install location is your choice. Use a directory already on your PATH
or add the directory you choose to your shell's PATH.

On macOS or Linux:

```bash
mkdir -p "$HOME/.local/bin"
cp target/release/anyx "$HOME/.local/bin/anyx"
anyx --version
```

On Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force C:\Athenyx\bin
Copy-Item target\release\anyx.exe C:\Athenyx\bin\anyx.exe
```

Add `C:\Athenyx\bin` to your user PATH, open a new terminal, and check it:

```text
anyx --version
anyx doctor
```

The command name is `anyx` on every platform. Windows uses an `.exe` file
behind the command; you do not need to type the extension after PATH is set.

## Check your machine

```bash
anyx doctor
```

If Node.js is installed somewhere unusual, point Anyx to it:

```bash
anyx doctor --node-path /path/to/node
```

On Windows, the same option accepts a directory such as:

```text
anyx doctor --node-path C:\Program Files\nodejs
```

## Create an unsigned developer kit

From the source folder:

```bash
cargo build --workspace --locked
cargo run --package athenyx-cli -- dev-package
```

This creates an early-adopter developer kit in `build/`. It is not an installer,
does not include automatic updates, and is not a signed public release.

## Platform note

Anyx uses the operating system's WebView instead of bundling Chromium. A build
can succeed while a desktop launch still needs a missing platform runtime or
library. Check [platform support](./platform-support.md) and test the package on
the operating system where it will be used.
