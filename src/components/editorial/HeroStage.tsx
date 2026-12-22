"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Compass } from "lucide-react";

export interface HeroStageProps {
  onJumpToSection?: (id: string) => void;
}

const COORDINATES = [
  { label: "Origin", value: "CIT-U · Cebu City" },
  { label: "Flagship", value: "ISourceKo" },
  { label: "Archive", value: "4 Credentials" },
] as const;

export function HeroStage({ onJumpToSection }: HeroStageProps) {
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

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

  return (
    <section
      id="ascent-hero"
      aria-labelledby="ascent-hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[var(--sepia-rule)] bg-obsidian"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {!backdropFailed ? (
          <picture className="block h-full w-full">
            <source srcSet="/portfolio/sisyphus-hero.webp" type="image/webp" />
            <img
              src="/portfolio/sisyphus-hero.png"
              alt=""
              width={1920}
              height={1080}
              loading="eager"
              decoding="sync"
              onError={() => setBackdropFailed(true)}
              className="h-full w-full object-cover object-center opacity-35 sepia-[0.2]"
            />
          </picture>
        ) : null}
        <div className="sepia-engraving-vignette absolute inset-0" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-12 lg:px-12">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--sepia-rule)] pb-5">
          <div className="inline-flex items-center gap-2.5 border border-[var(--sepia-rule-strong)] bg-obsidian/80 px-3 py-1.5">
            <span className="h-1.5 w-1.5 bg-bronze-bright" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.2em] text-bronze-bright">
              @eitophetamine9
            </span>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sand">
            Plate I · The Ascent Dossier
          </p>
        </header>

        <div className="my-auto py-10 sm:py-14">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-9">
            <div className="relative h-24 w-24 shrink-0 rounded-full border border-[var(--sepia-rule-strong)] bg-umber p-1.5 shadow-[var(--sepia-shadow-mount)] sm:h-28 sm:w-28">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[var(--sepia-rule)] bg-plate">
                {portraitFailed ? (
                  <span
                    aria-label="John Erick I. Santizo initials"
                    className="font-display text-2xl font-semibold tracking-[0.12em] text-bronze-bright sm:text-3xl"
                  >
                    JS
                  </span>
                ) : (
                  <picture className="block h-full w-full">
                    <source srcSet="/portfolio/portrait.webp" type="image/webp" />
                    <img
                      src="/portfolio/portrait.png"
                      alt="Portrait of John Erick I. Santizo"
                      width={400}
                      height={400}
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
                className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[0.04em] text-parchment-light sm:text-5xl xl:text-[3.5rem]"
              >
                John Erick I. Santizo
              </h1>
            </div>
          </div>

          <hr className="archival-rule my-7" />

          <p className="max-w-2xl font-sans text-lg leading-relaxed text-parchment sm:text-xl sm:leading-relaxed">
            3rd-year BSCS student at CIT-U (Cebu City, Philippines), focused on cybersecurity,
            full-stack web dev, and indie game creation.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleInspectFlagship}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 border border-bronze-bright bg-bronze px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-bronze-bright cursor-pointer"
            >
              <span>Inspect ISourceKo</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href="https://isourceko.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 border border-[var(--sepia-rule-strong)] bg-obsidian/80 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-parchment-light transition-colors hover:border-bronze-bright hover:bg-umber"
            >
              <span>Launch Live App</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl
          aria-label="Archival coordinates"
          className="grid grid-cols-1 gap-px border border-[var(--sepia-rule)] bg-[var(--sepia-rule)] sm:grid-cols-3"
        >
          {COORDINATES.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 bg-obsidian/90 px-4 py-3.5 sm:flex-col sm:items-start sm:justify-center sm:gap-1"
            >
              <dt className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                <Compass className="h-3 w-3 text-bronze" aria-hidden="true" />
                <span>{item.label}</span>
              </dt>
              <dd className="font-mono text-xs tracking-[0.12em] text-parchment-light">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
