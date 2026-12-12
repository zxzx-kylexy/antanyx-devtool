# Testing Guide

## Environment checks

Run these commands from an MSYS2 UCRT64 or Windows PowerShell environment where MSYS2 UCRT64 is on `PATH`.

## Latest Windows integration verification

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --locked`: passed (95 tests).
- `cargo build --package athenyx-cli --release --locked`: passed for
  `x86_64-pc-windows-gnu`.
- `cargo clippy --workspace --all-targets --locked -- -D warnings`: passed.
- Installed `anyx 0.1.0` and the matching x64 `WebView2Loader.dll` under
  `C:\Athenyx\bin`; the directory is in the persistent user `PATH`.
- Installed `anyx --version`, `anyx --help`, and `anyx doctor` passed.
- `anyx __runtime --smoke-seconds=5` opened the native WebView and reported
  frontend-ready; it exited successfully. The host has Microsoft Edge
  WebView2 Runtime `158.0.4370.61` and Node.js `26.15.0`.

These are Windows development-machine checks, not clean-machine release
certification. macOS/Linux behavior, clean Windows dependency validation,
signing, and installer creation remain unverified or unimplemented.

```powershell
rustc --version
cargo --version
rustc -vV
rustup show active-toolchain
rustup which rustc
rustup which cargo
rustc --print cfg
```

Expected initial target:

- Active toolchain: `stable-x86_64-pc-windows-gnu`
- Target OS: `windows`
- Target family: `windows`
- Target environment: `gnu`
- Target architecture: `x86_64`

In the current environment, MSYS2's `cargo.exe` and `rustc.exe` are rustup shims and resolve to the Rustup-managed GNU toolchain. The native MSYS2 Rust package is not installed; the current compiler choice is being retained. Do not describe the active compiler as a native MSYS2 Rust build.

## Milestone 7 CLI

The CLI executable is named `anyx`. From the workspace root, verify its built-in commands:

```powershell
cargo run --package athenyx-cli --offline -- --help
cargo run --package athenyx-cli --offline -- --version
cargo run --package athenyx-cli --offline -- doctor
```

`doctor` searches `PATH`, common platform-specific installation folders, known version-manager locations, and the Windows Node.js registry. It reports detected versions, their locations and sources, the selected executable, and whether it is on `PATH`. Node.js 22+ is required for future frontend tooling but remains optional for the native shell. An explicit path overrides automatic discovery:

```powershell
cargo run --package athenyx-cli --offline -- doctor --node-path "C:\Program Files\nodejs"
```

Override priority is `--node-path`, `ATHENYX_NODE`, `[tools].node_path` from the project config, then automatic discovery. A configured path may name either the executable or its containing directory. Invalid explicit overrides fail instead of silently selecting a different Node.js installation. To check the sample configuration explicitly:

```powershell
$env:ATHENYX_CONFIG = (Resolve-Path .\athenyx.toml.example).Path
cargo run --package athenyx-cli --offline -- doctor
```

On the current Windows host, `doctor` detects Node.js 26.15.0 at `C:\Program Files\nodejs\node.exe`, even though that directory is not on `PATH`. CLI, environment, and project-config overrides were exercised; invalid explicit paths fail. Discovery and override logic are covered by unit tests. macOS/Linux native discovery remains to be verified on their native CI runners.

Package commands are implemented through pnpm while preserving the public `anyx` interface:

```powershell
anyx add react
anyx install
anyx remove react
anyx update
anyx list
anyx graph
anyx store path
anyx prune
```

After install/add/remove/update, package contents are synchronized to the Athenyx central catalog and project-local `node_modules` is removed. Use `anyx resolve react src/main.tsx` for one module and `anyx resolve-entry src/main.tsx` for entry-point import discovery.

pnpm's modules directory is stored outside each project under the shared
Athenyx cache. Commands that need standard Node module resolution temporarily
create a project-root junction/symlink to that directory, then remove the
project link when the command exits. Verify this on Windows with:

```powershell
anyx run dev --smoke-seconds=5
Test-Path .\node_modules
```

The smoke run should open and close the native desktop window, and the final
`Test-Path` should be `False`.

### Milestone 9 live Windows validation

- `anyx add react@19.3.1` and `anyx add react@18.3.1` passed in separate projects.
- React 19 and React 18 resolved to separate central catalog directories.
- Re-adding an already-installed compatible package returned `Already installed` without a reinstall.
- Catalog corruption repair restored a deleted React 19 `index.js`.
- `anyx run test`, `anyx update react`, and `anyx prune` passed.
- Package operations removed project-local `node_modules`.
- macOS and Linux package/store/resolver behavior remains pending native runner validation.

## Milestone 8 startup readiness

The WebView host is now linked into the CLI executable. The internal smoke
launch is `cargo run --package athenyx-cli --offline -- __runtime --smoke-seconds=5`.
This was exercised from the installed release binary and completed successfully
on the current Windows host after the frontend reported ready. Earlier smoke
results below used the former standalone runtime executable.

Startup tracing records `runtime_initialization_ms`, `event_loop_initialization_ms`, `runtime_to_native_window_ms`, `native_window_create_ms`, `native_window_to_webview_ms`, `webview_initialization_ms`, `frontend_ready_ms`, and first-interaction timings. Use a click or key press in the shown window to produce the first-interaction measurements. This is a Windows-only native validation until equivalent checks run on macOS and Linux runners.

## Milestone 8 custom titlebar test

The Windows sample uses a borderless native window and an HTML titlebar. Drag the "Athenyx" titlebar area to move the window, double-click it to toggle maximize/restore, use its Minimize/Maximize/Close controls, and drag the top/right/bottom/left edges or corners to resize. The controls and drag regions require `LifecycleControl`.

Test interactive controls inside the titlebar without moving or resizing the window. Verify that closing the root window exits cleanly and that managed popups retain their own close behavior. Winit drag/resize support is platform-dependent: macOS drag-resize, Wayland limitations, and Linux session differences remain native-validation items.

## Milestone 10 frontend template test

Verify the five supported templates:

```powershell
anyx create .\sample-vanilla --template vanilla-js
anyx create .\sample-ts --template vanilla-ts
anyx create .\sample-react --template react-js
anyx create .\sample-react-ts --template react-ts
anyx create .\sample-tailwind --template react-ts-tailwind
```

For the generated project:

```powershell
Set-Location .\sample-tailwind
anyx run dev
anyx build
```

A successful project should contain `athenyx.toml`, `package.json`,
`pnpm-lock.yaml`, and template source files without retaining project-local
package contents. `anyx run dev` opens the Vite frontend in the native desktop
window; `anyx build` creates the desktop assembly.

### Interactive template selection

```powershell
anyx create MyApp
anyx create . --template react-ts
anyx init
```

When `--template` is omitted, `anyx` prints five readable choices. Enter chooses option 1, Vanilla JavaScript (HTML, CSS, and plain JavaScript). The other choices are Vanilla TypeScript, React JavaScript, React TypeScript, and React TypeScript with Tailwind CSS. Users can enter a number or template name. In noninteractive scripts, use `--template` explicitly.

## Milestone 11 production build validation

The production commands are intentionally separate:

```powershell
anyx build
anyx package --release
```

`anyx build` writes `build/assembly` without creating an archive.
`anyx package` builds the same assembly and creates a portable ZIP under
`[package].output`. Only `format = "portable"` is implemented.

Windows validation passed for:

- Static HTML/CSS/JavaScript assembly with project build output excluded.
- ZIP output in a configured directory whose path contains an apostrophe.
- Extraction with the runtime, `WebView2Loader.dll`, manifest, frontend, and
  relative assets present; project configuration and build output are excluded.
- A generated Vanilla JavaScript/Vite project through `anyx create` and
  `anyx package`; Vite completed successfully and emitted relative asset URLs.
- Launching the extracted runtime from outside the package directory against
  the packaged manifest and local frontend. The packaged smoke run exited
  successfully after WebView initialization.

On the current Windows host, the extracted static fixture archive was about
21.5 MB. This is a single fixture measurement, not a package-size target.
MSI/EXE installers, signing, notarization, WebView2 bundling, macOS/Linux native
package validation, and a standalone Athenyx developer installer are not
implemented.

The builder runs project-defined frontend/backend/build-step shell commands.
Only package projects whose config and scripts you trust. Paths reject parent
traversal; symlinks are refused during assembly.

### Developer distribution workflow

The CLI now has a source-bundle generator for early adopters:

```powershell
cargo build --workspace --offline
cargo run --package athenyx-cli --offline -- dev-package
```

It is intended to write `build/developer-distribution/` and
`build/Athenyx-Developer-Kit-0.1.0-portable.zip`, containing one `anyx`
executable for CLI and runtime, the Windows WebView2 loader when applicable,
SDK/source crates, examples, templates, and docs. Assembly and loader discovery
are covered by CLI unit tests. Per the
project owner's instruction, this session did not generate the bundle or a
final-use application package. The bundle is unsigned, has no installer, and
omits top-level license texts and third-party notices; it is not approved for
public redistribution.

## Final milestone performance/security checks

- `cargo fmt --all`, `cargo test --workspace --offline`, and
  `cargo clippy --workspace --all-targets --offline -- -D warnings` passed on
  the Windows development host; the latest full workspace run covered 91 unit tests.
- Runtime logging from one packaged smoke run measured about 1.6 ms for Rust
  runtime initialization, 10 ms for event-loop initialization, 29 ms for
  native window creation, and 4.34 seconds for WebView initialization. These
  are one-run observations, not before/after benchmarks or guarantees.
- Two 30-second samples of the extracted packaged runtime were collected on
  Windows 11 build 22621 x64, Rust 1.100.1 GNU, with WebView2 Runtime
  158.0.4370.61 and the same small static fixture. The archive was 21,541,988
  bytes. Samples peaked at 288.5/288.8 MiB combined process-tree working set,
  89.6/89.7 MiB private bytes, and 8 processes. Sampled cumulative CPU deltas
  were 8.45/7.03 seconds; the runs produced 25/26 one-second samples and are
  not idle-CPU results.
  The checked-in `scripts/measure-runtime.ps1` was blocked by host execution
  policy, which was not bypassed; equivalent inline sampling was used.
- These short runs are repeat checks, not a representative long-session,
  IPC-latency, power, or before/after optimization benchmark. The aggregate
  process tree includes the operating-system WebView, so it cannot be used to
  evaluate the separate 10 MiB Rust-process stretch target.
- Security regression tests cover IPC validation/permissions, packaged
  capability allowlists, selected-file authorization, exact loopback-origin
  navigation, config schema validation, canonical manifest path containment,
  and assembly path handling. Build commands remain trusted-code execution by
  design.
- macOS/Linux native validation and a vulnerability-database dependency scan
  remain outstanding; `cargo-audit` and `cargo-deny` are not installed.
  `cargo tree --locked --offline -d` was inspected for duplicate versions but
  is not a vulnerability audit. Do not infer platform results from Windows CI
  configuration.

## Milestone 8 desktop menu and WebView policy test

The sample titlebar includes a React-rendered View menu and a right-click context menu. Test fullscreen, always-on-top, print, and devtools actions. External navigation and downloads are deliberately denied by the desktop security policy; WebView browser permission requests are denied.

Printing opens the platform print flow where supported. Devtools are available in debug builds and must be enabled explicitly with the `devtools` feature for release builds. Crash detection/recovery is not implemented as an external WebView process API and must not be represented as complete.

## Milestone 0 validation

Milestone 0 has no executable or test suite yet. Validation is limited to:

```powershell
Get-ChildItem -Force
rustc --version
cargo --version
rustc --print target-list
```

No test-pass claim is made for code that does not exist.

## Rust workspace validation

The commands below become applicable starting in Milestone 1:

```powershell
cargo fmt --all -- --check
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo run --package athenyx-runtime
```

### Current Milestone 1 validation status

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace`: passed with 5 unit tests, 0 failures.
- `cargo clippy --workspace --all-targets -- -D warnings`: passed.
- `cargo run --package athenyx-runtime`: passed; the runtime started and logged the configured application name.
- The current Rustup-managed toolchain is retained.
- MSYS2 UCRT64 binutils was installed to provide `dlltool.exe` for the active GNU Rust toolchain.

