/**
 * Lightweight Web Audio generative wind & pentatonic chime engine.
 * Muted by default until activated by user gesture.
 */

const PENTATONIC_HZ = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1318.51];

export class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.masterGain = null;
    this.windFilter = null;
    this.windGain = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    // Soft procedural wind via filtered pink-ish noise buffer
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.015) * 0.25;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 340;
    this.windFilter.Q.value = 1.4;

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.16;

    noise.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.masterGain);
    noise.start();
  }

  toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.enabled ? 0.42 : 0, now, 0.35);

    if (this.enabled) {
      this.playChime(0);
      setTimeout(() => this.playChime(3), 180);
    }
    return this.enabled;
  }

  updateWind(windStrength) {
    if (!this.enabled || !this.ctx || !this.windFilter) return;
    const now = this.ctx.currentTime;
    const clamped = Math.min(2.5, Math.max(0.2, Math.abs(windStrength)));
    this.windFilter.frequency.setTargetAtTime(240 + clamped * 230, now, 0.2);
    this.windGain.gain.setTargetAtTime(0.09 + clamped * 0.09, now, 0.25);
  }

  playChime(noteIndex = null) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const idx =
      noteIndex !== null
        ? Math.abs(noteIndex) % PENTATONIC_HZ.length
        : Math.floor(Math.random() * PENTATONIC_HZ.length);
    const freq = PENTATONIC_HZ[idx];

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;
    harmonic.type = 'triangle';
    harmonic.frequency.value = freq * 2.01;

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

    osc.connect(env);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.0);
    harmonic.stop(now + 2.0);
  }

  playGustChord() {
    if (!this.enabled || !this.ctx) return;
    const base = Math.floor(Math.random() * 4);
    this.playChime(base);
    setTimeout(() => this.playChime(base + 2), 140);
    setTimeout(() => this.playChime(base + 4), 310);
  }
}
