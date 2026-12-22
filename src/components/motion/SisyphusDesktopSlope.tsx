"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef, useState } from "react";
import { Mountain } from "lucide-react";
import { DustCanvas } from "./DustCanvas";
import { RollingAudioControl } from "./RollingAudioControl";
import { playParchmentRustle } from "./RollingAudioEngine";
import { useSmoothScroll } from "./SmoothScrollProvider";
import {
  ASCENT_CHECKPOINTS,
  DESKTOP_SLOPE_ANGLE_DEG,
  DESKTOP_SLOPE_RAD,
  MAX_ELEVATION_METERS,
  clamp,
  computeBoulderRotationDeg,
  computeDesktopSlopeGeometry,
  computeElevationMeters,
  computeSisyphusLeanDeg,
  computeStrideBobPx,
} from "./scrollMath";

const SISYPHUS_WEBP = "/portfolio/sisyphus-cutout.webp";
const SISYPHUS_PNG = "/portfolio/sisyphus-cutout.png";
const BOULDER_WEBP = "/portfolio/boulder-sepia.webp";
const BOULDER_PNG = "/portfolio/boulder-sepia.png";
const HERO_ENGRAVING_WEBP = "/portfolio/sisyphus-hero.webp";
const HERO_ENGRAVING_PNG = "/portfolio/sisyphus-hero.png";

