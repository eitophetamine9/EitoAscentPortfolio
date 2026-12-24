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
import { getSharedAudioEngine } from "./RollingAudioEngine";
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

interface CachedSectionOffset {
  id: AscentCheckpointId;
  top: number;
}

function getDocumentScrollProgress(scrollY: number): number {
  if (typeof window === "undefined") {
    return 0;
  }
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  return clamp(scrollY / maxScroll, 0, 1);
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

function measureSectionOffsets(): CachedSectionOffset[] {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return [];
  }
  const scrollY = window.scrollY;
  const offsets: CachedSectionOffset[] = [];
  for (let i = 0; i < ASCENT_CHECKPOINTS.length; i += 1) {
    const cp = ASCENT_CHECKPOINTS[i];
    if (!cp) continue;
    const el = document.getElementById(cp.id);
    if (!el) continue;
    offsets.push({
      id: cp.id,
      top: el.getBoundingClientRect().top + scrollY,
    });
  }
  return offsets;
}

function resolveCheckpointFromCache(
  scrollY: number,
  progress: number,
  offsets: CachedSectionOffset[],
): AscentCheckpointId {
  if (offsets.length === 0) {
    return getActiveCheckpoint(progress).id;
  }
  if (progress >= 0.985) {
    return ASCENT_CHECKPOINTS[ASCENT_CHECKPOINTS.length - 1]!.id;
  }
  const anchorY = scrollY + window.innerHeight * 0.34;
  let resolved: AscentCheckpointId = offsets[0]!.id;
  for (let i = 0; i < offsets.length; i += 1) {
    const item = offsets[i]!;
    if (item.top <= anchorY) {
      resolved = item.id;
    }
  }
  return resolved;
}

export interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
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
  const sectionOffsetsRef = useRef<CachedSectionOffset[]>([]);

  // Last committed React values to avoid redundant re-renders
  const committedProgressRef = useRef(-1);
  const committedVelocityRef = useRef(-1);
  const committedCheckpointRef = useRef<AscentCheckpointId>("ascent-hero");

  const commitState = useCallback((nextProgress: number, nextVelocity: number, scrollY?: number) => {
    const clampedProgress = clamp(nextProgress, 0, 1);
    const currentY = scrollY ?? (typeof window !== "undefined" ? window.scrollY : 0);

    // Drive shared rolling & BGM audio once centrally (never duplicated in controls)
    getSharedAudioEngine().updateMotion(
      nextVelocity,
      phaseRef.current === "tumbling",
      clampedProgress,
    );

    const roundedProgress = Math.round(clampedProgress * 2000) / 2000;
    const roundedVelocity = Math.abs(nextVelocity) < 3 ? 0 : Math.round(nextVelocity);

    if (roundedProgress !== committedProgressRef.current) {
      committedProgressRef.current = roundedProgress;
      setProgress(clampedProgress);
    }

    if (Math.abs(roundedVelocity - committedVelocityRef.current) >= 4 || (roundedVelocity === 0 && committedVelocityRef.current !== 0)) {
      committedVelocityRef.current = roundedVelocity;
      setVelocity(roundedVelocity);
    }

    const nextCp = resolveCheckpointFromCache(
      currentY,
      clampedProgress,
      sectionOffsetsRef.current,
    );
    if (nextCp !== committedCheckpointRef.current) {
      committedCheckpointRef.current = nextCp;
      setActiveCheckpoint(nextCp);
    }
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
      commitState(0, 0, 0);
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

      const eased =
        u < 0.14
          ? 2.2 * u * u
          : clamp(0.04312 + 0.95688 * Math.pow((u - 0.14) / 0.86, 1.72), 0, 1);

      const targetY = Math.max(0, startY * (1 - eased));
      const dt = Math.max((now - prevTime) / 1000, 0.008);
      const fallVelocity = clamp((targetY - prevY) / dt, -3800, -400);

      window.scrollTo(0, targetY);
      if (lenisRef.current) {
        ScrollTrigger.update();
      }

      const nextProgress = getDocumentScrollProgress(targetY);
      smoothedVelocityRef.current = fallVelocity;
      lastScrollYRef.current = targetY;
      lastTimestampRef.current = now;

      setTumbleSpinDeg(-540 * eased * (1 - u * 0.15));
      commitState(nextProgress, fallVelocity, targetY);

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
      commitState(0, 0, 0);
      if (lenisRef.current) {
        ScrollTrigger.refresh();
      }
    };

    tumbleRafRef.current = window.requestAnimationFrame(stepFall);
  }, [commitState]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    const syncPreferences = () => {
      reducedMotionRef.current = motionMq.matches;
      setReducedMotion(motionMq.matches);
      setIsDesktop(desktopMq.matches);
    };

    syncPreferences();
    motionMq.addEventListener("change", syncPreferences);
    desktopMq.addEventListener("change", syncPreferences);

    return () => {
      motionMq.removeEventListener("change", syncPreferences);
      desktopMq.removeEventListener("change", syncPreferences);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const refreshOffsets = () => {
      sectionOffsetsRef.current = measureSectionOffsets();
    };
    refreshOffsets();

    const bodyResizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            refreshOffsets();
          })
        : null;
    bodyResizeObserver?.observe(document.body);

    lastScrollYRef.current = window.scrollY;
    lastTimestampRef.current = performance.now();

    let lenisInstance: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let scrollRafId = 0;
    let decayRafId = 0;
    let initRafId = 0;

    const sampleScrollVelocity = (explicitScrollY?: number) => {
      if (phaseRef.current === "tumbling") {
        return;
      }
      const now = performance.now();
      const currentY = explicitScrollY ?? window.scrollY;
      const dt = Math.max((now - lastTimestampRef.current) / 1000, 0.008);
      const deltaY = currentY - lastScrollYRef.current;

      // Ignore duplicate zero-delta callbacks within the same frame so rolling SFX stays steady
      if (deltaY === 0 && now - lastTimestampRef.current < 14) {
        return;
      }

      const instantVelocity = clamp(deltaY / dt, -4000, 4000);
      lastScrollYRef.current = currentY;
      lastTimestampRef.current = now;
      smoothedVelocityRef.current = smoothedVelocityRef.current * 0.62 + instantVelocity * 0.38;

      const currentProgress = getDocumentScrollProgress(currentY);
      if (currentProgress < 0.96 && crestTensionRef.current > 0) {
        crestTensionRef.current = 0;
        setCrestTension(0);
        if (phaseRef.current === "cresting") {
          phaseRef.current = "climbing";
          setPhase("climbing");
        }
      }

      commitState(currentProgress, smoothedVelocityRef.current, currentY);
    };

    // Self-stopping mobile decay loop: smoothly eases velocity & crest tension to 0 then stops completely
    const scheduleMobileDecay = () => {
      if (decayRafId !== 0) {
        return;
      }
      const tickDecay = () => {
        decayRafId = 0;
        if (phaseRef.current === "tumbling") {
          return;
        }
        const now = performance.now();
        let keepRunning = false;

        if (now - lastTimestampRef.current > 45 && Math.abs(smoothedVelocityRef.current) > 0) {
          smoothedVelocityRef.current *= 0.8;
          if (Math.abs(smoothedVelocityRef.current) < 4) {
            smoothedVelocityRef.current = 0;
          } else {
            keepRunning = true;
          }
          const y = window.scrollY;
          commitState(getDocumentScrollProgress(y), smoothedVelocityRef.current, y);
        } else if (Math.abs(smoothedVelocityRef.current) >= 4) {
          keepRunning = true;
        }

        if (phaseRef.current === "cresting" && crestTensionRef.current > 0) {
          if (now - lastTensionAtRef.current > 900) {
            crestTensionRef.current = Math.max(0, crestTensionRef.current - 0.025);
            setCrestTension(crestTensionRef.current);
            if (crestTensionRef.current <= 0.01) {
              crestTensionRef.current = 0;
              setCrestTension(0);
              phaseRef.current = "climbing";
              setPhase("climbing");
            } else {
              keepRunning = true;
            }
          } else {
            keepRunning = true;
          }
        }

        if (keepRunning) {
          decayRafId = window.requestAnimationFrame(tickDecay);
        }
      };

      decayRafId = window.requestAnimationFrame(tickDecay);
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
      } else {
        if (phaseRef.current !== "cresting") {
          phaseRef.current = "cresting";
          setPhase("cresting");
        }
        if (!lenisRef.current) {
          scheduleMobileDecay();
        }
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

    // Used ONLY when Lenis is NOT active (mobile viewports or reduced motion)
    const handleNativeScroll = () => {
      if (phaseRef.current === "tumbling" || lenisRef.current) {
        return;
      }
      if (scrollRafId !== 0) {
        return;
      }
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        const y = window.scrollY;
        if (reducedMotionRef.current) {
          smoothedVelocityRef.current = 0;
          commitState(getDocumentScrollProgress(y), 0, y);
          return;
        }
        sampleScrollVelocity(y);
        scheduleMobileDecay();
      });
    };

    const handleResize = () => {
      refreshOffsets();
      if (phaseRef.current === "tumbling") {
        return;
      }
      const y = window.scrollY;
      commitState(
        getDocumentScrollProgress(y),
        reducedMotionRef.current ? 0 : smoothedVelocityRef.current,
        y,
      );
      if (lenisRef.current && !reducedMotionRef.current) {
        ScrollTrigger.refresh();
      }
    };

    let gsapCtx: gsap.Context | null = null;

    if (!reducedMotion && isDesktop) {
      gsap.registerPlugin(ScrollTrigger);
      gsapCtx = gsap.context(() => {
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

        lenisInstance.on("scroll", (evt: { scroll: number }) => {
          ScrollTrigger.update();
          sampleScrollVelocity(evt.scroll);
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
            if (Math.abs(smoothedVelocityRef.current) < 3) {
              smoothedVelocityRef.current = 0;
            }
            const y = window.scrollY;
            commitState(getDocumentScrollProgress(y), smoothedVelocityRef.current, y);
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
    } else {
      window.addEventListener("scroll", handleNativeScroll, { passive: true });
    }

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    initRafId = window.requestAnimationFrame(() => {
      refreshOffsets();
      const y = window.scrollY;
      commitState(getDocumentScrollProgress(y), 0, y);
      if (!reducedMotionRef.current) {
        getSharedAudioEngine().initAutoUnlock();
      }
    });

    return () => {
      bodyResizeObserver?.disconnect();
      window.cancelAnimationFrame(initRafId);
      window.cancelAnimationFrame(scrollRafId);
      window.cancelAnimationFrame(decayRafId);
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

      gsapCtx?.revert();
    };
  }, [reducedMotion, isDesktop, commitState, triggerEternalReturn]);

  const scrollToCheckpoint = useCallback((id: AscentCheckpointId) => {
    if (phaseRef.current === "tumbling") {
      return;
    }
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    const isMobileLayout = window.innerWidth < 1024;
    const stickyOffset = isMobileLayout ? -64 : -76;

    if (reducedMotionRef.current || !lenisRef.current) {
      const targetTop = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY + stickyOffset,
      );
      window.scrollTo({
        top: targetTop,
        behavior: reducedMotionRef.current ? "auto" : "smooth",
      });
      committedCheckpointRef.current = id;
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
