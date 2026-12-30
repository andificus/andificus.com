# Andificus — Redesign Checklist

Tracks all pending improvements identified in the design review against the brand philosophy.
Check items off as they are completed and merged to `main`.

**Brand north star:** Digital observatory · Creative archive · Workshop of a modern artificer
**Design keywords:** Neo-Elven Futurism · Celestial Technology · Sacred Geometry · Ancient Future

---

## Tier 1 — Immediate Improvements

High-impact, low-risk changes that can be done now. Each is a self-contained commit on `dev`.

### Homepage (`HomePageContent.tsx`)

- [x] **Replace "Skills and Tools" with "Current Explorations"**
  Replace the 8-card framework list (Next.js, React, TypeScript etc.) with a section framed around curiosity and active inquiry. No technology names as headers. No category labels. Focus on what is being learned and explored, not what tools are in use. This is the single highest-impact brand change.

- [x] **Replace emoji icons on focus cards**
  Remove ☁️, 💻, 📷 from the Current Focus cards. Replace with small geometric SVG markers derived from the mark's visual language — a diamond, a minimal circle, a short rule. Gold, small, architectural.

- [x] **Add `Divider` component between sections**
  Insert the existing `Divider` component (already built, currently unused) between each homepage section. Adds ceremony and breath to the page.

- [x] **Reduce hero to a single primary CTA**
  Remove the ghost "Connect" button. Keep one primary action only ("Enter"). The scroll indicator is the implicit secondary invitation.

- [x] **Audit gold card top borders**
  Reserve the gold top border (`.cardFeatured`) for one featured or elevated card per section. Use `--border` for standard cards.

### About Page (`AboutPageContent.tsx`)

- [x] **Fix h1 styling for Andrew Wentzloff**
  Remove `fontWeight: 800` and `letterSpacing: '-0.03em'`. Apply `.titleHeading` CSS class so Cinzel breathes naturally.

- [x] **Remove or update the stats row**
  Removed completely so the narrative carries the weight.

- [x] **Fix icon wrapper border-radius on focus cards**
  Removed rounded containers and emoji icons; replaced with sharp architectural gold geometric SVG markers.

---

## Tier 2 — Next Phase Improvements

### Homepage

- [x] **Redesign the Connect section**
  Redesigned as a ceremonial threshold with generous vertical space, low-opacity centered Andificus mark watermark, and a considered invitation.

- [x] **Refine Current Focus card descriptions**
  Rewritten as brief, personal, process-oriented dispatches from active work.

### Footer (`Footer.tsx`)

- [x] **Add Andificus mark to footer**
  Added centered mark at ~8.5% opacity as a background element, `"Create · Explore · Understand"` in tracked Cinzel below copyright, and clean navigation links.

### About Page

- [x] **Full About page visual redesign**
  - Moved inline styles to CSS classes in `globals.css`
  - Applied consistent sharp-cornered card treatment
  - Updated hero portrait to an architectural square frame with gold corner brackets
  - Updated section copy and metadata to match brand voice and content rules

---

## Tier 3 — Long-Term Evolution

Build when content or infrastructure is ready. Do not scaffold ahead of content.

### Homepage

- [ ] **Add "Selected Work" section**
  A curated 2–3 item showcase of actual projects. Becomes the homepage centerpiece when Portfolio content exists. Do not add placeholder cards — only real work earns this section.

- [x] **Add a brand manifesto section**
  Added "The Observatory" philosophical statement between the hero and Current Focus.

- [x] **Build ambient constellation layer**
  Added lightweight, reduced-motion-aware `Constellation` SVG layer behind the hero.

### Navigation (expand only as content arrives)

- [ ] **Portfolio** — add nav link when first real project page exists
- [ ] **Gallery** — add nav link when first curated photography collection exists
- [ ] **Journal** — add nav link when first journal entry is written
- [ ] **Resources** — add nav link when first resource is published

---

## Technical / Infrastructure

Standalone technical tasks not tied to visual changes.

- [x] **Vercel Web Analytics**
  Installed `@vercel/analytics` and added `<Analytics />` to `app/layout.tsx`.

- [x] **Apple touch icon**
  Generated 180×180px obsidian-framed Andificus mark at `public/apple-touch-icon.png`.

- [ ] **`opengraph-image.tsx` — verify mark renders in production**
  The OG image fetches the mark from `https://andificus.com`. Confirm it renders correctly after production deploy.

- [ ] **Finalize Andificus SVG logo**
  The SVG rebuild is in progress in Inkscape. Once complete:
  - Replace `public/images/andificus-mark.png` placeholder with production SVG
  - Update `AndificusLogo.tsx` to use `<svg>` directly or optimized `next/image` with SVG
  - Export favicon from SVG
  - Export OG image base from SVG
  - Add Framer Motion orb pulse to the SVG component

- [ ] **Content architecture setup (Stage 2)**
  When the first Portfolio or Journal content is ready, introduce a lightweight typed content layer (Velite or Content Collections) to load MDX files and project data files at build time.

- [ ] **Lighthouse audit**
  Run after merging `dev` to `main`. Confirm 100/100/100/100 is maintained. The known unscored items (`unsafe-inline` in script-src and Trusted Types) are Next.js framework limitations — do not attempt to fix them.

- [x] **`metadata.alternates.canonical`** — added to `app/layout.tsx` and `app/about/page.tsx`

---

## Completed

Track merged and deployed items here.

- [x] Remove Supabase, auth, dashboard, middleware
- [x] Static site — no backend dependencies
- [x] Dark-only theme — light mode and toggle removed
- [x] New design tokens — Replit-aligned palette (`#0a0a0a`, `#D4A843`, `#d9d9d9`)
- [x] Cinzel loaded via `next/font/google`
- [x] NavBar rebuilt — mobile hamburger menu, full-screen overlay, Next.js Link, Escape close, active route indicator
- [x] Motion.tsx cleaned — IllustrationFrame/IllustrationCard removed, `prefers-reduced-motion` support added
- [x] ThemeProvider simplified — hard-sets dark
- [x] `globals.css` rewritten — glass removed, architectural surfaces, sharp corners, gold corner brackets
- [x] `robots.txt` cleaned — dashboard/profile/settings Disallow entries removed
- [x] `opengraph-image.tsx` created — auto-generated OG image
- [x] `AndificusLogo.tsx` updated — `var(--font-cinzel)`, `height * 0.5` wordmark ratio
- [x] Divider component created — celestial diamond separator, wired across Home and About pages
- [x] Hero redesigned — full viewport, centered mark, ANDIFICUS at `clamp(28px, 6.5vw, 76px)`, `whiteSpace: nowrap`, single primary CTA, ambient Constellation backdrop
- [x] Hero glow — `drop-shadow` on mark, radial-gradient ambient (fixes mobile clipping)
- [x] About page photo — `andy.jpg` in architectural square frame with gold corner brackets
- [x] Dev branch workflow — Vercel ignores non-main branches
- [x] Content-rule audit — removed em dashes from public copy/metadata, replaced "Andy" with "Andrew Wentzloff", replaced "Azure AD" with "Microsoft Entra ID"
- [x] Unused Next.js starter SVGs removed from `public/`
