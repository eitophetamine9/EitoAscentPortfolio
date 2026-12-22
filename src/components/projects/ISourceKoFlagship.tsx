"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Expand,
  Github,
  Layers,
} from "lucide-react";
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
      className="scroll-mt-20 border-t border-sand/20 px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="relative border border-bronze/50 bg-umber/90 p-5 sm:p-8 lg:p-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-bronze-bright"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-bronze-bright"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-bronze-bright"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-bronze-bright"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand/20 pb-5">
            <div className="inline-flex items-center gap-2 border border-bronze-bright/70 bg-bronze/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-parchment-light">
              <span>FLAGSHIP DOSSIER · PLATE II</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-sand">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-bronze-bright"
              />
              <span>Status: {ISOURCEKO_PROJECT.status}</span>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <h2
                id="flagship-isourceko-heading"
                className="font-display text-3xl font-semibold tracking-wide text-parchment-light sm:text-4xl lg:text-5xl"
              >
                {ISOURCEKO_PROJECT.name}
              </h2>
              <p className="font-serif text-xl leading-snug text-bronze-bright sm:text-2xl">
                {ISOURCEKO_PROJECT.tagline}
              </p>
              <p className="max-w-3xl text-base leading-relaxed text-parchment sm:text-lg">
                {ISOURCEKO_PROJECT.summary}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
              {ISOURCEKO_PROJECT.liveUrl && (
                <a
                  href={ISOURCEKO_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-bronze-bright bg-bronze px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-obsidian hover:bg-bronze-bright transition-colors"
                >
                  <span>Launch ISourceKo Live</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => openDossier(ISOURCEKO_PROJECT.screenshots[0]?.id)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-bronze/60 bg-obsidian/80 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-parchment-light hover:border-bronze-bright hover:bg-obsidian transition-colors"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open Deep-Dive Dossier</span>
              </button>
              <a
                href={ISOURCEKO_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-sand/25 bg-transparent px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-sand hover:border-bronze hover:text-parchment transition-colors"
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
                  className="flex flex-col border border-bronze/40 bg-obsidian/85 p-2.5 sm:p-3"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-sand">
                    <span>
                      FIG. {String(index + 1).padStart(2, "0")} — {shot.label}
                    </span>
                    <span className="text-bronze-bright">Inspect</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDossier(shot.id)}
                    aria-label={`Inspect ${ISOURCEKO_PROJECT.name} ${shot.label} screenshot in dossier drawer`}
                    className="group relative block min-h-11 w-full overflow-hidden border border-sand/20 bg-obsidian text-left"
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

                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 border border-bronze/60 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-light">
                      <Expand className="h-3 w-3" aria-hidden="true" />
                      <span>Open Plate</span>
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
            <div className="mt-9 border-t border-sand/20 pt-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Four-Pillar Architecture Ledger</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {ISOURCEKO_PROJECT.architecture.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="border border-sand/20 bg-obsidian/65 p-4"
                  >
                    <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bronze-bright">
                      <span>PILLAR {pillar.index}</span>
                      <span className="h-px flex-1 bg-bronze/30" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-parchment-light">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-sand">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-sand/20 pt-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
              Verified Stack
            </span>
            <ul className="flex flex-wrap gap-2">
              {ISOURCEKO_PROJECT.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-sand/25 bg-obsidian/80 px-2.5 py-1 font-mono text-xs text-parchment"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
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
