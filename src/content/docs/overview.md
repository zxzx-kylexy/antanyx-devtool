# Athenyx Architecture Overview

## 1. Scope

This document is the architecture baseline for the original master specification and its additional requirements. It defines responsibility boundaries and implementation constraints; it does not claim that planned platform features have been implemented.

## 2. Environment baseline

- Development host: Windows 11 Professional, build 22621
- Architecture: x86_64
- Rust/Cargo: 1.100.1
- Host target: `x86_64-pc-windows-gnu`
- Rust toolchain: `stable-x86_64-pc-windows-gnu`
- MSYS2 UCRT64 is on `PATH`, but its Rust executables are rustup shims resolving to the rustup-managed stable toolchain. The native MSYS2 Rust package is available but not installed; the current compiler choice is being retained.
- At the initial Milestone 0 inspection, the workspace contained no source files.

Windows is the first development environment, not the limit of the architecture. Windows 10/11, macOS, and Linux are initial target operating systems. Do not introduce Windows-only assumptions in shared runtime, configuration, or public API code.

## 3. Integration of additional requirements

The extension clarifies and extends, rather than replaces, the original project direction:

| Requirement area | Existing direction retained | Clarification integrated |
|---|---|---|
| Platform support | Modular platform crate and consistent public API | Windows is first, but Windows 10/11, macOS, and Linux are targets from the beginning; validate OS behavior on native runners. |
| WebView | WRY candidate and WebView2 on Windows | Use the system WebView on each OS, detect prerequisites, provide guidance, and never silently bundle or substitute a browser engine. |
| Package storage | Athenyx-owned CLI and pnpm-style store investigation | Share content-addressable package contents only; keep each project's graph, versions, manifest, and lockfile independent. |
| Node.js/npm | Detect global Node.js and support npm ecosystem packages | Do not require per-project Node.js; distinguish browser-compatible packages from packages requiring Node.js APIs or native addons. |
| Performance | Measure startup, CPU, memory, IPC, and size | Include system WebView processes where measurable; do not infer low memory use from using a system WebView. |
| Capability behavior | Permissioned native APIs | Keep API contracts consistent where possible and return structured unsupported results instead of success-shaped fallbacks. |

Platform adapters, WebView prerequisite detection, and structured capability availability are required architectural boundaries. Individual native capabilities remain milestone-scoped. An optional backend/worker Node.js integration and less common OS integrations are future evaluations, not initial runtime requirements.

## 4. Runtime architecture

The runtime will be organized as a Rust workspace with independent responsibility boundaries:

| Component | Responsibility |
|---|---|
| `athenyx-runtime` | Application entry point, lifecycle composition, startup and shutdown |
| `athenyx-window` | Window creation, state, controls, positioning and events |
| `athenyx-webview` | WebView embedding and frontend resource loading |
| `athenyx-ipc` | Typed command transport, request correlation and event subscriptions |
| `athenyx-api` | Public native API implementations |
| `athenyx-security` | Capability configuration, permission enforcement and input policy |
| `athenyx-platform` | Platform-specific operating-system integrations |
| `athenyx-config` | Application and developer configuration |
| `athenyx-cli` | The `anyx` command-line experience |
| `packages/core` | JavaScript runtime API shared by frontend applications |
| `packages/types` | TypeScript declarations |

Crates must not expose unrestricted filesystem or process functionality by default. Module boundaries are architectural requirements, not a reason to create placeholder crates with no behavior.

`athenyx-platform` owns the boundary to OS-specific behavior. Shared runtime, WebView, and public API code should depend on its contracts rather than platform APIs directly. Platform modules and capability declarations should be introduced alongside the feature that uses them.

## 5. Native stack

The initial implementation should target Windows while keeping native integrations portable:

- Rust for native runtime code.
- Winit `0.30.13` is implemented as the initial cross-platform window backend. Tao remains a compatibility candidate only if WRY integration requires or proves better.
- WRY 0.58.2 as the operating-system WebView abstraction, integrated with Winit `0.30.13`.
- Windows: Microsoft Edge WebView2 Runtime.
- macOS: Apple's WKWebView.
- Linux: WebKitGTK and its required system libraries.
- Native Windows APIs only where Tao/WRY do not provide the required behavior.
- Tokio only for genuinely asynchronous work.

Do not bundle Chromium or another full browser engine by default. Detect required WebView runtime/system dependencies and provide useful installation guidance when they are missing. Do not silently substitute a different engine. Isolate WebView creation, resource loading, runtime detection, and cleanup behind a platform-independent interface. Document per-OS runtime and packaging prerequisites.

Validate actual rendering and lifecycle on native Windows, macOS, and Linux runners. Cross-compilation alone does not establish that a WebView works. A system WebView avoids bundling another engine but does not guarantee low application memory use; WebViews may consume memory in separate operating-system processes.

