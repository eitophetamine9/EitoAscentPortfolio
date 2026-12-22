"use client";

import { useState } from "react";
import { ArrowUpRight, Expand, Github, Layers } from "lucide-react";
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
      className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 space-y-3 border border-sand/20 bg-obsidian/82 p-5 sm:p-6 backdrop-blur-[3px]">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-bronze-bright">
            PLATE III · SHIPPED WORKS
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="shipped-works-heading"
              className="font-display text-2xl font-semibold tracking-wide text-parchment-light sm:text-3xl lg:text-4xl"
            >
              Shipped Engineering Systems
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-sand sm:text-base">
              Deployed interactive 3D and full-stack applications open for live
              inspection, complete with mounted capture plates.
            </p>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {SHIPPED_PROJECTS.map((project) => {
            const cover = project.screenshots[0];
            const coverFailed = Boolean(failedCovers[project.id]);

            return (
              <article
                key={project.id}
                className="flex flex-col border border-sand/25 bg-umber/80"
              >
                <div className="flex items-center justify-between gap-2 border-b border-sand/15 px-5 py-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
                    {project.plateCode}
                  </span>
                  <span className="border border-bronze/50 bg-bronze/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-parchment-light">
                    {project.status}
                  </span>
                </div>

                {cover && (
                  <div className="border-b border-sand/15 bg-obsidian/70 p-3">
                    <button
                      type="button"
                      onClick={() => handleInspect(project, cover.id)}
                      aria-label={`Inspect ${project.name} screenshots and dossier`}
                      className="group relative block min-h-11 w-full overflow-hidden border border-bronze/35 bg-obsidian text-left"
                    >
                      {coverFailed ? (
                        <div className="flex aspect-[16/10] flex-col items-center justify-center gap-1.5 px-4 text-center">
                          <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-bright">
                            {project.name}
                          </span>
                          <span className="text-sm text-sand">
                            {cover.caption}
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
                                [project.id]: true,
                              }))
                            }
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        </picture>
                      )}

                      <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 border border-bronze/60 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-light">
                        <Expand className="h-3 w-3" aria-hidden="true" />
                        <span>{project.screenshots.length} Plates</span>
                      </span>
                    </button>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-semibold tracking-wide text-parchment-light">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-serif text-lg text-bronze-bright">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-parchment sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-sand/20 bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-sand"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-sand/15 pt-5">
                    <button
                      type="button"
                      onClick={() => handleInspect(project, cover?.id)}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-bronze/60 bg-obsidian/85 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-parchment-light hover:border-bronze-bright hover:bg-obsidian transition-colors"
                    >
                      <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Inspect Screenshots &amp; Dossier</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-bronze-bright bg-bronze px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-obsidian hover:bg-bronze-bright transition-colors"
                        >
                          <span>Live App</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-sand/25 bg-transparent px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment hover:border-bronze hover:text-parchment-light transition-colors"
                      >
                        <Github
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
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
