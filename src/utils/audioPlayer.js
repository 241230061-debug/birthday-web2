// Audio player manager for "Here, There and Everywhere - The Beatles"

import { romanticSynth } from './romanticMusic';

class RomanticAudioPlayer {
  constructor() {
    this.audio = null;
    // Primary sources to try
    this.sources = [encodeURI('/assets/The Beatles - Here, There and Everywhere.mp3')];
    this.currentSourceIdx = 0;
    this.isPlaying = false;
  }

  init() {
    if (!this.audio) {
      this.audio = new Audio(this.sources[this.currentSourceIdx]);
      this.audio.loop = true;
      this.audio.volume = 0.8;

      // Handle load error to try alternative filename
      this.audio.onerror = () => {
        if (this.currentSourceIdx < this.sources.length - 1) {
          this.currentSourceIdx++;
          this.audio.src = this.sources[this.currentSourceIdx];
          if (this.isPlaying) {
            this.audio.play().catch(e => console.log('Audio error retry:', e));
          }
        } else {
          // Fallback to Web Audio synthesizer if mp3 fails
          console.warn('Audio MP3 load failed, falling back to Web Audio synth');
          if (this.isPlaying) {
            romanticSynth.start();
          }
        }
      };
    }
  }

  play() {
    this.isPlaying = true;
    this.init();
    if (this.audio) {
      this.audio.play().then(() => {
        romanticSynth.stop(); // stop synth if mp3 plays successfully
      }).catch((err) => {
        console.warn('Browser audio autoplay blocked or waiting for interaction:', err);
        // Fallback to synth if autoplay is strictly blocked
        romanticSynth.start();
      });
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
    }
    romanticSynth.stop();
  }
}

export const romanticAudio = new RomanticAudioPlayer();
