import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Cake, Gift, Calendar, Sun, ArrowDown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function HeroSection({ partnerName, birthdayDate, onScrollToCake }) {
  const [daysTogether, setDaysTogether] = useState(0);

  useEffect(() => {
    // Calculate days between standard date or birthdate
    if (birthdayDate) {
      const birth = new Date(birthdayDate);
      const today = new Date();
      const diffTime = Math.abs(today - birth);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysTogether(diffDays);
    }
  }, [birthdayDate]);

  const triggerConfetti = () => {
    soundFX.playFanfare();
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#F472B6', '#FB7185', '#F43F5E', '#FBCFE8', '#FFFFFF']
    });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 px-4 bg-gradient-to-b from-pink-200 via-pink-100 to-pink-50 dark:from-pink-950 dark:via-pink-900/60 dark:to-pink-950 transition-colors">
      {/* Background Floating Decorative Pink Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-300/30 dark:bg-pink-500/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-rose-400/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating Animated Balloons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="balloon-item text-3xl sm:text-4xl"
            style={{
              left: `${15 + i * 15}%`,
              animationDelay: `${i * 2.2}s`,
              animationDuration: `${10 + i * 2}s`
            }}
          >
            {i % 3 === 0 ? '🎈' : i % 3 === 1 ? '🌸' : '💖'}
          </div>
        ))}
      </div>

      {/* Main Hero Card Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-200/90 dark:bg-pink-900/80 border border-pink-300 dark:border-pink-700 text-pink-900 dark:text-pink-200 font-semibold text-sm shadow-sm animate-bounce-soft">
          <Sparkles className="w-4 h-4 text-pink-600 dark:text-pink-300 fill-pink-500" />
          <span>Special Pink Birthday Celebration for My Love</span>
          <Sparkles className="w-4 h-4 text-pink-600 dark:text-pink-300 fill-pink-500" />
        </div>

        {/* Romantic Title Header */}
        <div className="space-y-4">
          <h1 className="font-serif-heading text-4xl sm:text-6xl md:text-7xl font-extrabold text-pink-950 dark:text-pink-100 tracking-tight leading-tight">
            Selamat Ulang Tahun, <br />
            <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 dark:from-pink-300 dark:via-rose-400 dark:to-pink-200 bg-clip-text text-transparent underline decoration-pink-300 dark:decoration-pink-600 underline-offset-8">
              {partnerName || 'Sayangku'}
            </span>{' '}
            🌸
          </h1>

          <p className="font-handwriting text-2xl sm:text-4xl text-pink-800 dark:text-pink-200 max-w-2xl mx-auto font-bold leading-relaxed">
            "Kamu adalah warna terindah yang selalu menghangatkan dan menceriakan setiap hariku."
          </p>
        </div>

        {/* Special Counter Card */}
        <div className="inline-flex flex-wrap justify-center items-center gap-4 p-4 rounded-2xl glass-pink dark:glass-dark-pink shadow-lg border border-pink-200/80 dark:border-pink-800/80">
          <div className="flex items-center gap-3 px-3 py-1">
            <Calendar className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            <div className="text-left">
              <span className="block text-xs uppercase font-bold tracking-wider text-pink-700 dark:text-pink-400">
                Spesial Hari Ini
              </span>
              <span className="font-serif-heading text-lg font-bold text-pink-950 dark:text-pink-100">
                Momen Kebahagiaan Mu ✨
              </span>
            </div>
          </div>
          {daysTogether > 0 && (
            <div className="h-8 w-[1px] bg-pink-300 dark:bg-pink-800 hidden sm:block"></div>
          )}
          {daysTogether > 0 && (
            <div className="flex items-center gap-3 px-3 py-1">
              <Heart className="w-6 h-6 text-pink-500 fill-pink-500 animate-pulse" />
              <div className="text-left">
                <span className="block text-xs uppercase font-bold tracking-wider text-pink-700 dark:text-pink-400">
                  Hari Spesial
                </span>
                <span className="font-serif-heading text-lg font-bold text-pink-950 dark:text-pink-100">
                  {daysTogether} Hari Penuh Kenangan
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Hero Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={triggerConfetti}
            className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold text-base shadow-xl shadow-pink-400/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-white group-hover:rotate-45 transition-transform" />
            <span>Sebarkan Confetti! 🎉</span>
          </button>

          <button
            onClick={onScrollToCake}
            className="px-7 py-3.5 rounded-full bg-pink-200/90 dark:bg-pink-900/80 hover:bg-pink-300 dark:hover:bg-pink-800 text-pink-900 dark:text-pink-100 font-bold text-base border border-pink-300 dark:border-pink-700 shadow-md transition-all hover:scale-105 flex items-center gap-2"
          >
            <Cake className="w-5 h-5 text-pink-600 dark:text-pink-400" />
            <span>Tiup Lilin Kuenya 🎂</span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-10 flex flex-col items-center gap-2 text-pink-700 dark:text-pink-400 animate-bounce">
          <span className="text-xs font-semibold tracking-widest uppercase">Gulir ke bawah untuk kejutan</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
