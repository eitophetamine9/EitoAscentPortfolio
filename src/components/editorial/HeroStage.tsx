"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import {
  ArrowUpRight,
  AtSign,
  Compass,
  Gamepad2,
  Github,
  Globe,
  Mail,
  MessageSquare,
  Video,
} from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { playParchmentRustle } from "@/components/motion/RollingAudioEngine";
import { SisyphusArticulatedRig } from "@/components/motion/SisyphusArticulatedRig";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import {
  MAX_ELEVATION_METERS,
  clamp,
  computeBoulderRotationDeg,
  computeElevationMeters,
  computeSisyphusLeanDeg,
} from "@/components/motion/scrollMath";
import { PORTFOLIO_ASSETS } from "@/data/assets";
import { CONTACT_LINKS } from "@/data/portfolio";

export interface HeroStageProps {
  onJumpToSection?: (id: string) => void;
}

const COORDINATES = [
  { label: "Origin", value: "CIT-U · Cebu City" },
  { label: "Magnum Opus", value: "ISourceKo" },
  { label: "Archive", value: "4 Credentials" },
] as const;

function renderContactIcon(id: string) {
  switch (id) {
    case "gmail":
      return <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "instagram":
      return <AtSign className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "facebook":
      return <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "discord":
      return <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "youtube":
      return <Video className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "itch":
      return <Gamepad2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    default:
      return <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function HeroStage({ onJumpToSection: _onJumpToSection }: HeroStageProps) {
  void _onJumpToSection;
  const { progress, velocity, tumbleSpinDeg, reducedMotion } = useSmoothScroll();
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [boulderSrc, setBoulderSrc] = useState("/portfolio/boulder-sepia.webp");

  const clampedProgress = clamp(progress, 0, 1);
  const mobileTravelPx = clampedProgress * 120;
  const mobileBoulderRotDeg = reducedMotion
    ? 0
    : computeBoulderRotationDeg(mobileTravelPx * 2.2, 46) + tumbleSpinDeg;
  const mobileLeanDeg = reducedMotion ? 0 : computeSisyphusLeanDeg(velocity);
  const altitudeMeters = computeElevationMeters(clampedProgress, MAX_ELEVATION_METERS);

  return (
    <section
      id="ascent-hero"
      aria-labelledby="ascent-hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian lg:bg-transparent"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 lg:hidden">
        {!backdropFailed ? (
          <picture className="block h-full w-full">
            <source srcSet="/portfolio/sisyphus-hero.webp" type="image/webp" />
            <img
              src="/portfolio/sisyphus-hero.png"
              alt=""
              width={1344}
              height={756}
              loading="eager"
              decoding="sync"
              onError={() => setBackdropFailed(true)}
              className="h-full w-full object-cover object-center opacity-30 sepia-[0.2]"
            />
          </picture>
        ) : null}
        <div className="sepia-engraving-vignette absolute inset-0" />
      </div>

      {/* Classical background title outside the scroll on top */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-24 left-10 xl:left-14 z-0 max-w-md select-none"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-bronze-bright/70">
          Archival Ascent
        </p>
        <p className="mt-2 font-display text-5xl xl:text-6xl font-semibold leading-[1.04] tracking-[0.06em] text-parchment-light/85 drop-shadow-[0_10px_28px_rgba(10,7,5,0.85)]">
          Eito&apos;s Portfolio
        </p>
        <div className="mt-4 h-px w-44 bg-gradient-to-r from-bronze-bright/75 via-bronze/35 to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-3 pt-5 pb-8 sm:px-6 sm:pt-8 lg:px-10 lg:pt-22 lg:pb-12">
        <div className="mb-4 text-center lg:hidden">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-bronze-bright/80">
            Archival Ascent
          </p>
          <p className="mt-1 font-display text-3xl font-semibold tracking-[0.07em] text-parchment-light/90">
            Eito&apos;s Portfolio
          </p>
        </div>

        <div className="w-full lg:ml-auto lg:max-w-[46rem]">
          <ParchmentScrollPanel
            scrollTitle="Scroll I · The Ascent"
            bodyClassName="lg:min-h-[37rem] xl:min-h-[40rem] lg:flex lg:flex-col lg:justify-between lg:px-12 lg:py-12"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--parchment-rule-strong)] pb-4 mb-6">
                <div className="inline-flex items-center gap-2 border border-[#5c3614]/65 bg-[#cba66d]/65 px-3 py-1">
                  <span className="h-1.5 w-1.5 bg-[#5e2f0a]" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-scroll-ink">
                    @eitophetamine9
                  </span>
                </div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-muted">
                  Scroll I · The Ascent
                </p>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
                <div className="relative h-24 w-24 shrink-0 rounded-full border-2 border-[#5c3614] bg-[#2a1c11] p-1 shadow-md sm:h-28 sm:w-28 lg:h-32 lg:w-32">
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[#a87c45]/60 bg-obsidian">
                    {portraitFailed ? (
                      <span
                        aria-label="John Erick I. Santizo initials"
                        className="font-display text-2xl font-semibold tracking-[0.12em] text-bronze-bright sm:text-3xl"
                      >
                        JS
                      </span>
                    ) : (
                      <picture className="block h-full w-full">
                        <source srcSet={PORTFOLIO_ASSETS.portrait.webp} type="image/webp" />
                        <img
                          src={PORTFOLIO_ASSETS.portrait.fallback}
                          alt={PORTFOLIO_ASSETS.portrait.alt}
                          width={PORTFOLIO_ASSETS.portrait.width}
                          height={PORTFOLIO_ASSETS.portrait.height}
                          loading="eager"
                          decoding="sync"
                          onError={() => setPortraitFailed(true)}
                          className="h-full w-full object-cover object-center"
                        />
                      </picture>
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-scroll-seal">
                    Computer Science
                  </p>
                  <h1
                    id="ascent-hero-heading"
                    className="mt-2 font-display text-3xl font-bold leading-[1.06] tracking-[0.03em] text-scroll-ink sm:text-5xl"
                  >
                    John Erick I. Santizo
                  </h1>
                </div>
              </div>

              <hr className="parchment-rule my-6" />

              <p className="font-sans text-base leading-relaxed text-scroll-body sm:text-lg lg:text-[19px] lg:leading-[1.7]">
                3rd-year BSCS student at CIT-U (Cebu City, Philippines), focused on cybersecurity,
                full-stack web dev, and indie game creation.
              </p>

              <p className="mt-4 font-serif text-base italic leading-relaxed text-scroll-muted sm:text-[17px]">
                &ldquo;Each deployed system is another stretch of the mountain — there&apos;s no
                peak, it just keeps getting higher&rdquo;
              </p>
            </div>

            {/* Mobile centerpiece diorama so Sisyphus commands first-paint on phones too */}
            <div
              aria-hidden="true"
              className="relative my-5 h-44 w-full overflow-hidden border-2 border-[#5c3a18] bg-umber shadow-inner lg:hidden"
            >
              <svg
                viewBox="0 0 360 176"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="mobile-diorama-ridge" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9c7340" />
                    <stop offset="55%" stopColor="#d4a862" />
                    <stop offset="100%" stopColor="#f0cf90" />
                  </linearGradient>
                </defs>
                {/* Sunlit limestone upper rocky crust */}
                <path
                  d="M0,160 L18,154 L36,156 L54,146 L72,148 L92,138 L112,141 L132,129 L152,132 L174,120 L194,123 L216,111 L236,114 L258,101 L278,104 L300,93 L322,95 L342,84 L360,82 L360,176 L0,176 Z"
                  fill="#3b2b1d"
                />
                {/* Middle fractured cliff strata */}
                <path
                  d="M0,166 L26,161 L50,163 L78,154 L106,156 L136,144 L166,146 L198,134 L228,136 L262,123 L294,125 L328,111 L360,108 L360,176 L0,176 Z"
                  fill="#241a12"
                />
                {/* Deep obsidian bedrock */}
                <path
                  d="M0,172 L44,167 L96,164 L148,156 L204,151 L258,142 L312,135 L360,129 L360,176 L0,176 Z"
                  fill="#14100d"
                />
                {/* Chiseled limestone crevices and rock outcrops */}
                <path
                  d="M54,146 L66,160 M132,129 L146,146 M216,111 L232,132 M300,93 L316,116"
                  fill="none"
                  stroke="#120d09"
                  strokeWidth="1.2"
                  opacity="0.7"
                />
                <path
                  d="M84,158 L102,155 L112,162 M186,140 L206,136 L218,144 M276,119 L298,114 L310,122"
                  fill="none"
                  stroke="#7b5a34"
                  strokeWidth="1"
                  opacity="0.45"
                />
                {/* Gilded rocky ridge crest highlight */}
                <path
                  d="M0,160 L18,154 L36,156 L54,146 L72,148 L92,138 L112,141 L132,129 L152,132 L174,120 L194,123 L216,111 L236,114 L258,101 L278,104 L300,93 L322,95 L342,84 L360,82"
                  fill="none"
                  stroke="url(#mobile-diorama-ridge)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>

              <div
                className="pointer-events-none absolute top-0 left-0 will-change-transform"
                style={{
                  width: "126px",
                  height: "126px",
                  transform: `translate3d(${(34 + mobileTravelPx * 0.55).toFixed(1)}px, ${(40 - mobileTravelPx * 0.12).toFixed(1)}px, 0) rotate(${mobileLeanDeg.toFixed(1)}deg)`,
                }}
              >
                <SisyphusArticulatedRig
                  src="/portfolio/sisyphus-cutout.webp"
                  fallbackSrc="/portfolio/sisyphus-cutout.png"
                  sizePx={126}
                  distancePx={mobileTravelPx * 1.6}
                  velocityPxPerSec={velocity}
                  reducedMotion={reducedMotion}
                  strideCyclePx={44}
                  className="drop-shadow-[0_8px_14px_rgba(10,7,5,0.85)]"
                />
              </div>

              <div
                className="pointer-events-none absolute top-0 left-0 will-change-transform"
                style={{
                  width: "90px",
                  height: "90px",
                  transform: `translate3d(${(120 + mobileTravelPx * 0.55).toFixed(1)}px, ${(44 - mobileTravelPx * 0.12).toFixed(1)}px, 0)`,
                }}
              >
                <img
                  src={boulderSrc}
                  alt=""
                  width={900}
                  height={900}
                  decoding="async"
                  onError={() => setBoulderSrc("/portfolio/boulder-sepia.png")}
                  className="h-full w-full object-contain will-change-transform drop-shadow-[0_10px_18px_rgba(10,7,5,0.9)]"
                  style={{ transform: `rotate(${mobileBoulderRotDeg.toFixed(1)}deg)` }}
                />
              </div>

              <div className="absolute top-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-bright">
                SISYPHUS · ALT {String(altitudeMeters).padStart(4, "0")}M
              </div>
            </div>

            <div className="mt-6 lg:mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/eitophetamine9"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playParchmentRustle()}
                  className="inline-flex min-h-11 items-center justify-center gap-2.5 border border-[#3a1f0a] bg-[#1c130b] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e6ce] transition-colors hover:bg-[#312013]"
                >
                  <Github className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                  <span>Open GitHub Profile</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Contact &amp; Channels
                </p>
                <nav
                  aria-label="Contact and social channels"
                  className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3"
                >
                  {CONTACT_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      aria-label={`${link.label} — ${link.handle}`}
                      title={`${link.label} · ${link.handle}`}
                      onClick={() => playParchmentRustle()}
                      className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#5c3614]/55 bg-[#d5b583]/60 px-3 py-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-scroll-ink transition-colors hover:border-[#3a1f0a] hover:bg-[#1c130b] hover:text-[#f2e6ce]"
                    >
                      {renderContactIcon(link.id)}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <dl className="mt-6 grid grid-cols-1 divide-y divide-[var(--parchment-rule)] border border-[var(--parchment-rule-strong)] bg-[#caa772]/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {COORDINATES.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-0.5"
                  >
                    <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                      <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </dt>
                    <dd className="font-mono text-xs font-semibold text-scroll-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </ParchmentScrollPanel>
        </div>
      </div>
    </section>
  );
}
