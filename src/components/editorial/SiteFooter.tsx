"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

export interface SiteFooterProps {
  onReturnToBase?: () => void;
}

const FOOTER_LINKS = [
  { label: "GitHub", href: "https://github.com/eitophetamine9" },
  { label: "ISourceKo", href: "https://isourceko.onrender.com/" },
  { label: "EiCube", href: "https://eicube.vercel.app" },
  { label: "EiClash", href: "https://eiclash-web.onrender.com" },
] as const;

export function SiteFooter({ onReturnToBase }: SiteFooterProps) {
  const handleReturn = () => {
    if (onReturnToBase) {
      onReturnToBase();
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.getElementById("ascent-hero");
    if (hero) {
      hero.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      return;
    }

    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-[var(--sepia-rule-strong)] bg-plate/92 backdrop-blur-[3px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.06em] text-parchment-light">
              John Erick I. Santizo
            </p>
            <p className="mt-1 font-mono text-xs tracking-[0.16em] text-ink-muted">
              &copy; 2026 John Erick I. Santizo · @eitophetamine9
            </p>
          </div>

          <button
            type="button"
            onClick={handleReturn}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border border-[var(--sepia-rule-strong)] bg-obsidian px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-parchment-light transition-colors hover:border-bronze-bright hover:bg-umber cursor-pointer self-start sm:self-auto"
          >
            <ArrowUp className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
            <span>Return to Base</span>
          </button>
        </div>

        <hr className="archival-rule my-6" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="External portfolio links" className="flex flex-wrap items-center gap-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center gap-1.5 border border-[var(--sepia-rule)] bg-obsidian/70 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-parchment transition-colors hover:border-bronze-bright hover:text-parchment-light"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-bronze-bright" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <p className="font-mono text-[11px] leading-relaxed tracking-[0.08em] text-ink-muted sm:text-right">
            Sisyphus copperplate artwork &amp; project plates vendored locally · Set in Cinzel,
            Cormorant Garamond, Newsreader &amp; JetBrains Mono.
          </p>
        </div>
      </div>
    </footer>
  );
}
