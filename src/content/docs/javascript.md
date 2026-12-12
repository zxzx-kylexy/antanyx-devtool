# JavaScript API

`@athenyx/core` is a framework-independent ES module with TypeScript declarations. The operating-system WebView also exposes the same API as `window.athenyx`.

## Application metadata

```js
import { app } from "@athenyx/core";

// Call after the initial application shell and essential state are ready.
await app.ready();
const info = await app.getInfo();
console.log(info.name, info.version);
const health = await app.ping();
console.log(health.ok);
```

`app.ready()` reports that the frontend's initial interface is ready. It is idempotent per WebView. When the runtime is configured to wait for frontend readiness, the primary native window remains hidden until this promise resolves; call it after essential UI setup, not after optional network or background work. The sample app uses this signal and reports startup timings through Rust tracing logs. The runtime also records the first pointer or keyboard interaction for first-interactive measurements.

In plain JavaScript without a module bundler:

```js
const info = await window.athenyx.app.getInfo();
```

The result is an `AppInfo` object. Native failures reject the promise with an `Error` named `AthenyxError` and a stable `code`, such as `PERMISSION_DENIED`.

## Clipboard text

```js
import { clipboard } from "@athenyx/core";

await clipboard.writeText("Copied from Athenyx");
const text = await clipboard.readText();
```

Clipboard access requires separate `ClipboardRead` and `ClipboardWrite` capabilities. Reading an empty clipboard, clipboard contention, or unsupported desktop clipboard services reject with a structured `AthenyxError`. Writes replace the system clipboard contents; applications should call them only in response to an intentional user action. Clipboard text is limited to 32 KiB.

## Native file dialogs

```js
import { dialogs } from "@athenyx/core";

const result = await dialogs.openFile({
  title: "Choose a document",
  filters: [{ name: "Text files", extensions: ["txt", "md"] }],
});

if (result.status === "selected") {
  console.log(result.path);
}
```

`dialogs.saveFile(options)` uses the native save dialog and accepts the same options: `title`, `directory`, `fileName`, and `filters`. Both methods resolve to either `{ status: "selected", path }` or `{ status: "cancelled" }`. Open and save dialogs require the separate `DialogOpen` and `DialogSave` capabilities. Dialogs only return a selected path; they do not read or write the selected file. Invalid options, native dialog failures, and paths that cannot be represented as UTF-8 reject with a structured `AthenyxError`. On Linux, the native dialog backend requires Zenity, KDialog, or YAD; if none is available, the call rejects with `DIALOG_FAILED`.

## Scoped text files

```js
import { appData, dialogs, files } from "@athenyx/core";

const selection = await dialogs.openFile();
if (selection.status === "selected") {
  const contents = await files.readSelectedText(selection.path);
}

await appData.writeText("settings.json", JSON.stringify({ theme: "dark" }));
const settings = await appData.readText("settings.json");
```

`files.readSelectedText(path)` works only for paths selected by the native open dialog during this app session and requires `FileRead`. `files.writeSelectedText(path, text)` similarly requires a path selected by the save dialog and the separate `FileWrite` permission. This API only supports UTF-8 text up to 2 MiB. It does not expose arbitrary filesystem paths.

`appData` reads and writes single file names in the OS-specific application data directory. It requires separate `AppDataRead` and `AppDataWrite` permissions; path separators and traversal are rejected. Do not store secrets in app data unless the application encrypts them.

## Notifications, tray, display, and lifecycle

```js
import { app, display, notifications, power, tray } from "@athenyx/core";

await notifications.show({ title: "Complete", body: "The task finished." });
const displayInfo = await display.getInfo();
await tray.setEnabled(true);
await power.setKeepAwake(true);
await app.setVisible(false);
```

Notifications require `NotificationSend`. `display.getInfo()` requires `DisplayRead` and returns the current window size/scale plus available monitor bounds and scale factors. `app.setVisible()` requires `LifecycleControl`. A tray icon requires `TrayControl`; its menu can restore the window or quit the app. `power.setKeepAwake()` requires `PowerControl` and prevents idle sleep while enabled; disable it or exit the app to release the OS inhibitor. Explicit user sleep and some OS policies can override this. Native availability can still vary by OS session and system policy, and backend failures reject instead of resolving as success.

## Global shortcuts and managed windows

```js
import { events, shortcuts, windows } from "@athenyx/core";

events.on("shortcut.pressed", ({ shortcut }) => console.log(shortcut));
await shortcuts.register("CTRL+SHIFT+KeyA");
await shortcuts.unregister("CTRL+SHIFT+KeyA");

const preferences = await windows.open({
  title: "Preferences",
  width: 640,
  height: 480,
  html: "<!doctype html><html><body><h1>Preferences</h1></body></html>",
});
console.log(preferences.id, windows.currentId);
await windows.close(preferences.id);
```

Global shortcuts require `ShortcutRegister`. The current backend supports Windows/macOS and Linux X11; Linux Wayland sessions do not provide this backend and will return a structured error. Explicitly unregister shortcuts when no longer needed.

`windows.open(options)` creates a managed native window with its own operating-system WebView, Athenyx bridge, and event subscriptions. `html` is required; optional settings are `title`, `width`, `height`, `resizable`, and `decorations`. Popups inherit the calling window's native API permissions except `TrayControl`, which is app-wide and remains available only to the root window. The runtime permits up to 16 managed windows per app, and popup HTML is limited to 32 KiB; dimensions must be between 100 and 4096 pixels. Remote URLs are not accepted as popup content.

