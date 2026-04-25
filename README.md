# Portfolio

A personal portfolio built with HTML and Tailwind CSS.

## Structure

- `index.html` — Main entry point
- `sections/` — HTML partials for each page section
- `css/styles.css` — Custom styles (supplements Tailwind)
- `js/main.js` — JavaScript logic
- `assets/` — Images, icons, and fonts
- `tailwind.config.js` — Tailwind configuration

## Getting Started

Open `index.html` in a browser, or run a local server:

```bash
npx serve .
```

## Production Build (optional)

Install Tailwind CLI and compile a minified CSS file:

```bash
npm install -D tailwindcss
npx tailwindcss -i ./css/styles.css -o ./dist/output.css --watch
```
