# The Ledger — React To-Do List

A fully functional to-do list app built with React (functional components + hooks). Styled as a running ledger: add entries, mark them settled, filter the page, and everything persists locally.

## Features

- **Add tasks** — empty/whitespace-only entries are rejected with inline feedback
- **Display tasks** — clean list view with a ledger-margin layout
- **Mark complete** — animated brass checkmark, strikethrough on completed text
- **Delete tasks** — instant removal, no confirmation friction
- **Edit tasks** — double-click any task text to rename it in place (Enter to save, Esc to cancel)
- **Filter tasks** — All / Pending / Completed tabs
- **Clear completed** — bulk-clear settled tasks
- **Persistence** — tasks are saved to `localStorage`, so your list survives a refresh
- **Responsive** — works down to small mobile widths
- **Accessible** — keyboard-focusable controls, visible focus rings, `aria` labels on icon-only buttons

## Tech stack

- React 18 (functional components, `useState`, `useEffect`, `useMemo`)
- Vite (build tooling / dev server)
- Plain CSS (custom design tokens, no framework)

## Project structure

```
todo-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── components/
        ├── TaskForm.jsx      # input + add button, validation
        ├── TaskList.jsx      # list rendering + empty states
        ├── TaskItem.jsx      # single task row: complete/edit/delete
        └── FilterBar.jsx     # All / Pending / Completed tabs
```

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Building for production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deploying (Vercel or Netlify)

**Vercel**
1. Push this repo to GitHub.
2. Import the repo at vercel.com → New Project.
3. Framework preset: Vite. Build command `npm run build`, output directory `dist`.
4. Deploy — Vercel gives you a live URL automatically.

**Netlify**
1. Push this repo to GitHub.
2. New site from Git at app.netlify.com.
3. Build command `npm run build`, publish directory `dist`.
4. Deploy.

## Notes on state management

All task state lives in `App.jsx` via `useState`, and is passed down to child components as props (`tasks`, `onToggle`, `onDelete`, `onEdit`, `onAdd`). Children never mutate state directly — they call the handler functions passed down, keeping a single source of truth at the top of the tree. `useEffect` syncs the task array to `localStorage` on every change; `useMemo` derives the filtered list without recalculating unnecessarily.
