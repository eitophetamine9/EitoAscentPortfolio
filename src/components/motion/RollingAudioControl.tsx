"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { RollingAudioEngine } from "./RollingAudioEngine";
import { useSmoothScroll } from "./SmoothScrollProvider";

const STORAGE_VOLUME_KEY = "eito-ascent-sfx-volume";

export interface RollingAudioControlProps {
  compact?: boolean;
}

export function RollingAudioControl({ compact = false }: RollingAudioControlProps) {
  const { velocity, phase, reducedMotion } = useSmoothScroll();
  const engineRef = useRef<RollingAudioEngine | null>(null);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.45);
  const [sliderOpen, setSliderOpen] = useState(false);

  useEffect(() => {
    const engine = new RollingAudioEngine();
    engineRef.current = engine;

    try {
      const savedVol = window.localStorage.getItem(STORAGE_VOLUME_KEY);
      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
          setVolume(parsed);
          engine.setVolume(parsed);
        }
      }
    } catch {
      // Ignore restricted storage environments
    }

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (reducedMotion && !muted) {
      engineRef.current?.setMuted(true);
      setMuted(true);
    }
  }, [reducedMotion, muted]);

  useEffect(() => {
    engineRef.current?.updateMotion(velocity, phase === "tumbling");
  }, [velocity, phase]);

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    engineRef.current?.setVolume(volume);
    engineRef.current?.setMuted(nextMuted);
  };

  const handleVolumeChange = (nextVal: number) => {
    setVolume(nextVal);
    engineRef.current?.setVolume(nextVal);
    if (muted && nextVal > 0) {
      setMuted(false);
      engineRef.current?.setMuted(false);
    } else if (!muted && nextVal === 0) {
      setMuted(true);
      engineRef.current?.setMuted(true);
    }
    try {
      window.localStorage.setItem(STORAGE_VOLUME_KEY, String(nextVal));
    } catch {
      // Ignore restricted storage environments
    }
  };

  const effectivePct = muted ? 0 : Math.round(volume * 100);

  if (compact) {
    return (
      <div className="relative flex items-center gap-1">
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={!muted}
          aria-label={muted ? "Unmute boulder rolling sound effects" : "Mute boulder rolling sound effects"}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--sepia-rule)] bg-umber/70 px-2 text-sand hover:border-bronze-bright hover:text-parchment-light transition-colors cursor-pointer"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-sand/75" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-bronze-bright" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setSliderOpen((prev) => !prev)}
          aria-expanded={sliderOpen}
          aria-label="Adjust boulder rolling sound volume"
          className="inline-flex min-h-11 items-center justify-center border border-[var(--sepia-rule)] bg-umber/70 px-2 font-mono text-[10px] tabular-nums text-parchment hover:border-bronze-bright cursor-pointer"
        >
          {effectivePct}%
        </button>

        {sliderOpen ? (
          <div className="absolute right-0 top-full z-50 mt-1.5 flex items-center gap-2.5 border border-bronze/60 bg-obsidian/95 px-3 py-2.5 shadow-xl">
            <label htmlFor="mobile-sfx-vol" className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand">
              SFX
            </label>
            <input
              id="mobile-sfx-vol"
              type="range"
              min={0}
              max={100}
              step={5}
              value={effectivePct}
              onChange={(e) => handleVolumeChange(Number(e.target.value) / 100)}
              aria-label="Rolling sound effects volume"
              className="h-2 w-24 accent-[#d4a862] cursor-pointer"
            />
            <span className="w-8 text-right font-mono text-[10px] tabular-nums text-bronze-bright">
              {effectivePct}%
            </span>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 border border-[var(--sepia-rule)] bg-umber/55 px-2">
      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={!muted}
        aria-label={muted ? "Unmute boulder rolling sound effects" : "Mute boulder rolling sound effects"}
        className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sand hover:text-parchment-light transition-colors cursor-pointer"
      >
        {muted ? (
          <VolumeX className="h-3.5 w-3.5 text-sand/75 shrink-0" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-bronze-bright shrink-0" aria-hidden="true" />
        )}
        <span>{muted ? "SFX Off" : "SFX"}</span>
      </button>

      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={effectivePct}
        onChange={(e) => handleVolumeChange(Number(e.target.value) / 100)}
        aria-label="Rolling sound effects volume"
        className="h-1.5 w-16 accent-[#d4a862] cursor-pointer"
      />
      <span className="w-7 text-right font-mono text-[10px] tabular-nums text-sand/85">
        {effectivePct}%
      </span>
    </div>
  );
}
