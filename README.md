# ប្រព័ន្ធគ្រប់គ្រងសាលារៀន (School Management System)

A single-page school management dashboard built with **React + Vite**, with a Khmer-first UI.

## Features (demo UI)

- Dashboard overview (stats, attendance chart, calendar, alerts)
- Students, staff, academics, finance, communication, reports, administration, and mobile-app sections
- Single-file production build (`dist/index.html` with JS/CSS/favicon inlined)

## Tech stack

- React 19
- Vite 8
- Oxlint

## Project structure

```text
.
├── public/               # Static assets served as-is (favicon, icons)
├── src/
│   ├── assets/           # Images/SVGs imported by the app
│   ├── App.jsx           # Main application UI and sections
│   ├── App.css           # App-level styles
│   ├── data.js           # Demo data (nav, stats, tables, etc.)
│   ├── index.css         # Global styles / resets
│   └── main.jsx          # React entry point
├── index.html            # Vite HTML entry (Khmer fonts/meta)
├── vite.config.js        # Vite config + single-file build plugin
├── package.json
└── .oxlintrc.json
```

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — build to a single self-contained `dist/index.html`
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

## Build output

`npm run build` outputs a **single self-contained file**: `dist/index.html`  
(React app, CSS, and favicon inlined — no `assets/` folder, no extra requests). Open it directly in a browser or host it as a static file.

## Notes

- This repository currently contains demo/sample data in `src/data.js`.
- The React Compiler is not enabled (see [React Compiler docs](https://react.dev/learn/react-compiler/installation) if you want to add it).