Tao/WRY compatibility and the Winit alternative must be validated with small real builds before final dependency selection. The candidate dependencies report Rust 1.92 minimum; installed Rust 1.100.1 satisfies that version.

## 5.1 Executable distribution

The developer-facing executable is `anyx` (`anyx.exe` on Windows). The CLI
depends on the WebView host library and enters application mode when an app
manifest is beside the executable; the build assembler stages that same binary
under the app's name. The WebView host is not shipped as a second Athenyx
executable, and Chromium is not bundled.

Rust workspace crates are linked into the executable. Native dependencies are
not all part of that Rust binary:

| Platform | Required external runtime |
|---|---|
| Windows | `WebView2Loader.dll` beside the executable and the system Microsoft Edge WebView2 Runtime. GNU toolchain runtime DLL requirements must also be verified for clean-machine distribution. |
| macOS | System WKWebView frameworks. |
| Linux | System GTK/WebKitGTK libraries and a supported desktop session. |

This is a one-Athenyx-executable layout, not a claim that every target can be
distributed as one self-contained file. The developer bundle contains `anyx`,
required platform sidecars, source, templates, and docs; graphical installer
work remains separate.

## 6. Cross-platform abstraction

Keep the public JavaScript/TypeScript API consistent wherever platform behavior permits. Route platform-specific capabilities through focused adapters rather than embedding operating-system calls in shared API and runtime code.

Platform-specific implementations are expected for:

- Native window creation, decoration, titlebars, and lifecycle.
- Dialogs and restricted filesystem access.
- Clipboard, notifications, tray, and global shortcuts.
- Displays, scaling, and screen information.
- Application lifecycle, file associations, power, and other system integration.

Shared code defines stable operation contracts and structured errors/results. A platform backend must report unsupported or materially different behavior clearly; it must not fake success. Maintain a platform capability matrix, and add adapters only when a milestone implements a real capability rather than creating empty platform modules in advance.

## 7. JavaScript-to-Rust bridge

The initial `athenyx-ipc` implementation uses:

- Explicit command names.
- Typed request and response schemas.
- Unique request identifiers.
- Promise-based JavaScript responses.
- Typed subscription events.
- Structured errors.
- Permission checks before native operation dispatch.
- Input validation at the trust boundary.
- No arbitrary shell or filesystem capabilities in default applications.

WRY's one-way IPC callback is routed through the Winit event loop; responses and native events are evaluated on that UI thread. The initial `app.getInfo` command is permission-gated and returns only application metadata. There are no cancellable native operations yet; cancellation should be added with an asynchronous operation that can meaningfully honor it.

The public API will be framework-independent and will support ordinary JavaScript, TypeScript, HTML, and compatible frontend frameworks.

The initial `@athenyx/core` package exposes application metadata, a bridge health check, and window events through a typed module and `window.athenyx`. One-time event waits support timeouts and local cancellation. Its package installation and frontend bundling are deferred to the CLI/package-management milestones.

The first Milestone 6 capability is text clipboard access through `athenyx-platform` and `arboard`. Read and write are separate permissions, IPC validates payload size, and the platform clipboard object is retained for the app lifetime to preserve clipboard ownership on Linux. Only Windows has been natively validated so far.

Milestone 6 adds permission-gated text file access only for dialog-selected paths and a single-file app-owned data directory; it does not grant arbitrary filesystem access. Notifications, display data, application visibility, tray, shortcuts, and idle-sleep inhibition use native adapters with structured failures. The current platform matrix is:

| Capability | Windows | macOS | Linux |
|---|---|---|---|
| Clipboard and native file dialogs | Implemented; manually tested | Implemented by dependencies; native test pending | Implemented by dependencies; native test pending; dialogs require Zenity/KDialog/YAD |
| Selected-file and app-data text | Implemented; manually tested | Implemented; native test pending | Implemented; native test pending |
| Notifications | Implemented; manually tested; system policy may reject | Implemented; native test pending | Implemented; notification service required; native test pending |
| Display and visibility | Implemented; manually tested | Implemented; native test pending | Implemented; native test pending |
| System tray | Implemented; manually tested | Implemented; native test pending | StatusNotifierItem backend; native host required; native test pending |
| Global shortcuts | Implemented; manually tested | Implemented; native test pending | X11 only; unsupported on Wayland; native test pending |
| Idle-sleep inhibition | Implemented; manually tested | Implemented; native test pending | Requires desktop/system inhibitor service; native test pending |
| Managed secondary windows | Implemented; manually tested | Implemented; native test pending | Implemented; native test pending |
| File-association registration | Deferred to installer/packaging milestone | Deferred to installer/packaging milestone | Deferred to installer/packaging milestone |

