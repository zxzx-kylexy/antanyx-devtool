# CLI reference

`anyx` is the command you use to create, develop, build, and package an Anyx
project. The command names are the same on Windows, macOS, and Linux.

## The everyday workflow

```bash
anyx create my-app --template vanilla-js
cd my-app
anyx run dev
anyx build
anyx package
```

## Project commands

| Command | What it does |
|---|---|
| `anyx create <directory>` | Create a new project. Add `--template <id>` to choose a template. |
| `anyx init [directory]` | Initialize an existing or current directory. |
| `anyx doctor` | Check Node.js discovery and the current project configuration. |
| `anyx run dev` | Start Vite and open the live frontend in the native desktop window. |
| `anyx run <script>` | Run another package script with the project dependencies available. |
| `anyx build` | Build the frontend and assemble the desktop application. |
| `anyx package` | Build the application and create the configured portable ZIP. |
| `anyx dev-package` | Create an unsigned developer kit from the Athenyx source workspace. |

## Package commands

```bash
anyx add react
anyx install
anyx remove react
anyx update
anyx list
anyx graph
anyx repair
anyx resolve react src/main.tsx
anyx resolve-entry src/main.tsx
anyx store path
anyx prune
```

Packages are resolved through the shared Athenyx/pnpm store while each project
keeps its own manifest and lockfile.

## Useful options

- `--template <id>`: `vanilla-js`, `vanilla-ts`, `react-js`, `react-ts`, or
  `react-ts-tailwind`.
- `--release` or `-r`: build optimized Rust output.
- `--target <triple>`: choose a Rust target that matches the host operating
  system for packaging.
- `doctor --node-path <path>`: choose a Node.js executable or directory.
- `--help`: show help for a command.
- `--version`: show the installed Anyx version.

## Commands that run project code

Package installation disables dependency lifecycle scripts. `anyx run`, frontend
build scripts, backend build commands, and custom build steps are explicit
developer actions and can execute code from the project. Review a project before
running it if it came from another author.
