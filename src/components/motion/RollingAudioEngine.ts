"use client";

import { clamp } from "./scrollMath";

// Procedural Web Audio stone-rolling + parchment foley engine (zero external audio files, CSP-safe)
export class RollingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rumbleGain: GainNode | null = null;
  private gritGain: GainNode | null = null;
  private rumbleFilter: BiquadFilterNode | null = null;
  private gritFilter: BiquadFilterNode | null = null;
  private stoneBuffer: AudioBuffer | null = null;
  private paperBuffer: AudioBuffer | null = null;
  private muted = true;
  private volume = 0.45;
  private lastPebbleAt = 0;

  private ensureGraph(): boolean {
    if (typeof window === "undefined") {
      return false;
    }

    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) {
        return false;
      }
      this.ctx = new AudioCtor();

      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;

      // Brown-pink blended buffer for heavy limestone rolling rumble
      const stoneBuf = this.ctx.createBuffer(1, length, sampleRate);
      const stoneData = stoneBuf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.996 * b0 + white * 0.045;
        b1 = 0.96 * b1 + white * 0.095;
        b2 = 0.85 * b2 + white * 0.16;
        stoneData[i] = clamp((b0 * 1.45 + b1 * 0.65 + b2 * 0.25) * 0.9, -1, 1);
      }
      this.stoneBuffer = stoneBuf;

      // High-crisp textured white-noise buffer for dry aged parchment foley
      const paperBuf = this.ctx.createBuffer(1, sampleRate, sampleRate);
      const paperData = paperBuf.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < sampleRate; i += 1) {
        const white = Math.random() * 2 - 1;
        // First-order differentiation emphasizes crisp dry-paper fiber transients
        paperData[i] = clamp((white - prev * 0.62) * 0.72, -1, 1);
        prev = white;
      }
      this.paperBuffer = paperBuf;

      const rumbleSource = this.ctx.createBufferSource();
      rumbleSource.buffer = stoneBuf;
      rumbleSource.loop = true;

      const gritSource = this.ctx.createBufferSource();
      gritSource.buffer = stoneBuf;
      gritSource.loop = true;
      gritSource.playbackRate.value = 1.6;

      this.rumbleFilter = this.ctx.createBiquadFilter();
      this.rumbleFilter.type = "lowpass";
      this.rumbleFilter.frequency.value = 165;
      this.rumbleFilter.Q.value = 1.1;

      this.gritFilter = this.ctx.createBiquadFilter();
      this.gritFilter.type = "bandpass";
      this.gritFilter.frequency.value = 620;
      this.gritFilter.Q.value = 1.8;

      this.rumbleGain = this.ctx.createGain();
      this.rumbleGain.gain.value = 0;

      this.gritGain = this.ctx.createGain();
      this.gritGain.gain.value = 0;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;

      rumbleSource.connect(this.rumbleFilter);
      this.rumbleFilter.connect(this.rumbleGain);
      this.rumbleGain.connect(this.masterGain);

      gritSource.connect(this.gritFilter);
      this.gritFilter.connect(this.gritGain);
      this.gritGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);

      rumbleSource.start();
      gritSource.start();
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    return true;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (!nextMuted) {
      this.ensureGraph();
      this.playParchmentRustle();
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.035,
      );
    }
  }

  public setVolume(nextVolume: number): void {
    this.volume = clamp(nextVolume, 0, 1);
    if (this.ctx && this.masterGain && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  public playParchmentUnfurl(): void {
    if (this.muted) {
      return;
    }
    if (!this.ensureGraph() || !this.ctx || !this.masterGain || !this.paperBuffer) {
      return;
    }

    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.paperBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(1100, now);

    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1950, now);
    bp.frequency.exponentialRampToValueAtTime(4400, now + 0.16);
    bp.frequency.exponentialRampToValueAtTime(2600, now + 0.24);
    bp.Q.value = 1.35;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.28, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.14, now + 0.09);
    env.gain.exponentialRampToValueAtTime(0.24, now + 0.145);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(env);
    env.connect(this.masterGain);
    src.start(now, Math.random() * 0.45, 0.26);

    // Subtle dry wooden roller stop click as the parchment opens
    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now + 0.17);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.21);

    const clickEnv = this.ctx.createGain();
    clickEnv.gain.setValueAtTime(0.0001, now + 0.17);
    clickEnv.gain.exponentialRampToValueAtTime(0.08, now + 0.176);
    clickEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.215);

    osc.connect(clickEnv);
    clickEnv.connect(this.masterGain);
    osc.start(now + 0.17);
    osc.stop(now + 0.22);
  }

  public playParchmentClose(): void {
    if (this.muted) {
      return;
    }
    if (!this.ensureGraph() || !this.ctx || !this.masterGain || !this.paperBuffer) {
      return;
    }

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.paperBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(3900, now);
    bp.frequency.exponentialRampToValueAtTime(1600, now + 0.17);
    bp.Q.value = 1.5;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.22, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.masterGain);
    src.start(now, Math.random() * 0.5, 0.2);
  }

  public playParchmentRustle(): void {
    if (this.muted) {
      return;
    }
    if (!this.ensureGraph() || !this.ctx || !this.masterGain || !this.paperBuffer) {
      return;
    }

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.paperBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(1500, now);

    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(2800 + Math.random() * 600, now);
    bp.Q.value = 1.9;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.2, now + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(env);
    env.connect(this.masterGain);
    src.start(now, Math.random() * 0.7, 0.1);
  }

  private triggerPebbleTick(intensity: number, isTumbling: boolean): void {
    if (!this.ctx || !this.masterGain || !this.stoneBuffer) {
      return;
    }
    const nowMs = performance.now();
    const minIntervalMs = isTumbling ? 48 : 95;
    if (nowMs - this.lastPebbleAt < minIntervalMs) {
      return;
    }
    if (Math.random() > (isTumbling ? 0.58 : 0.28) * intensity) {
      return;
    }
    this.lastPebbleAt = nowMs;

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.stoneBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1100 + Math.random() * 1400;
    bp.Q.value = 3.2;

    const env = this.ctx.createGain();
    const peak = clamp((isTumbling ? 0.18 : 0.09) * intensity, 0.01, 0.2);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.masterGain);

    src.start(now, Math.random() * 1.4, 0.045);
  }

  public updateMotion(velocityPxPerSec: number, isTumbling: boolean): void {
    if (
      this.muted ||
      !this.ctx ||
      !this.rumbleGain ||
      !this.gritGain ||
      !this.rumbleFilter ||
      !this.gritFilter
    ) {
      return;
    }

    if (this.ctx.state === "suspended") {
      return;
    }

    const speed = Math.abs(velocityPxPerSec);
    const now = this.ctx.currentTime;

    if (speed < 6) {
      this.rumbleGain.gain.setTargetAtTime(0, now, 0.08);
      this.gritGain.gain.setTargetAtTime(0, now, 0.07);
      return;
    }

    const norm = clamp(speed / 1600, 0, 1);
    const rumbleLevel = (isTumbling ? 0.42 : 0.26) * Math.pow(norm, 0.72);
    const gritLevel = (isTumbling ? 0.18 : 0.085) * Math.pow(norm, 0.9);

    this.rumbleFilter.frequency.setTargetAtTime(
      130 + norm * (isTumbling ? 260 : 170),
      now,
      0.05,
    );
    this.gritFilter.frequency.setTargetAtTime(520 + norm * 540, now, 0.05);
    this.rumbleGain.gain.setTargetAtTime(rumbleLevel, now, 0.045);
    this.gritGain.gain.setTargetAtTime(gritLevel, now, 0.045);

    if (norm > 0.16) {
      this.triggerPebbleTick(norm, isTumbling);
    }
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.rumbleGain = null;
    this.gritGain = null;
    this.rumbleFilter = null;
    this.gritFilter = null;
    this.stoneBuffer = null;
    this.paperBuffer = null;
  }
}

let sharedEngine: RollingAudioEngine | null = null;
const audioListeners = new Set<() => void>();

export function getSharedAudioEngine(): RollingAudioEngine {
  if (!sharedEngine) {
    sharedEngine = new RollingAudioEngine();
  }
  return sharedEngine;
}

export function notifyAudioStateChange(): void {
  audioListeners.forEach((listener) => listener());
}

export function subscribeAudioState(listener: () => void): () => void {
  audioListeners.add(listener);
  return () => {
    audioListeners.delete(listener);
  };
}

export function playParchmentUnfurl(): void {
  if (typeof window === "undefined") return;
  getSharedAudioEngine().playParchmentUnfurl();
}

export function playParchmentClose(): void {
  if (typeof window === "undefined") return;
  getSharedAudioEngine().playParchmentClose();
}

export function playParchmentRustle(): void {
  if (typeof window === "undefined") return;
  getSharedAudioEngine().playParchmentRustle();
}
