"use client";

import { clamp } from "./scrollMath";

// Original royalty-free Greek Dorian/Phrygian Sisyphus theme notes (Hz)
// Slow, stoic ancient kithara / lyre arpeggio in D Dorian-Phrygian
const KITHARA_MELODY_HZ: readonly number[] = [
  146.83, // D3
  220.0,  // A3
  174.61, // F3
  196.0,  // G3
  220.0,  // A3
  233.08, // Bb3 (Phrygian tension)
  220.0,  // A3
  174.61, // F3
  164.81, // E3
  196.0,  // G3
  174.61, // F3
  146.83, // D3
  130.81, // C3
  164.81, // E3
  196.0,  // G3
  220.0,  // A3
];

const KITHARA_HARMONY_HZ: readonly (number | null)[] = [
  293.66, // D4
  null,
  null,
  null,
  329.63, // E4
  null,
  293.66, // D4
  null,
  261.63, // C4
  null,
  null,
  null,
  220.0,  // A3
  null,
  293.66, // D4
  null,
];

// Procedural Web Audio engine:
// 1) Fixed stone-rolling + parchment foley SFX
// 2) Original free-to-use Greek Sisyphus ambient lyre + drone BGM
// Zero external audio files, zero copyright restrictions, CSP-safe.
export class RollingAudioEngine {
  private ctx: AudioContext | null = null;

  // SFX nodes
  private sfxMasterGain: GainNode | null = null;
  private rumbleGain: GainNode | null = null;
  private gritGain: GainNode | null = null;
  private rumbleFilter: BiquadFilterNode | null = null;
  private gritFilter: BiquadFilterNode | null = null;
  private stoneBuffer: AudioBuffer | null = null;
  private paperBuffer: AudioBuffer | null = null;

  // BGM nodes ("Ascent of Sisyphus" — original D Dorian/Phrygian lyre & marble drone)
  private bgmMasterGain: GainNode | null = null;
  private bgmDroneFilter: BiquadFilterNode | null = null;
  private bgmDelayInput: GainNode | null = null;
  private bgmStepTimer: number | null = null;
  private bgmStepIndex = 0;

  private sfxMuted = false;
  private sfxVolume = 0.5;
  private bgmMuted = false;
  private bgmVolume = 0.35;
  private pageHidden = false;
  private currentProgress = 0;
  private lastPebbleAt = 0;
  private visibilityBound = false;
  private unlockBound = false;

