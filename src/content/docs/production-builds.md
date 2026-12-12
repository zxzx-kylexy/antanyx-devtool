# Production builds and packaging

## The simple release flow

From your project folder:

```bash
anyx build
anyx package
```

`anyx build` creates the assembled app at `build/assembly`. `anyx package` runs
the build and creates the configured portable ZIP. The default package format is
`portable`.

## Configure the output

```toml
[build]
release = true

[package]
output = "build"
format = "portable"
```

You can also use:

```bash
anyx build --release
anyx package --release
```

The same commands work on Windows, macOS, and Linux. Package on the operating
system you intend to ship for; cross-OS production packaging is rejected.

## What the assembly contains

```text
build/assembly/
  application-manifest.json
  <app-name>             # .exe on Windows
  frontend/
    index.html
    assets/
  backends/              # only when configured
  resources/             # only when configured
```

On Windows, the assembly also includes `WebView2Loader.dll` when the build finds
it. WebView2 itself remains a system requirement. macOS uses WKWebView and Linux
uses WebKitGTK from the target system.

## Developer kit

From the Anyx source workspace:

```bash
cargo build --workspace --locked
cargo run --package athenyx-cli -- dev-package
```

The developer kit is an unsigned early-adopter bundle containing the CLI/runtime,
source crates, templates, examples, and documentation. It is not a public
installer and does not provide updates or signing.

## Before sharing a package

1. Run `anyx doctor`.
2. Run `anyx build` and `anyx package` on the target operating system.
3. Launch the extracted package on a clean test machine.
4. Confirm the operating-system WebView and desktop dependencies are installed.
5. Review configured frontend, backend, and custom build commands.

Installer formats such as MSI, DMG, DEB, RPM, and AppImage, plus signing,
notarization, automatic updates, and file associations, are not implemented yet.
