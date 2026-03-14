# Momentum Workspace

A portfolio-quality Notion-style productivity web app built with React, JavaScript, HTML, CSS, Tailwind CSS, Zustand, markdown rendering, and drag-and-drop blocks.

## Features

- Create, edit, and delete notes organized into pages
- Rich block editor with `text`, `heading`, `checklist`, `code`, and `bullet` blocks
- Drag-and-drop block reordering powered by `@hello-pangea/dnd`
- Markdown preview generated from page blocks
- Auto-save with localStorage persistence
- Dark mode with instant theme switching
- Lazy-loaded route pages for dashboard, notes, tasks, and settings

## Tech Stack

- React + JavaScript
- Vite
- Tailwind CSS
- Zustand for global state
- React Router
- React Markdown
- `@hello-pangea/dnd`

## Installation

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Project Structure

```text
src
├ components
├ hooks
├ pages
├ store
├ styles
└ utils
```

## Core UX Notes

- The sidebar mirrors a Notion-style workspace shell with `Dashboard`, `Notes`, `Tasks`, and `Settings`.
- The notes view combines page navigation, a block toolbar, and a live editor surface.
- Pages persist automatically in `localStorage` using the `momentum-workspace` key.
- Markdown preview converts blocks into markdown so the editing flow and final output stay aligned.

## Example Screenshots

Example mock screenshots are included for documentation:

- `public/screenshots/dashboard-overview.svg`
- `public/screenshots/editor-dark.svg`

You can embed them in a portfolio, README preview, or project case study.

## Future Enhancements

- Add slash-command block insertion
- Support nested pages and templates
- Sync to a backend for multi-device collaboration
- Add keyboard shortcuts and inline formatting controls
