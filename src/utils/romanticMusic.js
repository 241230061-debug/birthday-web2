// Web Audio API Gentle Romantic Chime / Music Synthesizer

class RomanticSynthesizer {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.isPlaying = false;
    this.step = 0;

    // Romantic chord progression in G Major / E Minor (warm and cheerful)
    // Notes in Hz (D4, G4, B4, D5, E5, F#5, G5, A5)
    this.melody = [
      392.00, 493.88, 587.33, 659.25, // G4, B4, D5, E5
      587.33, 493.88, 440.00, 392.00, // D5, B4, A4, G4
      329.63, 392.00, 493.88, 587.33, // E4, G4, B4, D5
      523.25, 493.88, 440.00, 392.00, // C5, B4, A4, G4
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  start() {
    this.init();
    if (!this.ctx) return;
    this.isPlaying = true;
    this.step = 0;
    this.loop();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  loop() {
    if (!this.isPlaying || !this.ctx) return;

    const freq = this.melody[this.step % this.melody.length];
    this.playTone(freq, 0.8);

    this.step++;
    // Play next note every 500ms for a peaceful relaxing pace
    this.timer = setTimeout(() => this.loop(), 500);
  }

  playTone(freq, duration) {
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Soft sine wave tone like a music box
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Soft envelope
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.error(e);
    }
  }
}

export const romanticSynth = new RomanticSynthesizer();
