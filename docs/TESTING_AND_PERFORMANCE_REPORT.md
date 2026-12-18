# Testing & Performance Report

All checks below were executed directly against the production Vite build (`npm run build` + `npx vite preview`) using **Playwright + headless Google Chrome (`159.0.8154.108`)** via `scripts/verify-site.mjs`.

> **Emulation vs. Real Device Note:** Mobile tests (`390×844` and `320×568`) were verified in headless Chromium device emulation with touch events enabled. Physical iPhone Safari, Android Chrome, and Instagram/WhatsApp in-app WebView hardware testing has **not** been executed in this environment.

---

## 1. Measured Performance & Layout Metrics

| Metric / Check | Measured Result | Target | Status |
| :--- | :--- | :--- | :--- |
| **Desktop (`1440×900`) Horizontal Overflow** | `scrollWidth: 1440` (`overflowX: false`) | No overflow | Pass |
| **Mobile (`390×844`) Horizontal Overflow** | `scrollWidth: 390` (`overflowX: false`) | No overflow | Pass |
| **Small Mobile (`320×568`) Horizontal Overflow** | `scrollWidth: 320` (`overflowX: false`) | No overflow | Pass |
| **Largest Contentful Paint (LCP, Desktop)** | `148 ms` | `< 2500 ms` | Pass |
| **Cumulative Layout Shift (CLS, Desktop)** | `0.0174` | `< 0.1` | Pass |
| **Initial Network Transfer (Before Video Play)** | `1645 KB` (~1.61 MB) | `< 2048 KB` | Pass |
| **Production JS/CSS Bundle (Gzipped)** | CSS `7.85 KB` · JS `161.27 KB` total | Lightweight | Pass |
| **Console Errors** | `0` (`[]`) | `0` | Pass |

*Note on media requests:* During automated navigation away from `#reels` while `lookbook-preview.mp4` was mid-stream, Chromium logged `net::ERR_ABORTED` for the cancelled range request, which is expected browser cancellation behavior when navigating pages.

---

## 2. Functional & Interaction Verification

- **Opening Sequence & Reduced Motion:** Intro plays smoothly (~1.1s) on first visit, sets `sessionStorage`, and is bypassed cleanly when `prefers-reduced-motion: reduce` is active (`heroVisibleImmediately: true`, `introSkipped: true`).
- **Hero Interactions:** Desktop cursor `ImageTrail` spawns capped rotated prints without blocking buttons; mobile stack cycles cleanly on tap (`1/5`–`5/5`).
- **Selected Work & Index Switch:** Toggling between `Gallery` and `Index` updates views cleanly; index hover updates the sticky preview panel.
- **Reels & VideoPlayer Modal:** Clicking any reel opens the focused 9:16 `VideoPlayer` (`playerVisible: true`); `Escape` closes and restores control.
- **Project Pages & Lightbox:** `/work/fck-3` loads directly, inline `Play Reel` swaps cleanly to H.264 playback without initial spinner artifacts, and clicking gallery stills opens the `ImageViewer` lightbox (`lightboxVisible: true`).
- **Creative Archive (`/archive`) & 404:** 2D pannable canvas and accessible grid mode render cleanly; unknown routes render the custom 404 experience (`"This frame isn’t in the cut."`).
- **Contact Inquiry Builder:** Selecting services and typing brand details dynamically updates the live brief preview (`briefIncludesBrand: true`) and generates valid `mailto:` and `wa.me` links.

---

## 3. Visual Refinement Passes Executed

1. **Pass 1 (Layout & Overflow):** Caught `scrollWidth: 1625` on desktop caused by negative margins on `.darkBand` and oversized footer glyph sizing; fixed to `1440 / 1440` exact with `overflow-x: clip` and tuned footer clamp.
2. **Pass 2 (Hero & Cursor Polish):** Reduced `ImageTrail` active cap from `6` to `4` with higher `MIN_DISTANCE` (`130px`) and removed the 3rd static hero scatter photo so the `XIXI STUDIOS` typography retains clear contrast; refined `CustomCursor` to hide default dots over form inputs/buttons and added `scroll-margin-top` for navbar anchors.
3. **Pass 3 (Video Loading & Final Verification):** Replaced `preload="metadata"` inline `<video>` on project detail pages with an instant crisp poster + on-demand `Play Reel` trigger to eliminate centered buffering spinners on load.
