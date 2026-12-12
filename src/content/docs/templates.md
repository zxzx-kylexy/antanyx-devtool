# Official templates

Anyx includes five Vite-based templates. Start with Vanilla JavaScript when you
want the simplest path, or choose React and TypeScript as your app grows.

## Choose a template

| Template | Best for |
|---|---|
| `vanilla-js` | Plain HTML, CSS, and JavaScript with the fewest dependencies. |
| `vanilla-ts` | A small frontend that benefits from TypeScript. |
| `react-js` | Interactive screens built with React and JavaScript. |
| `react-ts` | React applications with typed data and props. |
| `react-ts-tailwind` | React and TypeScript projects styled with Tailwind CSS. |

## Create one

```bash
anyx create vanilla-app --template vanilla-js
anyx create react-app --template react-js
anyx create typed-app --template react-ts
anyx create tailwind-app --template react-ts-tailwind
```

If you leave out `--template`, Anyx opens a small chooser. Press Enter to select
Vanilla JavaScript.

## Develop and package

Every template uses the same commands:

```bash
cd my-app
anyx run dev
anyx build
anyx package
```

Vite is configured with a relative production asset base, so the packaged app
can load its CSS, JavaScript, and images from local files without a development
server.

## What the starter app demonstrates

The official samples show the Anyx logo, session information, and two safe native
API examples:

- **Get app information** calls `app.getInfo()`.
- **Ping the runtime** calls `app.ping()`.

These examples use the default `app.read` capability. Other APIs require their
own permissions in `athenyx.toml`.

## Customize your app

- Edit `src/main.js` in Vanilla or `src/App.jsx` in React.
- Edit `src/style.css` for the visual design.
- Replace `public/athenyx-logo.png` to change the starter branding.
- Edit `[window]` in `athenyx.toml` for startup size, title, and decorations.
- Add only the capabilities your app really uses.

See the [JavaScript API reference](./api/javascript.md) for available native
operations and their platform requirements.
