import React, { useState } from 'react';
import { Heart, Sparkles, RefreshCw, Sun, Quote } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function ReasonGenerator({ partnerName }) {
  const reasons = [
    `Kamu adalah yellllllloww girrll 😊💛`,
    `Kamu Selalu perhatian sm nabil gemuy ni ✨`,
    `Kamu Selalu sabar ngadepin cuek nya aku keselnya aku🌻`,
    `Senyum km pas ketawa manis banget tau sayang 🎉`,
    `Dengan kamuh aku jd semangat kuliah lg deh💛`,
    `GATAU NULIS APA LAGI AHAHAHAHAHAA ☀️`,
    `Makasih ya udah mau ngulang sama aku lagi 💪❤️`,
    `Terimakasih udah ngasi kesempatan sebanyak ini 💖`
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const getRandomReason = () => {
    soundFX.playPop();
    setAnimating(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#FBBF24', '#FACC15', '#F59E0B']
    });

    setTimeout(() => {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * reasons.length);
      } while (nextIndex === currentIndex && reasons.length > 1);
      setCurrentIndex(nextIndex);
      setAnimating(false);
    }, 200);
  };

  return (
    <section className="py-20 px-4 bg-amber-50 dark:bg-amber-950/60 relative">
      <div className="max-w-3xl mx-auto text-center space-y-8">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-200/90 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Sun className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Alasan Kamu Begitu Spesial</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-amber-950 dark:text-amber-100">
            Kenapa Aku Begitu Sayang Kamu? 🌻
          </h2>
          <p className="text-amber-800 dark:text-amber-300 max-w-xl mx-auto text-sm sm:text-base">
            Ada ribuan alasan, tapi ini beberapa di antaranya! Klik tombol untuk melihat alasan manis berikutnya.
          </p>
        </div>

        {/* Reason Display Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-amber-200 via-yellow-200 to-amber-300 dark:from-amber-900 dark:via-amber-800 dark:to-amber-900 shadow-2xl border-2 border-amber-300 dark:border-amber-700 relative flex flex-col items-center justify-center space-y-6">
          <Quote className="w-12 h-12 text-amber-500/40 dark:text-amber-400/30" />

          <p className={`font-handwriting text-2xl sm:text-4xl text-amber-950 dark:text-amber-100 font-bold leading-relaxed transition-all duration-300 ${animating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}>
            "{reasons[currentIndex]}"
          </p>

          <button
            onClick={getRandomReason}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-amber-950 font-bold shadow-lg shadow-amber-400/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 text-sm sm:text-base"
          >
            <RefreshCw className={`w-4 h-4 text-amber-950 ${animating ? 'animate-spin' : ''}`} />
            <span>Alasan Berikutnya ✨</span>
          </button>
        </div>

      </div>
    </section>
  );
}
