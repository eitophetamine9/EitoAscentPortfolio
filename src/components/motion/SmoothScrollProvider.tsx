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

export interface SmoothScrollContextValue {
  progress: number;
  velocity: number;
  reducedMotion: boolean;
  activeCheckpoint: AscentCheckpointId;
  scrollToCheckpoint: (id: AscentCheckpointId) => void;
}

const DEFAULT_CONTEXT: SmoothScrollContextValue = {
  progress: 0,
  velocity: 0,
  reducedMotion: false,
  activeCheckpoint: "ascent-hero",
  scrollToCheckpoint: () => {},
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>(DEFAULT_CONTEXT);

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

function getDocumentScrollProgress(): number {
  const doc = document.documentElement;
  const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
  if (maxScroll <= 0) {
    return 0;
  }
  return clamp(window.scrollY / maxScroll, 0, 1);
}

function resolveCheckpointFromDom(progress: number): AscentCheckpointId {
  const doc = document.documentElement;
  const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
  const found: { id: AscentCheckpointId; top: number }[] = [];

  for (const cp of ASCENT_CHECKPOINTS) {
    const el = document.getElementById(cp.id);
    if (el) {
      found.push({ id: cp.id, top: el.getBoundingClientRect().top });
    }
  }

  if (found.length === 0) {
    return getActiveCheckpoint(progress).id;
  }

  if (maxScroll > 0 && window.scrollY >= maxScroll - 32) {
    const lastFound = found[found.length - 1];
    if (lastFound) {
      return lastFound.id;
    }
  }

  const anchorY = window.innerHeight * 0.34;
  let activeId = found[0]!.id;
  for (const entry of found) {
    if (entry.top <= anchorY) {
      activeId = entry.id;
    } else {
      break;
    }
  }

  return activeId;
}

export interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [activeCheckpoint, setActiveCheckpoint] = useState<AscentCheckpointId>("ascent-hero");

  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotionRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const lastTimestampRef = useRef(0);
  const smoothedVelocityRef = useRef(0);
  const lastCommittedProgressRef = useRef(-1);
  const lastCommittedVelocityRef = useRef(0);
  const lastCommittedCheckpointRef = useRef<AscentCheckpointId>("ascent-hero");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (matches: boolean) => {
      reducedMotionRef.current = matches;
      setReducedMotion(matches);
    };

    updatePreference(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      updatePreference(event.matches);
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    }

    mediaQuery.addListener(handleChange);
    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let rafId = 0;
    let lenisInstance: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    lastScrollYRef.current = window.scrollY;
    lastTimestampRef.current = performance.now();
    smoothedVelocityRef.current = 0;

    const commitState = (nextProgress: number, nextVelocity: number) => {
      const nextCheckpoint = resolveCheckpointFromDom(nextProgress);

      if (Math.abs(nextProgress - lastCommittedProgressRef.current) > 0.0004) {
        lastCommittedProgressRef.current = nextProgress;
        setProgress(nextProgress);
      }

      if (Math.abs(nextVelocity - lastCommittedVelocityRef.current) > 1.5 || (nextVelocity === 0 && lastCommittedVelocityRef.current !== 0)) {
        lastCommittedVelocityRef.current = nextVelocity;
        setVelocity(nextVelocity);
      }

      if (nextCheckpoint !== lastCommittedCheckpointRef.current) {
        lastCommittedCheckpointRef.current = nextCheckpoint;
        setActiveCheckpoint(nextCheckpoint);
      }
    };

    const sampleScrollVelocity = () => {
      const now = performance.now();
      const currentY = window.scrollY;
      const dt = Math.max((now - lastTimestampRef.current) / 1000, 0.008);
      const instantVelocity = clamp((currentY - lastScrollYRef.current) / dt, -4000, 4000);
      lastScrollYRef.current = currentY;
      lastTimestampRef.current = now;
      smoothedVelocityRef.current = smoothedVelocityRef.current * 0.65 + instantVelocity * 0.35;
      commitState(getDocumentScrollProgress(), smoothedVelocityRef.current);
    };

    const handleNativeScroll = () => {
      if (reducedMotionRef.current) {
        smoothedVelocityRef.current = 0;
        commitState(getDocumentScrollProgress(), 0);
        return;
      }
      sampleScrollVelocity();
    };

    const handleResize = () => {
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

      // syncTouch: false preserves native mobile touch scrolling without scroll-jacking
      lenisInstance = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        autoRaf: false,
      });
      lenisRef.current = lenisInstance;

      lenisInstance.on("scroll", () => {
        ScrollTrigger.update();
        sampleScrollVelocity();
      });

      tickerCallback = (timeSec: number) => {
        lenisInstance?.raf(timeSec * 1000);

        const now = performance.now();
        if (now - lastTimestampRef.current > 45 && Math.abs(smoothedVelocityRef.current) > 0) {
          smoothedVelocityRef.current *= 0.84;
          if (Math.abs(smoothedVelocityRef.current) < 2) {
            smoothedVelocityRef.current = 0;
          }
          commitState(getDocumentScrollProgress(), smoothedVelocityRef.current);
        }
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    });

    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    rafId = window.requestAnimationFrame(() => {
      commitState(getDocumentScrollProgress(), 0);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", handleResize);

      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }

      if (lenisInstance) {
        lenisInstance.destroy();
      }
      lenisRef.current = null;

      gsapCtx.revert();
    };
  }, [reducedMotion]);

  const scrollToCheckpoint = useCallback((id: AscentCheckpointId) => {
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    const isMobileLayout = window.innerWidth < 1024;
    const stickyOffset = isMobileLayout ? -112 : -24;

    if (reducedMotionRef.current || !lenisRef.current) {
      const targetTop = Math.max(0, element.getBoundingClientRect().top + window.scrollY + stickyOffset);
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
      reducedMotion,
      activeCheckpoint,
      scrollToCheckpoint,
    }),
    [progress, velocity, reducedMotion, activeCheckpoint, scrollToCheckpoint],
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
