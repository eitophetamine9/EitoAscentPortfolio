import { ArrowUpRight, BookOpen, Award, Shield, Code2, Gamepad2 } from "lucide-react";

const EDUCATION_ENTRIES = [
  {
    institution: "Cebu Institute of Technology - University",
    program: "BS Computer Science",
    period: "2024–Present",
  },
  {
    institution: "University of Cebu - METC",
    program: "STEM",
    period: "2021–2024",
  },
] as const;

const MILESTONE_ENTRIES = [
  {
    period: "2024–2025",
    title: "Parangal Academic Achiever",
  },
  {
    period: "2025",
    title: "Luck in the Dungeon",
  },
  {
    period: "2026",
    title: "Spirit Contract Evo Idle",
  },
  {
    period: "2026",
    title: "Game Gauntlet - Sim Jam Participant",
  },
] as const;

const FOCUS_DISCIPLINES = [
  {
    label: "Cybersecurity",
    detail: "Defensive fundamentals, secure architecture, and application hardening.",
    icon: Shield,
  },
  {
    label: "Full-Stack Web Dev",
    detail: "End-to-end typed web platforms, data modeling, and responsive UI craft.",
    icon: Code2,
  },
  {
    label: "Indie Game Creation",
    detail: "Gameplay systems, deterministic simulation loops, and rapid jam prototypes.",
    icon: Gamepad2,
  },
] as const;

export function IdentityDossier() {
  return (
    <section
      id="identity-epilogue"
      aria-labelledby="identity-epilogue-heading"
      className="border-t border-[var(--sepia-rule)] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-bronze-bright">
            Plate VI · Archival Chronicle
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            Cebu City, Philippines
          </p>
        </div>

        <h2
          id="identity-epilogue-heading"
          className="mt-3 font-display text-2xl font-semibold tracking-[0.04em] text-parchment-light sm:text-4xl"
        >
          Identity &amp; Chronicle
        </h2>

        <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-parchment sm:text-lg">
          John Erick I. Santizo (<span className="font-mono text-sm text-bronze-bright">@eitophetamine9</span>)
          is a 3rd-year Bachelor of Science in Computer Science student at Cebu Institute of
          Technology - University, building disciplined software across cybersecurity, full-stack
          web development, and indie game creation.
        </p>

        <hr className="archival-rule my-8" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="archival-plate p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                Education
              </h3>
            </div>

            <ol className="mt-5 divide-y divide-[var(--sepia-rule-subtle)]">
              {EDUCATION_ENTRIES.map((entry) => (
                <li key={entry.institution} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif text-xl font-semibold text-parchment-light">
                      {entry.institution}
                    </p>
                    <span className="font-mono text-xs tracking-[0.14em] text-bronze-bright">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-sand">
                    {entry.program}
                  </p>
                </li>
              ))}
            </ol>
          </article>

          <article className="archival-plate p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
                Recorded Milestones
              </h3>
            </div>

            <ol className="mt-5 divide-y divide-[var(--sepia-rule-subtle)]">
              {MILESTONE_ENTRIES.map((milestone) => (
                <li
                  key={`${milestone.period}-${milestone.title}`}
                  className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span className="font-mono text-xs tracking-[0.14em] text-bronze-bright shrink-0">
                    {milestone.period}
                  </span>
                  <span className="font-sans text-base text-parchment-light sm:text-right">
                    {milestone.title}
                  </span>
                </li>
              ))}
            </ol>
          </article>
        </div>

        <div className="mt-6 archival-plate p-6 sm:p-7">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-bright">
            Focus Areas
          </h3>

          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {FOCUS_DISCIPLINES.map((discipline) => {
              const Icon = discipline.icon;
              return (
                <li
                  key={discipline.label}
                  className="border border-[var(--sepia-rule)] bg-obsidian/65 p-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                    <p className="font-serif text-lg font-semibold text-parchment-light">
                      {discipline.label}
                    </p>
                  </div>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-sand">
                    {discipline.detail}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[var(--sepia-rule)] pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                Public Repositories
              </p>
              <p className="mt-1 font-sans text-sm text-parchment">
                Inspect source repositories and ongoing builds directly on GitHub.
              </p>
            </div>

            <a
              href="https://github.com/eitophetamine9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center gap-2.5 border border-[var(--sepia-rule-strong)] bg-umber px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-parchment-light transition-colors hover:border-bronze-bright hover:bg-umber-elevated"
            >
              <span>github.com/eitophetamine9</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
