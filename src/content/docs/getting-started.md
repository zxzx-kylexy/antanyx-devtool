# Your first Anyx project

This guide takes you from an empty folder to a running desktop app and a
portable package. The commands are the same on Windows, macOS, and Linux once
the `anyx` command is available.

## 1. Create the project

Run this from the folder where you keep your projects:

```bash
anyx create first-app --template vanilla-js
```

Anyx creates a Vite frontend, an `athenyx.toml` configuration file, a package
manifest, a lockfile, and starter source files. The default Vanilla template is
plain JavaScript; no React or TypeScript is required.

Other templates are available:

```bash
anyx create react-app --template react-js
anyx create typed-app --template react-ts
anyx create tailwind-app --template react-ts-tailwind
```

## 2. Run it in development

Enter the new project and start the desktop development window:

```bash
cd first-app
anyx run dev
```

Keep this command running while you work. Edit `src/main.js` or `src/style.css`,
save the file, and the Vite development page refreshes in the native window.
Close the window when you are finished.

## 3. Understand the project

A basic Vanilla project looks like this:

```text
first-app/
  athenyx.toml       # app name, window, permissions, and build settings
  index.html         # frontend entry page
  package.json       # frontend scripts and packages
  pnpm-lock.yaml     # exact package versions
  src/
    main.js          # frontend entry point
    window.js        # optional native window helpers
    style.css        # application styles
  public/
    athenyx-logo.png
```

Start by changing the heading in `src/main.js`. Later, add an API call from the
[JavaScript API guide](./api/javascript.md).

## 4. Create a production build

Stop the development command, then run:

```bash
anyx build
```

The frontend is optimized and the desktop application is assembled in
`build/assembly`.

## 5. Create a portable package

```bash
anyx package
```

The archive is written to the directory configured by `[package].output`, which
is `build` by default. The package includes the application executable, the
frontend, the manifest, and the platform files required by the build.

On Windows, the computer running the app needs the Microsoft Edge WebView2
Runtime. On macOS, it uses WKWebView. On Linux, it needs the WebKitGTK and GTK
libraries required by the target desktop environment.

## 6. Add native permissions only when needed

The default packaged app receives only `app.read`. Add a capability in
`athenyx.toml` only when your app uses it:

```toml
[permissions]
capabilities = ["app.read", "clipboard.read", "clipboard.write"]
```

Read [project configuration](./project-configuration.md) for the full list and
[security](./security.md) for the reason permissions are explicit.

## You are ready

At this point you can build a frontend, run it as a desktop app, and package it.
Next, explore [templates](./templates.md), [tutorials](./tutorials.md), or the
[CLI reference](./cli-reference.md).
