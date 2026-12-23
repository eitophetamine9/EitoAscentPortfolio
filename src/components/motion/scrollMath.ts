export type AscentCheckpointId =
  | "ascent-hero"
  | "identity-epilogue"
  | "dossier-isourceko"
  | "shipped-works"
  | "wip-forge"
  | "certificates-hall";

export interface AscentCheckpoint {
  id: AscentCheckpointId;
  roman: string;
  label: string;
  shortLabel: string;
  elevationMeters: number;
}

export const ASCENT_CHECKPOINTS: readonly AscentCheckpoint[] = [
  { id: "ascent-hero", roman: "I", label: "Ascent", shortLabel: "Ascent", elevationMeters: 0 },
  { id: "identity-epilogue", roman: "II", label: "Overview", shortLabel: "Overview", elevationMeters: 180 },
  { id: "dossier-isourceko", roman: "III", label: "ISourceKo", shortLabel: "ISourceKo", elevationMeters: 420 },
  { id: "shipped-works", roman: "IV", label: "Shipped", shortLabel: "Shipped", elevationMeters: 640 },
  { id: "wip-forge", roman: "V", label: "W.I.P", shortLabel: "W.I.P", elevationMeters: 820 },
  { id: "certificates-hall", roman: "VI", label: "Certificates", shortLabel: "Certs", elevationMeters: 1000 },
] as const;

export const MAX_ELEVATION_METERS = 1000;
export const DESKTOP_SLOPE_ANGLE_DEG = 20;
export const DESKTOP_SLOPE_RAD = (DESKTOP_SLOPE_ANGLE_DEG * Math.PI) / 180;

export interface DesktopSlopeGeometry {
  startX: number;
  startY: number;
  slopeLengthPx: number;
  boulderDiameter: number;
  boulderRadius: number;
  sisyphusSize: number;
}

