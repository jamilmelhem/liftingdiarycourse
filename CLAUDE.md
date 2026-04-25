# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **IMPORTANT**: Before writing any code, always read the relevant documentation file(s) in the `/docs` directory. These files define standards and conventions that must be followed. Do not assume defaults — consult `/docs` first.

@AGENTS.md
@docs/ui.md
@docs/data-fetching.md
@docs/data-mutations.md
@docs/auth.md
@docs/routing.md

## Commands

```bash
npm run dev      # Start dev server with Turbopack (default bundler)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

> `next build` does **not** run the linter automatically (changed in Next.js 16). Run lint separately.

## Architecture

- **Framework**: Next.js 16 with App Router (`src/app/`)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss`
- **Language**: TypeScript 5 with strict mode; path alias `@/*` → `./src/*`
- **Bundler**: Turbopack (default); use `--webpack` flag to opt out

### App Router conventions

- `src/app/layout.tsx` — root layout (required, contains `<html>` and `<body>`)
- `src/app/page.tsx` — home route (`/`)
- New routes are directories under `src/app/` with a `page.tsx`
- Route handlers go in `route.ts` files within the app directory
- Components default to **React Server Components**; add `"use client"` only when needed

### Key API notes for this Next.js version

- `next dev` uses Turbopack by default
- `next lint` is removed; use `eslint` CLI directly
- Read `node_modules/next/dist/docs/` for up-to-date API reference before writing code
