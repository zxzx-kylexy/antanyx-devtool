# Introduction

## What is Anyx?

Anyx lets you build a desktop application with the web skills you already have.
Your interface is made with HTML, CSS, JavaScript, React, TypeScript, or another
browser-compatible frontend tool. A Rust runtime hosts that interface in the
operating system's WebView.

The result is a small, focused developer workflow:

```text
Your frontend
     |
     v
System WebView  <---->  Anyx Rust runtime  <---->  Desktop capabilities
```

Anyx does not replace your frontend framework and does not bundle a separate
browser engine. Windows uses WebView2, macOS uses WKWebView, and Linux uses
WebKitGTK when the required system libraries are available.

## What you get

- `anyx` for creating projects, installing packages, running development, and
  producing builds.
- A validated JavaScript bridge for selected native features.
- Official Vanilla and React templates powered by Vite.
- Permission-controlled access to windows, files, clipboard, notifications, and
  other desktop features that are implemented for the target platform.
- Optional backend processes for projects that need more than a frontend.

## Your first three commands

After installation, create and open a project with:

```bash
anyx create hello-anyx --template vanilla-js
cd hello-anyx
anyx run dev
```

The development window opens with live reload. Edit the files in `src/`, save,
and see the result in the desktop window.

## Choose the right starting point

- Choose **Vanilla JavaScript** when you want the fewest moving parts.
- Choose **React** when your interface is made from reusable interactive views.
- Choose **TypeScript** when you want editor help for larger projects.
- Choose **Tailwind CSS** when you prefer utility classes for styling.
- Choose a **static frontend** when you already have HTML, CSS, and JavaScript
  and do not need Vite.

## Frontend and backend boundaries

Anyx does not add Node.js APIs to the WebView. Browser-compatible packages work
through the frontend bundler, while packages that require Node.js APIs or native
Node addons need a different design.

Optional backends can be built and started, but Anyx does not currently define a
universal backend IPC protocol, health service, or automatic restart policy. See
[backend integration](./backend-integration.md) before adding one.

## What is implemented today

The project is a pre-release. The command workflow and desktop runtime are
implemented, while installer creation, signing, automatic updates, and complete
native validation on every operating-system version remain release work. Use the
[platform support matrix](./platform-support.md) to check the boundary for your
machine instead of assuming that a dependency build proves native behavior.