export function computeDesktopSlopeGeometry(
  width: number,
  height: number,
): DesktopSlopeGeometry {
  const safeWidth = Math.max(Number.isFinite(width) ? width : 1440, 320);
  const safeHeight = Math.max(Number.isFinite(height) ? height : 900, 320);

  const boulderDiameter = Math.round(
    clamp(Math.min(safeWidth * 0.175, safeHeight * 0.28), 112, 232),
  );
  const boulderRadius = boulderDiameter / 2;
  const sisyphusSize = Math.round(boulderDiameter * 1.42);

  // Place Sisyphus prominently in the open left-center foreground opposite the right-hand Hero scroll,
  // sweeping heroically toward the upper-right summit as the visitor scrolls.
  const startX = Math.max(safeWidth * 0.31, boulderRadius * 2.85 + 36);
  const endX = Math.max(startX + 120, safeWidth * 0.88 - boulderRadius * 0.4);
  const maxRunX = endX - startX;
  const maxRiseY = Math.max(safeHeight * 0.52, 110);
  const slopeLengthPx = Math.max(
    Math.min(maxRunX / Math.cos(DESKTOP_SLOPE_RAD), maxRiseY / Math.sin(DESKTOP_SLOPE_RAD)),
    120,
  );

  const totalRise = slopeLengthPx * Math.sin(DESKTOP_SLOPE_RAD);
  const minStartY = totalRise + boulderRadius * 2.15 + 76;
  const maxStartY = safeHeight - boulderRadius * 0.65 - 16;
  const startY =
    minStartY <= maxStartY
      ? clamp(safeHeight * 0.85, minStartY, maxStartY)
      : (minStartY + maxStartY) / 2;

  return {
    startX,
    startY,
    slopeLengthPx,
    boulderDiameter,
    boulderRadius,
    sisyphusSize,
  };
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

// Arc-length no-slip rolling invariant: theta = (s / r) * (180 / pi)
export function computeBoulderRotationDeg(distancePx: number, radiusPx: number): number {
  const safeDistance = Number.isFinite(distancePx) ? distancePx : 0;
  const safeRadius = Number.isFinite(radiusPx) ? Math.max(radiusPx, 1) : 1;
  return (safeDistance / safeRadius) * (180 / Math.PI);
}

export function computeSisyphusLeanDeg(velocityPxPerSec: number): number {
  if (!Number.isFinite(velocityPxPerSec)) {
    return 0;
  }
  return clamp(velocityPxPerSec * 0.006, -6, 9);
}

export function computeStrideBobPx(progress: number, velocityAbs: number): number {
  const safeProgress = clamp(progress, 0, 1);
  const safeVelocityAbs = Number.isFinite(velocityAbs) ? Math.abs(velocityAbs) : 0;
  const motionGate = clamp(safeVelocityAbs / 240, 0, 1);
  const wave = 0.5 - 0.5 * Math.cos(safeProgress * Math.PI * 24);
  return wave * 5 * motionGate;
}

// Deterministic multi-harmonic craggy ridge offset shared by SVG terrain, boulder, Sisyphus, and dust
export function computeRockyBumpPx(xPx: number, amplitudeScale = 1): number {
  if (!Number.isFinite(xPx) || !Number.isFinite(amplitudeScale)) {
    return 0;
  }
  const raw =
    Math.sin(xPx * 0.021) * 5.2 +
    Math.sin(xPx * 0.053 + 1.3) * 3.1 +
    Math.cos(xPx * 0.115 + 0.7) * 1.6;
  return raw * amplitudeScale;
}

export interface LegStrideState {
  rearLegDeg: number;
  rearLiftY: number;
  frontLegDeg: number;
  frontLiftY: number;
  torsoBobY: number;
}

// Deterministic opposite-phase alternating leg stride driven by distance traveled up the slope
export function computeLegStride(
  distancePx: number,
  strideCyclePx = 76,
  velocityPxPerSec = 0,
): LegStrideState {
  const safeDistance = Number.isFinite(distancePx) ? distancePx : 0;
  const safeCycle =
    Number.isFinite(strideCyclePx) && strideCyclePx > 0 ? strideCyclePx : 76;
  const safeVelocity = Number.isFinite(velocityPxPerSec) ? velocityPxPerSec : 0;

  const speedBoost = 1 + clamp(Math.abs(safeVelocity) / 2800, 0, 0.22);
  const phase = (safeDistance / safeCycle) * Math.PI * 2;
  const s = Math.sin(phase);

  return {
    rearLegDeg: s * 17 * speedBoost,
    rearLiftY: Math.max(0, s) * -6 * speedBoost,
    frontLegDeg: -s * 17 * speedBoost,
    frontLiftY: Math.max(0, -s) * -6 * speedBoost,
    torsoBobY: Math.abs(s) * -3.5,
  };
}

export function clampDpr(dpr: number, cap = 1.5): number {
  const safeCap = Number.isFinite(cap) && cap > 0 ? cap : 1.5;
  if (!Number.isFinite(dpr) || dpr <= 0) {
    return 1;
  }
  return Math.min(Math.max(dpr, 1), safeCap);
}

export function computeElevationMeters(
  progress: number,
  maxElevation = MAX_ELEVATION_METERS,
): number {
  return Math.round(clamp(progress, 0, 1) * maxElevation);
}

export function getActiveCheckpoint(
  progress: number,
  checkpoints: readonly AscentCheckpoint[] = ASCENT_CHECKPOINTS,
): AscentCheckpoint {
  const fallback = ASCENT_CHECKPOINTS[0]!;
  if (checkpoints.length === 0) {
    return fallback;
  }

  const first = checkpoints[0] ?? fallback;
  const last = checkpoints[checkpoints.length - 1] ?? first;
  const maxElevation = Math.max(last.elevationMeters, 1);
  const currentElevation = clamp(progress, 0, 1) * maxElevation;

  let active = first;
  for (let i = 0; i < checkpoints.length; i += 1) {
    const current = checkpoints[i];
    const next = checkpoints[i + 1];
    if (!current) {
      continue;
    }
    if (!next) {
      active = current;
      break;
    }
    const midpoint = (current.elevationMeters + next.elevationMeters) / 2;
    if (currentElevation < midpoint) {
      active = current;
      break;
    }
    active = next;
  }

  return active;
}
