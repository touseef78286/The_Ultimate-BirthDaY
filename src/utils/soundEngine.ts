const SESSION_KEY = 'her-day-music-enabled';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private customUrl: string | null = null;
  private stepIndex = 0;

  // Dreamy Fmaj7 -> Dm9 -> Bbmaj7 -> C6 arpeggio frequencies (Hz)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0, 329.63], // Fmaj7
    [146.83, 220.0, 261.63, 329.63, 349.23, 329.63], // Dm9
    [116.54, 174.61, 220.0, 293.66, 349.23, 293.66], // Bbmaj7
    [130.81, 196.0, 220.0, 261.63, 329.63, 261.63], // C6
  ];

  public configure(audioUrl: string | null): void {
    this.customUrl = audioUrl;
  }

  public getSavedPreference(): boolean {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  }

  private savePreference(enabled: boolean): void {
    try {
      sessionStorage.setItem(SESSION_KEY, String(enabled));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public startMusic(): boolean {
    if (this.isPlaying) return true;

    if (this.customUrl) {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(this.customUrl);
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = 0.35;
        }
        void this.htmlAudio.play();
        this.isPlaying = true;
        this.savePreference(true);
        return true;
      } catch {
        // Fall back to synthesized piano if custom audio fails
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.isPlaying = true;
    this.savePreference(true);
    this.scheduleNextNote();
    return true;
  }

  public stopMusic(): void {
    this.isPlaying = false;
    this.savePreference(false);

    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }

    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    return this.startMusic();
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const chordIdx = Math.floor(this.stepIndex / 6) % this.chords.length;
    const noteIdx = this.stepIndex % 6;
    const freq = this.chords[chordIdx][noteIdx];

    this.playSoftPianoNote(ctx, freq, 2.2, 0.045);
    if (noteIdx === 0) {
      // Gentle bass root
      this.playSoftPianoNote(ctx, freq / 2, 3.2, 0.035);
    }

    this.stepIndex += 1;
    this.loopTimer = window.setTimeout(() => this.scheduleNextNote(), 680);
  }

  private playSoftPianoNote(
    ctx: AudioContext,
    frequency: number,
    duration: number,
    peakGain: number
  ): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now);

    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(frequency * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.16, now);

    osc.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    oscHarmonic.start(now);
    osc.stop(now + duration + 0.05);
    oscHarmonic.stop(now + duration + 0.05);
  }

  public playTransitionChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playSoftPianoNote(ctx, 523.25, 1.4, 0.035); // C5
    window.setTimeout(() => {
      if (this.ctx) this.playSoftPianoNote(this.ctx, 659.25, 1.6, 0.03); // E5
    }, 120);
  }

  public playGiftReveal(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [349.23, 440.0, 523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        if (this.ctx) this.playSoftPianoNote(this.ctx, freq, 1.8, 0.04);
      }, idx * 110);
    });
  }

  public playCandleBlow(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  public playCelebrationChord(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        if (this.ctx) this.playSoftPianoNote(this.ctx, freq, 2.4, 0.04);
      }, idx * 75);
    });
  }

  public playSealBreak(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playSoftPianoNote(ctx, 440.0, 0.9, 0.03);
    window.setTimeout(() => {
      if (this.ctx) this.playSoftPianoNote(this.ctx, 587.33, 1.3, 0.03);
    }, 90);
  }

  public playMagicalSparkle(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        if (this.ctx) this.playSoftPianoNote(this.ctx, freq, 1.35, 0.025);
      }, idx * 70);
    });
  }
}

export const soundEngine = new SoundEngine();
