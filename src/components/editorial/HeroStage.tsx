"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Compass } from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import {
  MAX_ELEVATION_METERS,
  clamp,
  computeBoulderRotationDeg,
  computeElevationMeters,
  computeSisyphusLeanDeg,
} from "@/components/motion/scrollMath";

export interface HeroStageProps {
  onJumpToSection?: (id: string) => void;
}

const COORDINATES = [
  { label: "Origin", value: "CIT-U · Cebu City" },
  { label: "Flagship", value: "ISourceKo" },
  { label: "Archive", value: "4 Credentials" },
] as const;

export function HeroStage({ onJumpToSection }: HeroStageProps) {
  const { progress, velocity, tumbleSpinDeg, reducedMotion } = useSmoothScroll();
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [sisyphusSrc, setSisyphusSrc] = useState("/portfolio/sisyphus-cutout.webp");
  const [boulderSrc, setBoulderSrc] = useState("/portfolio/boulder-sepia.webp");

  const handleInspectFlagship = () => {
    if (onJumpToSection) {
      onJumpToSection("dossier-isourceko");
      return;
    }

    const target = document.getElementById("dossier-isourceko");
    if (!target) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  };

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

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-3 pt-6 pb-8 sm:px-6 sm:pt-10 lg:px-12 lg:pt-20 lg:pb-10">
        <div className="w-full max-w-xl">
          <ParchmentScrollPanel compact>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--parchment-rule)] pb-3 mb-4">
              <div className="inline-flex items-center gap-2 border border-[#6e451d]/60 bg-[#d8bc8c]/70 px-2.5 py-1">
                <span className="h-1.5 w-1.5 bg-[#6b3c14]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-scroll-ink">
                  @eitophetamine9
                </span>
              </div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-scroll-muted">
                Plate I · The Ascent
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="relative h-20 w-20 shrink-0 rounded-full border-2 border-[#6e451d] bg-[#2a1c11] p-1 shadow-md sm:h-24 sm:w-24">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[#a87c45]/60 bg-obsidian">
                  {portraitFailed ? (
                    <span
                      aria-label="John Erick I. Santizo initials"
                      className="font-display text-2xl font-semibold tracking-[0.12em] text-bronze-bright"
                    >
                      JS
                    </span>
                  ) : (
                    <picture className="block h-full w-full">
                      <source srcSet="/portfolio/portrait.webp" type="image/webp" />
                      <img
                        src="/portfolio/portrait.png"
                        alt="Portrait of John Erick I. Santizo"
                        width={450}
                        height={800}
                        loading="eager"
                        decoding="sync"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    </picture>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-scroll-seal">
                  Computer Science · Engineering Folio
                </p>
                <h1
                  id="ascent-hero-heading"
                  className="mt-1.5 font-display text-3xl font-bold leading-[1.08] tracking-[0.03em] text-scroll-ink sm:text-4xl"
                >
                  John Erick I. Santizo
                </h1>
              </div>
            </div>

            <hr className="parchment-rule my-4" />

            <p className="font-sans text-base leading-relaxed text-scroll-body sm:text-[17px]">
              3rd-year BSCS student at CIT-U (Cebu City, Philippines), focused on cybersecurity,
              full-stack web dev, and indie game creation.
            </p>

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
                <polygon
                  points="0,160 360,84 360,176 0,176"
                  fill="rgba(20, 16, 13, 0.92)"
                />
                <line
                  x1="0"
                  y1="160"
                  x2="360"
                  y2="84"
                  stroke="#D4A862"
                  strokeWidth="2"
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
                <img
                  src={sisyphusSrc}
                  alt=""
                  width={900}
                  height={900}
                  decoding="async"
                  onError={() => setSisyphusSrc("/portfolio/sisyphus-cutout.png")}
                  className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(10,7,5,0.85)]"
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

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleInspectFlagship}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#40240c] bg-[#1c130b] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e6ce] transition-colors hover:bg-[#312013] active:translate-y-px cursor-pointer"
              >
                <span>Inspect ISourceKo</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
              </button>

              <a
                href="https://isourceko.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#6e451d] bg-[#d8bc8c]/70 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-scroll-ink transition-colors hover:bg-[#cca970]"
              >
                <span>Launch Live App</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-scroll-seal" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-4 grid grid-cols-1 divide-y divide-[var(--parchment-rule)] border border-[var(--parchment-rule-strong)] bg-[#d9bf91]/45 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {COORDINATES.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-2 px-3 py-2 sm:flex-col sm:items-start sm:gap-0.5"
                >
                  <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                    <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="font-mono text-xs font-medium text-scroll-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </ParchmentScrollPanel>
        </div>
      </div>
    </section>
  );
}
