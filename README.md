# NoxusWare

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

The site deploys as static files to the NoxusWare Hetzner VPS.

```bash
DEPLOY_USER=user DEPLOY_HOST=1.2.3.4 ./scripts/deploy.sh
```

See `scripts/deploy.sh` for details. Nginx config and setup steps are in the project plan.

## Structure

- `app/` — routes, layout, global styles
- `components/ui/` — reusable primitives (Button, Reveal, Accordion, Tabs, Marquee, etc.)
- `components/sections/` — shared navbar and footer
- `components/leedza/` — the Leedza page (`/marketing-tool`); its copy, prices and translations are in `lib/leedza.ts` and `lib/leedza-i18n.ts`
- `lib/content.ts` — navigation and footer copy as typed data
- `hooks/` — reduced-motion and scroll-progress hooks
