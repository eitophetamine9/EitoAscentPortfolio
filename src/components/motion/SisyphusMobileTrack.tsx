"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { RollingAudioControl } from "./RollingAudioControl";
import { useSmoothScroll } from "./SmoothScrollProvider";
import {
  ASCENT_CHECKPOINTS,
  MAX_ELEVATION_METERS,
  clamp,
  computeBoulderRotationDeg,
  computeElevationMeters,
  computeSisyphusLeanDeg,
} from "./scrollMath";

const SISYPHUS_WEBP = "/portfolio/sisyphus-cutout.webp";
const SISYPHUS_PNG = "/portfolio/sisyphus-cutout.png";
const BOULDER_WEBP = "/portfolio/boulder-sepia.webp";
const BOULDER_PNG = "/portfolio/boulder-sepia.png";

const MOBILE_BOULDER_SIZE = 24;
const MOBILE_BOULDER_RADIUS = MOBILE_BOULDER_SIZE / 2;
const MOBILE_SISYPHUS_SIZE = 32;

export interface SisyphusMobileTrackProps {
  className?: string;
}

export function SisyphusMobileTrack({ className }: SisyphusMobileTrackProps) {
  const {
    progress,
    velocity,
    phase,
    tumbleSpinDeg,
    reducedMotion,
    activeCheckpoint,
    scrollToCheckpoint,
  } = useSmoothScroll();

  const [headerVisible, setHeaderVisible] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pillRailRef = useRef<HTMLDivElement | null>(null);
  const pillButtonsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  const [trackWidth, setTrackWidth] = useState(190);
  const [sisyphusSrc, setSisyphusSrc] = useState(SISYPHUS_WEBP);
  const [boulderSrc, setBoulderSrc] = useState(BOULDER_WEBP);

  useEffect(() => {
    if (!headerVisible) {
      return;
    }
    const el = trackRef.current;
    if (!el) {
      return;
    }

    const updateWidth = () => {
      const nextWidth = Math.round(el.getBoundingClientRect().width);
      if (nextWidth > 0) {
        setTrackWidth(nextWidth);
      }
    };

    updateWidth();

    const observer = new ResizeObserver(() => {
      updateWidth();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [headerVisible]);

  useEffect(() => {
    if (!headerVisible) {
      return;
    }
    const rail = pillRailRef.current;
    const activeButton = pillButtonsRef.current[activeCheckpoint];
    if (!rail || !activeButton) {
      return;
    }

    const targetScrollLeft =
      activeButton.offsetLeft - rail.clientWidth / 2 + activeButton.clientWidth / 2;

    rail.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [activeCheckpoint, reducedMotion, headerVisible]);

  const clampedProgress = clamp(progress, 0, 1);
  const altitudeMeters = computeElevationMeters(clampedProgress, MAX_ELEVATION_METERS);
  const activeMeta =
    ASCENT_CHECKPOINTS.find((cp) => cp.id === activeCheckpoint) ?? ASCENT_CHECKPOINTS[0]!;

  const rigSpanPx = MOBILE_SISYPHUS_SIZE + MOBILE_BOULDER_SIZE * 0.55;
  const horizontalTravelPx = Math.max(trackWidth - rigSpanPx - 12, 32);
  const travelX = clampedProgress * horizontalTravelPx;

  const sisyphusX = 4 + travelX;
  const boulderX = sisyphusX + MOBILE_SISYPHUS_SIZE - 8;
  const boulderCenterX = boulderX + MOBILE_BOULDER_RADIUS;
  const slopeYAt = (xPx: number) => 42 - (xPx / Math.max(trackWidth, 1)) * 10;

  const sisyphusY = slopeYAt(sisyphusX + MOBILE_SISYPHUS_SIZE * 0.35) - MOBILE_SISYPHUS_SIZE * 0.93;
  const boulderY = slopeYAt(boulderCenterX) - MOBILE_BOULDER_SIZE * 0.92;

  const boulderRotDeg = reducedMotion
    ? 0
    : computeBoulderRotationDeg(travelX, MOBILE_BOULDER_RADIUS) + tumbleSpinDeg;
  const leanDeg = reducedMotion
    ? 0
    : phase === "tumbling"
      ? -9
      : clamp(computeSisyphusLeanDeg(velocity) * 0.75, -5, 7);

  if (!headerVisible) {
    return (
      <div className="lg:hidden fixed top-3 right-3 z-40 flex items-center gap-1.5 border border-[var(--sepia-rule-strong)] bg-obsidian/92 p-1 shadow-xl backdrop-blur-md">
        <span className="pl-2 pr-1 font-mono text-[11px] tracking-[0.14em] text-parchment-light tabular-nums">
          <span className="text-bronze-bright mr-1">{activeMeta.roman}</span>
          {altitudeMeters}m
        </span>
        <button
          type="button"
          onClick={() => setHeaderVisible(true)}
          aria-expanded={false}
          aria-controls="mobile-ascent-header"
          aria-label="Open navigation header"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-bronze/55 bg-umber/85 text-parchment-light hover:border-bronze-bright cursor-pointer"
        >
          <Menu className="h-5 w-5 text-bronze-bright" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <header
      id="mobile-ascent-header"
      aria-label="Mobile ascent tracker"
      className={[
        "lg:hidden fixed top-0 inset-x-0 z-40 w-full touch-pan-y",
        "bg-obsidian/95 backdrop-blur-md border-b border-[var(--sepia-rule-strong)] shadow-xl",
        className ?? "",
      ].join(" ")}
    >
      <div className="h-[52px] px-2.5 flex items-center gap-2 border-b border-[var(--sepia-rule)]">
        <div
          ref={trackRef}
          aria-hidden="true"
          className="relative flex-1 h-full overflow-hidden"
        >
          <svg
            viewBox="0 0 300 46"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <polygon
              points="0,42 300,32 300,46 0,46"
              fill="rgba(44, 33, 24, 0.72)"
            />
            <line
              x1="0"
              y1="42"
              x2="300"
              y2="32"
              stroke="rgba(184, 139, 74, 0.78)"
              strokeWidth="1.4"
            />
          </svg>

          <div
            className="pointer-events-none absolute top-0 left-0"
            style={{
              width: `${MOBILE_SISYPHUS_SIZE}px`,
              height: `${MOBILE_SISYPHUS_SIZE}px`,
              transform: `translate3d(${sisyphusX.toFixed(2)}px, ${sisyphusY.toFixed(2)}px, 0) rotate(${leanDeg.toFixed(2)}deg)`,
              transformOrigin: "60% 78%",
              willChange: reducedMotion ? "auto" : "transform",
            }}
          >
            <img
              src={sisyphusSrc}
              alt=""
              width={MOBILE_SISYPHUS_SIZE}
              height={MOBILE_SISYPHUS_SIZE}
              draggable={false}
              onError={() => {
                if (sisyphusSrc !== SISYPHUS_PNG) {
                  setSisyphusSrc(SISYPHUS_PNG);
                }
              }}
              className="h-full w-full object-contain"
            />
          </div>

          <div
            className="pointer-events-none absolute top-0 left-0"
            style={{
              width: `${MOBILE_BOULDER_SIZE}px`,
              height: `${MOBILE_BOULDER_SIZE}px`,
              transform: `translate3d(${boulderX.toFixed(2)}px, ${boulderY.toFixed(2)}px, 0)`,
              willChange: reducedMotion ? "auto" : "transform",
            }}
          >
            <img
              src={boulderSrc}
              alt=""
              width={MOBILE_BOULDER_SIZE}
              height={MOBILE_BOULDER_SIZE}
              draggable={false}
              onError={() => {
                if (boulderSrc !== BOULDER_PNG) {
                  setBoulderSrc(BOULDER_PNG);
                }
              }}
              className="h-full w-full object-contain"
              style={{
                transform: `rotate(${boulderRotDeg.toFixed(2)}deg)`,
                willChange: reducedMotion ? "auto" : "transform",
              }}
            />
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-1.5 pl-2 border-l border-[var(--sepia-rule)]">
          <span className="font-mono text-[11px] tracking-[0.12em] text-parchment-light tabular-nums">
            <span className="text-bronze mr-0.5">{activeMeta.roman}</span>
            {altitudeMeters}m
          </span>
          <RollingAudioControl compact />
          <button
            type="button"
            onClick={() => setHeaderVisible(false)}
            aria-expanded={true}
            aria-controls="mobile-ascent-header"
            aria-label="Hide navigation header"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-bronze/55 bg-umber/85 text-parchment-light hover:border-bronze-bright cursor-pointer"
          >
            <X className="h-5 w-5 text-bronze-bright" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav aria-label="Ascent checkpoints" className="w-full">
        <div
          ref={pillRailRef}
          className="flex items-center gap-1.5 overflow-x-auto px-3 py-1.5"
          style={{ scrollbarWidth: "none" }}
        >
          {ASCENT_CHECKPOINTS.map((cp) => {
            const isActive = cp.id === activeCheckpoint;
            return (
              <button
                key={cp.id}
                ref={(node) => {
                  pillButtonsRef.current[cp.id] = node;
                }}
                type="button"
                onClick={() => {
                  scrollToCheckpoint(cp.id);
                  setHeaderVisible(false);
                }}
                aria-current={isActive ? "location" : undefined}
                className={[
                  "min-h-11 shrink-0 px-3.5 inline-flex items-center gap-1.5 rounded-[2px] border text-xs transition-colors duration-150 cursor-pointer",
                  "focus-visible:outline-2 focus-visible:outline-bronze-bright focus-visible:outline-offset-2",
                  isActive
                    ? "border-bronze-bright bg-umber-elevated text-parchment-light"
                    : "border-[var(--sepia-rule)] bg-umber/45 text-sand hover:border-bronze/60 hover:text-parchment",
                ].join(" ")}
              >
                <span
                  className={[
                    "font-mono text-[10px]",
                    isActive ? "text-bronze-bright" : "text-bronze/80",
                  ].join(" ")}
                >
                  {cp.roman}
                </span>
                <span className="font-display tracking-[0.1em] uppercase whitespace-nowrap">
                  {cp.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
