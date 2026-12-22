# EitoAscentPortfolio

> **EitoAscentPortfolio | John Erick I. Santizo** (`@eitophetamine9`)
> A mobile-first, Greek sepia editorial developer portfolio structured as a Sisyphus ascent—featuring deterministic scroll-driven boulder kinematics, a monumental **ISourceKo** flagship dossier, shipped interactive works, active W.I.P builds, and vendored Certificates of Participation.

---

## Live Architecture & Highlights

- **Greek Sepia Parchment Scroll System**: Handcrafted ancient parchment scroll panels (`ParchmentScrollPanel`) with turned wooden/bronze top and bottom scroll rollers, aged vellum fiber shading, ruled manuscript lines, and high-contrast obsidian ink (`#19110A`) floating over deep obsidian-sepia (`#14100D` / `#241B14`) terrain, set in self-hosted **Cinzel**, **Cormorant Garamond**, **Newsreader**, and **JetBrains Mono**.
- **Sisyphus Scroll-Physics & Eternal Return (GSAP `ScrollTrigger` + Lenis)**:
  - **Desktop (`>= 1024px`)**: Full-viewport fixed `100vw × 100svh` diagonal `20°` carved mountainside centerpiece synchronizing heroic-scale Sisyphus lean/stride, exact no-slip rolling boulder rotation ($\theta = \frac{s}{r} \cdot \frac{180}{\pi}$), and DPR-capped (`<= 1.5`) Canvas2D limestone dust particles beneath a slim pinned top elevation bar with zero scroll-jacking.
  - **Eternal Return Summit Tumble**: Reaching the `1000m` Summit Crest (`SummitCrestSentinel`) and continuing to scroll builds crest tension before releasing the boulder in a gravity-accelerated tumble all the way back down to the valley floor (`ALT 0000M`), incrementing the ascent cycle counter (`Cycle II`, `Cycle III`, …).
  - **Mobile (`< 1024px`)**: Prominent full-width Sisyphus Hero Diorama paired with a compact sticky top elevation track (`touch-action: pan-y`, `syncTouch: false`) syncing Sisyphus + rolling boulder to native thumb scroll alongside horizontally scrollable `>= 44px` checkpoint jump pills (`Ascent`, `ISourceKo`, `Shipped`, `W.I.P`, `Certificates`, `Bio`).
  - **Reduced Motion & Keyboard Parity**: Automatically disables Lenis and dust animation under `prefers-reduced-motion: reduce`, revealing a static 6-checkpoint archival index (`ReducedMotionIndex`), focus-trapped modals (`Escape` / `ArrowLeft` / `ArrowRight`), and skip-to-content landmarks.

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

## Migrated Assets & Optimization

Portrait and certificate assets were vendored directly from the public [`eitophetamine9/StreamlitPortfolio`](https://github.com/eitophetamine9/StreamlitPortfolio) repository into `/public/portfolio/` (no external hotlinking in production). All 14 PNGs were converted to WebP via `scripts/optimize-assets.mjs` (`sharp`), reducing total image payload from **9,706.3 KB** (original PNGs) to **970.2 KB** (**90.0% savings**) while preserving alpha transparency on `boulder-sepia.webp` and `sisyphus-cutout.webp`.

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

### Commands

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

# Static production build for Render (outputs to ./out)
npm run build
```

---

## Render Deployment (`onrender.com`)

This repository is pre-configured for **Render Static Site** hosting via [`render.yaml`](./render.yaml) and [`next.config.ts`](./next.config.ts):

- **Next.js Static Export**: `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `poweredByHeader: false`.
- **Blueprint Settings (`render.yaml`)**:
  - **Runtime**: `static`
  - **Build Command**: `npm ci && npm run build`
  - **Publish Directory**: `./out`
  - **Security Headers**: Strict `Content-Security-Policy` (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and immutable caching on `/portfolio/*`.

To deploy on Render:
1. Open the Render Dashboard → **New +** → **Blueprint** (or **Static Site**).
2. Connect `https://github.com/eitophetamine9/EitoAscentPortfolio` (`main` branch).
3. Render automatically reads `render.yaml`, builds `./out`, and serves the site with all configured security headers.

---

## Asset Credits & Hygiene

- **Portrait & Certificates**: Migrated and vendored locally from [`eitophetamine9/StreamlitPortfolio`](https://github.com/eitophetamine9/StreamlitPortfolio).
- **Sisyphus Engravings & Project Capture Plates**: Locally vendored under `public/portfolio/` with WebP + PNG fallback pairs and graceful archival error mounts.
- **Typography**: Self-hosted via `next/font/google` (`Cinzel`, `Cormorant Garamond`, `Newsreader`, `JetBrains Mono`) — zero runtime third-party font requests.
- **Security**: All external links enforce `rel="noopener noreferrer"`; zero personal email addresses or credentials exist in client bundles.
