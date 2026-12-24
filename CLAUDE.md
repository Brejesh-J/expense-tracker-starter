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

All app logic and UI are in `src/App.jsx`: the hardcoded seed transactions, form and filter state, derived totals and the table. State is in memory only, so a reload resets to the seed data.

A transaction is `{ id, description, amount, type, category, date }`:

- `amount` is stored as a **string**, both in the seed data and from the form input. The totals `reduce` with `+` therefore concatenates instead of adding.
- `type` is `"income"` or `"expense"`.
- `category` comes from the `categories` array in `App`, which drives both the form and filter dropdowns.
- `date` is a `YYYY-MM-DD` string.

## Lint configuration

`no-unused-vars` ignores variables whose names start with an uppercase letter or underscore.
