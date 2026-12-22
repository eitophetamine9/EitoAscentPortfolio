"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mountain } from "lucide-react";
import { DustCanvas } from "./DustCanvas";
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

export interface SisyphusDesktopSlopeProps {
  className?: string;
}

export function SisyphusDesktopSlope({ className }: SisyphusDesktopSlopeProps) {
  const { progress, velocity, reducedMotion, activeCheckpoint, scrollToCheckpoint } =
    useSmoothScroll();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ width: 380, height: 420 });
  const [sisyphusSrc, setSisyphusSrc] = useState(SISYPHUS_WEBP);
  const [boulderSrc, setBoulderSrc] = useState(BOULDER_WEBP);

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

  const contactX = startX + distancePx * Math.cos(DESKTOP_SLOPE_RAD);
  const contactY = startY - distancePx * Math.sin(DESKTOP_SLOPE_RAD);

  const boulderCenterX = contactX - boulderRadius * 0.9 * Math.sin(DESKTOP_SLOPE_RAD);
  const boulderCenterY = contactY - boulderRadius * 0.9 * Math.cos(DESKTOP_SLOPE_RAD);
  const boulderLeft = boulderCenterX - boulderRadius;
  const boulderTop = boulderCenterY - boulderRadius;

  const sisyphusCenterX = boulderCenterX - boulderRadius * 1.48;
  const sisyphusCenterY = boulderCenterY + boulderRadius * 0.84;
  const sisyphusLeft = sisyphusCenterX - sisyphusSize / 2;
  const sisyphusTop = sisyphusCenterY - sisyphusSize / 2;

  const boulderRotDeg = reducedMotion
    ? 0
    : computeBoulderRotationDeg(distancePx, boulderRadius);
  const leanDeg = reducedMotion ? 0 : computeSisyphusLeanDeg(velocity);
  const strideBobPx = reducedMotion
    ? 0
    : computeStrideBobPx(clampedProgress, Math.abs(velocity));

  const slopeLeftX = -20;
  const slopeLeftY = startY + (startX - slopeLeftX) * Math.tan(DESKTOP_SLOPE_RAD);
  const slopeRightX = width + 20;
  const slopeRightY = startY - (slopeRightX - startX) * Math.tan(DESKTOP_SLOPE_RAD);

  return (
    <aside
      aria-label="Sisyphus ascent tracker"
      className={[
        "hidden lg:flex flex-col justify-between sticky top-0 h-[100svh] w-full shrink-0",
        "border-r border-[var(--sepia-rule)] bg-obsidian/95 select-none overflow-hidden",
        className ?? "",
      ].join(" ")}
    >
      <div className="px-6 pt-6 pb-4 border-b border-[var(--sepia-rule)] bg-umber/35">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-bronze">
            <Mountain className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
              Ascent Plate
            </span>
          </div>
          <span
            className="font-mono text-xs tracking-[0.18em] text-parchment-light tabular-nums"
            aria-live="off"
          >
            ALT {formattedAltitude}M
          </span>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <p className="font-display text-sm tracking-[0.12em] uppercase text-parchment">
            <span className="text-bronze mr-2">{activeMeta.roman}.</span>
            {activeMeta.label}
          </p>
          <span className="font-mono text-[11px] text-sand/80 tabular-nums">
            {Math.round(clampedProgress * 100)}%
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-3 h-px w-full bg-[var(--sepia-rule)] overflow-hidden"
        >
          <div
            className="h-full w-full origin-left bg-bronze"
            style={{
              transform: `scaleX(${Math.max(clampedProgress, 0.02)})`,
            }}
          />
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative flex-1 min-h-[260px] w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 65% 32%, rgba(184, 139, 74, 0.14), rgba(36, 27, 20, 0.42) 48%, rgba(20, 16, 13, 0.96) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-24deg, transparent 0px, transparent 22px, rgba(200, 173, 135, 0.09) 22px, rgba(200, 173, 135, 0.09) 23px)",
          }}
        />

        <svg
          aria-hidden="true"
          viewBox={`0 0 ${width} ${height}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="slope-stone-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c2118" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#1b140f" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#14100d" stopOpacity="1" />
            </linearGradient>
          </defs>

          <polygon
            points={`${slopeLeftX},${slopeLeftY} ${slopeRightX},${slopeRightY} ${slopeRightX},${height + 20} ${slopeLeftX},${height + 20}`}
            fill="url(#slope-stone-fill)"
          />

          <line
            x1={slopeLeftX}
            y1={slopeLeftY}
            x2={slopeRightX}
            y2={slopeRightY}
            stroke="rgba(184, 139, 74, 0.62)"
            strokeWidth="1.5"
          />

          <line
            x1={slopeLeftX}
            y1={slopeLeftY + 7}
            x2={slopeRightX}
            y2={slopeRightY + 7}
            stroke="rgba(200, 173, 135, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {ASCENT_CHECKPOINTS.map((cp) => {
            const ratio = cp.elevationMeters / MAX_ELEVATION_METERS;
            const markDist = ratio * slopeLengthPx;
            const mx = startX + markDist * Math.cos(DESKTOP_SLOPE_RAD);
            const my = startY - markDist * Math.sin(DESKTOP_SLOPE_RAD);
            const isCurrent = cp.id === activeCheckpoint;

            return (
              <g key={cp.id}>
                <line
                  x1={mx}
                  y1={my}
                  x2={mx + Math.sin(DESKTOP_SLOPE_RAD) * 11}
                  y2={my + Math.cos(DESKTOP_SLOPE_RAD) * 11}
                  stroke={isCurrent ? "#d4a862" : "rgba(200, 173, 135, 0.38)"}
                  strokeWidth={isCurrent ? "2" : "1"}
                />
                <text
                  x={mx + Math.sin(DESKTOP_SLOPE_RAD) * 23}
                  y={my + Math.cos(DESKTOP_SLOPE_RAD) * 23}
                  fill={isCurrent ? "#f2e8d5" : "rgba(200, 173, 135, 0.56)"}
                  fontSize="9"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                  textAnchor="middle"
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
          className="pointer-events-none absolute top-0 left-0"
          style={{
            width: `${sisyphusSize}px`,
            height: `${sisyphusSize}px`,
            transformOrigin: "34% 86%",
            transform: `translate3d(${sisyphusLeft.toFixed(2)}px, ${(sisyphusTop - strideBobPx).toFixed(2)}px, 0) rotate(${leanDeg.toFixed(2)}deg)`,
            willChange: reducedMotion ? "auto" : "transform",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sisyphusSrc}
            alt=""
            width={sisyphusSize}
            height={sisyphusSize}
            draggable={false}
            onError={() => {
              if (sisyphusSrc !== SISYPHUS_PNG) {
                setSisyphusSrc(SISYPHUS_PNG);
              }
            }}
            className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0"
          style={{
            width: `${boulderDiameter}px`,
            height: `${boulderDiameter}px`,
            transform: `translate3d(${boulderLeft.toFixed(2)}px, ${boulderTop.toFixed(2)}px, 0)`,
            willChange: reducedMotion ? "auto" : "transform",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={boulderSrc}
            alt=""
            width={boulderDiameter}
            height={boulderDiameter}
            draggable={false}
            onError={() => {
              if (boulderSrc !== BOULDER_PNG) {
                setBoulderSrc(BOULDER_PNG);
              }
            }}
            className="h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.72)]"
            style={{
              transform: `rotate(${boulderRotDeg.toFixed(2)}deg)`,
              willChange: reducedMotion ? "auto" : "transform",
            }}
          />
        </div>

        <div className="pointer-events-none absolute bottom-3 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-sand/65">
          <span>INCLINE {DESKTOP_SLOPE_ANGLE_DEG}°</span>
          <span>{reducedMotion ? "STATIC INDEX" : "NO-SLIP ROLL"}</span>
        </div>
      </div>

      <nav
        aria-label="Ascent checkpoints"
        className="px-4 py-3 border-t border-[var(--sepia-rule)] bg-umber/25"
      >
        <ul className="flex flex-col gap-0.5">
          {ASCENT_CHECKPOINTS.map((cp) => {
            const isActive = cp.id === activeCheckpoint;
            return (
              <li key={cp.id}>
                <button
                  type="button"
                  onClick={() => scrollToCheckpoint(cp.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "group w-full min-h-11 px-3 flex items-center justify-between gap-2 text-left transition-colors duration-150 cursor-pointer",
                    "border-l-2 focus-visible:outline-2 focus-visible:outline-bronze-bright focus-visible:outline-offset-[-2px]",
                    isActive
                      ? "border-bronze-bright bg-umber-elevated/80 text-parchment-light"
                      : "border-transparent text-sand/80 hover:border-bronze/50 hover:bg-umber/45 hover:text-parchment",
                  ].join(" ")}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={[
                        "font-mono text-[11px] w-6 shrink-0",
                        isActive ? "text-bronze-bright" : "text-bronze/80 group-hover:text-bronze",
                      ].join(" ")}
                    >
                      {cp.roman}
                    </span>
                    <span className="font-display text-xs tracking-[0.14em] uppercase truncate">
                      {cp.label}
                    </span>
                  </span>
                  <span
                    className={[
                      "font-mono text-[11px] tabular-nums shrink-0",
                      isActive ? "text-parchment" : "text-sand/60",
                    ].join(" ")}
                  >
                    {cp.elevationMeters}m
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
