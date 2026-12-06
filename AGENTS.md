# AGENTS.md

Huurbaken is a bilingual (German default, English) property acquisition website.
The frontend is this Next.js 16 App Router app (plain JavaScript); the API is a
separate Express project in the sibling folder `../huurbaken-backend`.

## Commands
- `npm run dev` — Turbopack dev server at http://localhost:3000
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — ESLint (flat config, v10)

There is no test runner, typecheck, or formatter configured. `npm run lint` and
`npm run build` are the checks to run after changes.

Backend (from `../huurbaken-backend`): `npm run dev` (API on :4000),
`npm run seed:admin` (creates/promotes the administrator). The generated local
admin credentials are in `../huurbaken-backend/.admin-credentials.txt` (git-ignored).

## Repo-specific facts
- JavaScript only. Uses `jsconfig.json`, not `tsconfig.json` — do not add `.ts`/`.tsx` files or type-only syntax.
- Import alias `@/*` maps to `src/*` (`jsconfig.json`).
- Public routes live under `src/app/[locale]/`; the admin app under `src/app/admin/`. Locale redirects are in `src/proxy.js` — Next 16 renamed `middleware` to `proxy`, so do not add `middleware.js`.
- All public copy lives in `src/i18n/dictionaries/{de,en}.js` and is read with `getDictionary(locale)`. Add new strings to both dictionaries.
- `cacheComponents` is enabled and will fail the build on direct runtime reads (`new Date()`, `cookies()`, uncached `params`). Keep server components static, cache time with `"use cache"`, and note that `<html lang>` is corrected client-side by `HtmlLang`.
- Tailwind v4 is CSS-first: theme tokens are declared with `@theme inline` in `src/app/globals.css`. There is intentionally no `tailwind.config.js` or `postcss.config.*`; the `@tailwindcss/turbopack` loader is registered through `turbopack.rules` in `next.config.mjs`. Do not add a JS Tailwind config.
- Frontend env is limited to `NEXT_PUBLIC_API_URL` (backend origin) and `NEXT_PUBLIC_SITE_URL`. Auth/database secrets belong only to the backend and must never be referenced in client code.
- The frontend calls the API cross-origin with credentials. `src/lib/api.js` is the only place that builds API URLs; keep it that way. Admin auth is enforced by the backend, not by hiding UI.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->