function toRomanCycle(num: number): string {
  const numerals: Array<[number, string]> = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let n = Math.max(1, Math.min(num, 39));
  let out = "";
  for (const [val, sym] of numerals) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

export interface SisyphusDesktopSlopeProps {
  className?: string;
}

export function SisyphusDesktopSlope({ className }: SisyphusDesktopSlopeProps) {
  const {
    progress,
    velocity,
    phase,
    crestTension,
    tumbleSpinDeg,
    cycleCount,
    reducedMotion,
    activeCheckpoint,
    scrollToCheckpoint,
  } = useSmoothScroll();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 1440, height: 900 });
  const [sisyphusSrc, setSisyphusSrc] = useState(SISYPHUS_WEBP);
  const [boulderSrc, setBoulderSrc] = useState(BOULDER_WEBP);
  const [engravingFailed, setEngravingFailed] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) {
      return;
    }

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };

    updateSize();

    const observer = new ResizeObserver(() => {
      updateSize();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const altitudeMeters = computeElevationMeters(progress, MAX_ELEVATION_METERS);
  const formattedAltitude = String(altitudeMeters).padStart(4, "0");
  const activeMeta =
    ASCENT_CHECKPOINTS.find((cp) => cp.id === activeCheckpoint) ?? ASCENT_CHECKPOINTS[0]!;

  const { width, height } = stageSize;
  const {
    startX,
    startY,
    slopeLengthPx,
    boulderDiameter,
    boulderRadius,
    sisyphusSize,
  } = computeDesktopSlopeGeometry(width, height);

  const clampedProgress = clamp(progress, 0, 1);
  const distancePx = clampedProgress * slopeLengthPx;

  // Subtle tremble on the summit crest right before the boulder slips free
  const crestTrembleX =
    !reducedMotion && phase === "cresting"
      ? Math.sin(crestTension * Math.PI * 10) * crestTension * 4
      : 0;
  // During tumbling, the boulder breaks slightly down-slope ahead of Sisyphus
  const tumbleSlipPx = !reducedMotion && phase === "tumbling" ? 44 * clampedProgress : 0;

  const boulderDist = Math.max(0, distancePx - tumbleSlipPx);
  const contactX = startX + boulderDist * Math.cos(DESKTOP_SLOPE_RAD) + crestTrembleX;
  const contactY = startY - boulderDist * Math.sin(DESKTOP_SLOPE_RAD);

  const boulderCenterX = contactX - boulderRadius * 0.92 * Math.sin(DESKTOP_SLOPE_RAD);
  const boulderCenterY = contactY - boulderRadius * 0.92 * Math.cos(DESKTOP_SLOPE_RAD);
  const boulderLeft = boulderCenterX - boulderRadius;
  const boulderTop = boulderCenterY - boulderRadius;

  const sisyphusDist = distancePx;
  const sisContactX = startX + sisyphusDist * Math.cos(DESKTOP_SLOPE_RAD);
  const sisContactY = startY - sisyphusDist * Math.sin(DESKTOP_SLOPE_RAD);
  const sisBoulderRefX = sisContactX - boulderRadius * 0.92 * Math.sin(DESKTOP_SLOPE_RAD);
  const sisBoulderRefY = sisContactY - boulderRadius * 0.92 * Math.cos(DESKTOP_SLOPE_RAD);

  const sisyphusCenterX = sisBoulderRefX - boulderRadius * 1.46;
  const sisyphusCenterY = sisBoulderRefY + boulderRadius * 0.72;
  const sisyphusLeft = sisyphusCenterX - sisyphusSize / 2;
  const sisyphusTop = sisyphusCenterY - sisyphusSize / 2;

  const boulderRotDeg = reducedMotion
    ? 0
    : computeBoulderRotationDeg(boulderDist, boulderRadius) + tumbleSpinDeg;
  const leanDeg = reducedMotion
    ? 0
    : phase === "tumbling"
      ? -11
      : computeSisyphusLeanDeg(velocity) + crestTension * 5;
  const strideBobPx = reducedMotion
    ? 0
    : computeStrideBobPx(clampedProgress, Math.abs(velocity));

  const slopeLeftX = -40;
  const slopeLeftY = startY + (startX - slopeLeftX) * Math.tan(DESKTOP_SLOPE_RAD);
  const slopeRightX = width + 40;
  const slopeRightY = startY - (slopeRightX - startX) * Math.tan(DESKTOP_SLOPE_RAD);

  const statusTag = reducedMotion
    ? "STATIC MODE"
    : phase === "tumbling"
      ? "FALLING TO VALLEY"
      : phase === "cresting"
        ? "SUMMIT CREST"
        : "NO-SLIP ROLL";

  return (
    <>
      <aside
        aria-label="Sisyphus ascent tracker"
        className={[
          "pointer-events-none fixed inset-0 z-0 hidden lg:block h-[100svh] w-full overflow-hidden bg-obsidian select-none",
          className ?? "",
        ].join(" ")}
      >
        <div ref={stageRef} className="relative h-full w-full overflow-hidden">
          {!engravingFailed ? (
            <picture className="block h-full w-full">
              <source srcSet={HERO_ENGRAVING_WEBP} type="image/webp" />
              <img
                src={HERO_ENGRAVING_PNG}
                alt=""
                aria-hidden="true"
                width={1344}
                height={756}
                loading="eager"
                decoding="sync"
                onError={() => setEngravingFailed(true)}
                className="h-full w-full object-cover object-center opacity-22 sepia-[0.25]"
              />
            </picture>
          ) : null}

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 68% 54%, rgba(184, 139, 74, 0.2) 0%, rgba(36, 27, 20, 0.62) 48%, rgba(20, 16, 13, 0.94) 86%)",
            }}
          />

          <svg
            aria-hidden="true"
            viewBox={`0 0 ${width} ${height}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="monumental-rock-fill" x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="rgba(58, 45, 34, 0.88)" />
                <stop offset="45%" stopColor="rgba(36, 27, 20, 0.94)" />
                <stop offset="100%" stopColor="rgba(20, 16, 13, 0.99)" />
              </linearGradient>
              <linearGradient id="monumental-ridge-edge" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(184, 139, 74, 0.35)" />
                <stop offset="50%" stopColor="rgba(212, 168, 98, 0.95)" />
                <stop offset="100%" stopColor="rgba(184, 139, 74, 0.4)" />
              </linearGradient>
              <pattern
                id="monumental-engraving-hatch"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-20)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="14"
                  stroke="rgba(200, 173, 135, 0.05)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect
              x="0"
              y="0"
              width={width}
              height={height}
              fill="url(#monumental-engraving-hatch)"
            />

            <polygon
              points={`${slopeLeftX},${slopeLeftY} ${slopeRightX},${slopeRightY} ${slopeRightX},${height + 40} ${slopeLeftX},${height + 40}`}
              fill="url(#monumental-rock-fill)"
            />

            <line
              x1={slopeLeftX}
              y1={slopeLeftY + 26}
              x2={slopeRightX}
              y2={slopeRightY + 26}
              stroke="rgba(200, 173, 135, 0.12)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <line
              x1={slopeLeftX}
              y1={slopeLeftY + 62}
              x2={slopeRightX}
              y2={slopeRightY + 62}
              stroke="rgba(200, 173, 135, 0.08)"
              strokeWidth="1"
            />

            <line
              x1={slopeLeftX}
              y1={slopeLeftY}
              x2={slopeRightX}
              y2={slopeRightY}
              stroke="url(#monumental-ridge-edge)"
              strokeWidth="2.5"
            />

            {ASCENT_CHECKPOINTS.map((cp) => {
              const frac = cp.elevationMeters / MAX_ELEVATION_METERS;
              const d = frac * slopeLengthPx;
              const tx = startX + d * Math.cos(DESKTOP_SLOPE_RAD);
              const ty = startY - d * Math.sin(DESKTOP_SLOPE_RAD);
              const nx = Math.sin(DESKTOP_SLOPE_RAD);
              const ny = Math.cos(DESKTOP_SLOPE_RAD);
              const isActive = cp.id === activeCheckpoint;

              return (
                <g key={cp.id}>
                  <line
                    x1={tx}
                    y1={ty}
                    x2={tx + nx * (isActive ? 18 : 11)}
                    y2={ty + ny * (isActive ? 18 : 11)}
                    stroke={isActive ? "#D4A862" : "rgba(200, 173, 135, 0.45)"}
                    strokeWidth={isActive ? 2.2 : 1.2}
                  />
                  <text
                    x={tx + nx * 34}
                    y={ty + ny * 34 + 4}
                    textAnchor="middle"
                    fill={isActive ? "#F2E8D5" : "rgba(200, 173, 135, 0.65)"}
                    fontSize={isActive ? "12" : "10"}
                    fontFamily="var(--font-jetbrains-mono), monospace"
                    letterSpacing="0.14em"
                  >
                    {cp.roman}
                  </text>
                </g>
              );
            })}
          </svg>

          <DustCanvas
            progress={clampedProgress}
            velocity={velocity}
            reducedMotion={reducedMotion}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 will-change-transform"
            style={{
              width: `${boulderDiameter * 0.9}px`,
              height: `${Math.round(boulderDiameter * 0.22)}px`,
              transform: `translate3d(${(contactX - boulderDiameter * 0.45).toFixed(2)}px, ${(contactY - boulderDiameter * 0.08).toFixed(2)}px, 0) rotate(${-DESKTOP_SLOPE_ANGLE_DEG}deg)`,
              background:
                "radial-gradient(ellipse at center, rgba(10, 7, 5, 0.85) 0%, rgba(10, 7, 5, 0) 72%)",
            }}
          />

          <div
            className="pointer-events-none absolute top-0 left-0 will-change-transform"
            style={{
              width: `${sisyphusSize}px`,
              height: `${sisyphusSize}px`,
              transform: `translate3d(${sisyphusLeft.toFixed(2)}px, ${(sisyphusTop - strideBobPx).toFixed(2)}px, 0) rotate(${leanDeg.toFixed(2)}deg)`,
              transformOrigin: "62% 78%",
            }}
          >
            <img
              src={sisyphusSrc}
              alt=""
              aria-hidden="true"
              width={900}
              height={900}
              loading="eager"
              decoding="sync"
              draggable={false}
              onError={() => {
                if (sisyphusSrc !== SISYPHUS_PNG) {
                  setSisyphusSrc(SISYPHUS_PNG);
                }
              }}
              className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(10,7,5,0.88)]"
            />
          </div>

          <div
            className="pointer-events-none absolute top-0 left-0 will-change-transform"
            style={{
              width: `${boulderDiameter}px`,
              height: `${boulderDiameter}px`,
              transform: `translate3d(${boulderLeft.toFixed(2)}px, ${boulderTop.toFixed(2)}px, 0)`,
            }}
          >
            <img
              src={boulderSrc}
              alt=""
              aria-hidden="true"
              width={900}
              height={900}
              loading="eager"
              decoding="sync"
              draggable={false}
              onError={() => {
                if (boulderSrc !== BOULDER_PNG) {
                  setBoulderSrc(BOULDER_PNG);
                }
              }}
              className="h-full w-full object-contain will-change-transform drop-shadow-[0_18px_28px_rgba(10,7,5,0.92)]"
              style={{
                transform: `rotate(${boulderRotDeg.toFixed(2)}deg)`,
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-5 flex items-center gap-4 border border-[var(--sepia-rule)] bg-obsidian/80 px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] uppercase text-sand/90"
          >
            <span>ASCENT {toRomanCycle(cycleCount)}</span>
            <span className="text-bronze-bright">·</span>
            <span>ALT {formattedAltitude}M</span>
            <span className="text-bronze-bright">·</span>
            <span className={phase === "tumbling" ? "text-bronze-bright" : ""}>
              {statusTag}
            </span>
          </div>
        </div>
      </aside>

      <header
        aria-label="Desktop ascent telemetry and navigation"
        className="fixed top-0 inset-x-0 z-40 hidden lg:block border-b border-[var(--sepia-rule)] bg-obsidian/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-5 py-1.5">
          <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            <Mountain className="h-4 w-4 text-bronze-bright shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.18em] text-bronze-bright">
              @eitophetamine9
            </span>
            {cycleCount > 1 ? (
              <span className="border border-bronze/50 bg-bronze/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-light">
                Cycle {toRomanCycle(cycleCount)}
              </span>
            ) : null}
          </div>

          <nav aria-label="Ascent checkpoints" className="flex items-center gap-0.5 shrink-0">
            {ASCENT_CHECKPOINTS.map((cp) => {
              const isActive = cp.id === activeCheckpoint;
              return (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => {
                    playParchmentRustle();
                    scrollToCheckpoint(cp.id);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "min-h-11 inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer border",
                    isActive
                      ? "border-bronze-bright bg-bronze/20 text-parchment-light"
                      : "border-transparent text-sand hover:border-[var(--sepia-rule)] hover:text-parchment-light",
                  ].join(" ")}
                >
                  <span className={isActive ? "text-bronze-bright" : "text-sand/70"}>
                    {cp.roman}
                  </span>
                  <span>{cp.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <RollingAudioControl />
            <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums whitespace-nowrap">
              <span className="text-bronze-bright">{activeMeta.roman}.</span>
              <span className="text-parchment-light">ALT {formattedAltitude}M</span>
              <span className="text-sand/75">({Math.round(clampedProgress * 100)}%)</span>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="h-[2px] w-full bg-[var(--sepia-rule)]">
          <div
            className="h-full bg-bronze-bright origin-left will-change-transform"
            style={{ transform: `scaleX(${clampedProgress.toFixed(4)})` }}
          />
        </div>
      </header>
    </>
  );
}
