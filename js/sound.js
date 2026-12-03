// Pure Web Audio API synthesized micro-UI sound engine (zero external assets)
class Protocol95SoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.chime();
    }
    return this.enabled;
  }

  playTone({ freq = 540, endFreq = null, duration = 0.055, type = 'sine', gain = 0.045 } = {}) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  tick() {
    this.playTone({ freq: 880, endFreq: 1240, duration: 0.032, type: 'triangle', gain: 0.025 });
  }

  click() {
    this.playTone({ freq: 320, endFreq: 680, duration: 0.06, type: 'sine', gain: 0.045 });
  }

  switchStyle() {
    this.playTone({ freq: 420, endFreq: 840, duration: 0.11, type: 'sine', gain: 0.04 });
    setTimeout(() => {
      this.playTone({ freq: 630, endFreq: 1050, duration: 0.14, type: 'triangle', gain: 0.03 });
    }, 45);
  }

  chime() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      setTimeout(() => {
        this.playTone({ freq: f, duration: 0.18, type: 'sine', gain: 0.035 });
      }, i * 55);
    });
  }
}

export const sound = new Protocol95SoundEngine();
