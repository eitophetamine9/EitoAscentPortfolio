"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Mountain } from "lucide-react";
import { DustCanvas } from "./DustCanvas";
import { RollingAudioControl } from "./RollingAudioControl";
import { playParchmentRustle } from "./RollingAudioEngine";
import { SisyphusArticulatedRig } from "./SisyphusArticulatedRig";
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
  computeRockyBumpPx,
  computeSisyphusLeanDeg,
} from "./scrollMath";

const SISYPHUS_WEBP = "/portfolio/sisyphus-cutout.webp";
const SISYPHUS_PNG = "/portfolio/sisyphus-cutout.png";
const BOULDER_WEBP = "/portfolio/boulder-sepia.webp";
const BOULDER_PNG = "/portfolio/boulder-sepia.png";
const HERO_ENGRAVING_WEBP = "/portfolio/sisyphus-hero.webp";
const HERO_ENGRAVING_PNG = "/portfolio/sisyphus-hero.png";

const RIDGE_STEP_PX = 18;

interface CreviceLine {
  key: string;
  path: string;
  highlightPath: string;
}

interface RockOutcrop {
  key: string;
  litPolygon: string;
  shadowPolygon: string;
}

interface RockyMountainPaths {
  ridgePath: string;
  crustPolygonPath: string;
  shelfPolygonPath: string;
  shelfCrestPath: string;
  bedrockPolygonPath: string;
  bedrockCrestPath: string;
  crevices: CreviceLine[];
  outcrops: RockOutcrop[];
}

