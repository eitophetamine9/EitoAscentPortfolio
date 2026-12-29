"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Layers, ZoomIn } from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { SHIPPED_PROJECTS, type ProjectEntry } from "@/data/projects";
import { ProjectDossierDrawer } from "@/components/projects/ProjectDossierDrawer";

export interface ShippedProjectsGridProps {
  onInspectDossier?: (project: ProjectEntry, screenshotId?: string) => void;
}

export function ShippedProjectsGrid({
  onInspectDossier,
}: ShippedProjectsGridProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null,
  );
  const [selectedScreenshotId, setSelectedScreenshotId] = useState<
    string | undefined
  >(undefined);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const handleInspect = (project: ProjectEntry, screenshotId?: string) => {
    if (onInspectDossier) {
      onInspectDossier(project, screenshotId);
      return;
    }
    setSelectedProject(project);
    setSelectedScreenshotId(screenshotId);
  };

  return (
    <section
      id="shipped-works"
      aria-labelledby="shipped-works-heading"
      className="scroll-mt-20 px-3 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <ParchmentScrollPanel scrollTitle="Scroll IV · Shipped Works">
          <header className="mb-6 space-y-2 border-b border-[var(--parchment-rule-strong)] pb-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-scroll-seal">
              SCROLL IV · SHIPPED WORKS
            </p>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="shipped-works-heading"
                className="font-display text-2xl font-bold tracking-wide text-scroll-ink sm:text-3xl lg:text-4xl"
              >
                Shipped Engineering Systems
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-scroll-body sm:text-base">
                Deployed interactive 3D and full-stack applications open for live
                inspection, complete with interactive preview scrolls.
              </p>
            </div>
          </header>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SHIPPED_PROJECTS.map((project) => {
              const cover = project.screenshots[0];
              const hasFailed = cover ? Boolean(failedCovers[cover.id]) : true;

              return (
                <article
                  key={project.id}
                  className="flex flex-col border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--parchment-rule)] px-4 py-2.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                      {project.plateCode}
                    </span>
                    <span className="border border-[#593514] bg-[#1d140c] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f2e6ce]">
                      {project.status}
                    </span>
                  </div>

                  {cover && (
                    <div className="border-b border-[var(--parchment-rule)] bg-[#1a130d] p-2.5">
                      <button
                        type="button"
                        onClick={() => handleInspect(project, cover.id)}
                        aria-label={`Open ${project.name} screenshot gallery and technical dossier`}
                        className="group relative block min-h-11 w-full overflow-hidden border border-bronze/40 bg-obsidian text-left cursor-pointer"
                      >
                        {hasFailed ? (
                          <div className="flex aspect-[16/9] flex-col items-center justify-center gap-1.5 px-4 text-center">
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-bright">
                              {project.name}
                            </span>
                            <span className="text-xs text-sand">
                              {cover.label}
                            </span>
                          </div>
                        ) : (
                          <picture>
                            <source srcSet={cover.webpSrc} type="image/webp" />
                            <img
                              src={cover.fallbackSrc}
                              alt={cover.alt}
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setFailedCovers((prev) => ({
                                  ...prev,
                                  [cover.id]: true,
                                }))
                              }
                              className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold tracking-wide text-scroll-ink sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="font-serif text-base font-semibold text-scroll-seal">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-snug text-scroll-body">
                        {project.summary}
                      </p>

                      <ul className="flex flex-wrap gap-1.5 pt-1.5">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="border border-[#6e451d]/45 bg-[#e8d5b3]/75 px-2 py-0.5 font-mono text-[11px] font-medium text-scroll-ink"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 border-t border-[var(--parchment-rule)] pt-3">
                      <button
                        type="button"
                        onClick={() => handleInspect(project, cover?.id)}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[#3d220c] bg-[#1c130b] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#f2e6ce] hover:bg-[#312013] transition-colors cursor-pointer"
                      >
                        <Layers className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                        <span>Inspect Screenshots &amp; Dossier</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-[#6e451d] bg-[#d8bc8c]/80 px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-scroll-ink hover:bg-[#cca970] transition-colors"
                          >
                            <span>Live App</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-[var(--parchment-rule-strong)] px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-scroll-body hover:bg-[#d8bc8c]/55 hover:text-scroll-ink transition-colors"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Repo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </ParchmentScrollPanel>
      </div>

      {!onInspectDossier && (
        <ProjectDossierDrawer
          project={selectedProject}
          initialScreenshotId={selectedScreenshotId}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
