# Huurbaken

A bilingual (German default, English) property acquisition website for
**Huurbaken**, a fictional company that buys residential properties and
buildings directly from owners. The frontend is a Next.js App Router app; the
API lives in the sibling `../huurbaken-backend` project.

## Stack

- Next.js 16 (App Router, Turbopack, React Compiler, Cache Components)
- React 19, plain JavaScript/JSX (no TypeScript)
- Tailwind CSS v4 (CSS-first tokens in `src/app/globals.css`)
- Playfair Display (headings) + Manrope (body) via `next/font`
- Better Auth client for the administrator session

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

The site needs the API running for the enquiry form and admin dashboard:

```bash
cd ../huurbaken-backend
npm install
npm run seed:admin   # once, to create the administrator
npm run dev          # http://localhost:4000
```

### Environment

Only `NEXT_PUBLIC_*` values reach the browser. Secrets belong to the backend,
not this project.

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000   # backend origin
NEXT_PUBLIC_SITE_URL=http://localhost:3000  # canonical origin for metadata
```

If `NEXT_PUBLIC_API_URL` is omitted it falls back to `http://localhost:4000`.
For the Vercel frontend project, set `NEXT_PUBLIC_API_URL` to the deployed
backend origin before building (for example,
`https://huurbaken-backend.vercel.app`). `NEXT_PUBLIC_*` values are embedded at
build time, so redeploy after changing them. The API client refuses to fall
back to localhost in production when the API URL is missing.

## Routes

Public, locale-prefixed (`/de/...` is the default):

| Path                      | Page                                   |
| ------------------------- | -------------------------------------- |
| `/`                       | Redirects to the remembered locale     |
| `/[locale]`               | Homepage                               |
| `/[locale]/how-it-works`  | Acquisition process                    |
| `/[locale]/about`         | About Huurbaken                        |
| `/[locale]/faq`           | FAQ                                    |
| `/[locale]/contact`       | Contact details + general enquiry form |
| `/[locale]/sell-property` | Multi-step property enquiry form       |
| `/[locale]/privacy`       | Privacy policy (draft, needs review)   |
| `/[locale]/imprint`       | Legal notice (placeholder, needs review)|

Private (not localized, `noindex`):

| Path                        | Page                          |
| --------------------------- | ----------------------------- |
| `/admin/login`              | Administrator sign-in         |
| `/admin/dashboard`          | Live acquisition metrics      |
| `/admin/inquiries`          | Search / filter / paginate    |
| `/admin/inquiries/[id]`     | Full enquiry + status + notes |

## Internationalisation

- `src/i18n/config.js` — locales, default locale, cookie name.
- `src/i18n/dictionaries/{de,en}.js` — all public copy, grouped by page.
- `src/proxy.js` — redirects non-prefixed paths to the remembered/default locale.
- The language switch swaps the first path segment and preserves the rest of the
  route. An in-progress enquiry is held in `EnquiryDraftProvider` (mounted in the
  root layout) so switching language does not clear the form.

Add new copy to both dictionaries and use `getDictionary(locale)` in server
components.

## Notable implementation details

- `cacheComponents` is enabled, so the root layout avoids runtime APIs and
  `<html lang>` is corrected on the client by `HtmlLang`. Time reads are cached
  with `"use cache"`.
- The backend is a separate origin; `src/lib/api.js` is the only place that
  knows the API base URL and always sends credentials.
- All public copy is rendered on the server; only the forms and the admin
  dashboard are client components.
- Local architectural photography lives in `public/images`; brand assets in
  `public/brand`, favicons in `src/app`.

## Property photographs

The enquiry form includes an optional photograph step (after property details,
before contact) where owners can attach up to 5 images (JPG/PNG/WebP, max 4 MB
each and in total). Files are validated in the browser for quick feedback, then
submitted as `multipart/form-data` with real upload progress
(`src/lib/api.js#uploadFetch`). The backend independently verifies the file
contents and stores them privately.

Administrators see the photographs in the enquiry detail gallery and lightbox.
Images are fetched from the authenticated endpoint
`/api/admin/inquiries/:id/images/:imageId`, which verifies the admin session and
that the image belongs to the enquiry. No permanent public image URL is exposed.

## Build and quality

```bash
npm run build   # production build
npm run lint    # ESLint (flat config)
```

There is no test runner configured. Run `npm run lint` and `npm run build`
after changes.

## Deployment

Deploy to Vercel (or any Node host) and set:

- `NEXT_PUBLIC_API_URL` to the deployed HTTPS backend origin
- `NEXT_PUBLIC_SITE_URL` to the public frontend origin

The backend must allow this origin via `FRONTEND_URL` and use HTTPS so the
cross-site auth cookies (`SameSite=None; Secure`) work.