# Behaivoral site – handover

Updated 2026-12-02, when the site was rebuilt from the home page mockup.

## Stack and publishing

| Thing | Where |
|---|---|
| Repo | `github.com/Thalizeno/behaivoral-site` |
| Host | Cloudflare Workers (build `npm run build`, deploy `npx wrangler deploy`) |
| Domain | behaivoral.com, DNS on Cloudflare, registered at Namecheap |
| Email | Fastmail |

Publishing: push to `main` → Cloudflare rebuilds automatically.

## What's on the site

- `src/pages/index.astro` – the whole home page: hero, "When to take a closer
  look", stance, cases carousel, offers, about, closing. Case and offer texts
  are arrays at the top of the file.
- `src/pages/impressum.astro`, `privacy.astro`, `404.astro` – simple pages
  using `src/layouts/Page.astro`.
- `src/consts.ts` – site title, description and the contact e-mail used by all
  "Get in touch" buttons.

## Design

- Fonts: Fjalla One (headings), Inter (body), bundled from the `@fontsource`
  packages, so no requests to Google.
- Colours (in `src/styles/global.css`): background #fdfcf9, ink #141414,
  blue #1b3494, yellow #e8b53a (logo and illustrations only), black #100f0c.
- Paper textures are small tiles in `public/images/tex-*.jpg`, blended into
  the colour underneath (`.tex-blue`, `.tex-light`, `.tex-dark`).
- Illustrations: `public/images/wall.webp`, `stamp.webp`. Prompts for making
  more in the same style are in the content plan doc.
