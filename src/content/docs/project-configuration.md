# Project configuration

Every Anyx project has an `athenyx.toml` file. It controls the app name, startup
window, frontend, permissions, build, package output, and optional backends.

## A beginner-friendly project

```toml
schema_version = 1

[app]
name = "Notes"
version = "1.0.0"

[window]
width = 1024
height = 768
resizable = true

[runtime]
log_filter = "info"

[frontend]
type = "vite"
directory = "."
output = "dist"
template = "vanilla-js"
dev_command = "dev"
build_command = "build"

[build]
release = false

[package]
output = "build"
format = "portable"
```

> In the example above, the runtime section should be written as `[runtime]`.

The generated templates contain a complete valid version. Keep the generated
file as your starting point and change one section at a time.

## Native permissions

Packaged apps start with `app.read` only. Add capabilities explicitly:

```toml
[permissions]
capabilities = ["app.read", "clipboard.read", "clipboard.write"]
```

Available names include `app.read`, `clipboard.read`, `clipboard.write`,
`dialog.open`, `dialog.save`, `file.read`, `file.write`, `app_data.read`,
`app_data.write`, `notification.send`, `display.read`, `lifecycle.control`,
`tray.control`, `shortcut.register`, and `power.control`.

Unknown or repeated names fail validation. Only grant the operations the app
actually needs.

## Important sections

| Section | Purpose |
|---|---|
| `[app]` | Application name and version. |
| `[window]` | Startup title, size, decorations, and resizability. |
| `[frontend]` | Frontend type, source directory, entry, output, and scripts. |
| `[permissions]` | Native capabilities available to the packaged app. |
| `[tools]` | Optional Node.js, pnpm, package store, and modules locations. |
| `[build]` | Release mode, target, and trusted custom build steps. |
| `[package]` | Portable archive format and output directory. |
| `[[backends]]` | Optional Rust or command-built processes. |

Project paths cannot use parent traversal or unsafe absolute paths. The builder
also rejects symbolic links during assembly.

## Backend example

```toml
[[backends]]
id = "worker"
kind = "rust"
directory = "backend"
entry = "worker.exe"
output = "dist"
start_command = "worker.exe"
```

Read [backend integration](./backend-integration.md) before adding a backend.
Build commands are trusted code and should be reviewed before running them.
