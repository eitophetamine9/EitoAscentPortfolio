import { ArrowUpRight, Github, Hammer } from "lucide-react";
import { WIP_PROJECTS } from "@/data/projects";

export function WipForgeSection() {
  return (
    <section
      id="wip-forge"
      aria-labelledby="wip-forge-heading"
      className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 space-y-3 border border-sand/20 bg-obsidian/82 p-5 sm:p-6 backdrop-blur-[3px]">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-bronze-bright">
            PLATE IV · ACTIVE FORGE
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="wip-forge-heading"
              className="font-display text-2xl font-semibold tracking-wide text-parchment-light sm:text-3xl lg:text-4xl"
            >
              Work in Progress
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-sand sm:text-base">
              Active engineering builds currently on the workbench—documented by
              architecture scope and live source repositories without mock
              previews.
            </p>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {WIP_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col border border-bronze/40 bg-umber/75 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand/15 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sand">
                  {project.plateCode}
                </span>
                <span className="inline-flex items-center gap-1.5 border border-bronze-bright bg-bronze/25 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-parchment-light">
                  <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.status} · IN DEVELOPMENT</span>
                </span>
              </div>

              <div className="mt-5 flex-1 space-y-3">
                <h3 className="font-display text-2xl font-semibold tracking-wide text-parchment-light">
                  {project.name}
                </h3>
                <p className="font-serif text-lg text-bronze-bright">
                  {project.tagline}
                </p>
                <p className="text-sm leading-relaxed text-parchment sm:text-base">
                  {project.summary}
                </p>

                <ul className="space-y-2 border-t border-sand/15 pt-4">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-sand"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze-bright"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4 border-t border-sand/15 pt-5">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-sand/25 bg-obsidian/75 px-2.5 py-1 font-mono text-[11px] text-parchment"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-between gap-2 border border-bronze/55 bg-obsidian/80 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-parchment-light hover:border-bronze-bright hover:bg-obsidian transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Inspect Source on GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
