"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { computeLegStride } from "./scrollMath";

export interface SisyphusArticulatedRigProps {
  src: string;
  fallbackSrc: string;
  sizePx: number;
  distancePx: number;
  velocityPxPerSec: number;
  reducedMotion: boolean;
  strideCyclePx?: number;
  className?: string;
}

const REAR_LEG_CLIP = "polygon(6% 59%, 44% 59%, 44% 100%, 6% 100%)";
const FRONT_LEG_CLIP = "polygon(45% 51%, 74% 51%, 74% 94%, 43% 94%)";
const TORSO_TUNIC_CLIP =
  "polygon(0% 0%, 100% 0%, 100% 53%, 56% 53%, 47% 59%, 44% 68%, 19% 68%, 19% 59%, 0% 59%)";

export function SisyphusArticulatedRig({
  src,
  fallbackSrc,
  sizePx,
  distancePx,
  velocityPxPerSec,
  reducedMotion,
  strideCyclePx = 76,
  className,
}: SisyphusArticulatedRigProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const activeSrc = failedSrc === src ? fallbackSrc : src;

  const handleImageError = () => {
    if (activeSrc !== fallbackSrc) {
      setFailedSrc(src);
    }
  };

  if (reducedMotion) {
    return (
      <div
        className={["relative select-none", className ?? ""].join(" ")}
        style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
      >
        <img
          src={activeSrc}
          alt=""
          aria-hidden="true"
          width={900}
          height={900}
          loading="eager"
          decoding="sync"
          draggable={false}
          onError={handleImageError}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const stride = computeLegStride(distancePx, strideCyclePx, velocityPxPerSec);

  return (
    <div
      className={["relative select-none", className ?? ""].join(" ")}
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      {/* Back Layer — Rear Leg */}
      <div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transformOrigin: "36% 59%",
          transform: `translate3d(0, ${stride.rearLiftY.toFixed(2)}px, 0) rotate(${stride.rearLegDeg.toFixed(2)}deg)`,
        }}
      >
        <img
          src={activeSrc}
          alt=""
          aria-hidden="true"
          width={900}
          height={900}
          loading="eager"
          decoding="sync"
          draggable={false}
          onError={handleImageError}
          className="h-full w-full object-contain"
          style={{ clipPath: REAR_LEG_CLIP }}
        />
      </div>

      {/* Middle Layer — Front Leg */}
      <div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transformOrigin: "47% 55%",
          transform: `translate3d(0, ${stride.frontLiftY.toFixed(2)}px, 0) rotate(${stride.frontLegDeg.toFixed(2)}deg)`,
        }}
      >
        <img
          src={activeSrc}
          alt=""
          aria-hidden="true"
          width={900}
          height={900}
          loading="eager"
          decoding="sync"
          draggable={false}
          onError={handleImageError}
          className="h-full w-full object-contain"
          style={{ clipPath: FRONT_LEG_CLIP }}
        />
      </div>

      {/* Top Layer — Upper Torso, Arms, Head & Draped Tunic */}
      <div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${stride.torsoBobY.toFixed(2)}px, 0)`,
        }}
      >
        <img
          src={activeSrc}
          alt=""
          aria-hidden="true"
          width={900}
          height={900}
          loading="eager"
          decoding="sync"
          draggable={false}
          onError={handleImageError}
          className="h-full w-full object-contain"
          style={{ clipPath: TORSO_TUNIC_CLIP }}
        />
      </div>
    </div>
  );
}
