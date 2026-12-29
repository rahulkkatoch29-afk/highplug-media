class StudioSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (this.enabled && !this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.enabled && this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playClick(freq = 540, duration = 0.045) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + duration);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore audio errors
    }
  }

  playBeatDrop() {
    if (!this.enabled || !this.ctx) return;
    const notes = [220, 277.18, 329.63, 440];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playClick(n, 0.09), idx * 75);
    });
  }
}

export const soundFX = new StudioSoundEngine();
