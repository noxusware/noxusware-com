# NoxusWare — Demo Website

Static demo site for **NoxusWare**, an AI-powered marketing strategy platform. No build step,
no framework — plain HTML, CSS and JS, ready to host anywhere (including GitHub Pages).

## Pages

| Path | Description |
| --- | --- |
| `index.html` | Main landing page — editorial layout with numbered sections (S.01–S.08) |
| `theme-demo.html` | Earlier demo: the original WordPress theme rendered as static HTML |

## Structure

| Path | Description |
| --- | --- |
| `assets/noxusware.css` | Styles for `index.html` |
| `assets/noxusware.js` | Accordion, mobile nav, footer year |
| `assets/style.css` | Styles for `theme-demo.html` |
| `assets/main.js` | Scripts for `theme-demo.html` |
| `wordpress-theme/noxusware/` | Original WordPress theme, kept for reference / future WP use |

## Preview locally

```powershell
npx serve .
```

Then open the printed URL. `index.html` is served at the root.

## Deploy with GitHub Pages

1. Push this repo to GitHub.
2. Repo **Settings → Pages**.
3. **Source:** `Deploy from a branch` → **Branch:** `main`, **Folder:** `/ (root)`.
4. Save — the site goes live at `https://<username>.github.io/<repo>/`.

`.nojekyll` is included so all files are served as-is.

## Design notes

The layout is inspired by the editorial style of cominvi.com.mx (numbered section labels,
hairline grid, orange accent on near-black). All markup, styles and copy here are written for
NoxusWare — no third-party assets or text are reused.

The original site's typefaces (*Helvetica Now Display*, *PP Supply Mono*) are commercially
licensed, so this uses free equivalents from Google Fonts: **Inter** and **JetBrains Mono**.

Motion is progressive-enhancement only, all in `assets/noxusware.js`: scroll reveals via
`IntersectionObserver`, a scroll progress bar, a compacting sticky nav, a cursor spotlight in
the hero, a trailing orange cursor ring, tabbed panels, and grid-row
accordions. Everything is disabled under `prefers-reduced-motion: reduce`, and the trailing
cursor is skipped on touch/coarse-pointer devices so it never replaces the native pointer.

Placeholder content that should be replaced before launch: the three quotes in section
S.06 (marked "Demo testimonial"), the integrations list in S.07, and the `hello@noxusware.com`
address in S.08.

## WordPress theme

`wordpress-theme/noxusware/` is the untouched original. To use it in WordPress, zip that
folder and upload it via **Appearance → Themes → Add New → Upload Theme**.