Managed windows use Winit top-level windows with one system WebView and independent IPC/event routing per window. They inherit caller permissions except app-wide tray control, allow up to 16 windows per app, and accept up to 32 KiB of inline HTML per popup. Dependency support is not proof of native behavior. The user has manually exercised the Windows implementation, including the managed popup API. Native macOS/Linux validation and the newly configured CI workflow's first run remain outstanding.

## 8. Security model

Every native capability is a separate permissioned surface. Applications declare required capabilities; the runtime validates and authorizes IPC operations before dispatch.

Initial security invariants:

- Restrict file access to explicit approved paths.
- Reject unapproved shell commands.
- Reject navigation outside approved application resources.
- Do not expose raw operating-system handles or unrestricted command strings.
- Keep WebView remote content disabled or isolated unless explicitly required.
- Fail closed when permission state or input is invalid.

## 9. Proposed workspace

```text
athenyx/
Cargo.toml
README.md
ROADMAP.md
CHANGELOG.md
TESTING.md

crates/
  athenyx-runtime/
  athenyx-window/
  athenyx-webview/
  athenyx-ipc/
  athenyx-api/
  athenyx-security/
  athenyx-platform/
  athenyx-config/
  athenyx-cli/

packages/
  core/
  types/

templates/
  vanilla/
  typescript/
  react/
  react-ts/
  react-tailwind/
  vanilla-tailwind/

tools/
  package-manager/
  build/

examples/
  basic-window/
  custom-titlebar/
  file-manager/
  multi-window/

tests/

docs/
  architecture/
  api/
  guides/
  milestones/
```

Milestone 1 will create only the workspace and runtime foundation required for that milestone. It will not precreate every directory in the proposed layout.

## 10. CLI and package-manager boundaries

The public CLI executable is `anyx`; developers should not need to invoke npm commands directly.

The CLI will own developer-facing commands, dependency management, project metadata, and diagnostics while delegating registry/package operations to a proven ecosystem implementation where appropriate. Evaluate pnpm's content-addressable package-store design or another mature implementation for reliability, performance, maintainability, ecosystem compatibility, and licensing rather than reconstructing npm registry infrastructure.

Share immutable, integrity-verified package contents across projects. Keep each project's dependency graph, version decisions, manifest, and lockfile independent; projects may use different React or other package versions. Use safe linking/referencing, reproducible installs, and cache/unused-package cleanup. Shared storage must never force projects into one shared dependency tree.

## 10. Milestone 9 package storage and resolution

`anyx` uses pnpm as the registry, resolution, integrity, and lockfile backend. pnpm is bootstrapped once into the Athenyx tool directory when a compatible direct executable or pnpm entry point is unavailable. The shared pnpm content-addressable store lives in the OS application data/cache convention and can be overridden with `[tools].package_store` or `ATHENYX_PACKAGE_STORE`.

Default locations:

- Windows: `%LOCALAPPDATA%\Athenyx\store\pnpm` and `%LOCALAPPDATA%\Athenyx\store\packages`
- macOS: `~/Library/Caches/Athenyx/pnpm-store` and `~/Library/Caches/Athenyx/store/packages`
- Linux: `$XDG_CACHE_HOME/athenyx/pnpm-store` or `~/.cache/athenyx/pnpm-store`, with catalog siblings under the Athenyx store directory

After install, add, remove, or update operations, Athenyx synchronizes package directories into a central package catalog and writes SHA-256 file metadata. It removes its external dependency link without deleting unmanaged project-local package files. Projects keep `package.json` and `pnpm-lock.yaml`, while imports are resolved by `athenyx-package` from the project lockfile and central catalog.

Supported package workflows include `anyx add`, `anyx install`, `anyx remove`, `anyx update`, `anyx list`, `anyx graph`, `anyx repair`, `anyx resolve`, `anyx resolve-entry`, `anyx store`, and `anyx prune`. Already-installed compatible dependencies are reported without downloading or reinstalling. Missing or corrupted catalog files trigger a force-repair install.

Package installation, add, update, and repair operations use pnpm with dependency lifecycle scripts disabled. `anyx run` remains an explicit developer choice for project scripts. The bootstrap tool package is fetched through the existing npm CLI, while registry resolution and project dependency operations use pnpm.

Module resolution is project-aware and version-aware. It supports package entry points and exports/subpaths, relative imports, transitive catalog lookup, package-origin metadata, and entry-point import discovery. It does not transform TypeScript or CSS and does not provide a frontend bundler; bundling remains a separate Milestone 11 responsibility.

For frontend tooling:

