export type AscentCheckpointId =
  | "ascent-hero"
  | "dossier-isourceko"
  | "shipped-works"
  | "wip-forge"
  | "certificates-hall"
  | "identity-epilogue";

export interface AscentCheckpoint {
  id: AscentCheckpointId;
  roman: string;
  label: string;
  shortLabel: string;
  elevationMeters: number;
}

export const ASCENT_CHECKPOINTS: readonly AscentCheckpoint[] = [
  {
    id: "ascent-hero",
    roman: "I",
    label: "Ascent",
    shortLabel: "Ascent",
    elevationMeters: 0,
  },
  {
    id: "dossier-isourceko",
    roman: "II",
    label: "ISourceKo",
    shortLabel: "ISourceKo",
    elevationMeters: 260,
  },
  {
    id: "shipped-works",
    roman: "III",
    label: "Shipped",
    shortLabel: "Shipped",
    elevationMeters: 520,
  },
  {
    id: "wip-forge",
    roman: "IV",
    label: "W.I.P",
    shortLabel: "W.I.P",
    elevationMeters: 710,
  },
  {
    id: "certificates-hall",
    roman: "V",
    label: "Certificates",
    shortLabel: "Certificates",
    elevationMeters: 860,
  },
  {
    id: "identity-epilogue",
    roman: "VI",
    label: "Chronicle",
    shortLabel: "Bio",
    elevationMeters: 1000,
  },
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