The resolved object contains the new `id`; `windows.currentId` identifies the calling window. `windows.close(id)` closes the calling window itself or one of its direct child windows, and rejects attempts to close the root or another window's child. Closing a child through its native titlebar emits `window.closed` to its parent. Closing a parent also closes its child windows. The legacy `window.open("about:blank")` remains restricted and unmanaged; prefer `windows.open()` for app popups.

## Native window events

```ts
import { events } from "@athenyx/core";

const unsubscribe = events.on("window.resized", ({ width, height }) => {
  console.log(`Window size: ${width} x ${height}`);
});

unsubscribe();
```

Use `events.once` when a one-time event is more convenient. It resolves with the typed payload and supports cancellation and a timeout:

```ts
const controller = new AbortController();
const resize = events.once("window.resized", {
  signal: controller.signal,
  timeoutMs: 10_000,
});
```

Supported events are `window.focused`, `window.resized`, `window.scaleChanged`,
`window.closed`, `window.moved`, `window.minimized`, `window.maximized`,
`window.restored`, `window.fullscreenChanged`, `window.visibilityChanged`, and
`shortcut.pressed`. Their payloads are declared in `AthenyxEventMap`; `on`
returns an unsubscribe function. `once` rejects with an `AthenyxError` carrying
`ABORTED` or `EVENT_TIMEOUT` when cancelled or timed out. Event subscriptions
can also be created with `window.athenyx.events`.

## Custom titlebars and native window dragging

```js
import { windows } from "@athenyx/core";

await windows.minimize();
await windows.maximize();
await windows.restore();
await windows.toggleMaximize();
await windows.close();
await windows.startResize("south-east");
await windows.startDrag();
```

Window controls require `LifecycleControl`. `close()` with no ID closes the calling window: it closes the root or a managed child window according to the same ownership rules as titlebar closing.

For a borderless HTML titlebar, add `data-athenyx-drag-region` to the region that should start native dragging, and `data-athenyx-no-drag` to interactive descendants or controls:

```html
<header data-athenyx-drag-region>
  <strong>Athenyx Editor</strong>
  <button data-athenyx-no-drag>Settings</button>
</header>
```

The runtime starts a native drag for left pointer presses in a drag region and toggles maximization on a double-click, but it excludes interactive controls. Eight resize edges are available for HTML edge/corner handles:

```html
<div data-athenyx-resize="north-west"></div>
<div data-athenyx-resize="west"></div>
<div data-athenyx-resize="south-east"></div>
```

Supported edges are `north`, `north-east`, `east`, `south-east`, `south`, `south-west`, `west`, and `north-west`. Native platform support differs: drag and resize depend on Winit session/platform behavior. macOS drag-resize is not available through Winit's `drag_resize_window`; Wayland and other desktop sessions may impose cursor/grab limitations.

Additional window appearance methods include `setFullscreen`, `setAlwaysOnTop`, `setDecorations`, `setSize`, `setPosition`, `setMinSize`, and `setMaxSize`. All require `LifecycleControl` and validate dimensions.

Generated projects include `src/window.js`, an editable facade over native
window controls. Initial title, size, resizability, and decorations are
configured in the `[window]` section of `athenyx.toml`; runtime calls such as
`setDecorations(false)` require `lifecycle.control`.

## WebView desktop policies

```js
import { webview } from "@athenyx/core";

await webview.print();
const status = await webview.isDevtoolsOpen();
```

The WebView permits local application loading and HTTP(S) navigation only to the initial page's exact loopback origin, when that page is loopback. Remote navigation and `window.open` targets are denied. Downloads and WebView browser permissions are denied by default. Printing uses the operating system print flow where available. Devtools require a debug build or the package's `devtools` feature and remain platform-dependent.

## Availability and scope

The module facade requires an Athenyx WebView. Calling it elsewhere throws an `AthenyxError` with code `BRIDGE_UNAVAILABLE`; it does not silently substitute browser behavior.

## Permission reference

| API operations | Required capability |
|---|---|
| `app.getInfo()`, `app.ping()` | `AppRead` |
| `clipboard.readText()` / `writeText()` | `ClipboardRead` / `ClipboardWrite` |
| `dialogs.openFile()` / `saveFile()` | `DialogOpen` / `DialogSave` |
| `files.readSelectedText()` / `writeSelectedText()` | `FileRead` / `FileWrite` |
| `appData.readText()` / `writeText()` | `AppDataRead` / `AppDataWrite` |
| `notifications.show()` | `NotificationSend` |
| `display.getInfo()` | `DisplayRead` |
| `app.setVisible()` and window controls | `LifecycleControl` |
| `tray.setEnabled()` | `TrayControl` |
| `shortcuts.register()` / `unregister()` | `ShortcutRegister` |
| `power.setKeepAwake()` | `PowerControl` |

`app.ready()` is a startup signal, not a general privileged operation.
Packaged apps must declare required capabilities in
`[permissions].capabilities` in `athenyx.toml`; the default is `app.read`.
Managed child windows inherit the parent's effective permissions except
app-wide tray control. The development preview grants the full set.

The API does not expose arbitrary filesystem access, shell commands, or
file-association registration. Type declarations describe the available API
but do not imply that platform-specific features have been validated on every
operating system.

The `@athenyx/core` package source and declarations are present in this
repository, but the package is not published to a public registry and generated
templates do not automatically install it. Use `window.athenyx` in a bundled
application, or add the repository package through a local frontend setup.
