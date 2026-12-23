"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { RollingAudioControl } from "./RollingAudioControl";
import {
  playParchmentClose,
  playParchmentRustle,
  playParchmentUnfurl,
} from "./RollingAudioEngine";
import { SisyphusArticulatedRig } from "./SisyphusArticulatedRig";
import { useSmoothScroll } from "./SmoothScrollProvider";
import {
  ASCENT_CHECKPOINTS,
  MAX_ELEVATION_METERS,
  clamp,
  computeBoulderRotationDeg,
  computeElevationMeters,
  computeRockyBumpPx,
  computeSisyphusLeanDeg,
} from "./scrollMath";

const SISYPHUS_WEBP = "/portfolio/sisyphus-cutout.webp";
const SISYPHUS_PNG = "/portfolio/sisyphus-cutout.png";
const BOULDER_WEBP = "/portfolio/boulder-sepia.webp";
const BOULDER_PNG = "/portfolio/boulder-sepia.png";

const MOBILE_TRACK_HEIGHT = 52;
const MOBILE_BOULDER_SIZE = 24;
const MOBILE_BOULDER_RADIUS = MOBILE_BOULDER_SIZE / 2;
const MOBILE_SISYPHUS_SIZE = 32;
const MOBILE_BUMP_SCALE = 0.35;

function mobileSlopeY(xPx: number, widthPx: number): number {
  const safeW = Math.max(widthPx, 1);
  return 44.5 - (xPx / safeW) * 9.5 + computeRockyBumpPx(xPx, MOBILE_BUMP_SCALE);
}

interface MobileRockyPaths {
  ridgePath: string;
  crustPath: string;
  bedrockPath: string;
}

