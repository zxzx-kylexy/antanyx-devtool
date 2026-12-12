# Athenyx Development Roadmap

## Milestone 0 - Architecture and planning

**Status:** Complete.

### Objective

Establish an evidence-based architecture and implementation plan without beginning framework implementation.

### Completed

- Verified the workspace is empty and contains no existing source to preserve.
- Verified Rust and Cargo with `rustc -vV` and `cargo -Vv`.
- Verified the active Rust target is `x86_64-pc-windows-gnu` and Rust 1.100.1.
- Located the toolchain under the Rustup-managed stable GNU toolchain.
- Verified MSYS2 UCRT64 is present on `PATH`.
- Reviewed the master specification.
- Defined proposed workspace boundaries.
- Defined dependency-selection criteria.
- Defined testing strategy and Milestone 0 limits.
- Added architecture documentation and reproducible test commands.
- Integrated the additional cross-platform, system-WebView, and package-management requirements without replacing the original roadmap.

### Current dependency decisions

These remain candidates for compatibility validation, not finalized selections:

- Windowing: evaluate Tao and Winit against WRY compatibility, maintenance, and real Windows/macOS/Linux behavior before choosing.
- WebView: WRY 0.58.2 is the candidate abstraction over the operating system WebView.
- Windows WebView: Microsoft Edge WebView2 Runtime; detect missing runtime and provide installation guidance.
- macOS WebView: Apple's WKWebView.
- Linux WebView: system WebKitGTK and its required system dependencies.
- Rust minimum: WRY/Tao report Rust 1.92; installed Rust 1.100.1 satisfies it.
- Initial development host: Windows 10/11; architecture and public APIs must support macOS and Linux from the beginning.
- Deferred until their relevant milestones: Tokio, security capabilities, Node.js integration, and package-manager implementation. Milestone 1 has introduced serialization, logging, and explicit error handling for the runtime foundation.

### Decisions still requiring evaluation

- Choose Tao or Winit only after verifying current WRY integration, maintenance, and native behavior on Windows, macOS, and Linux.
- Confirm each platform's WebView runtime detection, system prerequisites, distribution guidance, and packaging requirements.
- Select the package-management backend after evaluating project isolation, content-store integrity, linking behavior on all target filesystems, ecosystem compatibility, security, and licensing.
- Define the compatible global Node.js version range and how `anyx` diagnoses browser-only packages versus Node.js APIs and native addons.
- Select native CI runner versions and a representative application/performance test profile for each supported OS.

## Milestone 1 - Rust runtime foundation

**Status:** Complete.

### Completed

- Created the Cargo workspace and `athenyx-runtime` crate.
- Added the application entry point and runtime composition.
- Added explicit configuration loading from `athenyx.toml` or `ATHENYX_CONFIG`.
- Added strict unknown-field validation and application-name/log-filter validation.
- Added structured configuration, logging, and I/O errors.
- Added tracing/EnvFilter logging initialization.
- Added five configuration unit tests.
- Installed MSYS2 UCRT64 binutils because the Rustup-managed GNU toolchain required `dlltool.exe`; this did not replace the Rustup-managed compiler.

