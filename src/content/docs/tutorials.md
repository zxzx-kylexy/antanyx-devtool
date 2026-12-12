# Tutorials

This page gives you a short path from a blank project to a useful desktop
feature. Start with the template that matches your preferred frontend style.

## Tutorial 1: plain HTML and JavaScript

Create a small static page with a native information button:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Notes</title>
  </head>
  <body>
    <h1 id="status">Ready</h1>
    <button id="info">Read app info</button>
    <script>
      document.querySelector("#info").addEventListener("click", async () => {
        const info = await window.athenyx.app.getInfo();
        document.querySelector("#status").textContent = info.name;
      });
    </script>
  </body>
</html>
```

Use a `static` frontend and set `frontend.entry = "index.html"`. Native bridge
calls work inside an Anyx WebView; they do not become browser APIs when the page
is opened in an ordinary browser.

## Tutorial 2: React or TypeScript

Create a ready-to-run project instead of assembling the toolchain manually:

```bash
anyx create react-app --template react-ts
anyx create styled-app --template react-ts-tailwind
```

Then use the normal workflow:

```bash
cd react-app
anyx run dev
anyx package
```

## Tutorial 3: listen for a window event

The JavaScript API can subscribe to native window events:

```js
const unsubscribe = window.athenyx.events.on("window.resized", ({ width, height }) => {
  console.log(`Resized to ${width} x ${height}`);
});

// Call unsubscribe() when the view is disposed.
```

See the [API reference](./api/javascript.md) for event names, permissions, and
platform limits.

## Tutorial 4: add a backend later

Start frontend-only. Add a backend only when your project needs a separate
process or language runtime. The builder can compile Rust backends and can run
custom build commands for Python, Node.js, C/C++, Dart, or another toolchain.

Read [backend integration](./backend-integration.md) first. Anyx does not yet
provide a universal frontend-to-backend protocol, automatic restart, or health
check.

## Tutorial 5: build and share

When the app is ready:

```bash
anyx build
anyx package
```

Test the resulting package on the same operating system and desktop environment
where it will be used. The operating-system WebView is a real runtime dependency.
