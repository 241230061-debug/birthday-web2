import React from 'react';
import { Heart, Sparkles, RefreshCw, Sun, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../../utils/soundEffects';

export default function Slide08FinalMessage({ partnerName, senderName, onRestart }) {
  const triggerFinaleConfetti = () => {
    soundFX.playFanfare();
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#FBBF24', '#FACC15', '#F59E0B', '#F43F5E', '#EC4899']
    });
  };

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-8 space-y-8 animate-fadeIn">
      
      {/* Icon Badge */}
      <div 
        onClick={triggerFinaleConfetti}
        className="cursor-pointer w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center text-amber-950 shadow-2xl yellow-glow hover:scale-110 transition-transform active:scale-95 animate-bounce-soft"
        title="Klik untuk kebahagiaan!"
      >
        <Sun className="w-14 h-14 fill-amber-500 stroke-amber-900" />
      </div>

      {/* Main Text Box Container */}
      <div className="w-full max-w-2xl p-8 sm:p-10 rounded-3xl bg-amber-100 dark:bg-amber-900/95 shadow-2xl border-2 border-amber-300 dark:border-amber-700 flex flex-col items-center space-y-6">
        <div className="space-y-4">
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-extrabold text-amber-950 dark:text-amber-50 leading-tight">
            Terima Kasih Telah Hadir, <br />
            <span className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-600 dark:from-yellow-300 dark:via-amber-300 dark:to-yellow-200 bg-clip-text text-transparent underline decoration-amber-400 underline-offset-8">
              {partnerName || 'Sayang'}
            </span>! 💛
          </h2>

          <p className="font-handwriting text-2xl sm:text-4xl text-amber-900 dark:text-amber-200 font-bold leading-relaxed">
            "Semoga harimu selalu dipenuhi sinar kebahagiaan, tawa yang indah, dan cinta yang tak pernah usai."
          </p>
        </div>

        {/* Signature Box */}
        <div className="p-4 rounded-2xl bg-amber-200 dark:bg-amber-800/90 border border-amber-300 dark:border-amber-700 max-w-md w-full space-y-2 shadow-md">
          <div className="flex items-center justify-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm sm:text-base">
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
            <span>I Love You Forever & Always</span>
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
          </div>

          <div className="text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-widest">
            Dari: <span className="text-amber-950 dark:text-amber-50 text-sm font-extrabold">{senderName || 'Pasanganmu'}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          onClick={triggerFinaleConfetti}
          className="px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-amber-950 font-bold shadow-lg transition-all hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
        >
          <Sparkles className="w-4 h-4" />
          <span>Rayakan Lagi 🎉</span>
        </button>

        <button
          onClick={onRestart}
          className="px-6 py-3.5 rounded-full bg-amber-300 dark:bg-amber-800 hover:bg-amber-400 dark:hover:bg-amber-700 text-amber-950 dark:text-amber-100 font-bold shadow-lg transition-all hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Ulangi Dari Slide 1 🔄</span>
        </button>
      </div>

    </div>
  );
}
