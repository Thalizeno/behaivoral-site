# Behaivoral site — handover

Context for continuing work on this site in Claude Code. Written at the end of a
chat session where the site was set up from scratch and initial styling was done.

---

## What this is

A personal/consultancy site for **Behaivoral** (behaivoral.com) — an independent
consultancy on human oversight of AI systems. The site is written by and for one
person; it is text-first, no images, no CMS.

Built with Astro (blog starter template), deployed on Cloudflare Workers,
source on GitHub at `Thalizeno/behaivoral-site`.

**It is currently live** with placeholder content.

---

## Stack and infrastructure

| Thing | Where |
|---|---|
| Local project | `~/Code/behaivoral-site` |
| Repo | `github.com/Thalizeno/behaivoral-site` |
| Host | Cloudflare Workers (not Pages — Pages flow was deprecated in the dashboard) |
| Domain | behaivoral.com, DNS on Cloudflare, registered at Namecheap |
| Email | Fastmail, MX/SPF/DKIM/DMARC all verified passing |

Deploy config in Cloudflare:
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- `wrangler.toml` in project root points `[assets] directory` at `./dist`

Publishing flow: `git add -A && git commit -m "..." && git push` → Cloudflare
rebuilds automatically.

---

## Design decisions already made

**Brand:** wordmark is "behaivoral" in Spectral Medium, all lowercase, with the
"ai" in deep coral `#C74E2B`. Assets are in `public/behaivoral-wordmark.svg` and
`public/favicon.svg`.

**Typography:** Spectral throughout, loaded via Astro's font provider (Google).
Atkinson (the template's default) was rejected — it clashes with Spectral.
Atkinson is still declared in `astro.config.mjs` and `BaseHead.astro` and should
be removed along with `src/assets/fonts/`.

**Colour:** warm near-white background `#FDFCFA`, warm greys (the template's
blue-grey scale was replaced), coral `#C74E2B` as the only accent. Coral is used
sparingly — hover states and the small eyebrow label, not on every heading.

**Removed from the template:** white content card on grey background, box shadows,
footer gradient, rounded corners on images, Astro's own social links in header
and footer.

**Layout direction:** asymmetric. Content is left-aligned inside a wide (1100px)
container so there is empty right margin, rather than a centred 720px column.
Uneven vertical rhythm — large gap between hero and list, tighter within.

---

## Site structure (planned, not built)

Not a blog. An overview page linking to six pages:

1. **Introduction to Failure Modes** — currently the "Start here" link in the hero
2. **System Design**
3. **Cognition**
4. **AI Teaming**
5. **Incentives**
6. **Means**

These five categories are a framework from the owner's own research, based on the
EDPS TechDispatch on human oversight. They are **parallel, not sequential** — the
numbering in the current list is decorative only and can be dropped.

The subpages now exist as bare stubs (`src/pages/failure-modes.astro`,
`system-design.astro`, `cognition.astro`, `ai-teaming.astro`,
`incentives.astro`, `means.astro`), all using `src/layouts/Section.astro`.
Each just says "This page is still being written." — real content is still
needed.

The template's content collection (`src/content/blog/`) is unused so far but left
in place for future writing.

---

## Current state of the files

- `src/pages/index.astro` — hero + list of five modes, all copy is Lorem Ipsum
- `src/components/Header.astro` — logo + two nav links (Writing, About); now
  shares the same 1100px max-width container as `main.wide` so edges align
- `src/components/Footer.astro` — copyright line only. The LinkedIn icon was
  removed (placeholder URL `DITT-ANVÄNDARNAMN` was never replaced with a real
  one) — add it back once there's a real profile URL
- `src/layouts/Section.astro` — new shared layout for simple text pages
  (eyebrow + title + body + back link), used by the six framework pages below
- `src/styles/global.css` — rewritten wholesale; the template's original was
  Bear Blog derived
- `src/consts.ts` — updated: title "Behaivoral", description is the hero
  tagline
- `public/robots.txt` — blocks Google-Extended, GPTBot, ClaudeBot, CCBot;
  allows everything else; points at sitemap
- Atkinson font fully removed (astro.config.mjs, BaseHead.astro, and the
  woff files under `src/assets/fonts/` are gone)

---

## Known issues / next steps

**Unresolved design problem.** The owner's assessment of the current state:
"it still looks like a dead web host." Diagnosis so far: everything centred in one
column, nothing large enough to establish hierarchy, evenly distributed whitespace,
and placeholder text making it feel empty. The asymmetric layout above was the
first attempt at fixing this and has not yet been evaluated.

**Reference for the intended feel:** liyuk.com/astro-fourfold — the owner likes
this and it was the starting point of the whole project. Worth looking at for
text measure, type scale, and spacing between list items. Copy the proportions,
not the code (no licence file in that repo).

Also liked, structurally: astro-template-portfolio-godrays.vercel.app — hero with
small eyebrow label, large statement, then a list. **The animated shader
background was explicitly rejected.**

**Concrete todo:**
- Real copy everywhere — Lorem Ipsum is likely a large part of why it feels dead
  (hero, mode blurbs, and the six stub pages all still need real writing)
- Real LinkedIn URL, then add the icon back to `Footer.astro` (removed for now)
- Cloudflare bot rule blocking GPTBot/ClaudeBot/CCBot at network level
  (robots.txt is the voluntary half; the network rule was never set up —
  needs the Cloudflare dashboard, not something doable from the CLI alone)
- `src/pages/about.astro` still uses the template's `BlogPost.astro` layout
  with a hero image and Lorem Ipsum — inconsistent with the site's text-first,
  no-images direction. Not touched yet since it wasn't in scope.

**Done since the first handover:**
- Header/main width alignment fixed
- Atkinson removed entirely
- `src/consts.ts` updated
- Six subpages created as stubs (see above)

---

## Working preferences

- Concise. Don't elaborate once something is understood.
- Don't add unrequested opinions or devil's advocate friction once a direction is
  confirmed.
- Acknowledge corrections cleanly without extended elaboration.
- Plain language over jargon.
- The owner is a software developer of ~20 years, but new to modern frontend
  tooling — explain build/tooling concepts, not programming concepts.
- This site is deliberately an evening tinkering project. It is not competing
  with the writing work. Small bounded changes are the point; "just use a
  template and be done" misses what it's for.
