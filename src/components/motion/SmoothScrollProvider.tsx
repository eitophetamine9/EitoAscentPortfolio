"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ASCENT_CHECKPOINTS,
  type AscentCheckpointId,
  clamp,
  getActiveCheckpoint,
} from "./scrollMath";

export type AscentPhase = "climbing" | "cresting" | "tumbling";

export interface SmoothScrollContextValue {
  progress: number;
  velocity: number;
  phase: AscentPhase;
  crestTension: number;
  tumbleSpinDeg: number;
  cycleCount: number;
  reducedMotion: boolean;
  activeCheckpoint: AscentCheckpointId;
  scrollToCheckpoint: (id: AscentCheckpointId) => void;
  triggerEternalReturn: () => void;
}

const DEFAULT_CONTEXT: SmoothScrollContextValue = {
  progress: 0,
  velocity: 0,
  phase: "climbing",
  crestTension: 0,
  tumbleSpinDeg: 0,
  cycleCount: 1,
  reducedMotion: false,
  activeCheckpoint: "ascent-hero",
  scrollToCheckpoint: () => {},
  triggerEternalReturn: () => {},
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>(DEFAULT_CONTEXT);

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

function getDocumentScrollProgress(): number {
  if (typeof window === "undefined") {
    return 0;
  }
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollHeight <= 0) {
    return 0;
  }
  return clamp(window.scrollY / scrollHeight, 0, 1);
}

function isAtDocumentBottom(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) {
    return false;
  }
  return window.scrollY >= maxScroll - 8;
}

function resolveActiveCheckpoint(progress: number): AscentCheckpointId {
  if (typeof document === "undefined") {
    return getActiveCheckpoint(progress).id;
  }

  const anchorLine = window.innerHeight * 0.34;
  let foundAny = false;
  let resolved: AscentCheckpointId = ASCENT_CHECKPOINTS[0]!.id;

  for (let i = 0; i < ASCENT_CHECKPOINTS.length; i += 1) {
    const checkpoint = ASCENT_CHECKPOINTS[i];
    if (!checkpoint) {
      continue;
    }
    const element = document.getElementById(checkpoint.id);
    if (!element) {
      continue;
    }
    foundAny = true;
    const rect = element.getBoundingClientRect();
    if (rect.top <= anchorLine) {
      resolved = checkpoint.id;
    }
  }

  if (!foundAny) {
    return getActiveCheckpoint(progress).id;
  }

  if (progress >= 0.985) {
    return ASCENT_CHECKPOINTS[ASCENT_CHECKPOINTS.length - 1]!.id;
  }

  return resolved;
}

export interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [phase, setPhase] = useState<AscentPhase>("climbing");
  const [crestTension, setCrestTension] = useState(0);
  const [tumbleSpinDeg, setTumbleSpinDeg] = useState(0);
  const [cycleCount, setCycleCount] = useState(1);
  const [activeCheckpoint, setActiveCheckpoint] = useState<AscentCheckpointId>("ascent-hero");

  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotionRef = useRef(false);
  const phaseRef = useRef<AscentPhase>("climbing");
  const crestTensionRef = useRef(0);
  const lastTensionAtRef = useRef(0);
  const tumbleRafRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastTimestampRef = useRef(0);
  const smoothedVelocityRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  const commitState = useCallback((nextProgress: number, nextVelocity: number) => {
    const clampedProgress = clamp(nextProgress, 0, 1);
    setProgress(clampedProgress);
    setVelocity(nextVelocity);
    setActiveCheckpoint(resolveActiveCheckpoint(clampedProgress));
  }, []);

  const triggerEternalReturn = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (phaseRef.current === "tumbling") {
      return;
    }

    crestTensionRef.current = 0;
    setCrestTension(0);

    if (reducedMotionRef.current) {
      window.scrollTo({ top: 0, behavior: "auto" });
      phaseRef.current = "climbing";
      setPhase("climbing");
      setTumbleSpinDeg(0);
      setCycleCount((prev) => prev + 1);
      commitState(0, 0);
      return;
    }

    const startY = window.scrollY;
    if (startY <= 4) {
      return;
    }

    phaseRef.current = "tumbling";
    setPhase("tumbling");
    lenisRef.current?.stop();

    const durationMs = clamp(950 + startY * 0.08, 1150, 1550);
    const startTime = performance.now();
    let prevY = startY;
    let prevTime = startTime;

    const stepFall = (now: number) => {
      const elapsed = now - startTime;
      const u = clamp(elapsed / durationMs, 0, 1);

      // Gravity slip: brief tip over the crest followed by accelerating fall to the valley
      const eased =
        u < 0.14
          ? 2.2 * u * u
          : clamp(0.04312 + 0.95688 * Math.pow((u - 0.14) / 0.86, 1.72), 0, 1);

      const targetY = Math.max(0, startY * (1 - eased));
      const dt = Math.max((now - prevTime) / 1000, 0.004);
      const fallVelocity = clamp((targetY - prevY) / dt, -3800, -400);

      window.scrollTo(0, targetY);
      ScrollTrigger.update();

      const nextProgress = getDocumentScrollProgress();
      smoothedVelocityRef.current = fallVelocity;
      lastScrollYRef.current = targetY;
      lastTimestampRef.current = now;

      setTumbleSpinDeg(-540 * eased * (1 - u * 0.15));
      commitState(nextProgress, fallVelocity);

      prevY = targetY;
      prevTime = now;

      if (u < 1) {
        tumbleRafRef.current = window.requestAnimationFrame(stepFall);
        return;
      }

      window.scrollTo(0, 0);
      if (lenisRef.current) {
        lenisRef.current.start();
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      }
      smoothedVelocityRef.current = 0;
      lastScrollYRef.current = 0;
      phaseRef.current = "climbing";
      setPhase("climbing");
      setTumbleSpinDeg(0);
      setCycleCount((prev) => prev + 1);
      commitState(0, 0);
      ScrollTrigger.refresh();
    };

    tumbleRafRef.current = window.requestAnimationFrame(stepFall);
  }, [commitState]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      const matches = mediaQuery.matches;
      reducedMotionRef.current = matches;
      setReducedMotion(matches);
    };

    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);

    return () => {
      mediaQuery.removeEventListener("change", syncPreference);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    lastScrollYRef.current = window.scrollY;
    lastTimestampRef.current = performance.now();

    let lenisInstance: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let rafId = 0;

    const sampleScrollVelocity = () => {
      if (phaseRef.current === "tumbling") {
        return;
      }
      const now = performance.now();
      const currentY = window.scrollY;
      const dt = Math.max((now - lastTimestampRef.current) / 1000, 0.004);
      const instantVelocity = clamp((currentY - lastScrollYRef.current) / dt, -4000, 4000);

      lastScrollYRef.current = currentY;
      lastTimestampRef.current = now;
      smoothedVelocityRef.current = smoothedVelocityRef.current * 0.65 + instantVelocity * 0.35;

      const currentProgress = getDocumentScrollProgress();
      if (currentProgress < 0.96 && crestTensionRef.current > 0) {
        crestTensionRef.current = 0;
        setCrestTension(0);
        if (phaseRef.current === "cresting") {
          phaseRef.current = "climbing";
          setPhase("climbing");
        }
      }

      commitState(currentProgress, smoothedVelocityRef.current);
    };

    const pushCrestOverscroll = (impulsePx: number) => {
      if (reducedMotionRef.current || phaseRef.current === "tumbling") {
        return;
      }
      if (!isAtDocumentBottom()) {
        return;
      }
      const nextTension = clamp(crestTensionRef.current + impulsePx / 240, 0, 1);
      crestTensionRef.current = nextTension;
      lastTensionAtRef.current = performance.now();
      setCrestTension(nextTension);

      if (nextTension >= 1) {
        triggerEternalReturn();
      } else if (phaseRef.current !== "cresting") {
        phaseRef.current = "cresting";
        setPhase("cresting");
      }
    };

    const isInsidePreventedContainer = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) {
        return false;
      }
      return Boolean(target.closest('[data-lenis-prevent], [role="dialog"]'));
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        reducedMotionRef.current ||
        phaseRef.current === "tumbling" ||
        isInsidePreventedContainer(event.target)
      ) {
        return;
      }
      if (event.deltaY > 0 && isAtDocumentBottom()) {
        pushCrestOverscroll(clamp(event.deltaY, 24, 150));
      } else if (event.deltaY < 0 && crestTensionRef.current > 0) {
        crestTensionRef.current = 0;
        setCrestTension(0);
        phaseRef.current = "climbing";
        setPhase("climbing");
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      touchStartYRef.current = touch ? touch.clientY : null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (
        reducedMotionRef.current ||
        phaseRef.current === "tumbling" ||
        isInsidePreventedContainer(event.target)
      ) {
        return;
      }
      const touch = event.touches[0];
      if (!touch || touchStartYRef.current === null) {
        return;
      }
      const deltaY = touchStartYRef.current - touch.clientY;
      touchStartYRef.current = touch.clientY;

      if (deltaY > 2 && isAtDocumentBottom()) {
        pushCrestOverscroll(deltaY * 1.65);
      } else if (deltaY < -4 && crestTensionRef.current > 0) {
        crestTensionRef.current = 0;
        setCrestTension(0);
        phaseRef.current = "climbing";
        setPhase("climbing");
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const handleNativeScroll = () => {
      if (phaseRef.current === "tumbling") {
        return;
      }
      if (reducedMotionRef.current) {
        smoothedVelocityRef.current = 0;
        commitState(getDocumentScrollProgress(), 0);
        return;
      }
      sampleScrollVelocity();
    };

    const handleResize = () => {
      if (phaseRef.current === "tumbling") {
        return;
      }
      const currentProgress = getDocumentScrollProgress();
      commitState(currentProgress, reducedMotionRef.current ? 0 : smoothedVelocityRef.current);
      if (!reducedMotionRef.current) {
        ScrollTrigger.refresh();
      }
    };

    const gsapCtx = gsap.context(() => {
      if (reducedMotion) {
        smoothedVelocityRef.current = 0;
        commitState(getDocumentScrollProgress(), 0);
        return;
      }

      // syncTouch: false preserves native mobile touch scrolling without scroll-jacking;
      // prevent lets nested scrollable dialogs scroll natively under the cursor.
      lenisInstance = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        autoRaf: false,
        prevent: (node) =>
          Boolean(node.closest('[data-lenis-prevent], [role="dialog"]')),
      });
      lenisRef.current = lenisInstance;

      lenisInstance.on("scroll", () => {
        ScrollTrigger.update();
        sampleScrollVelocity();
      });

      tickerCallback = (timeSec: number) => {
        if (phaseRef.current !== "tumbling") {
          lenisInstance?.raf(timeSec * 1000);
        }

        const now = performance.now();
        if (
          phaseRef.current !== "tumbling" &&
          now - lastTimestampRef.current > 45 &&
          Math.abs(smoothedVelocityRef.current) > 0
        ) {
          smoothedVelocityRef.current *= 0.84;
          if (Math.abs(smoothedVelocityRef.current) < 2) {
            smoothedVelocityRef.current = 0;
          }
          commitState(getDocumentScrollProgress(), smoothedVelocityRef.current);
        }

        if (
          phaseRef.current === "cresting" &&
          crestTensionRef.current > 0 &&
          now - lastTensionAtRef.current > 900
        ) {
          crestTensionRef.current = Math.max(0, crestTensionRef.current - 0.02);
          setCrestTension(crestTensionRef.current);
          if (crestTensionRef.current <= 0.01) {
            crestTensionRef.current = 0;
            setCrestTension(0);
            phaseRef.current = "climbing";
            setPhase("climbing");
          }
        }
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    });

    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    rafId = window.requestAnimationFrame(() => {
      commitState(getDocumentScrollProgress(), 0);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(tumbleRafRef.current);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);

      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }

      if (lenisInstance) {
        lenisInstance.destroy();
      }
      lenisRef.current = null;

      gsapCtx.revert();
    };
  }, [reducedMotion, commitState, triggerEternalReturn]);

  const scrollToCheckpoint = useCallback((id: AscentCheckpointId) => {
    if (phaseRef.current === "tumbling") {
      return;
    }
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    const isMobileLayout = window.innerWidth < 1024;
    const stickyOffset = isMobileLayout ? -112 : -76;

    if (reducedMotionRef.current || !lenisRef.current) {
      const targetTop = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY + stickyOffset,
      );
      window.scrollTo({ top: targetTop, behavior: "auto" });
      setActiveCheckpoint(id);
      return;
    }

    lenisRef.current.scrollTo(element, {
      offset: stickyOffset,
      duration: 1.05,
    });
  }, []);

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      progress,
      velocity,
      phase,
      crestTension,
      tumbleSpinDeg,
      cycleCount,
      reducedMotion,
      activeCheckpoint,
      scrollToCheckpoint,
      triggerEternalReturn,
    }),
    [
      progress,
      velocity,
      phase,
      crestTension,
      tumbleSpinDeg,
      cycleCount,
      reducedMotion,
      activeCheckpoint,
      scrollToCheckpoint,
      triggerEternalReturn,
    ],
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
