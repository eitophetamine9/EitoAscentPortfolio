"use client";

import { ArrowDown, RotateCcw } from "lucide-react";
import { ParchmentScrollPanel } from "@/components/editorial/ParchmentScrollPanel";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

export function SummitCrestSentinel() {
  const { phase, crestTension, cycleCount, reducedMotion, triggerEternalReturn } =
    useSmoothScroll();

  const tensionPct = Math.round(crestTension * 100);

  return (
    <section
      id="summit-crest"
      aria-labelledby="summit-crest-heading"
      className="px-4 pt-8 pb-20 sm:px-6 sm:pt-12 sm:pb-24 lg:px-10"
    >
      <div className="mx-auto max-w-3xl">
        <ParchmentScrollPanel
          compact
          collapsible={false}
          sealLabel={`SUMMIT CREST · 1000M · ASCENT ${cycleCount}`}
        >
          <div className="text-center space-y-4">
            <h2
              id="summit-crest-heading"
              className="font-display text-2xl font-semibold tracking-wide text-scroll-ink sm:text-3xl"
            >
              The Peak of the Ascent
            </h2>

            <p className="mx-auto max-w-xl font-serif text-lg italic leading-relaxed text-scroll-body sm:text-xl">
              &ldquo;The struggle itself toward the heights is enough to fill a man&apos;s
              heart. One must imagine Sisyphus happy.&rdquo;
            </p>

            <p className="font-mono text-xs uppercase tracking-[0.18em] text-scroll-muted">
              {reducedMotion
                ? "Reduced motion enabled — use the control below to begin a new ascent."
                : phase === "tumbling"
                  ? "The boulder slips free — tumbling back to the valley floor…"
                  : "Keep scrolling downward past the crest to release the boulder and tumble back to 0m."}
            </p>

            {!reducedMotion ? (
              <div className="mx-auto max-w-md pt-2">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-scroll-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <ArrowDown className="h-3 w-3 text-scroll-seal" aria-hidden="true" />
                    <span>Crest Tension</span>
                  </span>
                  <span className="tabular-nums font-semibold text-scroll-ink">
                    {phase === "tumbling" ? "RELEASED" : `${tensionPct}%`}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="h-2.5 w-full overflow-hidden border border-[#6e451d]/55 bg-[#c9ab78]/60"
                >
                  <div
                    className="h-full bg-[#36200d] origin-left transition-transform duration-100 will-change-transform"
                    style={{
                      transform: `scaleX(${phase === "tumbling" ? 1 : crestTension})`,
                    }}
                  />
                </div>
              </div>
            ) : null}

            <div className="pt-3 flex justify-center">
              <button
                type="button"
                onClick={triggerEternalReturn}
                disabled={phase === "tumbling"}
                className="inline-flex min-h-11 items-center justify-center gap-2.5 border border-[#4a2b10] bg-[#1d140c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f2e6ce] transition-colors hover:bg-[#312114] disabled:opacity-60 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 shrink-0 text-bronze-bright" aria-hidden="true" />
                <span>
                  {phase === "tumbling"
                    ? "Tumbling to Base…"
                    : "Release Boulder · Fall to Base"}
                </span>
              </button>
            </div>
          </div>
        </ParchmentScrollPanel>
      </div>
    </section>
  );
}
