"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Compass } from "lucide-react";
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
  const { progress, velocity, reducedMotion } = useSmoothScroll();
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
    : computeBoulderRotationDeg(mobileTravelPx * 2.2, 46);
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

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pt-8 pb-8 sm:px-8 sm:pt-12 sm:pb-10 lg:px-12 lg:pt-20 lg:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--sepia-rule)] pb-4 lg:hidden">
          <div className="inline-flex items-center gap-2.5 border border-[var(--sepia-rule-strong)] bg-obsidian/80 px-3 py-1.5">
            <span className="h-1.5 w-1.5 bg-bronze-bright" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.2em] text-bronze-bright">
              @eitophetamine9
            </span>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sand">
            Plate I · The Ascent
          </p>
        </div>

        <div className="my-auto py-6 lg:my-0 lg:py-2">
          <div className="max-w-xl lg:border lg:border-[var(--sepia-rule)] lg:bg-obsidian/74 lg:p-6 lg:backdrop-blur-[3px]">
            <div className="hidden lg:flex items-center justify-between gap-3 border-b border-[var(--sepia-rule)] pb-3 mb-4">
              <div className="inline-flex items-center gap-2.5 border border-[var(--sepia-rule-strong)] bg-obsidian/90 px-3 py-1">
                <span className="h-1.5 w-1.5 bg-bronze-bright" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.2em] text-bronze-bright">
                  @eitophetamine9
                </span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sand">
                Plate I · The Ascent Dossier
              </p>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div className="relative h-20 w-20 shrink-0 rounded-full border border-[var(--sepia-rule-strong)] bg-umber p-1 shadow-[var(--sepia-shadow-mount)] sm:h-24 sm:w-24">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[var(--sepia-rule)] bg-plate">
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
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-bronze-bright">
                  Computer Science · Engineering Folio
                </p>
                <h1
                  id="ascent-hero-heading"
                  className="mt-2 font-display text-3xl font-semibold leading-[1.1] tracking-[0.04em] text-parchment-light sm:text-4xl xl:text-[3.1rem]"
                >
                  John Erick I. Santizo
                </h1>
              </div>
            </div>

            <hr className="archival-rule my-4" />

            <p className="max-w-xl font-sans text-base leading-relaxed text-parchment sm:text-lg sm:leading-relaxed">
              3rd-year BSCS student at CIT-U (Cebu City, Philippines), focused on cybersecurity,
              full-stack web dev, and indie game creation.
            </p>

            {/* Mobile centerpiece diorama so Sisyphus commands first-paint on phones too */}
            <div
              aria-hidden="true"
              className="relative my-6 h-48 w-full overflow-hidden border border-[var(--sepia-rule-strong)] bg-umber/80 lg:hidden"
            >
              <svg
                viewBox="0 0 360 192"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <polygon
                  points="0,174 360,92 360,192 0,192"
                  fill="rgba(20, 16, 13, 0.92)"
                />
                <line
                  x1="0"
                  y1="174"
                  x2="360"
                  y2="92"
                  stroke="#D4A862"
                  strokeWidth="2"
                />
              </svg>

              <div
                className="pointer-events-none absolute top-0 left-0 will-change-transform"
                style={{
                  width: "136px",
                  height: "136px",
                  transform: `translate3d(${(36 + mobileTravelPx * 0.55).toFixed(1)}px, ${(44 - mobileTravelPx * 0.13).toFixed(1)}px, 0) rotate(${mobileLeanDeg.toFixed(1)}deg)`,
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
                  width: "96px",
                  height: "96px",
                  transform: `translate3d(${(128 + mobileTravelPx * 0.55).toFixed(1)}px, ${(50 - mobileTravelPx * 0.13).toFixed(1)}px, 0)`,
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

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleInspectFlagship}
                className="inline-flex min-h-11 items-center justify-center gap-2.5 border border-bronze-bright bg-bronze px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-bronze-bright active:translate-y-px cursor-pointer"
              >
                <span>Inspect ISourceKo</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="https://isourceko.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2.5 border border-[var(--sepia-rule-strong)] bg-obsidian/80 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-parchment-light transition-colors hover:border-bronze-bright hover:bg-umber"
              >
                <span>Launch Live App</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
              </a>
            </div>
            <dl className="mt-4 grid grid-cols-1 divide-y divide-[var(--sepia-rule)] border border-[var(--sepia-rule)] bg-obsidian/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {COORDINATES.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 sm:flex-col sm:items-start sm:gap-1"
                >
                  <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-bright">
                    <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="font-mono text-xs text-parchment">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
