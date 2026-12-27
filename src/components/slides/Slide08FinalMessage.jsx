import React from 'react';
import { Heart, Sparkles, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../../utils/soundEffects';

export default function Slide08FinalMessage({ partnerName, senderName, onRestart }) {
  const triggerFinaleConfetti = () => {
    soundFX.playFanfare();
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#F472B6', '#FB7185', '#F43F5E', '#FBCFE8', '#FFFFFF']
    });
  };

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 py-8 space-y-8 animate-fadeIn">
      
      {/* Icon Badge */}
      <div 
        onClick={triggerFinaleConfetti}
        className="cursor-pointer w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-pink-500 via-rose-400 to-pink-400 flex items-center justify-center text-white shadow-2xl pink-glow hover:scale-110 transition-transform active:scale-95 animate-bounce-soft"
        title="Klik untuk kebahagiaan!"
      >
        <Heart className="w-12 h-12 fill-white stroke-white" />
      </div>

      {/* Main Text Box Container */}
      <div className="w-full max-w-2xl p-8 sm:p-10 rounded-3xl bg-pink-100 dark:bg-pink-900/95 shadow-2xl border-2 border-pink-300 dark:border-pink-700 flex flex-col items-center space-y-6">
        <div className="space-y-4">
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-extrabold text-pink-950 dark:text-pink-50 leading-tight">
            Terima Kasih Telah Hadir, <br />
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 dark:from-pink-300 dark:via-rose-300 dark:to-pink-200 bg-clip-text text-transparent underline decoration-pink-400 underline-offset-8">
              {partnerName || 'Sayang'}
            </span>! 💖
          </h2>

          <p className="font-handwriting text-2xl sm:text-4xl text-pink-900 dark:text-pink-200 font-bold leading-relaxed">
            "Semoga harimu selalu dipenuhi kebahagiaan, tawa yang indah, dan cinta yang tak pernah usai."
          </p>
        </div>

        {/* Signature Box */}
        <div className="p-4 rounded-2xl bg-pink-200 dark:bg-pink-800/90 border border-pink-300 dark:border-pink-700 max-w-md w-full space-y-2 shadow-md">
          <div className="flex items-center justify-center gap-2 text-pink-700 dark:text-pink-200 font-bold text-sm sm:text-base">
            <Heart className="w-5 h-5 fill-pink-500 text-pink-500 animate-pulse" />
            <span>I Love You Forever & Always</span>
            <Heart className="w-5 h-5 fill-pink-500 text-pink-500 animate-pulse" />
          </div>

          <div className="text-xs font-bold text-pink-900 dark:text-pink-200 uppercase tracking-widest">
            Dari: <span className="text-pink-950 dark:text-pink-50 text-sm font-extrabold">{senderName && senderName !== 'Pasanganmu' ? senderName : 'endollllmuuu'}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          onClick={triggerFinaleConfetti}
          className="px-6 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-white font-bold shadow-lg transition-all hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
        >
          <Sparkles className="w-4 h-4" />
          <span>Rayakan Lagi 🎉</span>
        </button>

        <button
          onClick={onRestart}
          className="px-6 py-3.5 rounded-full bg-pink-200 dark:bg-pink-800 hover:bg-pink-300 dark:hover:bg-pink-700 text-pink-950 dark:text-pink-100 font-bold shadow-lg transition-all hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Ulangi Dari Slide 1 🔄</span>
        </button>
      </div>

    </div>
  );
}
