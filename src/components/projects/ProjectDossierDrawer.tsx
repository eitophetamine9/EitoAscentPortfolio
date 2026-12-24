"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import {
  playParchmentClose,
  playParchmentRustle,
  playParchmentUnfurl,
} from "@/components/motion/RollingAudioEngine";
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
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const isOpen = project !== null;
  const screenshots = project?.screenshots ?? [];

  useEffect(() => {
    if (!project) {
      return;
    }
    const foundIndex = initialScreenshotId
      ? project.screenshots.findIndex((shot) => shot.id === initialScreenshotId)
      : 0;
    setActiveIndex(foundIndex >= 0 ? foundIndex : 0);
    setIsZoomed(false);
    setFailedImages({});
    playParchmentUnfurl();
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [project, initialScreenshotId]);

  const handleClose = useCallback(() => {
    setIsZoomed(false);
    playParchmentClose();
    onClose();
  }, [onClose]);

  useFocusTrap(dialogRef, isOpen, handleClose);

  useEffect(() => {
    if (!isOpen || screenshots.length < 2) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIsZoomed(false);
        setActiveIndex((prev) =>
          prev === 0 ? screenshots.length - 1 : prev - 1,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setIsZoomed(false);
        setActiveIndex((prev) =>
          prev === screenshots.length - 1 ? 0 : prev + 1,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, screenshots.length]);

  if (!project) {
    return null;
  }

  const activeShot = screenshots[activeIndex] ?? screenshots[0];
  const activeShotKey = activeShot
    ? `${project.id}-${activeShot.id}`
    : undefined;
  const activeShotFailed = activeShotKey
    ? Boolean(failedImages[activeShotKey])
    : false;

  const showPrevious = () => {
    if (screenshots.length < 2) return;
    playParchmentRustle();
    setIsZoomed(false);
    setActiveIndex((prev) =>
      prev === 0 ? screenshots.length - 1 : prev - 1,
    );
  };

  const showNext = () => {
    if (screenshots.length < 2) return;
    playParchmentRustle();
    setIsZoomed(false);
    setActiveIndex((prev) =>
      prev === screenshots.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/88 p-2.5 backdrop-blur-[3px] sm:p-5"
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dossier-title"
        tabIndex={-1}
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        className="relative w-full max-w-4xl"
      >
        <ParchmentScrollPanel
          compact
          collapsible={false}
          bodyClassName="flex max-h-[84svh] flex-col !p-0"
        >
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--parchment-rule-strong)] px-5 py-4 sm:px-7">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                <span>{project.plateCode}</span>
                <span aria-hidden="true">·</span>
                <span className="border border-[#593514] bg-[#1d140c] px-2 py-0.5 text-[#f2e6ce]">
                  {project.status}
                </span>
              </div>
              <h2
                id="project-dossier-title"
                className="font-display text-2xl font-bold tracking-wide text-scroll-ink sm:text-3xl"
              >
                {project.name}
              </h2>
              <p className="font-serif text-base font-semibold text-scroll-seal">
                {project.tagline}
              </p>
            </div>

            <button
              type="button"
              data-autofocus
              onClick={handleClose}
              aria-label={`Close ${project.name} dossier`}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-[#4a2b10] bg-[#1c130b] text-[#f2e6ce] hover:bg-[#312013] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div
            ref={scrollBodyRef}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="parchment-scroll-area min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7"
          >
            {activeShot && (
              <section aria-label="Project screenshot inspection" className="mb-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label={`${project.name} screenshots`}
                    className="flex flex-wrap gap-2"
                  >
                    {screenshots.map((shot, idx) => {
                      const selected = idx === activeIndex;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => {
                            playParchmentRustle();
                            setIsZoomed(false);
                            setActiveIndex(idx);
                          }}
                          className={
                            selected
                              ? "min-h-11 border border-[#3d220c] bg-[#1c130b] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e6ce] cursor-pointer"
                              : "min-h-11 border border-[#6e451d]/60 bg-[#d5b583]/70 px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-scroll-ink hover:bg-[#c8a369] transition-colors cursor-pointer"
                          }
                        >
                          {String(idx + 1).padStart(2, "0")} · {shot.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    {screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={showPrevious}
                          aria-label="Previous screenshot"
                          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[#6e451d]/65 bg-[#d5b583]/75 text-scroll-ink hover:bg-[#c8a369] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={showNext}
                          aria-label="Next screenshot"
                          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[#6e451d]/65 bg-[#d5b583]/75 text-scroll-ink hover:bg-[#c8a369] transition-colors cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        playParchmentRustle();
                        setIsZoomed((prev) => !prev);
                      }}
                      aria-pressed={isZoomed}
                      aria-label={
                        isZoomed
                          ? "Reset screenshot zoom"
                          : "Zoom screenshot to full resolution"
                      }
                      className="inline-flex min-h-11 items-center gap-2 border border-[#4a2b10] bg-[#1c130b] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e6ce] hover:bg-[#312013] transition-colors cursor-pointer"
                    >
                      {isZoomed ? (
                        <>
                          <ZoomOut className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
                          <span>Fit</span>
                        </>
                      ) : (
                        <>
                          <ZoomIn className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
                          <span>Zoom</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <figure className="border-2 border-[#5c3614] bg-[#1a130d] p-2.5 sm:p-3 shadow-md">
                  <div
                    data-lenis-prevent
                    className={
                      isZoomed
                        ? "parchment-scroll-area max-h-[54svh] overflow-auto overscroll-contain border border-sand/20 bg-obsidian"
                        : "overflow-hidden border border-sand/20 bg-obsidian"
                    }
                  >
                    {activeShotFailed ? (
                      <div className="flex min-h-60 flex-col items-center justify-center gap-2 px-6 py-12 text-center">
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                          {activeShot.label}
                        </span>
                        <p className="max-w-md text-sm text-sand">
                          {activeShot.caption}
                        </p>
                      </div>
                    ) : (
                      <picture>
                        <source srcSet={activeShot.webpSrc} type="image/webp" />
                        <img
                          src={activeShot.fallbackSrc}
                          alt={activeShot.alt}
                          onError={() => {
                            if (activeShotKey) {
                              setFailedImages((prev) => ({
                                ...prev,
                                [activeShotKey]: true,
                              }));
                            }
                          }}
                          className={
                            isZoomed
                              ? "block h-auto w-auto max-w-none cursor-zoom-out"
                              : "mx-auto block max-h-[50svh] w-full object-contain cursor-zoom-in"
                          }
                          onClick={() => setIsZoomed((prev) => !prev)}
                        />
                      </picture>
                    )}
                  </div>

                  <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-sm text-sand">
                    <span>{activeShot.caption}</span>
                    {screenshots.length > 1 && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-bronze-bright">
                        Scroll {activeIndex + 1} / {screenshots.length} · ← / → Keys
                      </span>
                    )}
                  </figcaption>
                </figure>
              </section>
            )}

            <section aria-label="Technical overview" className="space-y-6">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Engineering Overview
                </h3>
                <p className="mt-2 text-base leading-relaxed text-scroll-body">
                  {project.summary}
                </p>
              </div>

              {project.architecture && project.architecture.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Architectural Breakdown</span>
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.architecture.map((pillar) => (
                      <div
                        key={pillar.index}
                        className="border border-[var(--parchment-rule-strong)] bg-[#caa772]/35 p-4"
                      >
                        <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-scroll-seal">
                          {pillar.index}
                        </div>
                        <h4 className="font-serif text-lg font-bold text-scroll-ink">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-scroll-body">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Key Capabilities
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-scroll-body sm:text-[15px]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#5c3614]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Technology Stack
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#5c3614]/55 bg-[#d5b583]/60 px-3 py-1 font-mono text-xs font-medium text-scroll-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--parchment-rule-strong)] px-5 py-3.5 sm:px-7">
            <div className="flex flex-wrap gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#3d220c] bg-[#1c130b] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#f2e6ce] hover:bg-[#312013] transition-colors"
                >
                  <span>Launch Live App</span>
                  <ArrowUpRight className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-[#6e451d] bg-[#d5b583]/75 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-scroll-ink hover:bg-[#c8a369] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-11 items-center justify-center border border-[var(--parchment-rule-strong)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-scroll-ink hover:bg-[#caa772]/60 transition-colors cursor-pointer"
            >
              Close Scroll
            </button>
          </footer>
        </ParchmentScrollPanel>
      </div>
    </div>
  );
}
