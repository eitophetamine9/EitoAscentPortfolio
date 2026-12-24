"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  playParchmentClose,
  playParchmentUnfurl,
} from "@/components/motion/RollingAudioEngine";

export interface ParchmentScrollPanelProps {
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  compact?: boolean;
  sealLabel?: string;
  scrollTitle?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

function ScrollRollerVisual({
  position,
  compact = false,
  badgeContent,
}: {
  position: "top" | "bottom";
  compact?: boolean;
  badgeContent?: ReactNode;
}) {
  const barHeight = compact ? "h-6 sm:h-7" : "h-7 sm:h-8";
  const knobHeight = compact ? "h-8 sm:h-9" : "h-9 sm:h-10";

  return (
    <div
      className={[
        "relative z-10 flex w-full items-center justify-center select-none",
        position === "top" ? "-mb-1.5" : "-mt-1.5",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "parchment-knob w-3 sm:w-4 shrink-0 rounded-l-[5px] border border-[#2a1608]",
          knobHeight,
        ].join(" ")}
      />
      <span
        aria-hidden="true"
        className="h-4 w-1.5 sm:w-2.5 shrink-0 bg-gradient-to-b from-[#331c0a] via-[#8d5f30] to-[#211105] border-y border-[#2a1608]"
      />

      <div
        className={[
          "parchment-roller relative flex flex-1 items-center justify-center overflow-hidden rounded-[8px] border border-[#2c1708]",
          barHeight,
        ].join(" ")}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 150 32"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-1.5 top-0 h-full w-20 opacity-75 sm:w-28"
        >
          <path
            d="M4 16 C14 5, 24 5, 34 16 C24 27, 14 27, 4 16 Z M34 16 L96 16 M50 7 C58 12, 58 20, 50 25 M66 8 C74 12, 74 20, 66 24 M18 11 L24 16 L18 21"
            fill="none"
            stroke="#2a1507"
            strokeWidth="1.35"
          />
          <path
            d="M92 6 L104 13 L98 20 L114 27"
            fill="none"
            stroke="#361c0a"
            strokeWidth="0.9"
            opacity="0.55"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 150 32"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-1.5 top-0 h-full w-20 -scale-x-100 opacity-75 sm:w-28"
        >
          <path
            d="M4 16 C14 5, 24 5, 34 16 C24 27, 14 27, 4 16 Z M34 16 L96 16 M50 7 C58 12, 58 20, 50 25 M66 8 C74 12, 74 20, 66 24 M18 11 L24 16 L18 21"
            fill="none"
            stroke="#2a1507"
            strokeWidth="1.35"
          />
          <path
            d="M92 6 L104 13 L98 20 L114 27"
            fill="none"
            stroke="#361c0a"
            strokeWidth="0.9"
            opacity="0.55"
          />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-1/2 h-px -translate-y-1/2 bg-[#2b1507]/45"
        />
        {badgeContent}
      </div>

      <span
        aria-hidden="true"
        className="h-4 w-1.5 sm:w-2.5 shrink-0 bg-gradient-to-b from-[#331c0a] via-[#8d5f30] to-[#211105] border-y border-[#2a1608]"
      />
      <span
        aria-hidden="true"
        className={[
          "parchment-knob w-3 sm:w-4 shrink-0 rounded-r-[5px] border border-[#2a1608]",
          knobHeight,
        ].join(" ")}
      />
    </div>
  );
}

function WeatheredDeckledEdge({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 400"
      preserveAspectRatio="none"
      className={[
        "pointer-events-none absolute top-0 bottom-0 z-10 h-full w-3 sm:w-3.5",
        side === "left" ? "left-0" : "right-0 -scale-x-100",
      ].join(" ")}
    >
      <path
        d="M0,0 L4,0 L1,18 L7,28 L2,40 L5,62 L1,78 L9,92 L2,108 L4,136 L1,158 L8,172 L2,188 L5,214 L1,232 L10,248 L3,262 L5,292 L1,310 L7,328 L2,344 L5,374 L1,388 L4,400 L0,400 Z"
        fill="#19120d"
        opacity="0.86"
      />
      <path
        d="M4,0 L1,18 L7,28 L2,40 L5,62 L1,78 L9,92 L2,108 L4,136 L1,158 L8,172 L2,188 L5,214 L1,232 L10,248 L3,262 L5,292 L1,310 L7,328 L2,344 L5,374 L1,388 L4,400"
        fill="none"
        stroke="#4f2a0e"
        strokeWidth="1.6"
        opacity="0.85"
      />
    </svg>
  );
}

export function ParchmentScrollPanel({
  children,
  className = "",
  bodyClassName = "",
  compact = false,
  sealLabel,
  scrollTitle,
  collapsible = true,
  defaultCollapsed = false,
}: ParchmentScrollPanelProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  const handleToggle = () => {
    setCollapsed((prev) => {
      const next = !prev;
      if (next) {
        playParchmentClose();
      } else {
        playParchmentUnfurl();
      }
      return next;
    });
  };

  const label = scrollTitle ?? sealLabel ?? "Archival Scroll";

  return (
    <div className={["relative w-full", className].join(" ")}>
      {collapsible ? (
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={!collapsed}
          aria-label={collapsed ? `Unfurl ${label}` : `Roll up ${label}`}
          className="group relative z-20 flex min-h-11 w-full cursor-pointer items-center bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-bright"
        >
          <ScrollRollerVisual
            position="top"
            compact={compact}
            badgeContent={
              <span className="relative z-10 inline-flex items-center gap-1.5 border border-[#5e3714]/85 bg-[#1b120b]/92 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f2e6ce] shadow-sm transition-colors group-hover:border-bronze-bright group-hover:text-bronze-bright">
                {collapsed ? (
                  <>
                    <ChevronDown className="h-3 w-3 text-bronze-bright" aria-hidden="true" />
                    <span>Unfurl · {label}</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3 w-3 text-bronze-bright" aria-hidden="true" />
                    <span>Roll Scroll</span>
                  </>
                )}
              </span>
            }
          />
        </button>
      ) : (
        <ScrollRollerVisual position="top" compact={compact} />
      )}

      {/* Smooth collapsible parchment body (renders directly without grid wrapper when non-collapsible for modals) */}
      {collapsible ? (
        <div
          className={[
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:duration-0",
            collapsed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
          ].join(" ")}
          aria-hidden={collapsed || undefined}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              className={[
                "parchment-sheet relative mx-3 sm:mx-5 overflow-hidden",
                compact
                  ? "px-5 py-6 sm:px-7 sm:py-7"
                  : "px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11",
                bodyClassName,
              ].join(" ")}
            >
              <WeatheredDeckledEdge side="left" />
              <WeatheredDeckledEdge side="right" />

              {/* Pre-tiled aged paper fiber grain (GPU-cached CSS tile, zero per-frame SVG filter cost on mobile) */}
              <div
                aria-hidden="true"
                className="parchment-grain pointer-events-none absolute inset-0"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <path
                  d="M72 0 L84 36 L68 58 M695 0 L678 44 L702 72 M112 500 L126 458 L108 432 M640 500 L622 464 L646 438"
                  fill="none"
                  stroke="#5a3312"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 165 Q240 158 430 168 T800 161 M0 340 Q280 348 510 336 T800 344"
                  fill="none"
                  stroke="#6e4119"
                  strokeWidth="0.9"
                  opacity="0.35"
                />
              </svg>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 left-4.5 h-4 w-4 border-t border-l border-[#5e3714]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-4.5 h-4 w-4 border-t border-r border-[#5e3714]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-4.5 h-4 w-4 border-b border-l border-[#5e3714]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4.5 bottom-3.5 h-4 w-4 border-r border-b border-[#5e3714]/70"
              />

              <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                {sealLabel ? (
                  <div className="mb-4 inline-flex items-center gap-2 border border-[#5c3614]/65 bg-[#cba66d]/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-scroll-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#66310b]" aria-hidden="true" />
                    <span>{sealLabel}</span>
                  </div>
                ) : null}

                {children}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={[
            "parchment-sheet relative mx-3 sm:mx-5 overflow-hidden",
            compact
              ? "px-5 py-6 sm:px-7 sm:py-7"
              : "px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11",
            bodyClassName,
          ].join(" ")}
        >
          <WeatheredDeckledEdge side="left" />
          <WeatheredDeckledEdge side="right" />

          <div
            aria-hidden="true"
            className="parchment-grain pointer-events-none absolute inset-0"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 800 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          >
            <path
              d="M72 0 L84 36 L68 58 M695 0 L678 44 L702 72 M112 500 L126 458 L108 432 M640 500 L622 464 L646 438"
              fill="none"
              stroke="#5a3312"
              strokeWidth="1.2"
            />
            <path
              d="M0 165 Q240 158 430 168 T800 161 M0 340 Q280 348 510 336 T800 344"
              fill="none"
              stroke="#6e4119"
              strokeWidth="0.9"
              opacity="0.35"
            />
          </svg>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-4.5 h-4 w-4 border-t border-l border-[#5e3714]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-4.5 h-4 w-4 border-t border-r border-[#5e3714]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 left-4.5 h-4 w-4 border-b border-l border-[#5e3714]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4.5 bottom-3.5 h-4 w-4 border-r border-b border-[#5e3714]/70"
          />

          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            {sealLabel ? (
              <div className="mb-4 inline-flex items-center gap-2 border border-[#5c3614]/65 bg-[#cba66d]/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-scroll-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-[#66310b]" aria-hidden="true" />
                <span>{sealLabel}</span>
              </div>
            ) : null}

            {children}
          </div>
        </div>
      )}

      {/* Sealed rolled parchment strip visible only when rolled closed (clickable to unfurl) */}
      {collapsible && collapsed ? (
        <button
          type="button"
          onClick={handleToggle}
          aria-label={`Unfurl ${label}`}
          className="mx-3 sm:mx-5 flex min-h-11 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] cursor-pointer items-center justify-between gap-3 border-x border-[#4a280c] bg-[#cfb07e] px-5 py-2 text-left transition-colors hover:bg-[#dbc092]"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2a1708]">
            {label}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5c3614]">
            Click to Unfurl
          </span>
        </button>
      ) : null}

      <ScrollRollerVisual position="bottom" compact={compact} />
    </div>
  );
}
