# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A React expense tracker used as the starter project for a Claude Code course. Per the README, it **intentionally** has a bug, a poor UI and messy code, which are fixed step by step during the course. Don't fix or refactor these unless asked.

## Commands

```bash
npm install
npm run dev       # Vite dev server at http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build
npm run lint      # ESLint over the whole repo
npx eslint src/App.jsx   # lint a single file
```

No test framework is set up, so there are no tests to run.

## Architecture

Plain JavaScript/JSX (no TypeScript) on React 19 and Vite, with no router, state library or backend.

`src/App.jsx` owns the only shared state, `transactions` (with hardcoded seed data), and composes three components. State is in memory only, so a reload resets to the seed data.

| Component | Receives | Owns |
|---|---|---|
| `Summary` | `transactions` | nothing; derives income, expenses and balance on each render |
| `TransactionForm` | `onAdd` | input state; builds the full transaction (including `id` and `date`) |
| `TransactionList` | `transactions`, `onDelete` | type and category filter state |

Keep UI state inside the component that uses it, and pass changes to `transactions` up to `App` through callbacks. Because the filters live in `TransactionList`, they don't affect the totals in `Summary`.

Components import no CSS of their own: their class names are styled from `src/App.css`, which `App` imports.

A transaction is `{ id, description, amount, type, category, date }`:

- `amount` is a number. Form input values are strings, so convert with `Number()` before storing.
- `type` is `"income"` or `"expense"`.
- `category` comes from the `categories` array in `src/categories.js`, which drives both the form and filter dropdowns.
- `date` is a `YYYY-MM-DD` string.

## Lint configuration

`no-unused-vars` ignores variables whose names start with an uppercase letter or underscore.
