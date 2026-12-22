# EitoAscentPortfolio — Eito's Portfolio

<p align="center">
  <img src="./public/favicon.svg" alt="EitoAscentPortfolio Sisyphus Emblem" width="84" height="84" />
</p>

<p align="center">
  <strong>EitoAscentPortfolio | John Erick I. Santizo</strong> (<code>@eitophetamine9</code>)<br />
  A mobile-first, Greek sepia parchment-scroll developer portfolio structured as a Sisyphus ascent—featuring deterministic scroll-driven boulder kinematics, Eternal Return summit tumble physics, procedural Web Audio stone &amp; parchment foley, a monumental <strong>ISourceKo</strong> flagship dossier, shipped interactive works, active W.I.P builds, and vendored Certificates of Participation.
</p>

<p align="center">
  <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Next.js-15-14100D?style=flat-square&logo=nextdotjs&logoColor=E6D5BC" alt="Next.js 15" /></a>
  <a href="https://react.dev/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/React-19-14100D?style=flat-square&logo=react&logoColor=D4A862" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/TypeScript-5-14100D?style=flat-square&logo=typescript&logoColor=E6D5BC" alt="TypeScript 5" /></a>
  <a href="https://tailwindcss.com/docs" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-14100D?style=flat-square&logo=tailwindcss&logoColor=D4A862" alt="Tailwind CSS v4" /></a>
  <a href="https://gsap.com/docs/v3/Plugins/ScrollTrigger/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/GSAP-ScrollTrigger-14100D?style=flat-square&logo=greensock&logoColor=D4A862" alt="GSAP ScrollTrigger" /></a>
  <a href="https://lenis.darkroom.engineering/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-14100D?style=flat-square&logoColor=E6D5BC" alt="Lenis Smooth Scroll" /></a>
  <a href="https://sharp.pixelplumbing.com/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Sharp-WebP_Pipeline-14100D?style=flat-square&logo=sharp&logoColor=D4A862" alt="Sharp WebP Pipeline" /></a>
  <a href="https://lucide.dev/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Lucide-Icons-14100D?style=flat-square&logo=lucide&logoColor=E6D5BC" alt="Lucide Icons" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Web_Audio_API-Procedural_SFX-14100D?style=flat-square&logoColor=D4A862" alt="Web Audio API" /></a>
  <a href="https://developers.cloudflare.com/pages/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Cloudflare_Pages-Static_Export-14100D?style=flat-square&logo=cloudflarepages&logoColor=D4A862" alt="Cloudflare Pages" /></a>
  <a href="https://render.com/docs/static-sites" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Render-Static_Site-14100D?style=flat-square&logo=render&logoColor=E6D5BC" alt="Render Static Site" /></a>
</p>

---

## Live Architecture & Highlights

- **Aged Greek Parchment Scroll System**: Handcrafted ancient parchment scroll panels (`ParchmentScrollPanel`) featuring wood-grain top and bottom scroll rollers, fractal paper grain, foxing stains, hairline creases, charred deckled edges, dynamic sepia/bronze scrollbars, and high-contrast obsidian ink (`#19110A`) floating over deep obsidian-sepia (`#14100D` / `#241B14`) terrain, set in self-hosted **Cinzel**, **Cormorant Garamond**, **Newsreader**, and **JetBrains Mono**.
- **Sisyphus Centerpiece, Eternal Return & Procedural Foley (GSAP `ScrollTrigger` + Lenis + Web Audio API)**:
  - **Desktop (`>= 1024px`)**: Full-viewport fixed `100vw × 100svh` diagonal `20°` carved mountainside centerpiece synchronizing heroic-scale Sisyphus lean/stride, exact no-slip rolling boulder rotation ($\theta = \frac{s}{r} \cdot \frac{180}{\pi}$), and DPR-capped (`<= 1.5`) Canvas2D limestone dust particles beneath a slim pinned top elevation bar with zero scroll-jacking.
  - **Mobile (`< 1024px`)**: Persistent sticky top Sisyphus rolling elevation bar paired with a burger toggle (`Menu` / `X`) for the `I–VI` checkpoint navigation pills (`touch-action: pan-y`, `syncTouch: false`, `>= 44px` touch targets) and a first-paint Sisyphus Hero Diorama.
  - **Eternal Return Summit Tumble**: Continuing to scroll past the `1000m` Summit Crest (`SummitCrestSentinel`) builds crest tension before releasing the boulder in a gravity-accelerated tumble all the way back down to the valley floor (`ALT 0000M`), incrementing the ascent cycle counter (`Cycle II`, `Cycle III`, …).
  - **Procedural Rolling & Parchment SFX**: Zero-dependency Web Audio API engine (`RollingAudioEngine`) synthesizing velocity-reactive limestone rolling rumble, tumbling pebble ticks, and crisp parchment unfurl/close/rustle interactions with mute/unmute toggle and volume adjustment.
  - **Centered Scroll Popups & Cursor-Aware Scrolling**: Project dossiers and certificate inspections open as centered aged parchment scroll modals with `data-lenis-prevent` cursor-aware inner scrolling, focus trapping, `Escape`, and `ArrowLeft`/`ArrowRight` navigation.
  - **Reduced Motion Parity**: Disables Lenis, dust animation, and auto-tumble under `prefers-reduced-motion: reduce`, revealing a static 6-checkpoint archival index (`ReducedMotionIndex`).

