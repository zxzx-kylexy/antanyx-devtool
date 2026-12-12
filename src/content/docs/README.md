# Anyx Developer

Anyx is a Rust desktop runtime for HTML, CSS, JavaScript, and browser-compatible
frontend tools. It uses the operating system's WebView and explicit native IPC
capabilities instead of bundling a separate browser engine.

Anyx is developed by Psoft Company in Rwanda, with a focus on helping young
YouTube developers and software builders turn web skills into desktop apps.

## Start building

```bash
anyx create my-app --template vanilla-js
cd my-app
anyx run dev
anyx build
anyx package
```

Read the [getting started guide](./getting-started.md) for the complete path.

## Development status

The CLI, runtime foundation, native window system, WebView integration, bridge,
JavaScript API, templates, package workflow, and portable packaging path are in
the pre-release project. Platform adapters target Windows, macOS, and Linux.
Native prerequisites and feature availability still depend on the target
operating system and desktop session.

Installer formats, signing, automatic updates, file associations, and a universal
backend communication protocol are not implemented yet. Read the [platform
support matrix](./platform-support.md) before distributing an app.

## Creator

Ngirimana Maurice is the creator of Anyx, a software engineering student in
Rwanda.

- Phone: 0795611343
- Email: ngirimanamaurice8@gmail.com
