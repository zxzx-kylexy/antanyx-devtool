# Backend integration

Start with a frontend-only app. Add a backend when you need a separate process,
a different language, or work that should not live in the WebView.

Anyx can build and start an optional backend process, but it does not currently
define a universal backend IPC protocol, health API, automatic restart policy,
or language-specific SDK. Choose a local communication method yourself and do
not expose an unauthenticated service publicly.

## Rust backend

```toml
[[backends]]
id = "worker"
kind = "rust"
directory = "backend"
entry = "worker"
output = "dist"
start_command = "worker"
```

The builder runs the Rust build in `backend`, copies the output into `dist`, and
stages it under `build/assembly/backends/worker`.

## Python, Node.js, and custom tools

These are command-based integrations, not maintained language adapters. The
build command must create the configured output directory:

```toml
[[backends]]
id = "python-worker"
kind = "python"
directory = "backend"
build_command = "pyinstaller --distpath dist --onefile main.py"
entry = "main"
output = "dist"
start_command = "main"
```

Use the executable name and packaging tool for the target operating system. Anyx
does not install Python or Node.js, bundle interpreter dependencies, or define a
communication protocol for your backend.

## Lifecycle and safety

The runtime starts the configured child process in its staged backend directory
and terminates it when the desktop app exits. It does not currently monitor
health, restart a crashed backend, or wait for a custom readiness signal.

Build commands are trusted shell commands. Review them before running or
packaging a project from another author.
