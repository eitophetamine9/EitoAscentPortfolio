# EitoAscentPortfolio — Technical Documentation

Comprehensive architecture, physics, audio synthesis, asset pipeline, accessibility, and deployment reference for **EitoAscentPortfolio** (`Next.js 15 App Router` static export).

---

## 1. Technology Stack

| Layer | Technology | Role |
| --- | --- | --- |
| Framework | [Next.js 15](https://nextjs.org/docs) (App Router, `output: "export"`) | Static HTML/JS/CSS export to `./out` |
| UI Runtime | [React 19](https://react.dev/) | Client-interactive viewport, dialogs, and motion stage |
| Language | [TypeScript 5](https://www.typescriptlang.org/docs/) | Strict typing (`strict: true`, `noUncheckedIndexedAccess: true`) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/docs) + CSS custom properties | Greek sepia tokens, aged parchment surfaces, dynamic scrollbars |
| Scroll & Motion | [GSAP `ScrollTrigger`](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) + [Lenis](https://lenis.darkroom.engineering/) | Smooth wheel scrolling, deterministic boulder kinematics, Eternal Return |
| Audio Foley | [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) | Zero-dependency procedural limestone rolling & parchment SFX |
| Asset Pipeline | [Sharp](https://sharp.pixelplumbing.com/) (`scripts/optimize-assets.mjs`) | PNG → WebP conversion with alpha preservation & dimension auditing |
| Icons & Fonts | [Lucide React](https://lucide.dev/) + `next/font/google` | Self-hosted `Cinzel`, `Cormorant Garamond`, `Newsreader`, `JetBrains Mono` |
| Edge Hosting | [Cloudflare Pages](https://developers.cloudflare.com/pages/) / [Render Static Sites](https://render.com/docs/static-sites) | Global static hosting with CSP & immutable asset caching |

---

## 2. Repository File Structure

```text
EitoAscentPortfolio/
├── public/
│   ├── _headers                            # Cloudflare Pages CSP, security & immutable cache headers
│   ├── favicon.svg                         # High-detail Greek sepia bronze Sisyphus SVG medallion
│   └── portfolio/
│       ├── boulder-sepia.{webp,png}        # Transparent rotating limestone boulder (900×900 WebP)
│       ├── sisyphus-cutout.{webp,png}      # Transparent pushing Sisyphus silhouette (900×900 WebP)
│       ├── sisyphus-hero.{webp,png}        # Classical copperplate engraving backdrop (1344×756 WebP)
│       ├── portrait.{webp,png}             # Developer portrait (640×640 circular-framed WebP + PNG fallback)
│       ├── certificates/
│       │   └── cert{1..4}.{webp,png}       # Vendored certificates from eitophetamine9/StreamlitPortfolio
│       └── projects/
│           ├── isourceko-{home,sarai}.{webp,png}
│           ├── eicube-{home,solver}.{webp,png}
│           ├── eiclash-{dashboard,builder}.{webp,png}
│           └── eincryptor-{home,signals}.{webp,png}
├── scripts/
│   └── optimize-assets.mjs                 # Sharp optimization & aspect-ratio verification script
├── src/
│   ├── app/
│   │   ├── globals.css                     # Tailwind v4 theme, aged parchment CSS & dynamic scrollbars
│   │   ├── icon.svg                        # App Router static SVG favicon (mirrors public/favicon.svg)
│   │   ├── layout.tsx                      # Root metadata, self-hosted fonts & keyboard skip link
│   │   └── page.tsx                        # Main ascent composition & shared dossier scroll popup
│   ├── styles/
│   │   └── sepia-tokens.css                # Obsidian, umber, bronze & parchment ink CSS variables
│   ├── data/
│   │   ├── assets.ts                       # Strictly typed asset manifest with Sharp-verified dimensions
│   │   ├── certificates.ts                 # Verified certificate entries (exact StreamlitPortfolio metadata)
│   │   ├── portfolio.ts                    # Identity, Contact channels, Skills arsenal & 6-checkpoint ledger
│   │   └── projects.ts                     # Magnum Opus ISourceKo, Shipped (EiCube, EiClash) & W.I.P data
│   └── components/
│       ├── a11y/
│       │   ├── ReducedMotionIndex.tsx      # Static 6-checkpoint archival jump bar (reduced motion / keyboard)
│       │   ├── useFocusTrap.ts             # Modal focus trap, body scroll lock, Escape & focus restore
│       │   └── usePrefersReducedMotion.ts  # Reactive prefers-reduced-motion media query hook
│       ├── certificates/
│       │   ├── CertificateLightbox.tsx     # Centered aged scroll popup for full-resolution certificates
│       │   └── CertificatesCheckpoint.tsx  # Scroll VI Certificates of Participation grid
│       ├── editorial/
│       │   ├── ArchivalPicture.tsx         # WebP <picture> with PNG & error fallback scroll mount
│       │   ├── GreekSkillIcons.tsx         # Custom Greek-bronze SVG discipline medallions & skill glyphs
│       │   ├── HeroStage.tsx               # Scroll I right-hand Hero scroll, contact links & mobile diorama
│       │   ├── IdentityDossier.tsx         # Scroll II Overview: Skills Arsenal, Main Tools & Milestones
│       │   ├── ParchmentScrollPanel.tsx    # Collapsible aged Greek parchment scroll + wood rollers + SFX
│       │   └── SiteFooter.tsx              # Footer colophon, external links & Return to Base trigger
│       ├── motion/
│       │   ├── DustCanvas.tsx              # DPR-capped (<= 1.5) Canvas2D zero-GC particle pool on rocky slope
│       │   ├── RollingAudioControl.tsx     # Shared mute/unmute & volume HUD (desktop + mobile)
│       │   ├── RollingAudioEngine.ts       # Web Audio API stone rumble + crisp parchment foley singleton
│       │   ├── SisyphusArticulatedRig.tsx  # 3-layer GPU hip-articulated alternating-leg Sisyphus cutout
│       │   ├── SisyphusDesktopSlope.tsx    # Full-viewport 100svh craggy rocky mountainside & top HUD
│       │   ├── SisyphusMobileTrack.tsx     # Persistent mobile rocky Sisyphus strip + burger-toggled I–VI nav
│       │   ├── SmoothScrollProvider.tsx    # Lenis + GSAP ScrollTrigger + Eternal Return state machine
│       │   ├── SummitCrestSentinel.tsx     # 1000m summit crest tension meter & release control
│       │   └── scrollMath.ts               # Pure kinematics, rocky terrain heightfield & leg stride math
│       └── projects/
│           ├── ISourceKoFlagship.tsx       # Scroll III monumental Magnum Opus ISourceKo scroll dossier
│           ├── ProjectDossierDrawer.tsx    # Centered aged scroll popup with tabbed scrolls & zoom
│           ├── ShippedProjectsGrid.tsx     # Scroll IV concise EiCube, EiClash & Eincryptor interactive cards
│           └── WipForgeSection.tsx         # Scroll V EiSync, Eunoia & Phlegmatic W.I.P editorial cards
├── next.config.ts                          # Static export config (output: "export", unoptimized images)
├── render.yaml                             # Render Static Site Blueprint + security headers
├── eslint.config.mjs                       # ESLint 9 flat config (Next core-web-vitals + TypeScript)
├── postcss.config.mjs                      # @tailwindcss/postcss plugin
├── tsconfig.json                           # Strict TypeScript compiler configuration
├── package.json                            # Dependencies and npm scripts
├── README.md                               # High-level overview & quick start
└── DOCUMENTATION.md                        # This technical reference
```

---

## 3. Scroll Kinematics & Eternal Return Physics

All scroll physics live in [`src/components/motion/scrollMath.ts`](./src/components/motion/scrollMath.ts) and [`src/components/motion/SmoothScrollProvider.tsx`](./src/components/motion/SmoothScrollProvider.tsx).

### 3.1 Pure Deterministic Kinematics, Rocky Terrain & Leg Articulation (`scrollMath.ts` + `SisyphusArticulatedRig.tsx`)
- **No-Slip Boulder Rotation**:
  $$\theta_{\text{deg}} = \frac{s}{\max(r, 1)} \cdot \frac{180}{\pi}$$
  Computed by `computeBoulderRotationDeg(distancePx, radiusPx)` so the boulder rotates strictly in proportion to arc length traveled along the `20°` (`DESKTOP_SLOPE_RAD`) rocky mountainside.
- **Deterministic Rocky Mountain Heightfield (`computeRockyBumpPx`)**:
  - Multi-harmonic craggy stone offset shared across the SVG limestone ridge strata (`SisyphusDesktopSlope` & `SisyphusMobileTrack`), the boulder/Sisyphus ground alignment, `I–VI` ridge markers, and `DustCanvas` pebble emitters.
- **Alternating Leg Stride (`computeLegStride` & `SisyphusArticulatedRig`)**:
  - Separates `sisyphus-cutout.webp` into 3 GPU-composited clipped layers (rear leg, front leg, upper torso/tunic masking hip pivots) so legs alternate in opposite phase with stride travel while the torso settles cleanly into each step.
- **Velocity-Coupled Lean & Stride**:
  - `computeSisyphusLeanDeg(velocityPxPerSec)` clamps forward/backward effort lean to `[-6°, +9°]`.
  - `computeStrideBobPx(progress, velocityAbs)` gates a sinusoidal `0–5px` stride lift by active scroll velocity (`0px` when stationary).
- **Viewport Slope Geometry (`computeDesktopSlopeGeometry`)**:
  - Shared by **both** `SisyphusDesktopSlope` and `DustCanvas` so the boulder's ground contact point `(contactX, contactY)` and the limestone dust emitter stay pixel-locked across all desktop aspect ratios.
- **GPU-Only Rendering**:
  - All moving layers animate exclusively with `transform: translate3d(...) rotate(...)` and `opacity` — zero layout thrashing (`top`/`left`/`width`/`height` are never animated).

### 3.2 Eternal Return State Machine (`SmoothScrollProvider.tsx`)
```ts
export type AscentPhase = "climbing" | "cresting" | "tumbling";
```
1. **Climbing (`progress: 0 → 0.985`)**: Lenis (`syncTouch: false` so native mobile momentum is never scroll-jacked) syncs with `gsap.ticker` and `ScrollTrigger.update()`.
2. **Cresting (`progress >= 0.985` + downward wheel/touch overscroll)**:
   - Additional downward impulses accumulate `crestTension` (`0 → 1`), applying a subtle harmonic tremble on the summit boulder and filling the `SummitCrestSentinel` meter.
   - Scrolling upward immediately resets tension; idle tension decays smoothly after `900ms`.
3. **Tumbling (`crestTension >= 1` or explicit button click)**:
   - `lenis.stop()` pauses wheel input during the `1150–1550ms` gravity-accelerated `requestAnimationFrame` descent:
     $$e(u) = \begin{cases} 2.2\,u^2 & u < 0.14 \\ 0.04312 + 0.95688\left(\frac{u - 0.14}{0.86}\right)^{1.72} & u \ge 0.14 \end{cases}$$
   - `tumbleSpinDeg` injects a free-rolling `-540°` backward spin while the boulder pulls slightly down-slope ahead of Sisyphus (`tumbleSlipPx`) and `DustCanvas` emits a burst of pebbles.
   - Upon landing at `scrollY = 0`: `window.scrollTo(0, 0)` + `lenis.start()` + `lenis.scrollTo(0, { immediate: true, force: true })` cleanly synchronize Lenis's internal `targetScroll` to `0`, resetting `phase` to `"climbing"` and incrementing `cycleCount` (`Cycle II`, `Cycle III`, …).

### 3.3 Cursor-Aware Modal Scrolling Isolation
- Lenis is initialized with:
  ```ts
  prevent: (node) => Boolean(node.closest('[data-lenis-prevent], [role="dialog"]'))
  ```
- Both `ProjectDossierDrawer` and `CertificateLightbox` wrap their inner `min-h-0 flex-1 overflow-y-auto overscroll-contain` viewport in `data-lenis-prevent` + `data-lenis-prevent-wheel` + `data-lenis-prevent-touch`, and summit overscroll listeners bail out whenever `event.target` resides inside `[role="dialog"]`.

---

## 4. DPR-Capped Dust Particle System (`DustCanvas.tsx`)

- **Memory Discipline**: Pre-allocates a fixed pool of `26` `DustParticle` structs on mount (zero per-frame heap allocations / GC pauses).
- **DPR Cap**: Backing canvas resolution is clamped via `clampDpr(window.devicePixelRatio, 1.5)` to keep fill-rate light on high-DPI mobile GPUs.
- **Idle & Reduced-Motion Halting**: Automatically stops `requestAnimationFrame` once `activeCount === 0 && Math.abs(velocity) <= 8`, and clears/disables immediately under `prefers-reduced-motion: reduce`.

---

## 5. Procedural Web Audio Foley & Sisyphus BGM Engine (`RollingAudioEngine.ts`)

100% synthesized client-side via Web Audio API — **zero external `.mp3`/`.wav` assets**, zero copyright restrictions, zero network latency, and fully compliant with `Content-Security-Policy: default-src 'self'`.

```text
[Sisyphus BGM — Original D Dorian/Phrygian Greek Theme]
   ├──► Marble Fifth Drone (D2 + A2 + LFO lowpass, lifts with altitude) ──┐
   └──► Plucked Greek Kithara / Lyre Arpeggio + Canyon Echo Delay ────────┴──► bgmMasterGain ──┐
                                                                                                ├──► AudioContext.destination
[Stone & Parchment SFX]                                                                         │
   ├──► Lowpass Rumble (140–410 Hz) + Bandpass Grit + Pebble Bursts ──────┐                     │
   └──► Parchment Unfurl / Close / Rustle (auto-disconnected onended) ────┴──► sfxMasterGain ───┘
```

- Driven once centrally inside `SmoothScrollProvider` (preventing duplicate velocity calls), enabled by default on visit with automatic browser autoplay unlock (`initAutoUnlock()` on first gesture if suspended), auto-pauses on `document.visibilitychange`, and exposes an outside-click & Escape-dismissible **Audio Mixer Dropdown** (`RollingAudioControl`) with independent BGM and SFX toggles/sliders persisted in `localStorage`.

---

## 6. Aged Parchment Scroll System & Design Tokens

Defined in [`src/styles/sepia-tokens.css`](./src/styles/sepia-tokens.css), [`src/app/globals.css`](./src/app/globals.css), and [`src/components/editorial/ParchmentScrollPanel.tsx`](./src/components/editorial/ParchmentScrollPanel.tsx):

| Surface / Role | Token | Hex / Value |
| --- | --- | --- |
| Obsidian Mountain Ground | `--sepia-obsidian` | `#14100D` |
| Deep Umber Plate | `--sepia-umber` | `#241B14` |
| Antique Bronze Accent | `--sepia-bronze` / `--sepia-bronze-bright` | `#B88B4A` / `#D4A862` |
| Warm Sepia Sand | `--sepia-sand` | `#C8AD87` |
| Parchment Surface | `--parchment-paper-light` / `--parchment-paper-mid` | `#EFE1C4` / `#E1CAA0` |
| Obsidian Scroll Ink | `--parchment-ink-strong` / `--parchment-ink-body` | `#19110A` / `#2C1F13` |
| Seal / Metadata Ink | `--parchment-ink-seal` / `--parchment-ink-muted` | `#7A4B19` / `#583F25` |

- **Aging & Collapsible Interaction**: Layered CSS foxing/tea radial gradients, ruled manuscript lines, GPU-cached tiled `.parchment-grain` overlay (`contain: layout style paint`), hairline SVG corner cracks, jagged deckled edge trims (`WeatheredDeckledEdge`), and clickable wood-grain top rollers (`ScrollRollerVisual`) that roll main page scrolls closed and unfurl them with crisp parchment SFX.
- **Dynamic Scrollbars**: Custom thin (`5–6px`) arrow-free sepia/bronze scrollbars (`*::-webkit-scrollbar`, `.parchment-scroll-area`, `scrollbar-width: thin`) with dark-ink text selection on parchment (`.parchment-sheet ::selection`).

---

## 7. Asset Pipeline & Data Contracts

- **Optimization (`scripts/optimize-assets.mjs`)**: Converts every PNG under `public/portfolio/**` into a matching `.webp` via `sharp`, preserving alpha channels on `boulder-sepia.webp` and `sisyphus-cutout.webp`, capping mobile dimensions (`900px` rig, `1400px` certificates, `1600px` project plates, `800px` portrait), and logging exact dimensions/ratios recorded in [`src/data/assets.ts`](./src/data/assets.ts).
- **Zero Hotlinking**: All certificates (`cert1`–`cert4`) were vendored locally from public `eitophetamine9/StreamlitPortfolio` with exact issuer, year, and category metadata in [`src/data/certificates.ts`](./src/data/certificates.ts) (no fabricated credential IDs or dates).
- **W.I.P Discipline**: `EiSync`, `Eunoia`, and `Phlegmatic` in [`src/data/projects.ts`](./src/data/projects.ts) declare `screenshots: []` and render explicit `W.I.P · IN DEVELOPMENT` stamps with zero placeholder mockups.

---

## 8. Security, Accessibility & Build Verification

### Security Headers (`public/_headers` & `render.yaml`)
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `/portfolio/*` served with `Cache-Control: public, max-age=31536000, immutable`
- Every external `target="_blank"` link enforces `rel="noopener noreferrer"`; contact links mirror only the public profile channels published on `eitophetamine9/eitophetamine9`.

### Accessibility Invariants
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) + keyboard `Skip to main content` link (`min-h-11` on focus).
- All interactive controls outside inline prose enforce `>= 44px` (`min-h-11` / `min-w-11`).
- Modals implement `role="dialog" aria-modal="true"`, `useFocusTrap` (Tab cycling, Escape close, body scroll lock, focus restoration), and `ArrowLeft`/`ArrowRight` navigation.
- `prefers-reduced-motion: reduce` disables Lenis, halts Canvas2D dust, mutes auto-SFX, disables overscroll auto-tumble, and reveals the static 6-checkpoint `ReducedMotionIndex`.

### Verification Commands
```bash
npm run optimize-assets   # Regenerate WebP assets & inspect dimensions
npm run typecheck         # Strict TypeScript check (tsc --noEmit)
npm run lint              # ESLint 9 check (zero errors, zero warnings)
npm run build             # Next.js static export to ./out
```
