import React from 'react';
import { Heart, Sparkles, Sun, ArrowRight } from 'lucide-react';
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
      colors: ['#FBBF24', '#FACC15', '#F59E0B', '#F43F5E', '#FFFFFF']
    });
    onNext();
  };

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-8 animate-fadeIn">
      
      {/* Main Text Box Card Container */}
      <div className="w-full max-w-2xl p-8 sm:p-12 rounded-3xl bg-amber-100 dark:bg-amber-900/95 shadow-2xl border-2 border-amber-300 dark:border-amber-700 flex flex-col items-center space-y-6">
        
        {/* Decorative Sun Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-300 dark:bg-amber-800 text-amber-950 dark:text-amber-100 font-extrabold text-xs sm:text-sm shadow-sm animate-bounce-soft">
          <Sparkles className="w-4 h-4 text-amber-700 dark:text-amber-300 fill-amber-500" />
          <span>Special Birthday Slide Presentation</span>
          <Sparkles className="w-4 h-4 text-amber-700 dark:text-amber-300 fill-amber-500" />
        </div>

        {/* Sun Icon */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center text-amber-950 shadow-2xl yellow-glow animate-pulse">
          <Sun className="w-14 h-14 fill-amber-500 stroke-amber-900" />
        </div>

        {/* Main Title & Subtitle */}
        <div className="space-y-4 max-w-xl">
          <h1 className="font-serif-heading text-4xl sm:text-6xl font-extrabold text-amber-950 dark:text-amber-50 tracking-tight leading-tight">
            Haloo, <span className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-600 dark:from-yellow-300 dark:via-amber-300 dark:to-yellow-200 bg-clip-text text-transparent underline decoration-amber-400 underline-offset-8">{partnerName || 'Sayang'}</span>! 🌻
          </h1>

          <p className="font-handwriting text-2xl sm:text-4xl text-amber-900 dark:text-amber-200 font-bold leading-relaxed">
            "Ada sebuah cerita manis dan kejutan spesial yang dibuat khusus untuk merayakan harimu."
          </p>
        </div>

        {/* CTA Button */}
        <div className="pt-2">
          <button
            onClick={handleStart}
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-amber-950 font-bold text-lg shadow-xl shadow-amber-400/40 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            <span>Buka Kejutannya ✨</span>
            <ArrowRight className="w-5 h-5 text-amber-950 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>

    </div>
  );
}
