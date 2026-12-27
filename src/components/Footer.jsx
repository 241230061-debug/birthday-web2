import React from 'react';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function Footer({ partnerName, senderName }) {
  const triggerLoveConfetti = () => {
    soundFX.playFanfare();
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.8 },
      colors: ['#EC4899', '#F472B6', '#FB7185', '#F43F5E', '#FBCFE8']
    });
  };

  return (
    <footer className="py-12 px-4 bg-pink-200/60 dark:bg-pink-950 border-t border-pink-300/60 dark:border-pink-900 text-center space-y-6">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Heart Icon */}
        <div 
          onClick={triggerLoveConfetti}
          className="cursor-pointer inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white shadow-lg shadow-pink-300/50 hover:scale-110 transition-transform active:scale-95 animate-bounce-soft"
          title="Klik untuk kejutan cinta!"
        >
          <Heart className="w-7 h-7 fill-white stroke-white" />
        </div>

        <h3 className="font-serif-heading text-2xl font-bold text-pink-950 dark:text-pink-100">
          Happy Birthday, {partnerName || 'Sayang'}! 🌸💖
        </h3>

        <p className="font-handwriting text-2xl text-pink-800 dark:text-pink-200 font-bold max-w-lg mx-auto">
          "Terima kasih sudah menjadi warna paling manis dan indah di hidupku."
        </p>

        <div className="pt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-pink-700 dark:text-pink-400 uppercase tracking-widest">
          <span>Dibuat dengan segenap cinta oleh</span>
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500 inline animate-pulse" />
          <span className="text-pink-900 dark:text-pink-100 underline decoration-pink-400">
            {senderName || 'Pasanganmu'}
          </span>
        </div>

      </div>
    </footer>
  );
}
