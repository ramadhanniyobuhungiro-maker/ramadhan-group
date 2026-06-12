# Ramadhan Group — Architecture & Agent Guide

## Project Overview

A single-page marketing website for Ramadhan Group Import Export Co. Ltd, a global trading company. Built with TanStack Start (React/SSR) and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 |
| Forms | Netlify Forms |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
public/
  contact-form.html   — Static form stub for Netlify Forms build-time registration
  favicon.ico
src/
  routes/
    __root.tsx        — Root document shell: head meta, global CSS import
    index.tsx         — All page sections (Hero, About, Products, Services, Contact, Footer)
  styles.css          — Tailwind v4 import + base body reset
netlify.toml          — Netlify build config
vite.config.ts        — Vite + TanStack Start + Tailwind + Netlify plugin
```

## Routing

All content lives in `src/routes/index.tsx` as a single-page layout with anchor navigation (`#home`, `#about`, `#products`, `#services`, `#contact`). No sub-routes.

## Contact Form (Netlify Forms)

Uses Netlify Forms with the TanStack Start AJAX pattern:

1. `public/contact-form.html` — static HTML skeleton Netlify scans at build time to register the form
2. `ContactForm` component in `index.tsx` submits via `fetch` to `/contact-form.html` with `application/x-www-form-urlencoded` body
3. Hidden `form-name` field maps submissions to the Netlify-registered form

**Critical:** The `fetch` target must remain `/contact-form.html`, NOT `/`. SSR intercepts requests to `/`, preventing Netlify Forms from processing them.

## Styling Conventions

- Tailwind CSS v4 utility classes throughout
- Brand colors: `#0b1f3a` (dark navy), `#1e6f5c` (dark green), `#00c853` (accent green)
- Inline `style` props used only for gradient backgrounds (Tailwind arbitrary gradients are limited)
- No external component libraries — all UI is hand-rolled Tailwind

## Non-obvious Decisions

- Hero clip-path white div creates a wave transition into the About section
- Stats in About section are hardcoded — update manually if business figures change
- Sticky header z-index (z-50) ensures it sits above hero decorative elements
- WhatsApp link uses `https://wa.me/905526991580` format for direct chat deep link
