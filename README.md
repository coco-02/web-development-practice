# Web Development Practice

A multi-page practice site built with plain HTML, CSS and JavaScript modules, using [Vite](https://vite.dev) for development and builds. No frameworks.

## Pages

- **Home**: an animated "constellation" canvas behind the hero, and a heading whose last line scrambles between phrases.
- **Projects**: a project list you can search and filter by category.
- **About**: an interactive terminal. Type `help` to see the commands.
- **Contact**: a form with live validation and a character counter. It fires confetti when you send it.

## Features

- Dark and light theme. Your choice is saved, and the new theme spreads out in a circle from where you click.
- Command palette (<kbd>Ctrl</kbd> + <kbd>K</kbd>) for jumping between pages and running actions.
- Page transitions using the CSS View Transitions API.
- Cards that tilt and buttons that pull towards the mouse, plus content that fades in as you scroll.
- Shared header and footer partials, added to each page at build time by a small Vite plugin.
- Accessibility: a skip link, ARIA labels, and support for `prefers-reduced-motion`.

## Getting started

You need [Node.js](https://nodejs.org).

```bash
npm install
npm run dev       # start the dev server
npm run build     # build to dist/
npm run preview   # serve the built site
```

## Project structure

```
├── index.html, projects.html, about.html, contact.html
├── partials/          # header.html, footer.html (included at build time)
├── css/               # variables, reset, main styles
├── js/
│   ├── main.js        # shared setup for every page
│   ├── modules/       # reusable pieces (theme, palette, tilt, confetti…)
│   └── pages/         # page-specific scripts
├── theme-init.js      # applies the saved theme before the page draws
└── vite.config.js     # multi-page build + HTML partials plugin
```

## Notes

- The contact form doesn't send anything yet. It pretends to submit, so it needs a backend before it can really send messages.
- The projects and skills data in `js/pages/projects.js` and `js/pages/about.js` are examples to replace with your own.
- `vite.config.js` turns on file-watch polling because the project lives on a Windows drive under WSL. You can remove that elsewhere.