### Milestone 2 validation status

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace`: passed with 9 unit tests, 0 failures.
- `cargo clippy --workspace --all-targets -- -D warnings`: passed.
- `cargo run --package athenyx-window -- --smoke-seconds=3`: passed and exited cleanly after approximately three seconds.

The real smoke launch verifies native window creation on Windows 11 only. It does not claim macOS or Linux window behavior.

### Milestone 3 validation status

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace`: passed with 11 unit tests, 0 failures.
- `cargo clippy --workspace --all-targets -- -D warnings`: passed.
- `cargo run --package athenyx-webview -- --smoke-seconds=5`: passed with exit code `0` after Microsoft Edge WebView2 Runtime `158.0.4370.61` was installed.

The launch verifies native window and WebView creation on Windows 11. Pixel-level visual verification is not automated.

The sample content lives in `examples/basic-window/index.html`. Its default style uses a blue/teal/purple gradient, and the sample button verifies that page JavaScript runs. The WebView is initially sized to the window and updated when the window is resized or DPI changes.

After the latest sample/layout changes, formatting, workspace tests, Clippy, and the executable build passed. The user confirmed the colorful page displays correctly.

### Milestone 4 validation status

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --offline`: passed with 19 tests, 0 failures.
- `cargo clippy --workspace --all-targets --offline -- -D warnings`: passed.
- `cargo run --package athenyx-webview --offline -- --smoke-seconds=5`: passed on Windows 11 with WebView2 Runtime `158.0.4370.61`.

The IPC unit tests cover successful correlated responses, malformed and oversized messages, unknown fields and commands, unsupported payloads, and permission denial. The interactive sample's **Call the native bridge** button invokes `app.getInfo`; verify its visible response when manually reviewing the window. The bounded smoke run checks native WebView startup, not the interactive button click.

### Milestone 5 validation status

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --offline`: passed.
- `cargo clippy --workspace --all-targets --offline -- -D warnings`: passed.
- `cargo run --package athenyx-webview --offline -- --smoke-seconds=5`: passed on Windows 11.

