import {
  ArrowUpRight,
  Code2,
  Gamepad2,
  GraduationCap,
  Shield,
} from "lucide-react";
import {
  GreekCategoryIcon,
  GreekLaurelIcon,
  GreekSkillGlyph,
} from "@/components/editorial/GreekSkillIcons";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { MAIN_TOOLS_AND_LANGUAGES, SKILL_GROUPS } from "@/data/portfolio";

const EDUCATION = [
  {
    institution: "Cebu Institute of Technology - University",
    program: "BS Computer Science",
    period: "2024 – Present",
    location: "Cebu City, Philippines",
  },
  {
    institution: "University of Cebu - METC",
    program: "Senior High School · STEM Strand",
    period: "2021 – 2024",
    location: "Cebu City, Philippines",
  },
] as const;

const MILESTONES = [
  {
    year: "2024 – 2025",
    title: "Parangal Academic Achiever",
    context: "Cebu Institute of Technology - University",
  },
  {
    year: "2025",
    title: "Luck in the Dungeon",
    context: "Lead developer capstone release",
  },
  {
    year: "2026",
    title: "Spirit Contract Evo Idle",
    context: "First solo game development project",
  },
  {
    year: "2026",
    title: "ISourceKo",
    context: "First deployed web app — unified collegiate research engine & SarAI study exchange",
  },
  {
    year: "2026",
    title: "EiCube",
    context: "Deployed zero-login 3D speedsolving studio",
  },
  {
    year: "2026",
    title: "EiClash",
    context: "Deployed Clash of Clans upgrade tracker & 3D Base Builder",
  },
  {
    year: "2026",
    title: "Eincryptor",
    context: "Deployed Rust/WASM ARG cipher, spectrogram & OSINT forensics PWA",
  },
] as const;

const FOCUS_DOMAINS = [
  {
    label: "Cybersecurity",
    detail: "Defensive web hygiene, secure application design, and security community events.",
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
      className="px-3 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <ParchmentScrollPanel scrollTitle="Scroll II · Overview">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--parchment-rule-strong)] pb-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-scroll-seal">
                Scroll II · Overview
              </p>
              <h2
                id="identity-epilogue-heading"
                className="mt-2 font-display text-2xl font-bold tracking-[0.04em] text-scroll-ink sm:text-3xl lg:text-4xl"
              >
                Overview
              </h2>
            </div>

            <a
              href="https://github.com/eitophetamine9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start border border-[#3d220c] bg-[#1c130b] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e6ce] transition-colors hover:bg-[#312013] sm:self-auto"
            >
              <span>GitHub · @eitophetamine9</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
            </a>
          </header>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40 p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Background
                </p>
                <p className="mt-3 font-sans text-base leading-relaxed text-scroll-body">
                  John Erick I. Santizo is a 3rd-year BS Computer Science student at Cebu Institute
                  of Technology - University in Cebu City, Philippines. Early curiosity around how
                  personal computers and software work evolved into building practical full-stack
                  systems, studying cybersecurity fundamentals, and crafting indie games.
                </p>
              </div>

              <div className="border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40 p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Focused Paths
                </p>
                <ul className="mt-4 space-y-4">
                  {FOCUS_DOMAINS.map((domain) => {
                    const Icon = domain.icon;
                    return (
                      <li key={domain.label} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#593514] bg-[#1d140c] text-bronze-bright">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-lg font-bold text-scroll-ink">
                            {domain.label}
                          </h3>
                          <p className="mt-0.5 font-sans text-sm leading-relaxed text-scroll-body">
                            {domain.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40 p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-scroll-seal" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                    Education
                  </p>
                </div>

                <ol className="mt-5 divide-y divide-[var(--parchment-rule)]">
                  {EDUCATION.map((item) => (
                    <li
                      key={item.institution}
                      className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <div>
                        <h3 className="font-serif text-xl font-bold text-scroll-ink">
                          {item.institution}
                        </h3>
                        <p className="font-sans text-sm text-scroll-body">
                          {item.program} · {item.location}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-scroll-seal">
                        {item.period}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/40 p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Recorded Milestones
                </p>

                <ol className="mt-5 space-y-4">
                  {MILESTONES.map((milestone) => (
                    <li
                      key={`${milestone.year}-${milestone.title}`}
                      className="grid grid-cols-1 gap-1 border-l-2 border-[#6e451d] pl-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4"
                    >
                      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-scroll-seal">
                        {milestone.year}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-scroll-ink">
                          {milestone.title}
                        </h3>
                        <p className="font-sans text-sm text-scroll-body">{milestone.context}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[var(--parchment-rule-strong)] pt-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-scroll-seal">
                  Technical Inventory
                </p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-[0.04em] text-[#19110A] sm:text-2xl">
                  Skills &amp; Arsenal
                </h3>
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-scroll-muted">
                {SKILL_GROUPS.length} Disciplines
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="flex flex-col border border-[var(--parchment-rule-strong)] bg-[#d8bd90]/45 p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--parchment-rule)] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#593514] bg-[#1d140c] text-bronze-bright shadow-inner">
                        <GreekCategoryIcon category={group.category} className="h-4 w-4" />
                      </span>
                      <h4 className="font-serif text-lg font-bold text-[#19110A]">
                        {group.category}
                      </h4>
                    </div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-scroll-seal">
                      {group.items.length}
                    </span>
                  </div>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 border border-[#5c3614]/55 bg-[#e8d4ae]/80 px-2.5 py-1 font-mono text-xs font-medium text-[#19110A]"
                      >
                        <GreekSkillGlyph
                          skill={skill}
                          className="h-3.5 w-3.5 shrink-0 text-[#6e4218]"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 border border-[#593514] bg-[#c9a670]/50 p-4 sm:p-5">
              <div className="flex flex-col gap-2 border-b border-[var(--parchment-rule-strong)] pb-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#593514] bg-[#1d140c] text-bronze-bright shadow-inner">
                    <GreekLaurelIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#19110A]">
                      Main Tools &amp; Languages
                    </h4>
                    <p className="font-sans text-xs text-scroll-body">
                      Core stack where I thrive — systems languages, frontend web apps, and databases.
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-scroll-seal">
                  {MAIN_TOOLS_AND_LANGUAGES.length} Core Picks
                </span>
              </div>

              <ul className="mt-3.5 flex flex-wrap gap-2">
                {MAIN_TOOLS_AND_LANGUAGES.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-1.5 border border-[#4f2d10] bg-[#1d140c] px-3 py-1.5 font-mono text-xs font-semibold text-[#f2e6ce] shadow-sm"
                  >
                    <GreekSkillGlyph
                      skill={skill}
                      className="h-3.5 w-3.5 shrink-0 text-bronze-bright"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ParchmentScrollPanel>
      </div>
    </section>
  );
}
