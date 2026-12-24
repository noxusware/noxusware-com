# Noxusware

AI-powered marketing strategy and automation platform — marketing site built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- `motion` for reveal/micro-interactions

## Develop

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build (static export)

```bash
npm run build
```

The static site is generated in `out/`. Preview it with:

```bash
npx serve out
```

## Deploy

Coolify builds and publishes every push to `main`. GitHub Actions only checks the code.

The server builds with Node 22.11, so test package updates with that version. Its web server settings are in Coolify
(General > Custom Nginx configuration); `scripts/nginx.conf` is a copy.

## Languages

English pages have no language in their address; the others start with `/hi/`, `/mr/` and so on. Titles and descriptions
are in `lib/page-meta.ts`. `LISTED` in `lib/locale.ts` says which languages search engines may show.
Each page gets only its own texts in its own language: they are named in `lib/texts.ts` and read with `useText`.

## Visitor statistics

Google Analytics stays off until `NEXT_PUBLIC_GA_ID` is set. It loads only after a visitor accepts it.

## Structure

- `app/` — routes, layout, global styles
- `components/ui/` — reusable primitives (Button, Reveal, Accordion, Tabs, Marquee, etc.)
- `components/sections/` — shared navbar and footer
- `components/leedza/` — the Leedza page (`/leedza`); its copy, prices and translations are in `lib/leedza.ts` and `lib/leedza-i18n.ts`
- `lib/content.ts` — navigation and footer copy as typed data
- `hooks/` — reduced-motion and scroll-progress hooks