function buildRockyMountainPaths(
  width: number,
  height: number,
  startX: number,
  startY: number,
): RockyMountainPaths {
  const slopeLeftX = -40;
  const slopeRightX = width + 40;
  const bottomY = height + 40;
  const tanSlope = Math.tan(DESKTOP_SLOPE_RAD);
  const baseSlopeY = (x: number) => startY - (x - startX) * tanSlope;

  const xs: number[] = [];
  for (let x = slopeLeftX; x < slopeRightX; x += RIDGE_STEP_PX) {
    xs.push(x);
  }
  xs.push(slopeRightX);

  const ridgeCoords: Array<[number, number]> = [];
  const shelfCoords: Array<[number, number]> = [];
  const bedrockCoords: Array<[number, number]> = [];

  for (let i = 0; i < xs.length; i += 1) {
    const x = xs[i]!;
    const baseY = baseSlopeY(x);
    const ridgeY = baseY + computeRockyBumpPx(x, 1);

    // Fractured middle cliff shelf undulating 28–54px below the ridge
    const shelfOffset =
      36 +
      computeRockyBumpPx(x * 0.85 + 73, 1.35) +
      Math.sin(x * 0.031 + 0.5) * 6;
    const shelfY = baseY + shelfOffset;

    // Deep obsidian bedrock ledge 86–124px below the ridge
    const bedrockOffset =
      102 +
      computeRockyBumpPx(x * 0.65 + 190, 1.8) +
      Math.cos(x * 0.019) * 8;
    const bedrockY = baseY + bedrockOffset;

    ridgeCoords.push([x, ridgeY]);
    shelfCoords.push([x, shelfY]);
    bedrockCoords.push([x, bedrockY]);
  }

  const toOpenPath = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");

  const toClosedStratum = (pts: Array<[number, number]>) => {
    const first = pts[0]!;
    const last = pts[pts.length - 1]!;
    return `${toOpenPath(pts)} L${last[0].toFixed(1)},${bottomY} L${first[0].toFixed(1)},${bottomY} Z`;
  };

  // Chiseled geological fracture crevices descending across the limestone face
  const crevices: CreviceLine[] = [];
  for (let cx = slopeLeftX + 70; cx < slopeRightX - 50; cx += 118) {
    const seed = Math.sin(cx * 0.073) * 0.5 + 0.5;
    const startOffY = 14 + seed * 36;
    const y0 = baseSlopeY(cx) + computeRockyBumpPx(cx, 1) + startOffY;
    const dx1 = -16 - seed * 20;
    const dy1 = 26 + seed * 22;
    const dx2 = dx1 - (18 + (1 - seed) * 24);
    const dy2 = dy1 + 28 + (1 - seed) * 32;
    const dx3 = dx2 - (10 + seed * 18);
    const dy3 = dy2 + 24 + seed * 26;

    const p0 = `${cx.toFixed(1)},${y0.toFixed(1)}`;
    const p1 = `${(cx + dx1).toFixed(1)},${(y0 + dy1).toFixed(1)}`;
    const p2 = `${(cx + dx2).toFixed(1)},${(y0 + dy2).toFixed(1)}`;
    const p3 = `${(cx + dx3).toFixed(1)},${(y0 + dy3).toFixed(1)}`;

    const h0 = `${(cx + 1.6).toFixed(1)},${(y0 + 1.2).toFixed(1)}`;
    const h1 = `${(cx + dx1 + 1.6).toFixed(1)},${(y0 + dy1 + 1.2).toFixed(1)}`;
    const h2 = `${(cx + dx2 + 1.6).toFixed(1)},${(y0 + dy2 + 1.2).toFixed(1)}`;

    crevices.push({
      key: `crevice-${cx}`,
      path: `M${p0} L${p1} L${p2} L${p3}`,
      highlightPath: `M${h0} L${h1} L${h2}`,
    });
  }

  // Angular embedded limestone rocks & outcrops nested along the ridge and cliff ledges
  const outcrops: RockOutcrop[] = [];
  for (let ox = slopeLeftX + 95; ox < slopeRightX - 60; ox += 156) {
    const variation = Math.sin(ox * 0.091 + 0.4);
    const yRidge = baseSlopeY(ox) + computeRockyBumpPx(ox, 1);
    const depth = 16 + ((variation + 1) * 0.5) * 44;
    const w = 18 + Math.abs(variation) * 18;
    const h = 8 + Math.abs(Math.cos(ox * 0.047)) * 9;
    const cy = yRidge + depth;

    const pLeftX = ox - w * 0.6;
    const pLeftY = cy + h * 0.35;
    const pPeakX = ox - w * 0.1;
    const pPeakY = cy - h * 0.55;
    const pRightX = ox + w * 0.55;
    const pRightY = cy - h * 0.15;
    const pBaseRightX = ox + w * 0.45;
    const pBaseRightY = cy + h * 0.55;
    const pBaseMidX = ox - w * 0.08;
    const pBaseMidY = cy + h * 0.7;

    const litPolygon = [
      `${pLeftX.toFixed(1)},${pLeftY.toFixed(1)}`,
      `${pPeakX.toFixed(1)},${pPeakY.toFixed(1)}`,
      `${pRightX.toFixed(1)},${pRightY.toFixed(1)}`,
      `${pBaseMidX.toFixed(1)},${(cy + h * 0.12).toFixed(1)}`,
    ].join(" ");

    const shadowPolygon = [
      `${pLeftX.toFixed(1)},${pLeftY.toFixed(1)}`,
      `${pBaseMidX.toFixed(1)},${(cy + h * 0.12).toFixed(1)}`,
      `${pRightX.toFixed(1)},${pRightY.toFixed(1)}`,
      `${pBaseRightX.toFixed(1)},${pBaseRightY.toFixed(1)}`,
      `${pBaseMidX.toFixed(1)},${pBaseMidY.toFixed(1)}`,
    ].join(" ");

    outcrops.push({
      key: `outcrop-${ox}`,
      litPolygon,
      shadowPolygon,
    });
  }

  return {
    ridgePath: toOpenPath(ridgeCoords),
    crustPolygonPath: toClosedStratum(ridgeCoords),
    shelfPolygonPath: toClosedStratum(shelfCoords),
    shelfCrestPath: toOpenPath(shelfCoords),
    bedrockPolygonPath: toClosedStratum(bedrockCoords),
    bedrockCrestPath: toOpenPath(bedrockCoords),
    crevices,
    outcrops,
  };
}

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
  const [isDesktop, setIsDesktop] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 1440, height: 900 });
  const [boulderSrc, setBoulderSrc] = useState(BOULDER_WEBP);
  const [engravingFailed, setEngravingFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      return;
    }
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
  }, [isDesktop]);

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

  const terrain = useMemo(
    () => (isDesktop ? buildRockyMountainPaths(width, height, startX, startY) : null),
    [isDesktop, width, height, startX, startY],
  );

  if (!isDesktop || !terrain) {
    return null;
  }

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
  const contactY =
    startY - boulderDist * Math.sin(DESKTOP_SLOPE_RAD) + computeRockyBumpPx(contactX, 1);

  const boulderCenterX = contactX - boulderRadius * 0.92 * Math.sin(DESKTOP_SLOPE_RAD);
  const boulderCenterY = contactY - boulderRadius * 0.92 * Math.cos(DESKTOP_SLOPE_RAD);
  const boulderLeft = boulderCenterX - boulderRadius;
  const boulderTop = boulderCenterY - boulderRadius;

  const sisyphusDist = distancePx;
  const sisContactX = startX + sisyphusDist * Math.cos(DESKTOP_SLOPE_RAD);
  const sisContactY =
    startY - sisyphusDist * Math.sin(DESKTOP_SLOPE_RAD) + computeRockyBumpPx(sisContactX, 1);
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
              {/* Stratum 1: Craggy sunlit Greek limestone crust */}
              <linearGradient id="monumental-crust-fill" x1="0" y1="0" x2="0.15" y2="1">
                <stop offset="0%" stopColor="#4c3827" stopOpacity="0.96" />
                <stop offset="32%" stopColor="#3c2b1e" stopOpacity="0.97" />
                <stop offset="100%" stopColor="#261b13" stopOpacity="0.99" />
              </linearGradient>

              {/* Stratum 2: Middle fractured cliff shelf */}
              <linearGradient id="monumental-shelf-fill" x1="0" y1="0" x2="0.12" y2="1">
                <stop offset="0%" stopColor="#2e2117" stopOpacity="0.98" />
                <stop offset="55%" stopColor="#211811" stopOpacity="0.99" />
                <stop offset="100%" stopColor="#16100c" stopOpacity="1" />
              </linearGradient>

              {/* Stratum 3: Deep obsidian bedrock */}
              <linearGradient id="monumental-bedrock-fill" x1="0" y1="0" x2="0.1" y2="1">
                <stop offset="0%" stopColor="#15100c" stopOpacity="0.99" />
                <stop offset="100%" stopColor="#0d0a08" stopOpacity="1" />
              </linearGradient>

              {/* Sunlit gilded-bronze highlight along the bumpy ridge crest */}
              <linearGradient id="monumental-ridge-edge" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(184, 139, 74, 0.42)" />
                <stop offset="45%" stopColor="rgba(224, 180, 108, 0.96)" />
                <stop offset="80%" stopColor="rgba(212, 168, 98, 0.88)" />
                <stop offset="100%" stopColor="rgba(184, 139, 74, 0.45)" />
              </linearGradient>

              {/* Procedural limestone / granite rock grain masked inside mountain polygon */}
              <filter
                id="monumental-rock-grain"
                x="0%"
                y="0%"
                width="100%"
                height="100%"
                colorInterpolationFilters="sRGB"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.048 0.082"
                  numOctaves="4"
                  seed="17"
                  result="rockNoise"
                />
                <feColorMatrix
                  type="matrix"
                  values="0.34 0 0 0 0.08
                          0 0.27 0 0 0.06
                          0 0 0.19 0 0.04
                          0 0 0 0.42 0"
                  in="rockNoise"
                />
              </filter>

              <clipPath id="monumental-mountain-clip">
                <path d={terrain.crustPolygonPath} />
              </clipPath>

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

            {/* Layer 1: Sunlit limestone crust */}
            <path d={terrain.crustPolygonPath} fill="url(#monumental-crust-fill)" />

            {/* Layer 2: Fractured cliff shelf */}
            <path d={terrain.shelfPolygonPath} fill="url(#monumental-shelf-fill)" />
            <path
              d={terrain.shelfCrestPath}
              fill="none"
              stroke="rgba(212, 168, 98, 0.18)"
              strokeWidth="1.25"
            />

            {/* Layer 3: Deep obsidian bedrock */}
            <path d={terrain.bedrockPolygonPath} fill="url(#monumental-bedrock-fill)" />
            <path
              d={terrain.bedrockCrestPath}
              fill="none"
              stroke="rgba(200, 173, 135, 0.1)"
              strokeWidth="1"
              strokeDasharray="10 8"
            />

            {/* Masked procedural limestone grain, crevice fractures & rock outcrops */}
            <g clipPath="url(#monumental-mountain-clip)">
              <rect
                x={-40}
                y={0}
                width={width + 80}
                height={height + 40}
                filter="url(#monumental-rock-grain)"
                opacity="0.58"
              />

              {/* Chiseled geological fracture crevices */}
              {terrain.crevices.map((crevice) => (
                <g key={crevice.key}>
                  <path
                    d={crevice.path}
                    fill="none"
                    stroke="rgba(10, 7, 5, 0.62)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={crevice.highlightPath}
                    fill="none"
                    stroke="rgba(212, 168, 98, 0.15)"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}

              {/* Embedded angular limestone rocks & outcrops */}
              {terrain.outcrops.map((rock) => (
                <g key={rock.key}>
                  <polygon points={rock.shadowPolygon} fill="rgba(16, 11, 8, 0.72)" />
                  <polygon
                    points={rock.litPolygon}
                    fill="rgba(92, 68, 48, 0.56)"
                    stroke="rgba(212, 168, 98, 0.22)"
                    strokeWidth="0.7"
                  />
                </g>
              ))}
            </g>

            {/* Warm gilded-bronze rim glow & crisp sunlit ridge crest */}
            <path
              d={terrain.ridgePath}
              fill="none"
              stroke="rgba(212, 168, 98, 0.22)"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d={terrain.ridgePath}
              fill="none"
              stroke="url(#monumental-ridge-edge)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Chiseled Roman numeral checkpoint markers I–VI along the rocky cliff face */}
            {ASCENT_CHECKPOINTS.map((cp) => {
              const frac = cp.elevationMeters / MAX_ELEVATION_METERS;
              const d = frac * slopeLengthPx;
              const tx = startX + d * Math.cos(DESKTOP_SLOPE_RAD);
              const ty =
                startY - d * Math.sin(DESKTOP_SLOPE_RAD) + computeRockyBumpPx(tx, 1);
              const nx = Math.sin(DESKTOP_SLOPE_RAD);
              const ny = Math.cos(DESKTOP_SLOPE_RAD);
              const isActive = cp.id === activeCheckpoint;

              return (
                <g key={cp.id}>
                  <line
                    x1={tx}
                    y1={ty}
                    x2={tx + nx * (isActive ? 20 : 12)}
                    y2={ty + ny * (isActive ? 20 : 12)}
                    stroke={isActive ? "#D4A862" : "rgba(200, 173, 135, 0.48)"}
                    strokeWidth={isActive ? 2.2 : 1.2}
                  />
                  <text
                    x={tx + nx * 36}
                    y={ty + ny * 36 + 4}
                    textAnchor="middle"
                    fill={isActive ? "#F2E8D5" : "rgba(200, 173, 135, 0.68)"}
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
              transform: `translate3d(${sisyphusLeft.toFixed(2)}px, ${sisyphusTop.toFixed(2)}px, 0) rotate(${leanDeg.toFixed(2)}deg)`,
              transformOrigin: "62% 78%",
            }}
          >
            <SisyphusArticulatedRig
              src={SISYPHUS_WEBP}
              fallbackSrc={SISYPHUS_PNG}
              sizePx={sisyphusSize}
              distancePx={sisyphusDist}
              velocityPxPerSec={velocity}
              reducedMotion={reducedMotion}
              className="drop-shadow-[0_14px_24px_rgba(10,7,5,0.88)]"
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
