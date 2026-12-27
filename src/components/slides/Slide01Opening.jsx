import React from 'react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../../utils/soundEffects';
import { romanticAudio } from '../../utils/audioPlayer';

export default function Slide01Opening({ partnerName, onNext, setIsPlayingMusic }) {
  const handleStart = () => {
    soundFX.playFanfare();
    if (setIsPlayingMusic) {
      setIsPlayingMusic(true);
    } else {
      romanticAudio.play();
    }
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#F472B6', '#FB7185', '#F43F5E', '#FBCFE8', '#FFFFFF']
    });
    onNext();
  };

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-8 animate-fadeIn">
      
      {/* Main Text Box Card Container */}
      <div className="w-full max-w-2xl p-8 sm:p-12 rounded-3xl bg-pink-100 dark:bg-pink-900/95 shadow-2xl border-2 border-pink-300 dark:border-pink-700 flex flex-col items-center space-y-6">
        
        {/* Decorative Pink Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-300 dark:bg-pink-800 text-pink-950 dark:text-pink-100 font-extrabold text-xs sm:text-sm shadow-sm animate-bounce-soft">
          <Sparkles className="w-4 h-4 text-pink-700 dark:text-pink-300 fill-pink-500" />
          <span>Special Birthday Slide Presentation</span>
          <Sparkles className="w-4 h-4 text-pink-700 dark:text-pink-300 fill-pink-500" />
        </div>

        {/* Heart Icon */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-500 via-rose-400 to-pink-400 flex items-center justify-center text-white shadow-2xl pink-glow animate-pulse">
          <Heart className="w-12 h-12 fill-white stroke-white" />
        </div>

        {/* Main Title & Subtitle */}
        <div className="space-y-4 max-w-xl">
          <h1 className="font-serif-heading text-4xl sm:text-6xl font-extrabold text-pink-950 dark:text-pink-50 tracking-tight leading-tight">
            Haloo, <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 dark:from-pink-300 dark:via-rose-300 dark:to-pink-200 bg-clip-text text-transparent underline decoration-pink-400 underline-offset-8">{partnerName || 'Sayang'}</span>! 🌸
          </h1>

          <p className="font-handwriting text-2xl sm:text-4xl text-pink-900 dark:text-pink-200 font-bold leading-relaxed">
            "Ada sebuah cerita manis dan kejutan spesial yang dibuat khusus untuk merayakan harimu."
          </p>
        </div>

        {/* CTA Button */}
        <div className="pt-2">
          <button
            onClick={handleStart}
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold text-lg shadow-xl shadow-pink-400/40 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            <span>Buka Kejutannya ✨</span>
            <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>

    </div>
  );
}
