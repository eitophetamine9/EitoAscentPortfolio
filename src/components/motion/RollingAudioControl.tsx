"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Music, Volume2, VolumeX, X } from "lucide-react";
import {
  getSharedAudioEngine,
  notifyAudioStateChange,
  subscribeAudioState,
} from "./RollingAudioEngine";
import { useSmoothScroll } from "./SmoothScrollProvider";

const STORAGE_SFX_VOL_KEY = "eito-ascent-sfx-volume";
const STORAGE_BGM_VOL_KEY = "eito-ascent-bgm-volume";

export interface RollingAudioControlProps {
  compact?: boolean;
  onOpenChange?: (open: boolean) => void;
  forceClosed?: boolean;
}

export function RollingAudioControl({
  compact = false,
  onOpenChange,
  forceClosed = false,
}: RollingAudioControlProps) {
  const { reducedMotion } = useSmoothScroll();
  const [sfxMuted, setSfxMuted] = useState(false);
  const [sfxVolume, setSfxVolume] = useState(0.5);
  const [bgmMuted, setBgmMuted] = useState(false);
  const [bgmVolume, setBgmVolume] = useState(0.35);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const setOpen = (next: boolean) => {
    setDropdownOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (forceClosed && dropdownOpen) {
      setDropdownOpen(false);
    }
  }, [forceClosed, dropdownOpen]);

  useEffect(() => {
    const engine = getSharedAudioEngine();

    try {
      const savedSfx = window.localStorage.getItem(STORAGE_SFX_VOL_KEY);
      if (savedSfx !== null) {
        const parsed = Number(savedSfx);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          engine.setSfxVolume(parsed);
        }
      }
      const savedBgm = window.localStorage.getItem(STORAGE_BGM_VOL_KEY);
      if (savedBgm !== null) {
        const parsed = Number(savedBgm);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          engine.setBgmVolume(parsed);
        }
      }
    } catch {
      // Ignore restricted storage environments
    }

    const syncFromEngine = () => {
      setSfxMuted(engine.isSfxMuted());
      setSfxVolume(engine.getSfxVolume());
      setBgmMuted(engine.isBgmMuted());
      setBgmVolume(engine.getBgmVolume());
    };

    syncFromEngine();
    if (!reducedMotion) {
      engine.initAutoUnlock();
    }
    return subscribeAudioState(syncFromEngine);
  }, [reducedMotion]);

  useEffect(() => {
    if (!reducedMotion) {
      return;
    }
    const engine = getSharedAudioEngine();
    let changed = false;
    if (!engine.isSfxMuted()) {
      engine.setSfxMuted(true);
      changed = true;
    }
    if (!engine.isBgmMuted()) {
      engine.setBgmMuted(true);
      changed = true;
    }
    if (changed) {
      notifyAudioStateChange();
    }
  }, [reducedMotion]);

  // Dismiss dropdown cleanly on outside tap/click or Escape key
  useEffect(() => {
    if (!dropdownOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const root = containerRef.current;
      if (root && event.target instanceof Node && !root.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dropdownOpen]);

  const toggleSfx = () => {
    const engine = getSharedAudioEngine();
    engine.setSfxMuted(!engine.isSfxMuted());
    notifyAudioStateChange();
  };

  const handleSfxVolumeChange = (nextVal: number) => {
    const engine = getSharedAudioEngine();
    engine.setSfxVolume(nextVal);
    if (engine.isSfxMuted() && nextVal > 0) {
      engine.setSfxMuted(false);
    } else if (!engine.isSfxMuted() && nextVal === 0) {
      engine.setSfxMuted(true);
    }
    notifyAudioStateChange();
    try {
      window.localStorage.setItem(STORAGE_SFX_VOL_KEY, String(nextVal));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleBgm = () => {
    const engine = getSharedAudioEngine();
    engine.setBgmMuted(!engine.isBgmMuted());
    notifyAudioStateChange();
  };

  const handleBgmVolumeChange = (nextVal: number) => {
    const engine = getSharedAudioEngine();
    engine.setBgmVolume(nextVal);
    if (engine.isBgmMuted() && nextVal > 0) {
      engine.setBgmMuted(false);
    } else if (!engine.isBgmMuted() && nextVal === 0) {
      engine.setBgmMuted(true);
    }
    notifyAudioStateChange();
    try {
      window.localStorage.setItem(STORAGE_BGM_VOL_KEY, String(nextVal));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleAllAudio = () => {
    const engine = getSharedAudioEngine();
    const anyPlaying = !engine.isSfxMuted() || !engine.isBgmMuted();
    if (anyPlaying) {
      engine.setSfxMuted(true);
      engine.setBgmMuted(true);
    } else {
      engine.setSfxMuted(false);
      engine.setBgmMuted(false);
    }
    notifyAudioStateChange();
  };

  const anyActive = !sfxMuted || !bgmMuted;
  const sfxPct = sfxMuted ? 0 : Math.round(sfxVolume * 100);
  const bgmPct = bgmMuted ? 0 : Math.round(bgmVolume * 100);

  const dropdownPanel = dropdownOpen ? (
    <div
      role="region"
      aria-label="Audio mixer controls"
      className={[
        "absolute right-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-1.5rem)]",
        "border border-bronze/75 bg-[#14100d] p-3.5 shadow-[0_18px_42px_rgba(0,0,0,0.92)]",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--sepia-rule)] pb-2.5">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-bright">
            Audio Mixer
          </p>
          <p className="font-serif text-xs italic text-sand/85">
            Ascent of Sisyphus · Free Greek Theme
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close audio mixer"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-[var(--sepia-rule)] bg-umber/70 text-sand hover:border-bronze-bright hover:text-parchment-light cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* BGM Row */}
      <div className="mt-3 space-y-2 border-b border-[var(--sepia-rule-subtle)] pb-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={toggleBgm}
            aria-pressed={!bgmMuted}
            className={[
              "inline-flex min-h-11 items-center gap-2 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer",
              !bgmMuted
                ? "border-bronze-bright bg-bronze/20 text-parchment-light"
                : "border-[var(--sepia-rule)] bg-umber/55 text-sand hover:border-bronze/60",
            ].join(" ")}
          >
            <Music
              className={`h-3.5 w-3.5 ${!bgmMuted ? "text-bronze-bright" : "text-sand/70"}`}
              aria-hidden="true"
            />
            <span>BGM · {bgmMuted ? "Off" : "On"}</span>
          </button>
          <span className="font-mono text-[11px] tabular-nums text-bronze-bright">
            {bgmPct}%
          </span>
        </div>

        <input
          id={compact ? "mobile-bgm-vol" : "desktop-bgm-vol"}
          type="range"
          min={0}
          max={100}
          step={5}
          value={bgmPct}
          onChange={(e) => handleBgmVolumeChange(Number(e.target.value) / 100)}
          aria-label="Sisyphus background music volume"
          className="h-2 w-full accent-[#d4a862] cursor-pointer"
        />
      </div>

      {/* SFX Row */}
      <div className="mt-3 space-y-2 border-b border-[var(--sepia-rule-subtle)] pb-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={toggleSfx}
            aria-pressed={!sfxMuted}
            className={[
              "inline-flex min-h-11 items-center gap-2 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer",
              !sfxMuted
                ? "border-bronze-bright bg-bronze/20 text-parchment-light"
                : "border-[var(--sepia-rule)] bg-umber/55 text-sand hover:border-bronze/60",
            ].join(" ")}
          >
            {sfxMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-sand/70" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-bronze-bright" aria-hidden="true" />
            )}
            <span>SFX · {sfxMuted ? "Off" : "On"}</span>
          </button>
          <span className="font-mono text-[11px] tabular-nums text-bronze-bright">
            {sfxPct}%
          </span>
        </div>

        <input
          id={compact ? "mobile-sfx-vol" : "desktop-sfx-vol"}
          type="range"
          min={0}
          max={100}
          step={5}
          value={sfxPct}
          onChange={(e) => handleSfxVolumeChange(Number(e.target.value) / 100)}
          aria-label="Rolling stone and parchment sound effects volume"
          className="h-2 w-full accent-[#d4a862] cursor-pointer"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={toggleAllAudio}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-bronze/60 bg-umber/75 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-light hover:border-bronze-bright cursor-pointer"
        >
          {anyActive ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-bronze-bright" aria-hidden="true" />
              <span>Mute All</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-bronze-bright" aria-hidden="true" />
              <span>Enable BGM &amp; SFX</span>
            </>
          )}
        </button>
      </div>
    </div>
  ) : null;

  if (compact) {
    return (
      <div ref={containerRef} className="relative flex items-center">
        <button
          type="button"
          onClick={() => setOpen(!dropdownOpen)}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          aria-label={dropdownOpen ? "Close audio mixer" : "Open audio mixer for BGM and SFX"}
          className={[
            "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 border px-2 transition-colors cursor-pointer",
            dropdownOpen || anyActive
              ? "border-bronze-bright bg-umber-elevated text-parchment-light"
              : "border-[var(--sepia-rule)] bg-umber/75 text-sand hover:border-bronze-bright",
          ].join(" ")}
        >
          {anyActive ? (
            <Volume2 className="h-4 w-4 text-bronze-bright shrink-0" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 text-sand/80 shrink-0" aria-hidden="true" />
          )}
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${dropdownOpen ? "rotate-180 text-bronze-bright" : "text-sand/75"}`}
            aria-hidden="true"
          />
        </button>

        {dropdownPanel}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative flex items-center">
      <div className="flex items-center border border-[var(--sepia-rule)] bg-umber/55">
        <button
          type="button"
          onClick={toggleAllAudio}
          aria-pressed={anyActive}
          aria-label={anyActive ? "Mute BGM and sound effects" : "Enable BGM and sound effects"}
          className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sand hover:text-parchment-light transition-colors cursor-pointer"
        >
          {anyActive ? (
            <Volume2 className="h-3.5 w-3.5 text-bronze-bright shrink-0" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-sand/75 shrink-0" aria-hidden="true" />
          )}
          <span>{anyActive ? "Audio On" : "Audio Off"}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen(!dropdownOpen)}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          aria-label="Open BGM and SFX mixer dropdown"
          className={[
            "inline-flex min-h-11 min-w-11 items-center justify-center border-l border-[var(--sepia-rule)] px-2 transition-colors cursor-pointer",
            dropdownOpen
              ? "bg-bronze/20 text-bronze-bright"
              : "text-sand hover:text-parchment-light",
          ].join(" ")}
        >
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-150 ${dropdownOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {dropdownPanel}
    </div>
  );
}