### Validation

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace`: passed; 5 unit tests passed and 0 failed.
- `cargo clippy --workspace --all-targets -- -D warnings`: passed.
- `cargo run --package athenyx-runtime`: passed and emitted the expected Athenyx startup log.

### Review

- Runtime foundation is platform-independent.
- No windowing, WebView, Tokio, or OS-native APIs were added.
- Configuration is fail-fast for unknown fields and invalid required values.
- The implementation remains minimal and avoids unrelated abstractions.

## Milestone 2 - Native window management

**Status:** Complete.

### Objective

Create a native desktop window with native decorations and a platform-neutral window configuration/control API on the initial Windows host.

### Implementation completed

- Added the `athenyx-window` workspace crate.
- Selected Winit `0.30.13` for the initial native window backend.
- Added native-window options for title, dimensions, position, resizing, decorations, visibility, and always-on-top.
- Added native window lifecycle handling for close requests and resize/focus/scale events.
- Added a `WindowHandle` controller for minimize, maximize, restore, close, visibility, fullscreen, always-on-top, resize, move, focus, title, decorations, and resizable state.
- Added a bounded `--smoke-seconds=N` launch mode for real application testing.

### Files created or modified

- `Cargo.toml`
- `crates/athenyx-window/Cargo.toml`
- `crates/athenyx-window/src/lib.rs`
- `crates/athenyx-window/src/main.rs`
- `TESTING.md`
- `ROADMAP.md`

### Dependencies introduced

- Winit `0.30.13`
- `thiserror`
- `tracing`

### Tests executed

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace`: passed; 9 unit tests passed and 0 failed.
- `cargo clippy --workspace --all-targets -- -D warnings`: passed.
- `cargo run --package athenyx-window -- --smoke-seconds=3`: passed and exited cleanly.

### Performance observations

- No startup or memory baseline was recorded because the milestone deliverable is the native window foundation.
- Hardware, OS, Rust, Winit, and measurement conditions must be recorded before any performance claim.

### Known issues

- Native behavior has only been validated on Windows 11.
- macOS and Linux real-window validation remains for their native CI runners.
- Winit is the implemented backend; final compatibility with WRY will be validated during Milestone 3.
- This milestone does not embed or render a WebView.

### Documentation updated

- Roadmap, testing guide, README, and changelog updated.

### Remaining tasks

None for Milestone 2.

### Next milestone

Milestone 3: integrate WRY and the operating-system WebView without bundling another browser engine.

- Implement behind a platform-independent window API.
- Evaluate Tao and Winit for current WRY compatibility and maintenance before selection.
- Preserve native decorations by default; document platform differences in custom titlebar behavior.
- Validate lifecycle, resize, DPI, display, and window behavior on actual Windows, macOS, and Linux runners when those backends are implemented.
- Do not treat cross-compilation as proof of native behavior.

## Milestone 3 - WebView integration

**Status:** Complete; real Windows WebView smoke launch passed.

### Objective

Integrate WRY behind a platform-independent WebView crate and load local HTML using the operating-system WebView without bundling a browser engine.

### Implementation completed

- Added the `athenyx-webview` workspace crate.
- Added WRY `0.58.2` integration with Winit `0.30.13`.
- Added default local HTML rendering options.
- Added WebView2 Runtime detection through HKLM/HKCU EdgeUpdate registry entries.
- Added structured unavailable-runtime guidance for missing WebView2.
- Added platform stubs/detection for WKWebView and Linux WebKitGTK.
- Added a bounded WebView smoke executable.

### Files created or modified

- `Cargo.toml`
- `crates/athenyx-window/src/lib.rs`
- `crates/athenyx-webview/Cargo.toml`
- `crates/athenyx-webview/src/lib.rs`
- `crates/athenyx-webview/src/main.rs`
- `TESTING.md`
- `ROADMAP.md`

### Dependencies introduced

- WRY `0.58.2`
- `winreg 0.56.0`

