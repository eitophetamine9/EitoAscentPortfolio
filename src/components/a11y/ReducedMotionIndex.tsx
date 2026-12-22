"use client";

import type { MouseEvent } from "react";
import { Compass } from "lucide-react";
import {
  PORTFOLIO_CHECKPOINTS,
  type PortfolioCheckpointId,
} from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/components/a11y/usePrefersReducedMotion";

export interface ReducedMotionIndexProps {
  activeCheckpoint?: PortfolioCheckpointId;
  onSelectCheckpoint?: (id: PortfolioCheckpointId) => void;
  forceVisible?: boolean;
}

export function ReducedMotionIndex({
  activeCheckpoint,
  onSelectCheckpoint,
  forceVisible = false,
}: ReducedMotionIndexProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isAlwaysVisible = prefersReducedMotion || forceVisible;

  const handleJump = (
    event: MouseEvent<HTMLAnchorElement>,
    id: PortfolioCheckpointId,
  ) => {
    if (!onSelectCheckpoint) {
      return;
    }
    event.preventDefault();
    onSelectCheckpoint(id);
  };

  return (
    <nav
      aria-label="Archival section index"
      className={
        isAlwaysVisible
          ? "border-b border-bronze/35 bg-umber/95 px-4 py-3 sm:px-6 lg:px-8"
          : "sr-only focus-within:not-sr-only focus-within:relative focus-within:z-40 focus-within:border-b focus-within:border-bronze/45 focus-within:bg-umber focus-within:px-4 focus-within:py-3 sm:focus-within:px-6"
      }
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand/15 pb-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-bright">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {prefersReducedMotion
                ? "Reduced Motion · Static Archival Index"
                : "Keyboard Archival Index"}
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand/80">
            6 Checkpoints · Direct Jump
          </span>
        </div>

        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {PORTFOLIO_CHECKPOINTS.map((checkpoint) => {
            const isActive = activeCheckpoint === checkpoint.id;
            return (
              <li key={checkpoint.id}>
                <a
                  href={`#${checkpoint.id}`}
                  onClick={(event) => handleJump(event, checkpoint.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={
                    isActive
                      ? "flex min-h-11 w-full items-center justify-between gap-2 border border-bronze-bright bg-bronze/20 px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment-light transition-colors"
                      : "flex min-h-11 w-full items-center justify-between gap-2 border border-sand/20 bg-obsidian/70 px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-parchment hover:border-bronze hover:text-parchment-light transition-colors"
                  }
                >
                  <span className="text-bronze-bright">{checkpoint.roman}</span>
                  <span className="truncate">{checkpoint.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
