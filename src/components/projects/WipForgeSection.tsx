import { ArrowUpRight, Github, Hammer } from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { WIP_PROJECTS } from "@/data/projects";

export function WipForgeSection() {
  return (
    <section
      id="wip-forge"
      aria-labelledby="wip-forge-heading"
      className="scroll-mt-20 px-3 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <ParchmentScrollPanel scrollTitle="Scroll V · Work in Progress">
          <header className="mb-8 space-y-2.5 border-b border-[var(--parchment-rule-strong)] pb-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-scroll-seal">
              SCROLL V · ACTIVE FORGE
            </p>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="wip-forge-heading"
                className="font-display text-2xl font-bold tracking-wide text-scroll-ink sm:text-3xl lg:text-4xl"
              >
                Work in Progress
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-scroll-body sm:text-base">
                Active engineering builds currently on the workbench—documented by
                architecture scope and live source repositories without mock
                previews.
              </p>
            </div>
          </header>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WIP_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--parchment-rule)] pb-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                    {project.plateCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#593514] bg-[#1d140c] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2e6ce]">
                    <Hammer className="h-3.5 w-3.5 text-bronze-bright" aria-hidden="true" />
                    <span>{project.status} · IN DEVELOPMENT</span>
                  </span>
                </div>

                <div className="mt-5 flex-1 space-y-3">
                  <h3 className="font-display text-2xl font-bold tracking-wide text-scroll-ink">
                    {project.name}
                  </h3>
                  <p className="font-serif text-lg font-semibold text-scroll-seal">
                    {project.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-scroll-body sm:text-[15px]">
                    {project.summary}
                  </p>

                  <ul className="space-y-1.5 pt-2 text-sm text-scroll-body">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#6e451d]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-4 border-t border-[var(--parchment-rule)] pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#6e451d]/45 bg-[#e8d5b3]/75 px-2.5 py-1 font-mono text-[11px] font-medium text-scroll-ink"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-between gap-2 border border-[#3d220c] bg-[#1c130b] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#f2e6ce] hover:bg-[#312013] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                      <span>Inspect Source on GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </ParchmentScrollPanel>
      </div>
    </section>
  );
}
