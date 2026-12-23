"use client";

import React, { useEffect, useRef } from "react";
import {
  DESKTOP_SLOPE_RAD,
  clamp,
  clampDpr,
  computeDesktopSlopeGeometry,
  computeRockyBumpPx,
} from "./scrollMath";

export interface DustCanvasProps {
  progress: number;
  velocity: number;
  reducedMotion: boolean;
  className?: string;
}

interface DustParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  isPebble: boolean;
}

const MAX_PARTICLES = 26;
const VELOCITY_THRESHOLD = 8;

function createParticlePool(): DustParticle[] {
  const pool: DustParticle[] = [];
  for (let i = 0; i < MAX_PARTICLES; i += 1) {
    pool.push({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 1.5,
      alpha: 0,
      life: 0,
      maxLife: 1,
      isPebble: false,
    });
  }
  return pool;
}

export function DustCanvas({
  progress,
  velocity,
  reducedMotion,
  className,
}: DustCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const velocityRef = useRef(velocity);
  const poolRef = useRef<DustParticle[] | null>(null);
  const dimensionsRef = useRef({ width: 0, height: 0, dpr: 1 });
  const startLoopRef = useRef<(() => void) | null>(null);

  if (poolRef.current === null) {
    poolRef.current = createParticlePool();
  }

  progressRef.current = progress;
  velocityRef.current = velocity;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const pool = poolRef.current!;
    let rafId = 0;
    let isRunning = false;
    let lastFrameTime = 0;
    let spawnAccumulator = 0;

    const resetPool = () => {
      for (let i = 0; i < pool.length; i += 1) {
        const p = pool[i];
        if (p) {
          p.active = false;
        }
      }
    };

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(Math.round(rect.width), 1);
      const height = Math.max(Math.round(rect.height), 1);
      const dpr = clampDpr(window.devicePixelRatio || 1, 1.5);

      dimensionsRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();

    if (reducedMotion) {
      resetPool();
      ctx.clearRect(0, 0, dimensionsRef.current.width, dimensionsRef.current.height);
      startLoopRef.current = null;
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
    });
    resizeObserver.observe(canvas);

    const spawnParticle = (speedAbs: number, dirSign: number) => {
      let slot: DustParticle | undefined;
      for (let i = 0; i < pool.length; i += 1) {
        const candidate = pool[i];
        if (candidate && !candidate.active) {
          slot = candidate;
          break;
        }
      }
      if (!slot) {
        return;
      }

      const { width, height } = dimensionsRef.current;
      const { startX, startY, slopeLengthPx } = computeDesktopSlopeGeometry(width, height);
      const dist = clamp(progressRef.current, 0, 1) * slopeLengthPx;

      const contactX = startX + dist * Math.cos(DESKTOP_SLOPE_RAD);
      const contactY =
        startY - dist * Math.sin(DESKTOP_SLOPE_RAD) + computeRockyBumpPx(contactX, 1);

      const speedFactor = clamp(speedAbs / 900, 0.25, 1.45);
      const isPebble = Math.random() < 0.24;
      const spreadX = (Math.random() - 0.5) * 18;
      const spreadY = (Math.random() - 0.5) * 10;

      slot.active = true;
      slot.x = contactX - 8 + spreadX;
      slot.y = contactY + 4 + spreadY;
      slot.vx = (-36 - Math.random() * 52) * speedFactor * (dirSign >= 0 ? 1 : -0.45);
      slot.vy = (14 + Math.random() * 34) * speedFactor;
      slot.radius = isPebble ? 1.4 + Math.random() * 1.6 : 1.8 + Math.random() * 2.8;
      slot.alpha = isPebble ? 0.58 : 0.34;
      slot.life = 0;
      slot.maxLife = isPebble ? 0.55 + Math.random() * 0.45 : 0.75 + Math.random() * 0.6;
      slot.isPebble = isPebble;
    };

    const tick = (now: number) => {
      const dt = lastFrameTime === 0 ? 0.016 : clamp((now - lastFrameTime) / 1000, 0.004, 0.05);
      lastFrameTime = now;

      const { width, height } = dimensionsRef.current;
      ctx.clearRect(0, 0, width, height);

      const currentVelocity = velocityRef.current;
      const speedAbs = Math.abs(currentVelocity);

      if (speedAbs > VELOCITY_THRESHOLD) {
        const rate = clamp(speedAbs / 75, 4, 22);
        spawnAccumulator += rate * dt;
        while (spawnAccumulator >= 1) {
          spawnParticle(speedAbs, currentVelocity >= 0 ? 1 : -1);
          spawnAccumulator -= 1;
        }
      } else {
        spawnAccumulator = 0;
      }

      let activeCount = 0;
      for (let i = 0; i < pool.length; i += 1) {
        const p = pool[i];
        if (!p || !p.active) {
          continue;
        }

        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          continue;
        }

        activeCount += 1;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy += (p.isPebble ? 62 : 12) * dt;

        const lifeRatio = 1 - p.life / p.maxLife;
        const opacity = p.alpha * lifeRatio * lifeRatio;

        ctx.beginPath();
        if (p.isPebble) {
          ctx.fillStyle = `rgba(184, 139, 74, ${opacity.toFixed(3)})`;
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(200, 173, 135, ${opacity.toFixed(3)})`;
          ctx.arc(p.x, p.y, p.radius * (1 + (1 - lifeRatio) * 0.65), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (activeCount > 0 || speedAbs > VELOCITY_THRESHOLD) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
        lastFrameTime = 0;
      }
    };

    const startLoop = () => {
      if (isRunning) {
        return;
      }
      isRunning = true;
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    startLoopRef.current = startLoop;

    if (Math.abs(velocityRef.current) > VELOCITY_THRESHOLD) {
      startLoop();
    }

    return () => {
      startLoopRef.current = null;
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      resetPool();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!reducedMotion && Math.abs(velocity) > VELOCITY_THRESHOLD) {
      startLoopRef.current?.();
    }
  }, [velocity, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
    />
  );
}
