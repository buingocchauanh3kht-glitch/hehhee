// Gentle Web Audio API music-box synthesizer (zero external URLs)
class AmbientMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private isPlaying = false;

  // Nostalgic music-box arpeggio in C major / A minor (Hz)
  private readonly melody: number[] = [
    523.25, 659.25, 783.99, 987.77, 783.99, 659.25, // Cmaj7
    440.0, 523.25, 659.25, 783.99, 659.25, 523.25,  // Am7
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,   // Fmaj7
    392.0, 493.88, 587.33, 659.25, 587.33, 493.88,  // G6
  ];

  public start(): void {
    if (this.isPlaying) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(0.0001, now);
    this.masterGain?.gain.linearRampToValueAtTime(0.14, now + 1.1);

    this.isPlaying = true;
    this.playNextNote();
    this.timerId = window.setInterval(() => {
      this.playNextNote();
    }, 640);
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  private playNextNote(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const freq = this.melody[this.step % this.melody.length];
    this.step += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.85);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.9);
    overtone.stop(now + 1.9);
  }
}

export const ambientMusicBox = new AmbientMusicBox();