---

## Project Showcase

| Plate | Project | Status | Live / Repository |
| --- | --- | --- | --- |
| **II (Flagship)** | **ISourceKo** — Unified Collegiate Research Engine & SarAI Study Exchange (`.NET 10`, Blazor, C# 13, SQLite, 12 academic corpora) | **Live** | [isourceko.onrender.com](https://isourceko.onrender.com/) · [GitHub](https://github.com/eitophetamine9/ISourceKo) |
| **III-A** | **EiCube** — Zero-login 3D speedsolving studio (`TypeScript`, `Three.js`, `Vite`, PWA) | **Shipped** | [eicube.vercel.app](https://eicube.vercel.app) · [GitHub](https://github.com/eitophetamine9/EiCube) |
| **III-B** | **EiClash** — Clash of Clans upgrade tracker & 3D Base Builder (`React 19`, `Fastify`, `Neon PostgreSQL`) | **Shipped** | [eiclash-web.onrender.com](https://eiclash-web.onrender.com) · [GitHub](https://github.com/eitophetamine9/EiClash) |
| **IV-A** | **EiSync** — Audio playback & mobile background queue mixer (`Next.js`, `TypeScript`, `Neon Postgres`, `Better Auth`) | **W.I.P** | [GitHub](https://github.com/eitophetamine9/EiSync) |
| **IV-B** | **Eunoia** — D&D-inspired real-time open-exploration roguelike (`Rust (WASM)`, `TypeScript`, `Tailwind CSS`) | **W.I.P** | [GitHub](https://github.com/eitophetamine9/Eunoia) |

---

## Repository File Structure

```text
EitoAscentPortfolio/
├── public/
│   ├── favicon.svg                         # Custom Greek sepia Sisyphus SVG favicon
│   └── portfolio/
│       ├── boulder-sepia.{webp,png}        # Transparent rotating limestone boulder
│       ├── sisyphus-cutout.{webp,png}      # Transparent pushing Sisyphus silhouette
│       ├── sisyphus-hero.{webp,png}        # Classical copperplate engraving backdrop
│       ├── portrait.{webp,png}             # Optimized developer portrait
│       ├── certificates/
│       │   └── cert{1..4}.{webp,png}       # Vendored certificates from StreamlitPortfolio
│       └── projects/
│           ├── isourceko-{home,sarai}.{webp,png}
│           ├── eicube-{home,solver}.{webp,png}
│           └── eiclash-{dashboard,builder}.{webp,png}
├── scripts/
│   └── optimize-assets.mjs                 # Sharp PNG -> WebP optimization & dimension audit
├── src/
│   ├── app/
│   │   ├── globals.css                     # Tailwind v4 theme, aged parchment & dynamic scrollbars
│   │   ├── icon.svg                        # App Router static SVG favicon
│   │   ├── layout.tsx                      # Root layout, metadata, self-hosted fonts & skip link
│   │   └── page.tsx                        # Main Sisyphus ascent viewport & shared scroll popup
│   ├── styles/
│   │   └── sepia-tokens.css                # Obsidian, umber, bronze & parchment ink CSS tokens
│   ├── data/
│   │   ├── assets.ts                       # Typed asset manifest with Sharp-verified dimensions
│   │   ├── certificates.ts                 # Verified certificate metadata (StreamlitPortfolio)
│   │   ├── portfolio.ts                    # Identity & checkpoint metadata
│   │   └── projects.ts                     # Flagship ISourceKo, Shipped & W.I.P project data
│   └── components/
│       ├── a11y/
│       │   ├── ReducedMotionIndex.tsx      # Static 6-checkpoint jump landmark for reduced motion
│       │   ├── useFocusTrap.ts             # Modal focus trap, Escape close & focus restoration
│       │   └── usePrefersReducedMotion.ts  # Reactive reduced-motion media query hook
│       ├── certificates/
│       │   ├── CertificateLightbox.tsx     # Centered aged scroll certificate inspection modal
│       │   └── CertificatesCheckpoint.tsx  # Plate V Certificates of Participation section
│       ├── editorial/
│       │   ├── ArchivalPicture.tsx         # WebP/PNG picture mount with graceful fallback
│       │   ├── HeroStage.tsx               # Plate I right-hand Hero scroll & mobile diorama
│       │   ├── IdentityDossier.tsx         # Plate VI Identity, Focused Paths & Milestones
│       │   ├── ParchmentScrollPanel.tsx    # Aged Greek parchment scroll & wood rollers
│       │   └── SiteFooter.tsx              # Colophon, links & Return to Base action
│       ├── motion/
│       │   ├── DustCanvas.tsx              # DPR-capped (<= 1.5) Canvas2D limestone dust pool
│       │   ├── RollingAudioControl.tsx     # Mute/unmute & volume slider HUD (desktop + mobile)
│       │   ├── RollingAudioEngine.ts       # Procedural Web Audio boulder & parchment SFX
│       │   ├── SisyphusDesktopSlope.tsx    # Full-viewport 100svh slope stage & top bar
│       │   ├── SisyphusMobileTrack.tsx     # Persistent mobile Sisyphus bar + burger nav
│       │   ├── SmoothScrollProvider.tsx    # Lenis + GSAP ScrollTrigger + Eternal Return state
│       │   ├── SummitCrestSentinel.tsx     # 1000m summit crest tension & boulder release
│       │   └── scrollMath.ts               # Pure no-slip roll, lean, stride & DPR math
│       └── projects/
│           ├── ISourceKoFlagship.tsx       # Plate II monumental ISourceKo flagship scroll
│           ├── ProjectDossierDrawer.tsx    # Centered aged scroll dossier & screenshot popup
│           ├── ShippedProjectsGrid.tsx     # Plate III EiCube & EiClash shipped works
│           └── WipForgeSection.tsx         # Plate IV EiSync & Eunoia W.I.P cards
├── next.config.ts                          # Static export (output: "export", unoptimized images)
├── render.yaml                             # Render Static Site Blueprint + security/CSP headers
├── eslint.config.mjs                       # ESLint 9 flat config (Next.js core-web-vitals + TS)
├── postcss.config.mjs                      # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                           # Strict TypeScript (strict + noUncheckedIndexedAccess)
└── package.json                            # Dependencies and verification scripts
```

---

## Migrated Assets & Optimization

Certificates were vendored directly from [`eitophetamine9/StreamlitPortfolio`](https://github.com/eitophetamine9/StreamlitPortfolio) into `/public/portfolio/certificates/` (zero external hotlinking). All assets include WebP counterparts via `scripts/optimize-assets.mjs` (`sharp`) while preserving alpha transparency on `boulder-sepia.webp` and `sisyphus-cutout.webp`.

### Vendored Certificates of Participation & Credentials
- `public/portfolio/certificates/cert1.{webp,png}` — **OWASP - Cybersecurity APEX 2026** (`OWASP`, 2026, Participant)
- `public/portfolio/certificates/cert4.{webp,png}` — **PSITE - Cebu ICT Student Congress 2026** (`PSIT Central Visayas`, 2026, Participant)
- `public/portfolio/certificates/cert2.{webp,png}` — **Java Certification** (`CodeChum`, 2025, Award)
- `public/portfolio/certificates/cert3.{webp,png}` — **C Certification** (`CodeChum`, 2025, Award)

---

## Local Setup & Scripts

### Prerequisites
- Node.js `>= 20` (tested on Node `v24.19.0`)
- npm `>= 10`

```bash
# Install dependencies
npm ci

# Start local development server (http://localhost:3000)
npm run dev

# Re-run Sharp PNG -> WebP optimization pipeline (optional after adding assets)
npm run optimize-assets

# Strict TypeScript type checking
npm run typecheck

# ESLint check
npm run lint

# Static production build (emits static bundle to ./out)
npm run build
```

---

## Deployment (Cloudflare Pages & Render)

Because [`next.config.ts`](./next.config.ts) emits a pure static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) into `./out`, the site deploys cleanly to **Cloudflare Pages** or **Render Static Sites** with zero server runtime cost.

### Cloudflare Pages
1. In the Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `eitophetamine9/EitoAscentPortfolio` (`main` branch).
3. Configure build settings:
   - **Framework preset**: `Next.js (Static HTML Export)` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Environment variable** (optional): `NODE_VERSION = 22`
4. Deploy — Cloudflare serves `./out` globally over its edge CDN (custom HTTP security/CSP headers can also be added via `public/_headers`).

### Render Static Site (`render.yaml`)
- Pre-configured via [`render.yaml`](./render.yaml) (`runtime: static`, `buildCommand: npm ci && npm run build`, `staticPublishPath: ./out`, strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and immutable caching on `/portfolio/*`).

---

## Asset Credits & Security Hygiene

- **Certificates**: Vendored locally from [`eitophetamine9/StreamlitPortfolio`](https://github.com/eitophetamine9/StreamlitPortfolio).
- **Sisyphus Engravings & Project Capture Plates**: Locally vendored under `public/portfolio/` with WebP + PNG fallback pairs and graceful archival error mounts.
- **Typography**: Self-hosted via `next/font/google` (`Cinzel`, `Cormorant Garamond`, `Newsreader`, `JetBrains Mono`) — zero runtime third-party font requests.
- **Security**: All external links enforce `rel="noopener noreferrer"`; zero personal email addresses or secrets exist in client bundles; Web Audio SFX is 100% procedural with zero external media origins.
