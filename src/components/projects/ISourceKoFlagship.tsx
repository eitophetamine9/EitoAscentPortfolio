"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Github,
  Layers,
  ZoomIn,
} from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { ISOURCEKO_PROJECT, type ProjectEntry } from "@/data/projects";
import { ProjectDossierDrawer } from "@/components/projects/ProjectDossierDrawer";

export interface ISourceKoFlagshipProps {
  onInspectDossier?: (project: ProjectEntry, screenshotId?: string) => void;
}

export function ISourceKoFlagship({
  onInspectDossier,
}: ISourceKoFlagshipProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalScreenshotId, setInternalScreenshotId] = useState<
    string | undefined
  >(undefined);
  const [failedShots, setFailedShots] = useState<Record<string, boolean>>({});

  const openDossier = (screenshotId?: string) => {
    if (onInspectDossier) {
      onInspectDossier(ISOURCEKO_PROJECT, screenshotId);
      return;
    }
    setInternalScreenshotId(screenshotId);
    setInternalOpen(true);
  };

  return (
    <section
      id="dossier-isourceko"
      aria-labelledby="flagship-isourceko-heading"
      className="scroll-mt-20 px-3 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <ParchmentScrollPanel scrollTitle="Scroll III · Magnum Opus — ISourceKo">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--parchment-rule-strong)] pb-4">
            <div className="inline-flex items-center gap-2 border border-[#593514] bg-[#1d140c] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f2e6ce]">
              <span>MAGNUM OPUS · SCROLL III</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-scroll-seal">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#7a4b19]"
              />
              <span>Status: {ISOURCEKO_PROJECT.status}</span>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3.5 lg:col-span-8">
              <h2
                id="flagship-isourceko-heading"
                className="font-display text-3xl font-bold tracking-wide text-scroll-ink sm:text-4xl lg:text-5xl"
              >
                {ISOURCEKO_PROJECT.name}
              </h2>
              <p className="font-serif text-xl font-semibold leading-snug text-scroll-seal sm:text-2xl">
                {ISOURCEKO_PROJECT.tagline}
              </p>
              <p className="max-w-3xl text-base leading-relaxed text-scroll-body sm:text-lg">
                {ISOURCEKO_PROJECT.summary}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col">
              {ISOURCEKO_PROJECT.liveUrl && (
                <a
                  href={ISOURCEKO_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[#3d220c] bg-[#1c130b] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e6ce] hover:bg-[#312013] transition-colors"
                >
                  <span>Launch ISourceKo Live</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => openDossier(ISOURCEKO_PROJECT.screenshots[0]?.id)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[#6e451d] bg-[#d8bc8c]/75 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-scroll-ink hover:bg-[#cca970] transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-scroll-seal" aria-hidden="true" />
                <span>Open Deep-Dive Dossier</span>
              </button>
              <a
                href={ISOURCEKO_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[var(--parchment-rule-strong)] bg-transparent px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-scroll-body hover:bg-[#d8bc8c]/55 hover:text-scroll-ink transition-colors"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Source Repository</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {ISOURCEKO_PROJECT.screenshots.map((shot, index) => {
              const failed = Boolean(failedShots[shot.id]);
              return (
                <figure
                  key={shot.id}
                  className="flex flex-col border border-[#6e451d]/70 bg-[#1a130d] p-2.5 sm:p-3 shadow-md"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-sand">
                    <span>
                      FIG. {String(index + 1).padStart(2, "0")} — {shot.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDossier(shot.id)}
                    aria-label={`Inspect ${ISOURCEKO_PROJECT.name} ${shot.label} screenshot in dossier drawer`}
                    className="group relative block min-h-11 w-full overflow-hidden border border-sand/25 bg-obsidian text-left cursor-pointer"
                  >
                    {failed ? (
                      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 px-4 text-center">
                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-bright">
                          {shot.label}
                        </span>
                        <span className="text-sm text-sand">{shot.caption}</span>
                      </div>
                    ) : (
                      <picture>
                        <source srcSet={shot.webpSrc} type="image/webp" />
                        <img
                          src={shot.fallbackSrc}
                          alt={shot.alt}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedShots((prev) => ({
                              ...prev,
                              [shot.id]: true,
                            }))
                          }
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      </picture>
                    )}

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center border border-bronze/60 bg-obsidian/90 text-parchment-light transition-colors group-hover:border-bronze-bright group-hover:text-bronze-bright"
                    >
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <figcaption className="mt-2.5 text-sm leading-snug text-sand">
                    {shot.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {ISOURCEKO_PROJECT.architecture && (
            <div className="mt-9 border-t border-[var(--parchment-rule-strong)] pt-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Four-Pillar Architecture Ledger</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {ISOURCEKO_PROJECT.architecture.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/45 p-4"
                  >
                    <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-scroll-seal">
                      <span>PILLAR {pillar.index}</span>
                      <span className="h-px flex-1 bg-[#6e451d]/35" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-scroll-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-scroll-body">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--parchment-rule-strong)] pt-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
              Verified Stack
            </span>
            <ul className="flex flex-wrap gap-2">
              {ISOURCEKO_PROJECT.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#6e451d]/55 bg-[#d6b887]/55 px-2.5 py-1 font-mono text-xs font-medium text-scroll-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </ParchmentScrollPanel>
      </div>

      {!onInspectDossier && (
        <ProjectDossierDrawer
          project={internalOpen ? ISOURCEKO_PROJECT : null}
          initialScreenshotId={internalScreenshotId}
          onClose={() => setInternalOpen(false)}
        />
      )}
    </section>
  );
}
