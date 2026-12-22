"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Layers,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ProjectEntry } from "@/data/projects";
import { useFocusTrap } from "@/components/a11y/useFocusTrap";

export interface ProjectDossierDrawerProps {
  project: ProjectEntry | null;
  initialScreenshotId?: string;
  onClose: () => void;
}

export function ProjectDossierDrawer({
  project,
  initialScreenshotId,
  onClose,
}: ProjectDossierDrawerProps) {
  const isOpen = project !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useFocusTrap(dialogRef, isOpen, onClose);

  useEffect(() => {
    if (!project) {
      return;
    }

    const matchedIndex = initialScreenshotId
      ? project.screenshots.findIndex((shot) => shot.id === initialScreenshotId)
      : 0;

    setActiveIndex(matchedIndex >= 0 ? matchedIndex : 0);
    setIsZoomed(false);
  }, [project, initialScreenshotId]);

  useEffect(() => {
    if (!project || project.screenshots.length <= 1) {
      return;
    }

    const count = project.screenshots.length;

    const handleArrowNavigation = (event: globalThis.KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setIsZoomed(false);
        setActiveIndex((prev) => (prev + 1) % count);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIsZoomed(false);
        setActiveIndex((prev) => (prev - 1 + count) % count);
      }
    };

    document.addEventListener("keydown", handleArrowNavigation);
    return () => {
      document.removeEventListener("keydown", handleArrowNavigation);
    };
  }, [project]);

  if (!project) {
    return null;
  }

  const screenshots = project.screenshots;
  const activeScreenshot = screenshots[activeIndex] ?? screenshots[0];
  const imageKey = activeScreenshot
    ? `${project.id}-${activeScreenshot.id}`
    : "";
  const hasImageFailed = imageKey !== "" && Boolean(failedImages[imageKey]);

  const handleStep = (delta: number) => {
    if (screenshots.length <= 1) {
      return;
    }
    setIsZoomed(false);
    setActiveIndex(
      (prev) => (prev + delta + screenshots.length) % screenshots.length,
    );
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Home") {
      event.preventDefault();
      setIsZoomed(false);
      setActiveIndex(0);
    } else if (event.key === "End" && screenshots.length > 0) {
      event.preventDefault();
      setIsZoomed(false);
      setActiveIndex(screenshots.length - 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/85 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-drawer-title"
        aria-describedby="dossier-drawer-summary"
        tabIndex={-1}
        className="relative flex h-full w-full max-w-3xl flex-col border-l border-bronze/45 bg-obsidian text-parchment shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-sand/20 bg-umber px-4 py-4 sm:px-6">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
              <span>{project.plateCode}</span>
              <span aria-hidden="true">·</span>
              <span className="border border-bronze/50 bg-bronze/15 px-2 py-0.5 text-parchment-light">
                {project.status}
              </span>
            </div>
            <h2
              id="dossier-drawer-title"
              className="font-display text-2xl font-semibold tracking-wide text-parchment-light sm:text-3xl"
            >
              {project.name}
            </h2>
            <p className="font-serif text-base text-sand sm:text-lg">
              {project.tagline}
            </p>
          </div>

          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Close project dossier"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-sand/25 bg-obsidian/70 text-parchment hover:border-bronze-bright hover:text-parchment-light transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {activeScreenshot && (
            <section aria-label="Project screenshot inspection" className="mb-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                {screenshots.length > 1 ? (
                  <div
                    role="tablist"
                    aria-label={`${project.name} screenshot views`}
                    className="flex flex-wrap items-center gap-2"
                  >
                    {screenshots.map((shot, index) => {
                      const selected = index === activeIndex;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          role="tab"
                          id={`dossier-tab-${shot.id}`}
                          aria-selected={selected}
                          aria-controls={`dossier-panel-${shot.id}`}
                          onClick={() => {
                            setIsZoomed(false);
                            setActiveIndex(index);
                          }}
                          onKeyDown={handleTabKeyDown}
                          className={
                            selected
                              ? "min-h-11 border border-bronze-bright bg-bronze/20 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment-light transition-colors"
                              : "min-h-11 border border-sand/25 bg-umber/70 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-sand hover:border-bronze hover:text-parchment transition-colors"
                          }
                        >
                          {String(index + 1).padStart(2, "0")} · {shot.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-bronze-bright">
                    01 · {activeScreenshot.label}
                  </span>
                )}

                <div className="flex items-center gap-2">
                  {screenshots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStep(-1)}
                        aria-label="Previous screenshot"
                        className="inline-flex min-h-11 min-w-11 items-center justify-center border border-sand/25 bg-umber/80 text-parchment hover:border-bronze-bright transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Next screenshot"
                        className="inline-flex min-h-11 min-w-11 items-center justify-center border border-sand/25 bg-umber/80 text-parchment hover:border-bronze-bright transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    aria-pressed={isZoomed}
                    className="inline-flex min-h-11 items-center gap-2 border border-bronze/50 bg-umber/90 px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment hover:border-bronze-bright transition-colors"
                  >
                    {isZoomed ? (
                      <>
                        <ZoomOut className="h-4 w-4" aria-hidden="true" />
                        <span>Fit</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        <span>Zoom</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                id={`dossier-panel-${activeScreenshot.id}`}
                role={screenshots.length > 1 ? "tabpanel" : undefined}
                aria-labelledby={
                  screenshots.length > 1
                    ? `dossier-tab-${activeScreenshot.id}`
                    : undefined
                }
                className="border border-bronze/40 bg-umber p-2.5 sm:p-3"
              >
                <div
                  className={
                    isZoomed
                      ? "max-h-[62vh] overflow-auto border border-sand/20 bg-obsidian"
                      : "overflow-hidden border border-sand/20 bg-obsidian"
                  }
                >
                  {hasImageFailed ? (
                    <div className="flex min-h-56 flex-col items-center justify-center gap-2 px-6 py-12 text-center">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                        Archival Plate Unavailable
                      </span>
                      <p className="max-w-md text-sm text-sand">
                        {activeScreenshot.caption}
                      </p>
                    </div>
                  ) : (
                    <picture>
                      <source
                        srcSet={activeScreenshot.webpSrc}
                        type="image/webp"
                      />
                      <img
                        src={activeScreenshot.fallbackSrc}
                        alt={activeScreenshot.alt}
                        loading="eager"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [imageKey]: true,
                          }))
                        }
                        className={
                          isZoomed
                            ? "block h-auto w-[150%] max-w-none cursor-zoom-out"
                            : "block h-auto w-full object-contain"
                        }
                        onClick={() => setIsZoomed((prev) => !prev)}
                      />
                    </picture>
                  )}
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-sand/15 pt-2.5">
                  <p className="text-sm text-sand">
                    {activeScreenshot.caption}
                  </p>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze-bright">
                    {screenshots.length > 1
                      ? `Plate ${activeIndex + 1} / ${screenshots.length} · ← / → Keys`
                      : "Full-Resolution Plate"}
                  </span>
                </div>
              </div>
            </section>
          )}

          <section className="space-y-6">
            <div>
              <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                Engineering Overview
              </h3>
              <p
                id="dossier-drawer-summary"
                className="text-base leading-relaxed text-parchment"
              >
                {project.summary}
              </p>
            </div>

            {project.architecture && project.architecture.length > 0 ? (
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Architectural Breakdown</span>
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="border border-sand/20 bg-umber/65 p-3.5"
                    >
                      <div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bronze-bright">
                        <span>{pillar.index}</span>
                        <span className="h-px flex-1 bg-bronze/30" />
                      </div>
                      <h4 className="font-serif text-base font-semibold text-parchment-light">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-sand">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Core Capabilities</span>
                </h3>
                <ul className="space-y-2 border-t border-sand/15 pt-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-parchment"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze-bright"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="mb-2.5 font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                Technical Stack
              </h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-sand/25 bg-umber/80 px-2.5 py-1 font-mono text-xs text-parchment"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-sand/20 bg-umber px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-bronze-bright bg-bronze px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-obsidian hover:bg-bronze-bright transition-colors"
              >
                <span>Launch Live App</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border border-sand/30 bg-obsidian/70 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-parchment hover:border-bronze-bright hover:text-parchment-light transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Repository</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center border border-sand/25 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-sand hover:border-bronze hover:text-parchment transition-colors"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
