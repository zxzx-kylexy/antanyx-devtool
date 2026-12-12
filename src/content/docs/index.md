# Anyx documentation

Anyx is a Rust-powered desktop runtime for web developers. Build your interface
with HTML, CSS, JavaScript, React, TypeScript, or Vite, then run it as a focused
desktop application using the operating system's WebView.

This documentation is organized as a simple path from your first project to
advanced desktop features. The same `anyx` commands are used on Windows, macOS,
and Linux. Each operating system has its own WebView and desktop prerequisites;
see the [platform support guide](./platform-support.md) before packaging.

## Start here

1. [Understand Anyx](./introduction.md)
2. [Install the developer tools](./installation.md)
3. [Create your first app](./getting-started.md)
4. [Choose a template](./templates.md)
5. [Build a real feature](./tutorials.md)

## The zero-to-hero workflow

Once `anyx` is available in your terminal, the complete beginner workflow is:

```text
anyx create first-app --template vanilla-js
cd first-app
anyx run dev
anyx build
anyx package
```

`anyx run dev` opens your live development app. `anyx build` prepares the
production assembly. `anyx package` creates the portable archive configured for
your project.

## Reference

- [JavaScript and TypeScript API](./api/javascript.md)
- [CLI commands](./cli-reference.md)
- [Project configuration](./project-configuration.md)
- [Production builds](./production-builds.md)
- [Backend integration](./backend-integration.md)
- [Platform support](./platform-support.md)

## Operations and safety

- [Troubleshooting](./troubleshooting.md)
- [Security model](./security.md)
- [Performance](./performance.md)
- [Testing guide](./TESTING.md)

## Project information

- [Architecture overview](./architecture/overview.md)
- [Development roadmap](./ROADMAP.md)
- [Repository README](./README.md)

## Release status

Anyx is a pre-release developer tool. There is not yet an official installer or
signed public distribution. The source project can create an unsigned developer
kit with `anyx dev-package`, and application packaging currently produces a
portable ZIP. Installer formats, signing, automatic updates, and platform-native
installer testing are still separate release work.
