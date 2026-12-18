# XIXI Studios — Interactive Portfolio Website

Interactive portfolio website for **XIXI Studios** (Mumbai, India), built with **React 19, TypeScript, Vite, GSAP, ScrollTrigger, and Lenis**. Designed around warm editorial paper (`#F5F3ED`), ink black (`#161616`), vermilion (`#FF4026`), self-hosted display/editorial typography (`Space Grotesk`, `DM Sans`, `Instrument Serif`), and actual photography, social carousels, and vertical reels from the studio archive.

---

## 1. Local Development Setup

### Prerequisites
- Node.js `>= 20` and `npm`
- Optional (for re-optimising raw camera media): `python3` (`PyMuPDF`, `Pillow`), `ffmpeg`

### Install & Run
```bash
npm install
npm run dev
```

### Production Build & Local Preview
```bash
npm run build
npm run preview
```

### Automated Browser Verification
Requires Google Chrome installed locally (or Playwright Chromium):
```bash
node scripts/verify-site.mjs
```

---

## 2. Adding New Projects & Reels

All portfolio content is cleanly separated from UI components inside `src/data/`:

1. **Add source media** to the raw asset folders outside the public app (or place pre-processed images/videos directly into `public/media/`).
2. **Optimise new assets** (optional automation):
   - Add image/video entries to `scripts/prepare-media.py` and run:
     ```bash
     python3 scripts/prepare-media.py
     node scripts/optimise-images.mjs
     ```
   - `optimise-images.mjs` automatically creates responsive `.avif`, `.webp`, and `.jpg` variants and regenerates `src/data/mediaManifest.ts` with exact natural dimensions (preventing layout shift).
3. **Register the project or reel**:
   - **Project showcase & `/work/:slug` route:** Append an entry to `PROJECTS` in `src/data/projects.ts` (choose a `layout` variant, `coverImage`, `gallery`, and optional `previewVideo` / `fullVideo`).
   - **Reels filmstrip & modal player:** Append an entry to `REELS` in `src/data/reels.ts`.
   - **Creative Archive (`/archive`):** Append coordinates/rotation to `ARCHIVE_PIECES` in `src/data/studio.ts`.
   - Update `public/sitemap.xml` with any new `/work/:slug` route.

---

## 3. Deployment Instructions

SPA rewrite configs are already included so direct URLs like `/work/fck-3` and `/archive` work on reload.

### Vercel
1. Import the `xixi-studios-web` repository in Vercel (`vercel.json` is pre-configured with `rewrites` to `/index.html`).
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Netlify
1. Connect the repository in Netlify (`netlify.toml` is pre-configured with `status = 200` SPA fallback).
2. Build Command: `npm run build`
3. Publish Directory: `dist`

---

## 4. Documentation Index
- [Reference Analysis](docs/REFERENCE_ANALYSIS.md)
- [Asset Selection](docs/ASSET_SELECTION.md)
- [Testing & Performance Report](docs/TESTING_AND_PERFORMANCE_REPORT.md)
- [Missing Information & External Services](docs/MISSING_INFORMATION_AND_CREDENTIALS.md)
