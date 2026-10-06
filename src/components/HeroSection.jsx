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
      colors: ['#FBBF24', '#FACC15', '#F59E0B', '#F43F5E', '#FFFFFF']
    });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 px-4 bg-gradient-to-b from-amber-200 via-amber-100 to-amber-50 dark:from-amber-950 dark:via-amber-900/60 dark:to-amber-950 transition-colors">
      {/* Background Floating Decorative Sun Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-yellow-300/30 dark:bg-yellow-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>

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
            {i % 3 === 0 ? '🎈' : i % 3 === 1 ? '🌻' : '💛'}
          </div>
        ))}
      </div>

      {/* Main Hero Card Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-200/90 dark:bg-amber-900/80 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 font-semibold text-sm shadow-sm animate-bounce-soft">
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-300 fill-amber-500" />
          <span>Special Birthday Celebration for My Sunshine</span>
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-300 fill-amber-500" />
        </div>

        {/* Romantic Title Header */}
        <div className="space-y-4">
          <h1 className="font-serif-heading text-4xl sm:text-6xl md:text-7xl font-extrabold text-amber-950 dark:text-amber-100 tracking-tight leading-tight">
            Selamat Ulang Tahun, <br />
            <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 dark:from-yellow-300 dark:via-amber-400 dark:to-yellow-200 bg-clip-text text-transparent underline decoration-amber-300 dark:decoration-amber-600 underline-offset-8">
              {partnerName || 'Sayangku'}
            </span>{' '}
            🌻
          </h1>

          <p className="font-handwriting text-2xl sm:text-4xl text-amber-800 dark:text-amber-200 max-w-2xl mx-auto font-bold leading-relaxed">
            "Kamu adalah kilau matahari yang selalu menerangi dan menceriakan setiap hariku."
          </p>
        </div>

        {/* Special Counter Card */}
        <div className="inline-flex flex-wrap justify-center items-center gap-4 p-4 rounded-2xl glass-amber dark:glass-dark-amber shadow-lg border border-amber-200/80 dark:border-amber-800/80">
          <div className="flex items-center gap-3 px-3 py-1">
            <Calendar className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <div className="text-left">
              <span className="block text-xs uppercase font-bold tracking-wider text-amber-700 dark:text-amber-400">
                Spesial Hari Ini
              </span>
              <span className="font-serif-heading text-lg font-bold text-amber-950 dark:text-amber-100">
                Momen Kebahagiaan Mu ✨
              </span>
            </div>
          </div>
          {daysTogether > 0 && (
            <div className="h-8 w-[1px] bg-amber-300 dark:bg-amber-800 hidden sm:block"></div>
          )}
          {daysTogether > 0 && (
            <div className="flex items-center gap-3 px-3 py-1">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" />
              <div className="text-left">
                <span className="block text-xs uppercase font-bold tracking-wider text-amber-700 dark:text-amber-400">
                  Hari Spesial
                </span>
                <span className="font-serif-heading text-lg font-bold text-amber-950 dark:text-amber-100">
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
            className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-amber-950 font-bold text-base shadow-xl shadow-amber-400/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-950 group-hover:rotate-45 transition-transform" />
            <span>Sebarkan Confetti! 🎉</span>
          </button>

          <button
            onClick={onScrollToCake}
            className="px-7 py-3.5 rounded-full bg-amber-200/90 dark:bg-amber-900/80 hover:bg-amber-300 dark:hover:bg-amber-800 text-amber-900 dark:text-amber-100 font-bold text-base border border-amber-300 dark:border-amber-700 shadow-md transition-all hover:scale-105 flex items-center gap-2"
          >
            <Cake className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <span>Tiup Lilin Kuenya 🎂</span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-10 flex flex-col items-center gap-2 text-amber-700 dark:text-amber-400 animate-bounce">
          <span className="text-xs font-semibold tracking-widest uppercase">Gulir ke bawah untuk kejutan</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
