import React from 'react';
import { Heart, Sparkles, Sun } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function Footer({ partnerName, senderName }) {
  const triggerLoveConfetti = () => {
    soundFX.playFanfare();
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.8 },
      colors: ['#FBBF24', '#FACC15', '#F59E0B', '#F43F5E', '#EC4899']
    });
  };

  return (
    <footer className="py-12 px-4 bg-amber-200/60 dark:bg-amber-950 border-t border-amber-300/60 dark:border-amber-900 text-center space-y-6">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Sun Icon */}
        <div 
          onClick={triggerLoveConfetti}
          className="cursor-pointer inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-amber-950 shadow-lg shadow-amber-300/50 hover:scale-110 transition-transform active:scale-95 animate-bounce-soft"
          title="Klik untuk kejutan cinta!"
        >
          <Sun className="w-8 h-8 fill-amber-500 stroke-amber-900" />
        </div>

        <h3 className="font-serif-heading text-2xl font-bold text-amber-950 dark:text-amber-100">
          Happy Birthday, {partnerName || 'Sayang'}! 🌻💛
        </h3>

        <p className="font-handwriting text-2xl text-amber-800 dark:text-amber-200 font-bold max-w-lg mx-auto">
          "Terima kasih sudah menjadi sinar matahari paling indah di hidupku."
        </p>

        <div className="pt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
          <span>Dibuat dengan segenap cinta oleh</span>
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500 inline animate-pulse" />
          <span className="text-amber-900 dark:text-amber-100 underline decoration-amber-400">
            {senderName || 'Pasanganmu'}
          </span>
        </div>

      </div>
    </footer>
  );
}