- Detect and use compatible globally installed Node.js installations.
- Milestone 7's initial compatibility baseline is Node.js 22 or newer; Node.js remains optional for native runtime use.
- Search `PATH`, conventional OS install directories, supported version-manager directories, and (on Windows) Node.js registry install records, without recursively scanning whole drives.
- Allow an executable or containing directory to be selected by `anyx doctor --node-path`, `ATHENYX_NODE`, or `[tools].node_path`, in that precedence order before automatic discovery. Invalid explicit selections fail rather than being ignored.
- Report the selected executable, version, discovery source, and `PATH` status.
- Avoid installing Node.js inside each project.
- Reuse shared tooling across projects.
- Keep lifecycle scripts and package installation behind a safe, documented policy.

Browser-compatible npm packages can be bundled into the frontend. A system WebView does not provide Node.js APIs, so packages requiring Node.js-only functionality or native Node addons are not automatically compatible. Diagnose and document these limitations; evaluate backend/worker-based Node.js integration only as an optional future capability.

## 11. Frontend freedom

Vite will be used for development and production builds where appropriate. Athenyx will not implement a JavaScript engine, browser engine, CSS engine, React replacement, or package registry.

Templates remain optional. The core API is independent of React and supported frontend frameworks.

Milestone 10 provides `anyx create`/`anyx init` scaffolds for vanilla JavaScript, vanilla TypeScript, React JavaScript, React TypeScript, and React/TypeScript/Tailwind. Templates use Vite-compatible package scripts and a strict `[frontend]` configuration. pnpm modules are kept outside the project in an external per-project Athenyx cache (or the configured `[tools].modules_dir`); during a script run, a temporary project-root `node_modules` link enables standard Node/Vite resolution and is removed when the command exits. Cleanup only removes Athenyx's link or an empty directory; it preserves unmanaged local package files. `anyx run dev` opens Vite in the native desktop window, and `anyx build` creates the full desktop assembly. Generated templates include an editable `src/window.js` API facade, with startup window settings in `[window]`. The templates do not make React or Tailwind mandatory.

Interactive project creation:

- `anyx create <directory>` and `anyx init [directory]` prompt for a template.
- Enter chooses Vanilla JavaScript (HTML, CSS, and plain JavaScript).
- Vanilla TypeScript uses HTML and CSS with TypeScript.
- React JavaScript uses React with plain JavaScript.
- React TypeScript uses React with TypeScript.
- React + TypeScript + Tailwind uses React, TypeScript, and Tailwind CSS.
- `--template <name>` keeps creation scriptable and noninteractive.

## 12. Performance and measurement

Performance claims require representative measurements; a system WebView does not imply minimal memory use. Avoid unnecessary processes, WebViews, threads, and polling; reuse resources safely and release them when no longer needed.

Before optimization claims, record:

- Hardware and operating system, tested on native runners for each supported platform.
- Rust, Cargo, and dependency versions.
- Window and WebView configuration.
- Runtime startup time.
- Window creation time.
- Idle memory and CPU use.
- Frontend load time.
- IPC round-trip latency.
- Release binary and application bundle size.

No performance target will be invented until measurements exist.

## 13. Testing strategy

Milestone 0 validation:

- Verify Rust/Cargo and active target.
- Verify workspace state.
- Review architecture and dependency decisions.

Milestone 1 and later:

- Unit tests alongside the crate that owns behavior.
- Workspace-level compile and formatting checks.
- Integration tests for IPC and lifecycle boundaries.
- Real application launch tests for window and WebView milestones.
- Separate native Windows 10/11, macOS, and Linux CI runners for platform-specific behavior.
- WebView runtime/system dependency detection and missing-dependency guidance on each OS.
- Explicit unsupported-capability results for operations unavailable on a given OS.
- Native rendering, lifecycle, and packaging tests; cross-compilation is not sufficient.
- Browser-compatible package tests and diagnostics for Node.js-only APIs/native addons.
- Clean-environment packaging tests for production builds.
- Security tests for permissions and untrusted input.
- Baseline performance measurements using recorded system conditions.

Performance tests record platform, OS version, hardware, WebView version, runtime version, and test conditions. Include memory attributable to WebView processes where measurable.

Tests must be executed and reported with results. Missing tools, runners, or platform environments must be stated explicitly; do not claim cross-platform behavior based solely on a Windows build.

## 14. Milestone completion discipline

Every milestone must:

1. Explain the goal.
2. Identify relevant architecture.
3. List files to create or modify.
4. Implement only the current milestone.
5. Run formatting checks.
6. Run unit tests.
7. Run integration tests where applicable.
8. Run a real application test where possible.
9. Fix failures.
10. Review implementation complexity.
11. Update documentation.
12. Update the roadmap and changelog.

The next milestone starts only after explicit approval of the current milestone report.
