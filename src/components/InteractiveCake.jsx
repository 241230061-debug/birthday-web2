import React, { useState } from 'react';
import { Cake, Sparkles, Heart, Flame, RefreshCw, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function InteractiveCake({ partnerName, customWish }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishRevealed, setWishRevealed] = useState(false);

  const handleBlowOut = () => {
    if (candlesLit) {
      soundFX.playBlowout();
      setTimeout(() => soundFX.playFanfare(), 300);
      setCandlesLit(false);
      setWishRevealed(true);

      // Trigger multi-stage confetti
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#EC4899', '#F472B6', '#FB7185', '#F43F5E', '#FBCFE8', '#FFFFFF']
      });
    }
  };

  const handleRelight = () => {
    soundFX.playPop();
    setCandlesLit(true);
    setWishRevealed(false);
  };

  return (
    <section id="cake-section" className="py-20 px-4 bg-pink-100/60 dark:bg-pink-950/40 relative rounded-3xl">
      <div className="max-w-4xl mx-auto text-center space-y-8">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-200/90 dark:bg-pink-900/80 text-pink-900 dark:text-pink-200 text-xs font-bold uppercase tracking-wider">
            <Cake className="w-4 h-4 text-pink-600 dark:text-pink-400" />
            <span>Momen Tiup Lilin Virtual</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-pink-950 dark:text-pink-100">
            Make A Wish & Tiup Lilinnya! 🎂
          </h2>
          <p className="text-pink-800 dark:text-pink-300 max-w-xl mx-auto text-sm sm:text-base">
            Tutup mata sejenak, bayangkan impian terbaikmu, lalu klik tombol atau lilin di bawah untuk meniupnya! ✨
          </p>
        </div>

        {/* Cake Visual Container */}
        <div className="relative mx-auto w-72 sm:w-96 p-8 rounded-3xl glass-pink dark:glass-dark-pink shadow-2xl border border-pink-300/80 dark:border-pink-700/80 flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">

          {/* Cake Image / Custom SVG Cake with Candles */}
          <div className="relative mb-6 cursor-pointer select-none group" onClick={candlesLit ? handleBlowOut : handleRelight}>

            {/* Candles Row */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-end gap-6 z-20">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="flex flex-col items-center">
                  {/* Candle Flame */}
                  {candlesLit ? (
                    <div className="relative w-4 h-7 animate-flame">
                      <div className="w-4 h-6 bg-gradient-to-t from-rose-500 via-pink-400 to-pink-100 rounded-full blur-[1px] shadow-lg shadow-pink-300"></div>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-pink-100 rounded-full"></div>
                    </div>
                  ) : (
                    <div className="w-2 h-4 bg-gray-400/40 rounded-full blur-[2px] animate-pulse"></div>
                  )}

                  {/* Candle Stick */}
                  <div className="w-3.5 h-12 bg-gradient-to-b from-pink-300 via-rose-200 to-pink-400 rounded-t-sm shadow-inner border border-pink-400 flex flex-col justify-between py-1">
                    <div className="w-full h-0.5 bg-pink-500/40"></div>
                    <div className="w-full h-0.5 bg-pink-500/40"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Cake / Menatap Image */}
            <img
              src={candlesLit ? "/assets/cake.jpeg" : "/assets/menatap.jpeg"}
              alt={candlesLit ? "Pink Birthday Cake" : "Menatap Foto Special"}
              onError={(e) => {
                // Fallback to alternative format if needed
                if (candlesLit) {
                  e.target.src = "/assets/cake.png";
                } else {
                  e.target.src = "/assets/menatap.jpeg";
                }
              }}
              className="w-56 h-56 sm:w-64 sm:h-64 object-cover rounded-2xl drop-shadow-2xl transition-all duration-500 group-hover:scale-105 border-4 border-pink-300 dark:border-pink-600 shadow-pink-300/40"
            />

            {/* Glowing Light overlay when lit or when revealed */}
            {candlesLit ? (
              <div className="absolute inset-0 bg-pink-400/15 rounded-2xl blur-xl pointer-events-none animate-pulse"></div>
            ) : (
              <div className="absolute inset-0 bg-rose-400/20 rounded-2xl blur-xl pointer-events-none animate-pulse"></div>
            )}
          </div>

          {/* Interactive Blow Button */}
          {candlesLit ? (
            <button
              onClick={handleBlowOut}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-white font-bold shadow-lg shadow-pink-400/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 text-sm sm:text-base"
            >
              <Flame className="w-5 h-5 text-white fill-pink-200 animate-bounce" />
              <span>Tiup Lilin Sekarang! 🌬️</span>
            </button>
          ) : (
            <button
              onClick={handleRelight}
              className="px-6 py-3 rounded-full bg-pink-200 dark:bg-pink-900 hover:bg-pink-300 dark:hover:bg-pink-800 text-pink-900 dark:text-pink-100 font-bold shadow-md transition-all hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
            >
              <RefreshCw className="w-4 h-4 text-pink-700 dark:text-pink-300" />
              <span>Nyalakan Lilin Lagi 🕯️</span>
            </button>
          )}

        </div>

        {/* Revealed Birthday Wish Card */}
        {wishRevealed && (
          <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-tr from-pink-200 via-rose-100 to-pink-200 dark:from-pink-900 dark:via-pink-800 dark:to-pink-900 text-pink-950 dark:text-pink-100 shadow-2xl border-2 border-pink-400 dark:border-pink-600 space-y-4 animate-float-slow">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/80 dark:bg-pink-950/80 text-pink-600 shadow-md">
              <Sparkles className="w-6 h-6 fill-pink-400" />
            </div>

            <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold">
              Harapan Terindah Untukmu ✨
            </h3>

            <p className="font-handwriting text-2xl sm:text-3xl font-bold leading-relaxed text-pink-900 dark:text-pink-100">
              "{customWish || `Semoga di usia yang baru ini, kamu senantiasa diberikan kesehatan, kebahagiaan tak terhingga, dan semua impian manismu menjadi kenyataan. Aku akan selalu ada mendukung setiap langkahmu Tuhan Yesus Memberkatimu selalu  ${partnerName || 'sayang'}.`}"
            </p>

            <div className="pt-2 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-800 dark:text-pink-300">
              <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
              <span>Dengan Seluruh Cintaku</span>
              <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