The default page requests metadata and runs concurrent metadata/ping checks when it loads, so the launch exercises the native bridge. The Windows UI test panel was observed reporting successful request correlation and `window.resized` delivery after a manual resize. Use the panel to wait for focus events and exercise cancellation and timeout behavior. The TypeScript declarations are reviewed but not compiler-checked because TypeScript tooling is not configured in the project yet. See [the JavaScript API guide](docs/api/javascript.md) for supported methods, typed events, and current limits.

### Milestone 6 clipboard test

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --offline`: passed with 25 tests, 0 failures.
- `cargo clippy --workspace --all-targets --offline -- -D warnings`: passed.
- `cargo run --package athenyx-webview --offline -- --smoke-seconds=5`: passed on Windows 11.
- The live Windows UI reported a successful clipboard text round-trip.

The sample has a manual clipboard round-trip action. It writes the text in the test field and reads it back; this replaces the current system clipboard contents. Run it only when replacing the current clipboard is safe. It does not access the clipboard automatically on startup. Native clipboard IPC behavior is covered by in-memory tests; automated tests must not modify a developer's real clipboard. macOS/Linux native behavior remains unverified.

### Milestone 6 native file dialog test

The sample page has separate **Open file dialog** and **Save file dialog** actions. Choosing a path returns a selected result, while closing the dialog returns a cancelled result. These actions only return the chosen path; they do not read or write the selected file. Do not trigger either action automatically in tests.

The IPC unit tests cover option validation, separate open/save permissions, selected and cancelled results, and invalid filters. The user manually confirmed open and save selection and cancellation on Windows. Native dialog behavior on macOS and Linux remains unverified.

### Additional Milestone 6 capabilities

The sample has explicit user-triggered tests for a managed popup, a desktop notification, display information, app-owned data round trip, tray icon/menu, a global shortcut, and idle-sleep inhibition. The power test toggles inhibition only after a click and should be disabled after testing. The app-data test writes `capability-test.txt` into Athenyx's OS-specific application data directory. The tray Quit item exits the app. Do not trigger these automatically in tests.

Use **Open managed popup** to create a second native window, verify its own bridge by clicking its test button, then close it with the popup titlebar and check the parent receives `window.closed`. Reopen it and use **Close managed popup** in the parent to test programmatic child closure. Closing a parent with children should close the child windows as well.

The user confirmed the managed popup tests passed on Windows: child bridge calls, titlebar close notification, parent-button close, and child cleanup when the parent closes.

Selected-file APIs are limited to text files chosen through the native open/save dialogs and are capped at 2 MiB. They reject paths not selected during the current app session. App-owned file names reject path traversal. Linux global shortcuts are supported only in X11 sessions; the system tray uses a StatusNotifierItem backend and requires a compatible desktop environment. macOS/Linux behavior is not yet validated on native runners.

## Cross-platform validation policy

Windows is the first development host, but platform behavior must be validated on native runners:

| Operating system | Native validation requirements |
|---|---|
| Windows 10/11 | Run workspace tests and launch the app; verify WebView2 detection, missing-runtime guidance, and WebView lifecycle. |
| macOS | Run workspace tests and launch the app; verify WKWebView rendering, lifecycle, and packaging. |
| Linux | Run workspace tests and launch the app; verify WebKitGTK dependency detection, guidance, rendering, and packaging. |

Use actual Windows, macOS, and Linux CI runners for platform-specific behavior. Cross-compilation is useful for build checks but is not a substitute for native launch, rendering, lifecycle, or packaging tests.

### Milestone 6 capability matrix

The current implementation and validation boundary is recorded in [the architecture overview](docs/architecture/overview.md). User-confirmed Windows checks cover all implemented native features, including the managed popup API. macOS/Linux native validation is outstanding. Global shortcuts are X11-only on Linux. File-association registration is deferred to installer/packaging integration.

For each platform, test that unavailable features return documented structured errors/results and do not produce success-shaped fallbacks. Test platform-neutral API contracts separately from backend-specific behavior.

Record OS version, hardware, runtime and WebView versions, and test conditions for performance results. Measure startup time, idle CPU, memory (including WebView processes where measurable), IPC latency, and packaged size with representative applications; do not infer low memory use solely from using the system WebView.

Frontend package tests should cover ordinary browser-compatible dependencies and verify that Node.js-only APIs or native Node addons produce clear diagnostics rather than unsupported compatibility claims.

## Milestone 2 window validation

Run the native window application interactively:

```powershell
cargo run --package athenyx-window
```

Close the window using the native titlebar. On the current Windows host, the window must open with native decorations and remain responsive to move, resize, minimize, maximize, restore, close, focus, and DPI events.

Run a bounded smoke launch:

```powershell
cargo run --package athenyx-window -- --smoke-seconds=3
```

The smoke launch must create the window and exit cleanly after approximately three seconds. This is a real Windows application launch test, not a cross-platform proof.