### Tests executed

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace`: passed; 11 unit tests passed and 0 failed.
- `cargo clippy --workspace --all-targets -- -D warnings`: passed.
- `cargo run --package athenyx-webview -- --smoke-seconds=5`: passed with exit code 0 after runtime installation.

### Runtime detection result

The Windows host now has Microsoft Edge WebView2 Runtime `158.0.4370.61`, registered in Windows uninstall information and available through the EdgeWebView fixed-version application directory.

### Known issues

- HTML rendering passed only the bounded smoke launch on Windows 11; pixel-level visual verification is not automated.
- macOS and Linux rendering remain unverified on native runners.
- Resized WebView bounds require additional lifecycle testing.
- IPC and the public JavaScript API are implemented in Milestone 4.

### Documentation updated

- Roadmap and testing guide updated with WebView implementation and runtime prerequisite results.

### Remaining tasks

Cross-platform runner verification remains future work.

### Next milestone

Milestone 4: implement the typed JavaScript-to-Rust communication bridge.

- Use WRY to host the operating system's WebView; do not bundle Chromium or silently fall back to another engine.
- Windows: detect WebView2 availability and return useful installation guidance if missing.
- macOS: use WKWebView.
- Linux: use WebKitGTK and report missing system dependencies clearly.
- Keep resource loading and WebView-specific behavior behind a platform-independent interface.
- Test actual rendering and lifecycle on each operating system.

## Milestone 4 - JavaScript communication

**Status:** Complete on Windows; awaiting review and approval before Milestone 5.

### Implementation completed

- Added the `athenyx-ipc` crate with strict JSON request/response envelopes and request-ID correlation.
- Added size, identifier, command, and payload validation with structured error codes.
- Added an explicit `app.getInfo` command protected by the `AppRead` permission; no shell or filesystem command is exposed.
- Added a permission-gated `app.ping` health-check command for bridge diagnostics.
- Added a Promise-based `window.athenyx.invoke` API and event subscriptions for native window focus, resize, and scale changes.
- Routed IPC messages through the Winit event loop so WRY operations remain on the UI thread.
- Updated the sample page with a button that calls the native bridge and displays its response.

### Validation

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --offline`: passed; 19 tests passed, 0 failed.
- `cargo clippy --workspace --all-targets --offline -- -D warnings`: passed.
- `cargo run --package athenyx-webview --offline -- --smoke-seconds=5`: passed on Windows 11 with WebView2 Runtime `158.0.4370.61`.

The bounded launch validates native window/WebView initialization with the bridge installed. Protocol behavior is covered by unit tests; the bridge button should also be clicked during interactive review.

### Limitations and follow-up

- The only native command is the quick, synchronous metadata read; cancellation is not exposed because there is no long-running operation to cancel yet. Add cancellation when an appropriate asynchronous native operation is introduced rather than implying that already-dispatched work can be interrupted.
- Native Windows validation passed; macOS and Linux must be tested on their native runners.
- This milestone does not add general filesystem, process, or other privileged capabilities.

### Next milestone

Milestone 5: package a stable public JavaScript/TypeScript API around the bridge without adding native capabilities outside its approved scope.

## Milestone 5 - JavaScript API

**Status:** Complete; awaiting review and approval before Milestone 6.

### Implementation completed

- Added the framework-independent `@athenyx/core` ES module and TypeScript declarations.
- Exposed typed app metadata and bridge health APIs plus typed window-event subscriptions through both the module and `window.athenyx`.
- Added one-time event waits with timeout and `AbortSignal` cancellation.
- Added explicit bridge-unavailable errors outside an Athenyx WebView.
- Added an interactive bridge test panel for concurrent request correlation, native focus/resize events, event cancellation, and event timeouts.
- Updated the sample page to run native metadata/health checks on load.
- Documented supported operations, errors, event payloads, and out-of-scope capabilities.

