import type { ReactNode } from "react";

export interface ParchmentScrollPanelProps {
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  compact?: boolean;
  sealLabel?: string;
}

function ScrollRollerBar({
  position,
  compact = false,
}: {
  position: "top" | "bottom";
  compact?: boolean;
}) {
  const barHeight = compact ? "h-5 sm:h-6" : "h-6 sm:h-7";
  const knobHeight = compact ? "h-7 sm:h-8" : "h-8 sm:h-9";

  return (
    <div
      aria-hidden="true"
      className={[
        "relative z-10 flex items-center justify-center select-none",
        position === "top" ? "-mb-1" : "-mt-1",
      ].join(" ")}
    >
      <span
        className={[
          "parchment-knob w-2.5 sm:w-3.5 shrink-0 rounded-l-[3px] border border-[#3a220e]",
          knobHeight,
        ].join(" ")}
      />
      <span className="h-3.5 w-1.5 sm:w-2 shrink-0 bg-gradient-to-b from-[#452a12] via-[#9e7240] to-[#2e1a0a] border-y border-[#3a220e]" />

      <div
        className={[
          "parchment-roller relative flex-1 overflow-hidden rounded-[6px] border border-[#3d2510]",
          barHeight,
        ].join(" ")}
      >
        <svg
          viewBox="0 0 120 28"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-1.5 top-0 h-full w-16 opacity-60 sm:w-20"
        >
          <path
            d="M4 14 C14 4, 24 4, 34 14 C24 24, 14 24, 4 14 Z M34 14 L78 14 M52 7 L62 14 L52 21"
            fill="none"
            stroke="#361f0d"
            strokeWidth="1.2"
          />
        </svg>
        <svg
          viewBox="0 0 120 28"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-1.5 top-0 h-full w-16 -scale-x-100 opacity-60 sm:w-20"
        >
          <path
            d="M4 14 C14 4, 24 4, 34 14 C24 24, 14 24, 4 14 Z M34 14 L78 14 M52 7 L62 14 L52 21"
            fill="none"
            stroke="#361f0d"
            strokeWidth="1.2"
          />
        </svg>
        <div className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-[#3d230d]/35" />
      </div>

      <span className="h-3.5 w-1.5 sm:w-2 shrink-0 bg-gradient-to-b from-[#452a12] via-[#9e7240] to-[#2e1a0a] border-y border-[#3a220e]" />
      <span
        className={[
          "parchment-knob w-2.5 sm:w-3.5 shrink-0 rounded-r-[3px] border border-[#3a220e]",
          knobHeight,
        ].join(" ")}
      />
    </div>
  );
}

export function ParchmentScrollPanel({
  children,
  className = "",
  bodyClassName = "",
  compact = false,
  sealLabel,
}: ParchmentScrollPanelProps) {
  return (
    <div className={["relative w-full", className].join(" ")}>
      <ScrollRollerBar position="top" compact={compact} />

      <div
        className={[
          "parchment-sheet relative mx-3 sm:mx-5",
          compact ? "px-4 py-5 sm:px-6 sm:py-6" : "px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10",
          bodyClassName,
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-[#6b441e]/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-[#6b441e]/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-[#6b441e]/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r border-b border-[#6b441e]/60"
        />

        {sealLabel ? (
          <div className="mb-4 inline-flex items-center gap-2 border border-[#6e451d]/55 bg-[#d9be90]/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-scroll-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7a4214]" aria-hidden="true" />
            <span>{sealLabel}</span>
          </div>
        ) : null}

        {children}
      </div>

      <ScrollRollerBar position="bottom" compact={compact} />
    </div>
  );
}