  public initAutoUnlock(): void {
    if (typeof window === "undefined") {
      return;
    }

    const startIfRunning = () => {
      if (!this.ctx || this.ctx.state !== "running") {
        return false;
      }
      this.syncMasterGains();
      if (!this.bgmMuted && !this.pageHidden) {
        this.startBgmSequencer();
      }
      return true;
    };

    // Attempt immediate start if browser permits autoplay
    if (this.ensureGraph() && startIfRunning()) {
      return;
    }

    if (this.unlockBound) {
      return;
    }
    this.unlockBound = true;

    const events = ["pointerdown", "touchstart", "keydown", "click", "wheel"] as const;
    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, handleGesture));
      this.unlockBound = false;
    };

    const handleGesture = () => {
      if (!this.ensureGraph() || !this.ctx) {
        return;
      }
      if (this.ctx.state === "running") {
        startIfRunning();
        cleanup();
        return;
      }
      void this.ctx
        .resume()
        .then(() => {
          if (startIfRunning()) {
            cleanup();
          }
        })
        .catch(() => {});
    };

    events.forEach((evt) =>
      window.addEventListener(evt, handleGesture, { passive: true }),
    );
  }

  private bindVisibilityListener(): void {
    if (this.visibilityBound || typeof document === "undefined") {
      return;
    }
    this.visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      this.pageHidden = document.hidden;
      this.syncMasterGains();
      if (this.pageHidden) {
        this.stopBgmSequencer();
      } else if (!this.bgmMuted) {
        this.startBgmSequencer();
      }
    });
  }

  private ensureGraph(): boolean {
    if (typeof window === "undefined") {
      return false;
    }

    this.bindVisibilityListener();

    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) {
        return false;
      }
      const ctx = new AudioCtor();
      this.ctx = ctx;

      const sampleRate = ctx.sampleRate;
      const stoneLength = sampleRate * 2;

      // Brown-pink noise buffer for heavy limestone rolling rumble
      const stoneBuf = ctx.createBuffer(1, stoneLength, sampleRate);
      const stoneData = stoneBuf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < stoneLength; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.996 * b0 + white * 0.045;
        b1 = 0.96 * b1 + white * 0.095;
        b2 = 0.85 * b2 + white * 0.16;
        stoneData[i] = clamp((b0 * 1.5 + b1 * 0.7 + b2 * 0.28) * 0.92, -1, 1);
      }
      this.stoneBuffer = stoneBuf;

      // Crisp dry-paper buffer for parchment scroll foley
      const paperBuf = ctx.createBuffer(1, sampleRate, sampleRate);
      const paperData = paperBuf.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < sampleRate; i += 1) {
        const white = Math.random() * 2 - 1;
        paperData[i] = clamp((white - prev * 0.62) * 0.76, -1, 1);
        prev = white;
      }
      this.paperBuffer = paperBuf;

      // --- SFX graph ---
      const rumbleSource = ctx.createBufferSource();
      rumbleSource.buffer = stoneBuf;
      rumbleSource.loop = true;

      const gritSource = ctx.createBufferSource();
      gritSource.buffer = stoneBuf;
      gritSource.loop = true;
      gritSource.playbackRate.value = 1.65;

      this.rumbleFilter = ctx.createBiquadFilter();
      this.rumbleFilter.type = "lowpass";
      this.rumbleFilter.frequency.value = 175;
      this.rumbleFilter.Q.value = 1.05;

      this.gritFilter = ctx.createBiquadFilter();
      this.gritFilter.type = "bandpass";
      this.gritFilter.frequency.value = 640;
      this.gritFilter.Q.value = 1.7;

      this.rumbleGain = ctx.createGain();
      this.rumbleGain.gain.value = 0;

      this.gritGain = ctx.createGain();
      this.gritGain.gain.value = 0;

      this.sfxMasterGain = ctx.createGain();
      this.sfxMasterGain.gain.value = this.sfxMuted || this.pageHidden ? 0 : this.sfxVolume;

      rumbleSource.connect(this.rumbleFilter);
      this.rumbleFilter.connect(this.rumbleGain);
      this.rumbleGain.connect(this.sfxMasterGain);

      gritSource.connect(this.gritFilter);
      this.gritFilter.connect(this.gritGain);
      this.gritGain.connect(this.sfxMasterGain);

      this.sfxMasterGain.connect(ctx.destination);

      rumbleSource.start();
      gritSource.start();

      // --- BGM graph ("Ascent of Sisyphus" — free-to-use Greek ambient theme) ---
      this.bgmMasterGain = ctx.createGain();
      this.bgmMasterGain.gain.value = this.bgmMuted || this.pageHidden ? 0 : this.bgmVolume;
      this.bgmMasterGain.connect(ctx.destination);

      // Warm marble fifth drone (D2 + A2) with slow breathing LFO
      this.bgmDroneFilter = ctx.createBiquadFilter();
      this.bgmDroneFilter.type = "lowpass";
      this.bgmDroneFilter.frequency.value = 260;
      this.bgmDroneFilter.Q.value = 0.85;

      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.14;

      const droneD = ctx.createOscillator();
      droneD.type = "triangle";
      droneD.frequency.value = 73.42; // D2

      const droneA = ctx.createOscillator();
      droneA.type = "sine";
      droneA.frequency.value = 110.0; // A2

      const droneDetune = ctx.createOscillator();
      droneDetune.type = "sine";
      droneDetune.frequency.value = 73.7; // Gentle chorus beating

      const droneLfo = ctx.createOscillator();
      droneLfo.type = "sine";
      droneLfo.frequency.value = 0.11;
      const droneLfoDepth = ctx.createGain();
      droneLfoDepth.gain.value = 48;
      droneLfo.connect(droneLfoDepth);
      droneLfoDepth.connect(this.bgmDroneFilter.frequency);

      droneD.connect(this.bgmDroneFilter);
      droneA.connect(this.bgmDroneFilter);
      droneDetune.connect(this.bgmDroneFilter);
      this.bgmDroneFilter.connect(droneGain);
      droneGain.connect(this.bgmMasterGain);

      droneD.start();
      droneA.start();
      droneDetune.start();
      droneLfo.start();

      // Canyon echo bus for plucked Greek kithara / lyre notes
      const delayInput = ctx.createGain();
      delayInput.gain.value = 1;
      this.bgmDelayInput = delayInput;

      const delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.38;

      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1450;

      const delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.34;

      const delayWet = ctx.createGain();
      delayWet.gain.value = 0.32;

      delayInput.connect(this.bgmMasterGain);
      delayInput.connect(delayNode);
      delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayFilter.connect(delayWet);
      delayWet.connect(this.bgmMasterGain);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }

    return true;
  }

  private syncMasterGains(): void {
    if (!this.ctx) {
      return;
    }
    const now = this.ctx.currentTime;
    if (this.sfxMasterGain) {
      const targetSfx = this.sfxMuted || this.pageHidden ? 0 : this.sfxVolume;
      this.sfxMasterGain.gain.setTargetAtTime(targetSfx, now, 0.03);
    }
    if (this.bgmMasterGain) {
      const targetBgm = this.bgmMuted || this.pageHidden ? 0 : this.bgmVolume;
      this.bgmMasterGain.gain.setTargetAtTime(targetBgm, now, 0.08);
    }
  }

  private pluckKitharaNote(freqHz: number, gainPeak: number, durationSec: number): void {
    if (!this.ctx || !this.bgmDelayInput || this.bgmMuted || this.pageHidden) {
      return;
    }
    if (this.ctx.state === "suspended") {
      return;
    }

    const now = this.ctx.currentTime;

    // Warm plucked lyre body: fundamental triangle + soft 2nd harmonic sine
    const osc1 = this.ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freqHz, now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freqHz * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.22;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    // Bright pluck attack that mellows warmly like gut strings in stone halls
    filter.frequency.setValueAtTime(1600 + this.currentProgress * 550, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + durationSec);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(filter);
    osc2.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(this.bgmDelayInput);

    osc1.start(now);
    osc2.start(now);
    const stopAt = now + durationSec + 0.05;
    osc1.stop(stopAt);
    osc2.stop(stopAt);

    osc1.onended = () => {
      osc1.disconnect();
      osc2.disconnect();
      harmGain.disconnect();
      filter.disconnect();
      env.disconnect();
    };
  }

  private startBgmSequencer(): void {
    if (typeof window === "undefined" || this.bgmStepTimer !== null || this.bgmMuted || this.pageHidden) {
      return;
    }

    const playStep = () => {
      if (this.bgmMuted || this.pageHidden) {
        return;
      }
      const idx = this.bgmStepIndex % KITHARA_MELODY_HZ.length;
      const melodyHz = KITHARA_MELODY_HZ[idx];
      const harmonyHz = KITHARA_HARMONY_HZ[idx];
      this.bgmStepIndex += 1;

      if (melodyHz) {
        const accent = idx % 4 === 0 ? 0.145 : 0.105;
        this.pluckKitharaNote(melodyHz, accent, 1.35);
      }
      if (harmonyHz) {
        this.pluckKitharaNote(harmonyHz, 0.068, 1.65);
      }
    };

    // Play opening chord pluck softly after context unlock settles
    window.setTimeout(() => {
      if (!this.bgmMuted && !this.pageHidden) {
        playStep();
      }
    }, 80);

    this.bgmStepTimer = window.setInterval(playStep, 760);
  }

  private stopBgmSequencer(): void {
    if (this.bgmStepTimer !== null) {
      window.clearInterval(this.bgmStepTimer);
      this.bgmStepTimer = null;
    }
  }

  // --- Public SFX API ---
  public isSfxMuted(): boolean {
    return this.sfxMuted;
  }

  public getSfxVolume(): number {
    return this.sfxVolume;
  }

  public setSfxMuted(nextMuted: boolean): void {
    this.sfxMuted = nextMuted;
    if (!nextMuted) {
      if (this.sfxVolume <= 0.01) {
        this.sfxVolume = 0.5;
      }
      this.ensureGraph();
      this.syncMasterGains();
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume().then(() => {
          this.syncMasterGains();
          this.playParchmentRustle();
        });
      } else {
        this.playParchmentRustle();
      }
      return;
    }
    this.syncMasterGains();
  }

  public setSfxVolume(nextVolume: number): void {
    this.sfxVolume = clamp(nextVolume, 0, 1);
    if (this.sfxVolume > 0 && !this.sfxMuted) {
      this.ensureGraph();
    }
    this.syncMasterGains();
  }

  // --- Public BGM API ---
  public isBgmMuted(): boolean {
    return this.bgmMuted;
  }

  public getBgmVolume(): number {
    return this.bgmVolume;
  }

  public setBgmMuted(nextMuted: boolean): void {
    this.bgmMuted = nextMuted;
    if (!nextMuted) {
      if (this.bgmVolume <= 0.01) {
        this.bgmVolume = 0.35;
      }
      this.ensureGraph();
      this.syncMasterGains();
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume().then(() => {
          this.syncMasterGains();
          this.startBgmSequencer();
        });
      } else {
        this.startBgmSequencer();
      }
      return;
    }
    this.stopBgmSequencer();
    this.syncMasterGains();
  }

  public setBgmVolume(nextVolume: number): void {
    this.bgmVolume = clamp(nextVolume, 0, 1);
    if (this.bgmVolume > 0 && !this.bgmMuted) {
      this.ensureGraph();
    }
    this.syncMasterGains();
  }

  // Legacy aliases kept for backwards compatibility
  public isMuted(): boolean {
    return this.sfxMuted && this.bgmMuted;
  }

  public getVolume(): number {
    return this.sfxVolume;
  }

  public setMuted(nextMuted: boolean): void {
    this.setSfxMuted(nextMuted);
    if (nextMuted) {
      this.setBgmMuted(true);
    }
  }

  public setVolume(nextVolume: number): void {
    this.setSfxVolume(nextVolume);
  }

  public playParchmentUnfurl(): void {
    if (this.sfxMuted || this.pageHidden) {
      return;
    }
    if (!this.ensureGraph() || !this.ctx || !this.sfxMasterGain || !this.paperBuffer) {
      return;
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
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
    env.connect(this.sfxMasterGain);
    src.start(now, Math.random() * 0.45, 0.26);
    src.onended = () => {
      src.disconnect();
      hp.disconnect();
      bp.disconnect();
      env.disconnect();
    };

    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now + 0.17);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.21);

    const clickEnv = this.ctx.createGain();
    clickEnv.gain.setValueAtTime(0.0001, now + 0.17);
    clickEnv.gain.exponentialRampToValueAtTime(0.08, now + 0.176);
    clickEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.215);

    osc.connect(clickEnv);
    clickEnv.connect(this.sfxMasterGain);
    osc.start(now + 0.17);
    osc.stop(now + 0.22);
    osc.onended = () => {
      osc.disconnect();
      clickEnv.disconnect();
    };
  }

  public playParchmentClose(): void {
    if (this.sfxMuted || this.pageHidden) {
      return;
    }
    if (!this.ensureGraph() || !this.ctx || !this.sfxMasterGain || !this.paperBuffer) {
      return;
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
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
    env.connect(this.sfxMasterGain);
    src.start(now, Math.random() * 0.5, 0.2);
    src.onended = () => {
      src.disconnect();
      bp.disconnect();
      env.disconnect();
    };
  }

  public playParchmentRustle(): void {
    if (this.sfxMuted || this.pageHidden) {
      return;
    }
    if (!this.ensureGraph() || !this.ctx || !this.sfxMasterGain || !this.paperBuffer) {
      return;
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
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
    env.connect(this.sfxMasterGain);
    src.start(now, Math.random() * 0.7, 0.1);
    src.onended = () => {
      src.disconnect();
      hp.disconnect();
      bp.disconnect();
      env.disconnect();
    };
  }

  private triggerPebbleTick(intensity: number, isTumbling: boolean): void {
    if (!this.ctx || !this.sfxMasterGain || !this.stoneBuffer) {
      return;
    }
    const nowMs = performance.now();
    const minIntervalMs = isTumbling ? 48 : 90;
    if (nowMs - this.lastPebbleAt < minIntervalMs) {
      return;
    }
    if (Math.random() > (isTumbling ? 0.6 : 0.34) * intensity) {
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
    const peak = clamp((isTumbling ? 0.22 : 0.12) * intensity, 0.01, 0.24);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.sfxMasterGain);
    src.start(now, Math.random() * 1.4, 0.045);
    src.onended = () => {
      src.disconnect();
      bp.disconnect();
      env.disconnect();
    };
  }

  public updateMotion(
    velocityPxPerSec: number,
    isTumbling: boolean,
    progress = this.currentProgress,
  ): void {
    this.currentProgress = clamp(progress, 0, 1);

    if (!this.ctx || this.ctx.state === "suspended" || this.pageHidden) {
      return;
    }

    const now = this.ctx.currentTime;

    // Gently lift marble drone resonance as Sisyphus approaches the 1,000m summit
    if (!this.bgmMuted && this.bgmDroneFilter) {
      this.bgmDroneFilter.frequency.setTargetAtTime(
        220 + this.currentProgress * 140,
        now,
        0.2,
      );
    }

    if (
      this.sfxMuted ||
      !this.rumbleGain ||
      !this.gritGain ||
      !this.rumbleFilter ||
      !this.gritFilter
    ) {
      if (this.rumbleGain && this.gritGain) {
        this.rumbleGain.gain.setTargetAtTime(0, now, 0.06);
        this.gritGain.gain.setTargetAtTime(0, now, 0.06);
      }
      return;
    }

    const speed = Math.abs(velocityPxPerSec);

    if (speed < 4) {
      this.rumbleGain.gain.setTargetAtTime(0, now, 0.08);
      this.gritGain.gain.setTargetAtTime(0, now, 0.07);
      return;
    }

    const norm = clamp(speed / 1500, 0, 1);
    const rumbleLevel = (isTumbling ? 0.52 : 0.34) * Math.pow(norm, 0.68);
    const gritLevel = (isTumbling ? 0.22 : 0.12) * Math.pow(norm, 0.85);

    this.rumbleFilter.frequency.setTargetAtTime(
      140 + norm * (isTumbling ? 270 : 185),
      now,
      0.045,
    );
    this.gritFilter.frequency.setTargetAtTime(540 + norm * 560, now, 0.045);
    this.rumbleGain.gain.setTargetAtTime(rumbleLevel, now, 0.04);
    this.gritGain.gain.setTargetAtTime(gritLevel, now, 0.04);

    if (norm > 0.14) {
      this.triggerPebbleTick(norm, isTumbling);
    }
  }

  public dispose(): void {
    this.stopBgmSequencer();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.sfxMasterGain = null;
    this.bgmMasterGain = null;
    this.bgmDroneFilter = null;
    this.bgmDelayInput = null;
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