### Validation

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --offline`: passed.
- `cargo clippy --workspace --all-targets --offline -- -D warnings`: passed.
- `cargo run --package athenyx-webview --offline -- --smoke-seconds=5`: passed on Windows 11 with the API bootstrap installed.

The API is intentionally limited to the currently implemented metadata, bridge health check, and window events. No success-shaped stubs were added for unavailable native features. TypeScript declaration checking and native macOS/Linux behavior remain unverified because no TypeScript toolchain or native runners are available in this environment. Interactive event tests require resizing the window or switching focus as prompted by the panel.

The Windows UI test panel was observed reporting a successful correlated metadata/ping pair and successful `window.resized` events, including after a manual window resize. Focus, cancellation, and timeout controls are available for continued interactive testing.

### Next milestone

Milestone 6: implement only approved native capabilities behind platform adapters, with explicit per-platform support and structured unsupported results.

## Milestone 6 - Native capabilities

**Status:** In progress; implemented APIs passed automated validation and user-confirmed Windows UI checks, including the managed popup. File-association registration remains deferred to installer/packaging work; native macOS/Linux validation remains pending the configured CI runners.

- Implement filesystem, dialogs, clipboard, notifications, tray, shortcuts, display, lifecycle, and power behind platform-specific adapters. Defer file-association registration until installer/packaging integration.
- Maintain a per-platform capability matrix and return meaningful structured unsupported results.
- Defer platform features that are not needed for the initial runtime rather than creating empty abstractions.

### Clipboard text (first capability)

- Added the `athenyx-platform` crate and a system clipboard backend using `arboard`.
- Added separate read/write permissions and bounded text read/write IPC commands.
- Exposed typed `clipboard.readText()` and `clipboard.writeText()` APIs.
- Added an explicit user-triggered UI round-trip test; it does not access the clipboard on page load.
- Keep the platform clipboard object alive for the application lifetime to preserve Linux clipboard ownership behavior.
- Verify separate permission checks, invalid/oversized payloads, and in-memory text round-trips without changing the machine clipboard in automated tests.

### Clipboard validation

- `cargo fmt --all -- --check`: passed.
- `cargo test --workspace --offline`: passed; 25 tests, 0 failures.
- `cargo clippy --workspace --all-targets --offline -- -D warnings`: passed.
- `cargo run --package athenyx-webview --offline -- --smoke-seconds=5`: passed on Windows 11.
- The live Windows UI reported a successful clipboard text round-trip after the user ran the explicit test button.

macOS/Linux native behavior remains unverified and must be checked on native runners. The UI clipboard test replaces the system clipboard with its visible test text.

### Native file dialogs

- Added native open/save dialogs through `native-dialog`, parented to the application's Winit window.
- Added separate `DialogOpen` and `DialogSave` permissions, validated options, selected-versus-cancelled results, and structured backend failures.
- Exposed `dialogs.openFile()` and `dialogs.saveFile()` through the JavaScript API and sample page.
- Dialogs return paths only and do not read or write selected files.
- Workspace tests, lint, formatting, and Windows WebView smoke launch pass. The user manually verified open and save selection and cancellation on Windows. macOS/Linux behavior remains unverified. Linux requires Zenity, KDialog, or YAD.

### Additional capabilities (Windows validation passed)

- Added selected-file UTF-8 text access gated by paths returned from open/save dialogs; added separate file read/write permissions.
- Added text storage confined to the app-specific OS data directory; filename traversal and separators are rejected.
- Added native notifications, display/monitor information, visibility control, tray icon/menu actions, global shortcut registration/events, and idle-sleep inhibition.
- Added `windows.open()` and `windows.close()` for native managed windows, with independent WebViews/IPC, stable IDs, parent-child lifecycle, a 16-window cap, and close events. The popup test now exercises its own bridge. Legacy `window.open("about:blank")` remains restricted and unmanaged.
- File-association registration is deferred to packaging/installer integration; it must not be changed from app runtime without an explicit user/admin workflow.
- The user manually confirmed popup, notification, display query, app-data round trip, selected-file read/write, tray actions, global shortcut registration/press/unregister, and idle-sleep on/off on Windows.
- The user manually confirmed managed popup creation, child bridge calls, titlebar close notification, programmatic child close, and parent-child cleanup on Windows.
- macOS/Linux native runner validation remains. Linux tray is configured for the StatusNotifierItem backend; global shortcuts require X11 and are not available in Wayland.
- Current Windows sample permissions are for capability testing only and intentionally grant all implemented test capabilities.

## Milestone 7 - CLI

**Status:** In progress; the `anyx` executable, help/version commands, cross-platform Node.js discovery, and explicit path overrides are implemented. Package, project creation, and build/run commands remain in their later milestones.

- Keep all developer-facing package and project workflows under `anyx`.
- Detect Node.js through `PATH`, platform-specific standard locations, supported version-manager directories, and the Windows registry; prefer compatible versions and do not search entire drives.
- Support Node.js executable or directory overrides with precedence `--node-path`, `ATHENYX_NODE`, `[tools].node_path`, then automatic discovery. An invalid explicit override must fail rather than silently fall back.
- Report the selected executable, version, discovery source, compatibility, and whether it is on `PATH`. Node.js remains optional for the native runtime and must not be copied into every project.
- Keep project commands and diagnostics independent of the internal package-manager backend.
- `anyx doctor` checks global Node.js compatibility and validates `athenyx.toml` when run from a project; it does not invoke npm.
- `install/remove/update` arrive with Milestone 8; project templates and production run/build/package workflows remain in Milestones 9–10.
- Test CLI parsing and discovery independently of machine-specific Node.js paths; verify the detected Windows installation at `C:\Program Files\nodejs\node.exe`.

## Milestone 8 - Desktop experience and native integration

**Status:** Complete locally and on Windows. Native macOS/Linux runner validation is configured in CI and remains pending execution by an external runner.

### Stage 1 - Architecture and existing technology audit

- Reuse WRY, Winit, the current IPC and permission model, and the managed-window architecture.
- Keep HTML/CSS/React responsible for application appearance; use native APIs only for genuine OS operations.
- Identified missing startup readiness, custom-window APIs, broader lifecycle events, native menus, and WebView navigation/download/printing policies.
- No feature should be considered complete from API presence alone; platform support and validation status must be documented.

### Stage 2 - Startup and WebView readiness

- Create the primary window hidden when frontend readiness is required; initialize the WebView and wait for an explicit `app.ready()` signal before showing it.
- Keep startup signals asynchronous through the native event loop and validate their IPC shape.
- Measure runtime initialization, native-window creation, WebView/content initialization, frontend readiness, and first user interaction.
- Defer nonessential sample bridge calls until after frontend readiness.
- Validate the readiness path with automated tests and a Windows native smoke launch; macOS/Linux native validation remains required.

### Stage 3 - Custom window system

- The primary sample now uses an HTML/CSS titlebar with native-decoration removal.
- Native drag, maximize/restore, minimize, close, and eight-direction resize actions are routed through the permission-checked window IPC.
- HTML drag regions start native drag and double-click toggles maximize/restore; interactive descendants remain excluded.
- Borderless/corner-edge resizing and platform-specific native behavior remain subject to native runner validation.

### Stage 4 - Desktop interface integration

- React-style titlebars, application menus, context menus, titlebar controls, and keyboard-focus behavior are implemented.
- Multiple managed windows retain independent WebViews, IPC identities, and close ownership through the existing architecture.

### Stage 5 - WebView and native integration

- Navigation is restricted to local application content and localhost.
- Downloads and WebView browser permissions are denied with explicit warnings.
- Printing and debug devtools are exposed behind platform/build support.
- Crash detection/recovery is not fabricated behind a success-shaped API; it remains future work.

### Stage 6 - Validation and optimization

- Formatting, workspace tests, Clippy, JavaScript syntax, and Windows native smoke launches pass.
- Native Windows live UI checks covered borderless titlebars, controls, fullscreen, menus, and WebView readiness.
- macOS/Linux native runners are configured in CI; their native results must be recorded before platform completion claims.

## Milestone 9 - Package manager

**Status:** Implemented and live-tested on Windows. macOS/Linux native runner validation remains pending.

- Share content-addressable package contents across projects, not a single dependency tree.
- Keep dependency resolution, versions, manifest, and lockfile project-specific.
- Verify integrity and reproducibility; provide safe linking, cache cleanup, and unused-package handling.
- Use pnpm 12 as the mature registry/lockfile/backend implementation, bootstrapped inside the Athenyx-owned tool directory when needed.
- Maintain a shared pnpm content store and an integrity-indexed central package catalog.
- Remove project-local `node_modules` after package operations; expose packages through `athenyx-package` module resolution instead.
- Provide `anyx add`, `anyx install`, `anyx remove`, `anyx update`, `anyx list`, `anyx graph`, `anyx repair`, `anyx resolve`, `anyx resolve-entry`, `anyx store`, and `anyx prune`.
- Detect already-installed compatible packages and corrupted/missing catalog packages before reinstalling.
- Keep npm registry interoperability without asking developers to run npm commands.

## Milestone 10 - Frontend templates

- **Status:** Implemented and Windows live-tested. React/TypeScript/Tailwind and Vite scaffolds are available through `anyx create/init`.
- Official JavaScript templates: Athenyx Vanilla (default) and Athenyx React. They share the same logo-branded responsive dashboard, session statistics, and two native examples: `app.getInfo()` and `app.ping()`.
- The provided logo is included in project assets and the favicon; it is embedded for the native window icon.
- Keep React, TypeScript, and Tailwind optional.
- Support browser-compatible npm packages through the frontend bundler.
- Detect and explain packages that require Node.js APIs or native Node addons; do not imply all npm packages run inside an OS WebView.
- Evaluate Node.js backend or worker integration only as a future optional capability.
- Provided templates: `vanilla-js`, `vanilla-ts`, `react-js`, `react-ts`, `react-ts-tailwind`.
- Scaffold files include `athenyx.toml`, `package.json`, `pnpm-lock.yaml`, `index.html`, Vite configuration, TypeScript configuration where applicable, CSS/assets, and example frontend entry files.
- `anyx create <directory> --template <template>` creates and installs a project.
- `anyx create <directory>` prompts for a template; Enter chooses Vanilla JavaScript (HTML, CSS, and plain JavaScript), and users can also enter 1-5 or a template name.
- `anyx init [directory] --template <template>` initializes the current or specified directory.
- `anyx run dev` stages dependencies temporarily and starts the configured Vite development script.
- `anyx run build` stages dependencies, runs Vite build, synchronizes the package catalog, and removes project-local `node_modules`.
- macOS/Linux native template runner validation remains pending.

## Milestone 11 - Production builds

- **Status:** Implemented partially; Windows portable workflow validated. Native macOS/Linux packaging and a distributable installer remain open.
- `anyx build` creates an assembled app/frontend/backend at `build/assembly`; `anyx package` creates the configured portable ZIP.
- The integrated `anyx` executable is staged under the app name; it loads the packaged frontend through a local file URL. Windows also needs the `WebView2Loader.dll` sidecar and system WebView2 Runtime.
- Vite templates use relative asset URLs. Paths are constrained to the project, output recursion is excluded, and symlinks are refused during assembly.
- Windows smoke testing verified static assembly, custom `package.output`, ZIP extraction, a generated Vite build, and launching an extracted runtime outside its package directory.
- Only `portable` ZIP is implemented. MSI/EXE installers, DMG, DEB, RPM, AppImage, signing, notarization, updates, and associations are not implemented.
- macOS/Linux native builds and package launches remain to be tested on their native operating systems.

## Milestone 12 - Performance, Security, Documentation and Final Release Preparation

**Status:** Final milestone; in progress. This merges all former Milestone 13 work. There is no Milestone 13.

### Original performance and security scope retained

- Measure startup, idle CPU, memory, IPC, storage, and package size on recorded hardware/OS configurations. Measure the Rust process separately from the full WebView process tree.
- Treat 10 MB Rust-process memory as a stretch target, not a whole-app guarantee. Do not trade safety or stability for size.
- Avoid unnecessary WebViews, processes, threads, polling, timers, IPC, and wakeups. Release window, WebView, event, and backend resources on close.
- Measure active/idle CPU and power behavior, frontend loading, multiple windows, and long-running stability. Do not claim zero CPU or better performance without repeatable measurements.
- Audit Rust runtime, IPC validation/correlation, permission enforcement, WebView navigation/bridge, native APIs, build scripts, package integrity, paths, manifests, backends, and failure cleanup.
- Review dependency integrity, licenses, and known vulnerabilities without blind upgrades. Do not expose credentials in logs or package output.
- Fix critical security issues and add regression tests. Surface WebView/backend failures rather than hiding them.
- Validate Windows, macOS, and Linux on native runners; clearly separate tested, implemented-unverified, partial, and unsupported behavior.

### Documentation and developer experience merged from Milestone 13

- Publish beginner-oriented introduction, source installation, getting started, configuration, frontend, API, native API, backend, build/package, troubleshooting, and advanced-development guides.
- Maintain accurate JavaScript/TypeScript API, CLI, configuration, platform, glossary/FAQ, release-note, and migration references.
- Include working tutorials for HTML, React, Tailwind, native APIs, JavaScript API, backend integration, frontend-only apps, and production builds. Do not present unvalidated backend adapters as supported.
- Make installation and examples reproducible; verify commands, links, signatures, configuration, backend behavior, and packaging documentation against code.
- Describe what is implemented, validated, partial, unsupported, or not yet distributed; do not fabricate results or promises.
- Prepare an Athenyx developer distribution containing CLI, runtime, SDK/API source, templates, prerequisites, and documentation. Verify it works outside the development repository.

### Final release preparation

- Run complete workspace/unit/integration tests, strict lint, CLI checks, example builds, and available native launch/package tests.
- Record repeatable before/after benchmarks and all missing platform/environment coverage.
- Review release version, changelog, known limitations, minimum system requirements, install/upgrade/uninstall path, and release notes.
- Do not mark the project ready while critical bugs, packaging gaps, missing developer distribution, untested platform requirements, or incomplete public docs remain.

### Execution stages

1. Audit roadmap and implementation; preserve the original requirements.
2. Measure performance baselines before optimization.
3. Improve resource management based on measured behavior.
4. Audit and harden security boundaries; add regression tests.
5. Optimize and compare repeatable benchmarks.
6. Validate supported operating systems natively.
7. Publish and verify the developer documentation and examples.
8. Run final integration tests and validate the developer distribution/release information.

### Work completed in this pass

- Production manifests now carry an explicit native capability allowlist.
  Configured names are validated; new projects and legacy manifests default to
  `app.read`, and the packaged runtime rejects unknown capabilities.
- Tightened HTTP(S) navigation to the initial page's exact loopback origin
  rather than vulnerable `localhost` string prefixes or arbitrary local
  services. Remote lookalike domains are rejected.
- Runtime manifest paths are canonicalized and checked against their allowed
  assembly directories, including symlink resolution. Backend child processes
  are owned immediately so validation or later spawn failures clean up
  already-started processes.
- Configured backend `start_command` launches the executable directly with
  quoted arguments, not through an implicit shell. Build commands remain
  documented trusted shell execution.
- Windows end-to-end packaging with a read-only permission manifest passed;
  the extracted package included `WebView2Loader.dll` and its runtime smoke
  launch exited successfully.
- Added `anyx dev-package` to assemble a pre-release developer kit with the
  single CLI/runtime executable, Windows WebView2 loader, SDK/source crates,
  examples, templates, and docs. Its assembly is unit-tested; no distributable bundle was generated
  in this session, and legal notices/public-release readiness remain open.
- Workspace tests and strict Clippy passed on the Windows host. Native
  macOS/Linux tests, long-session benchmarks, public distribution, and release
  installers remain open. The final milestone is not complete.
