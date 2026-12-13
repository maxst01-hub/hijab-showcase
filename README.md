# SABĀH Studio — demo hijab catalogue

A **reference-only** hijab catalogue website: three collections, three products each, two journal notes, FAQ accordion, contact and custom-order forms, mobile menu and a floating WhatsApp/contact widget.

> **This is a demonstration, not a shop.** The brand name, product names, prices, specifications, address and copy are invented placeholders. No order, payment, email or enquiry is processed anywhere, and every image is generated locally as an SVG. The layout takes generic modest-wear catalogue conventions (hero → collection cards → product grid → product detail → FAQ → contact) as a starting point; no third-party brand, logo, photograph or text is reproduced.

---

## Stack

| Piece | Choice | Why |
| --- | --- | --- |
| Build | Vite 5 | fast dev server, tiny static output |
| UI | React 18 (no UI framework) | data-driven pages without duplicated HTML |
| Routing | ~90-line hash router (`src/lib/router.jsx`) | works on GitHub Pages with no SPA rewrites |
| Styling | one plain CSS file with custom properties | easy to re-theme, zero runtime cost |
| Imagery | generated SVG in `public/art/` | no stock photography, no licensing, no downloads |

No backend, no analytics, no cookies, no third-party scripts at runtime (Google Fonts is the only external request; the layout falls back to system serif/sans if it is blocked).

---

## Getting started

```bash
npm install      # install dependencies
npm run dev      # dev server on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the built output locally
```

Optional: `npm run art` regenerates every placeholder SVG in `public/art` from the script in `scripts/generate-art.mjs` (deterministic per slug, safe to re-run).

---

## Routes

| Route | Page |
| --- | --- |
| `#/` | Home — hero, collections, fabric feature, featured products, custom steps, journal, FAQ preview |
| `#/collections` | Collection overview + comparison table + all nine products |
| `#/collections/:slug` | Collection page (`everyday-modal`, `bamboo-jersey`, `printed-chiffon`) with sorting |
| `#/product/:slug` | Product detail — gallery, colour switch, quantity, sample modal, specs, accordion |
| `#/journal` | Journal list (2 posts) |
| `#/journal/:slug` | Article with in-page table of contents |
| `#/faq` | Grouped FAQ accordion |
| `#/contact` | Contact form with validation + demo confirmation |
| `#/custom` | Custom/private-label brief with live summary + validation |
| anything else | 404 page |

---

## Project structure

```
hijab-showcase/
├─ index.html                  # HTML shell, fonts, meta
├─ vite.config.js              # base path + build settings
├─ package.json
├─ scripts/generate-art.mjs    # generates every SVG artwork
├─ public/
│  ├─ art/*.svg                # 34 generated placeholder artworks
│  ├─ 404.html                 # GitHub Pages fallback
│  └─ .nojekyll
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx                  # routes, layout, title updates
│  ├─ data.js                  # all demo content in one file
│  ├─ styles.css               # design tokens + responsive rules
│  ├─ lib/router.jsx           # hash router + Link
│  ├─ components/common.jsx    # Reveal, cards, accordion, icons
│  ├─ components/Chrome.jsx    # header, drawer, footer, float widget, quote modal
│  └─ pages/                   # Home, Collections, Collection, Product,
│                              # Journal, Post, Faq, Contact, Custom
└─ .github/workflows/deploy.yml
```

All copy lives in `src/data.js` — change a product there and every card, detail page and related-product list updates.

---

## Responsive behaviour

- **≥1080 px** — two-column hero, three-up product and collection grids, sticky gallery on product pages, vertical nav.
- **860–1080 px** — nav collapses to the full-screen drawer, PDP stacks, article TOC moves below the body.
- **620–860 px** — two-up grids, single-column split sections.
- **≤620 px** — single column throughout, sticky bottom bar with WhatsApp + Enquire replaces the floating bubble, footer gains bottom padding for the bar.
- `prefers-reduced-motion` disables reveals, smooth scrolling and transitions.

---

## Deploy to GitHub Pages

### Option A — GitHub Actions (recommended, included)

1. Create a repository and push this folder:

   ```bash
   git init
   git add .
   git commit -m "Demo hijab catalogue"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) runs `npm ci`, `npm run build` and publishes `dist/` on every push to `main`.
4. The site appears at `https://<user>.github.io/<repo>/`.

`vite.config.js` uses `base: './'`, so the same build works for a project site (`/repo/`) and a user site (`/`). To force a different base:

```bash
GH_PAGES_BASE=/my-repo/ npm run build   # PowerShell: $env:GH_PAGES_BASE="/my-repo/"; npm run build
```

### Option B — manual `gh-pages` branch

```bash
npm run build
git subtree push --prefix dist origin gh-pages   # or copy dist/ to a gh-pages branch
```

Then set **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.

Hash routing is intentional: no server-side rewrite rules are needed, every deep link (`#/product/modal-hijab-ink`) is shareable, and `public/404.html` handles any stray path.

---

## Interaction notes

- **FAQ accordion** — controlled height animation, `aria-expanded` / `aria-controls`, one panel open at a time, keyboard operable.
- **Mobile menu** — full-screen drawer, ESC and backdrop close, body scroll lock, closes on navigation.
- **Sample modal** — product-aware, validates name/email/quantity, shows a demo confirmation; ESC / backdrop / × close it.
- **Contact & custom forms** — inline per-field errors, success panels, no network requests. The custom brief mirrors entries into a live summary panel.
- **Contact widget** — desktop bubble with expandable panel (WhatsApp, email, custom brief, back to top); on ≤620 px it becomes a two-button sticky bar.
- **WhatsApp links** — all point to `https://wa.me/10000000000?text=...`, a deliberately invalid placeholder number.

---

## Limitations / notes

1. **Demo content only.** No commerce, no payment, no real enquiries, no stock or inventory. Prices (€18–€26) and MOQ (50 pcs) are invented to give the layout something to display.
2. **No backend.** Form submissions never leave the browser; state resets on reload. Wiring a form service would require replacing the `submit` handlers in `src/pages/Contact.jsx` and `src/pages/Custom.jsx` plus the modal in `src/components/Chrome.jsx`.
3. **Placeholder artwork.** The SVGs are abstract gradient/drape compositions, not product photography — they represent fabric tones, not actual garments.
4. **Fonts are remote.** Google Fonts (Cormorant Garamond + Inter) load at runtime; offline or blocked environments fall back to system serif/sans with no layout breakage.
5. **Hash URLs** (`/#/product/...`) rather than clean paths, a deliberate trade-off for static hosting without rewrites. Switching to clean paths requires history routing plus a `404.html` rewrite shim or a host with SPA fallback.
6. **No e-commerce features** — no cart, checkout, wishlist persistence, search, currency switching or i18n; these were out of scope for a catalogue reference.

---

## Licence & attribution

- Code: free to reuse as a template.
- Artwork: generated by `scripts/generate-art.mjs` in this repository — not sourced from any third party.
- Brand, product names and copy: fictional placeholders created for this build.
- No assets from the site used as structural reference were copied; the layout follows general catalogue patterns only.
