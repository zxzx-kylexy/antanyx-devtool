# Athenyx

<p align="center">
  <img src="public/logo.png" alt="Athenyx Logo" width="180" />
</p>

<p align="center">
  <strong>A Rust-powered desktop runtime for modern web technologies.</strong>
</p>

<p align="center">
  Build desktop applications using HTML, CSS, JavaScript, and modern frontend frameworks — with access to native operating system capabilities.
</p>

---

## Introduction

**Athenyx** is a Rust-based desktop runtime designed to bring modern web development into native desktop applications.

It allows developers to build application interfaces using familiar web technologies such as **HTML, CSS, and JavaScript**, while Athenyx manages the native desktop environment and provides access to operating system functionality.

Instead of bundling a separate browser engine, Athenyx uses the operating system's native WebView to render application interfaces. This creates a foundation for lightweight desktop applications with a familiar frontend development experience.

Athenyx is designed to make desktop application development more accessible, flexible, and developer-friendly without abandoning the performance and capabilities of a native runtime.

## Why Athenyx?

Athenyx brings together the flexibility of web development and the capabilities of native desktop software.

- **Rust-powered runtime** — Native application infrastructure built with Rust.
- **Web-based interfaces** — Build interfaces with HTML, CSS, JavaScript, and browser-compatible frontend tools.
- **Native WebView** — Use the operating system's WebView instead of bundling another browser engine.
- **JavaScript native APIs** — Interact with supported desktop capabilities through the Athenyx JavaScript API.
- **Frontend flexibility** — Work with Vanilla JavaScript, TypeScript, React, and supported frontend tooling.
- **Developer CLI** — Create, run, build, and package Athenyx projects using the `anyx` command-line tool.
- **Optional backend integration** — Integrate separate backend processes when your application requires additional functionality.
- **Security-conscious architecture** — Use validated IPC, capability permissions, and application security boundaries.

## How It Works

Athenyx combines a native Rust runtime with a web-based frontend.

```text
       Athenyx Application
               |
       +-------+-------+
       |               |
   Frontend        Native Runtime
       |               |
 HTML / CSS / JS      Rust
       |               |
       |          Native APIs
       |               |
       +-------+-------+
               |
        Operating System
               |
         Native WebView
```

The frontend is responsible for the application's interface. The Rust runtime manages native desktop functionality, window infrastructure, and communication between the frontend and supported native capabilities.

Applications can also integrate external backend processes when needed.

## Getting Started

Athenyx provides the `anyx` command-line tool for working with projects.

The development tools are currently built from the Athenyx repository.

### 1. Get the source code

```bash
git clone <YOUR-REPOSITORY-URL>
cd <YOUR-REPOSITORY-DIRECTORY>
```

Replace the placeholders with your actual public repository URL and directory name.

### 2. Build the developer tools

Follow the instructions in the [Installation Guide](./docs/installation.md) to build the Athenyx developer tools from source.

### 3. Create a project

```bash
anyx create my-app
```

Choose one of the supported project templates.

### 4. Run the application

```bash
cd my-app
anyx run dev
```

### 5. Build and package

```bash
anyx build
anyx package --release
```

See the [Getting Started Guide](./docs/getting-started.md) and [Production Builds](./docs/production-builds.md) for the complete workflow.

## Frontend Support

Athenyx provides official templates for different frontend development preferences.

| Template | Description |
|---|---|
| `vanilla-js` | JavaScript without a frontend framework |
| `vanilla-ts` | TypeScript without a frontend framework |
| `react-js` | React with JavaScript |
| `react-ts` | React with TypeScript |
| `react-ts-tailwind` | React, TypeScript, and Tailwind CSS |

Developers can choose the approach that best fits their application.

See [Official Templates](./docs/templates.md).

## Documentation

The documentation is the primary reference for understanding Athenyx, creating applications, using its APIs, and working with its development tools.

### Learn Athenyx

1. [Introduction — What Athenyx is and how it works](./docs/introduction.md)
2. [Installation — Build the developer tools](./docs/installation.md)
3. [Getting Started — Create your first application](./docs/getting-started.md)
4. [Project Configuration — Understand project settings](./docs/project-configuration.md)
5. [Tutorials — Build applications and use native APIs](./docs/tutorials.md)
6. [Templates — Explore the official project templates](./docs/templates.md)

### API and Technical Reference

- [JavaScript and TypeScript API](./docs/api/javascript.md)
- [CLI Reference](./docs/cli-reference.md)
- [Project Configuration](./docs/project-configuration.md)
- [Architecture Overview](./docs/architecture/overview.md)
- [Backend Integration](./docs/backend-integration.md)
- [Platform Support](./docs/platform-support.md)

### Development and Operations

- [Production Builds](./docs/production-builds.md)
- [Security Model](./docs/security.md)
- [Performance](./docs/performance.md)
- [Troubleshooting](./docs/troubleshooting.md)
- [Testing](./TESTING.md)
- [Changelog](./CHANGELOG.md)

## Architecture and Technology

Athenyx uses a native runtime architecture built around the following technologies:

| Component | Technology |
|---|---|
| Native runtime | Rust |
| Application interface | HTML, CSS, JavaScript |
| Frontend frameworks | React and supported web tooling |
| Native rendering | Operating system WebView |
| Native communication | Validated IPC |
| Developer tooling | `anyx` CLI |
| Optional backend | External application processes |

The runtime and its frontend communicate through controlled native interfaces. Security permissions and IPC validation help define which native capabilities an application can access.

For a deeper technical explanation, see the [Architecture Overview](./docs/architecture/overview.md).

## Current Development Status

<em>Athenyx 0.1.0 — Development Release</em>

Athenyx is currently in active development. This documentation describes the implementation and platform behavior available in the current development release.

The following limitations are important to understand:

- There is currently no official downloadable Athenyx developer installer.
- There is no published official documentation website yet.
- Contributors can create an unsigned pre-release developer ZIP using `anyx dev-package`. This is not an official distribution.
- The CLI and runtime are linked into a single `anyx` executable built from the repository.
- Production application packaging currently produces a portable ZIP.
- Windows has current end-to-end native validation.
- Native validation for macOS and Linux remains outstanding.
- Production packaging does not currently generate MSI, DMG, DEB, RPM, or AppImage installers.

Platform support and implementation status can change as development progresses.

Before distributing an application, review the [Platform Support Matrix](./docs/platform-support.md).

## Contributing

Contributions, testing, technical feedback, and improvements are valuable to the development of Athenyx.

Before contributing, review:

- [Architecture Overview](./docs/architecture/overview.md)
- [Testing Guide](./TESTING.md)
- [Security Documentation](./docs/security.md)
- [Changelog](./CHANGELOG.md)

Please ensure that proposed changes are tested and documented appropriately.

## Project Roadmap

Athenyx is an evolving project. Its future development is guided by improvements to the runtime, developer experience, native APIs, platform support, security, and application packaging.

For current development priorities, see the [Project Roadmap](./ROADMAP.md).

## License

Check the repository's license file for the terms under which Athenyx is distributed.

---

<p align="center">
  <strong>Athenyx</strong>
  <br />
  Modern web technologies. Native desktop applications. Rust-powered infrastructure.
</p>