function buildMobileRockyPaths(widthPx: number): MobileRockyPaths {
  const safeW = Math.max(widthPx, 1);
  const step = 6;
  const ridgePts: Array<[number, number]> = [];
  const bedrockPts: Array<[number, number]> = [];

  for (let x = 0; x < safeW; x += step) {
    const ry = mobileSlopeY(x, safeW);
    ridgePts.push([x, ry]);
    bedrockPts.push([x, ry + 5.5 + computeRockyBumpPx(x * 0.9 + 41, 0.25)]);
  }
  const endY = mobileSlopeY(safeW, safeW);
  ridgePts.push([safeW, endY]);
  bedrockPts.push([safeW, endY + 5.5 + computeRockyBumpPx(safeW * 0.9 + 41, 0.25)]);

  const toOpen = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");

  const toClosed = (pts: Array<[number, number]>) =>
    `${toOpen(pts)} L${safeW.toFixed(1)},${MOBILE_TRACK_HEIGHT} L0,${MOBILE_TRACK_HEIGHT} Z`;

  return {
    ridgePath: toOpen(ridgePts),
    crustPath: toClosed(ridgePts),
    bedrockPath: toClosed(bedrockPts),
  };
}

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

  const [isMobile, setIsMobile] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pillRailRef = useRef<HTMLDivElement | null>(null);
  const pillButtonsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  const [trackWidth, setTrackWidth] = useState(190);
  const [boulderSrc, setBoulderSrc] = useState(BOULDER_WEBP);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!isMobile) {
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
  }, [isMobile]);

  useEffect(() => {
    if (!menuOpen) {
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
  }, [activeCheckpoint, reducedMotion, menuOpen]);

  const safeTrackWidth = Math.max(trackWidth, 1);
  const rockyPaths = useMemo(() => buildMobileRockyPaths(safeTrackWidth), [safeTrackWidth]);

  const clampedProgress = clamp(progress, 0, 1);
  const altitudeMeters = computeElevationMeters(clampedProgress, MAX_ELEVATION_METERS);
  const activeMeta =
    ASCENT_CHECKPOINTS.find((cp) => cp.id === activeCheckpoint) ?? ASCENT_CHECKPOINTS[0]!;

  const rigSpanPx = MOBILE_SISYPHUS_SIZE + MOBILE_BOULDER_SIZE * 0.55;
  const horizontalTravelPx = Math.max(safeTrackWidth - rigSpanPx - 12, 32);
  const travelX = clampedProgress * horizontalTravelPx;

  const sisyphusX = 4 + travelX;
  const boulderX = sisyphusX + MOBILE_SISYPHUS_SIZE - 8;
  const boulderCenterX = boulderX + MOBILE_BOULDER_RADIUS;

  const sisyphusY =
    mobileSlopeY(sisyphusX + MOBILE_SISYPHUS_SIZE * 0.35, safeTrackWidth) -
    MOBILE_SISYPHUS_SIZE * 0.93;
  const boulderY = mobileSlopeY(boulderCenterX, safeTrackWidth) - MOBILE_BOULDER_SIZE * 0.92;

  const boulderRotDeg = reducedMotion
    ? 0
    : computeBoulderRotationDeg(travelX, MOBILE_BOULDER_RADIUS) + tumbleSpinDeg;
  const leanDeg = reducedMotion
    ? 0
    : phase === "tumbling"
      ? -9
      : clamp(computeSisyphusLeanDeg(velocity) * 0.75, -5, 7);

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setAudioMenuOpen(false);
        playParchmentUnfurl();
      } else {
        playParchmentClose();
      }
      return next;
    });
  };

  if (!isMobile) {
    return null;
  }

  return (
    <header
      id="mobile-ascent-header"
      aria-label="Mobile ascent tracker"
      className={[
        "lg:hidden sticky top-0 z-40 w-full touch-pan-y",
        "bg-obsidian/96 border-b border-[var(--sepia-rule-strong)] shadow-xl",
        className ?? "",
      ].join(" ")}
    >
      <div className="h-[52px] px-2.5 flex items-center gap-2">
        <div
          ref={trackRef}
          aria-hidden="true"
          className="relative flex-1 h-full overflow-hidden"
        >
          <svg
            viewBox={`0 0 ${safeTrackWidth} ${MOBILE_TRACK_HEIGHT}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="mobile-rock-crust" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4c3827" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#2c2017" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="mobile-ridge-glow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(184, 139, 74, 0.5)" />
                <stop offset="55%" stopColor="rgba(218, 174, 104, 0.94)" />
                <stop offset="100%" stopColor="rgba(184, 139, 74, 0.55)" />
              </linearGradient>
            </defs>
            <path d={rockyPaths.crustPath} fill="url(#mobile-rock-crust)" />
            <path d={rockyPaths.bedrockPath} fill="rgba(22, 16, 12, 0.94)" />
            <path
              d={rockyPaths.ridgePath}
              fill="none"
              stroke="url(#mobile-ridge-glow)"
              strokeWidth="1.5"
              strokeLinejoin="round"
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
            <SisyphusArticulatedRig
              src={SISYPHUS_WEBP}
              fallbackSrc={SISYPHUS_PNG}
              sizePx={MOBILE_SISYPHUS_SIZE}
              distancePx={travelX}
              velocityPxPerSec={velocity}
              reducedMotion={reducedMotion}
              strideCyclePx={28}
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
          <RollingAudioControl
            compact
            forceClosed={menuOpen}
            onOpenChange={(open) => {
              setAudioMenuOpen(open);
              if (open) {
                setMenuOpen(false);
              }
            }}
          />
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-checkpoint-nav"
            aria-label={menuOpen ? "Hide section navigation" : "Show section navigation"}
            className={[
              "inline-flex min-h-11 min-w-11 items-center justify-center border text-parchment-light hover:border-bronze-bright cursor-pointer",
              audioMenuOpen
                ? "border-[var(--sepia-rule)] bg-umber/75"
                : "border-bronze/55 bg-umber/85",
            ].join(" ")}
          >
            {menuOpen ? (
              <X className="h-5 w-5 text-bronze-bright" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 text-bronze-bright" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-checkpoint-nav"
          aria-label="Ascent checkpoints"
          className="w-full border-t border-[var(--sepia-rule)]"
        >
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
                    playParchmentRustle();
                    scrollToCheckpoint(cp.id);
                    setMenuOpen(false);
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
      ) : null}
    </header>
  );
}
