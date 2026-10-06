import React, { useState } from 'react';
import { Mail, Heart, Sparkles, X, HeartHandshake, PenTool } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function EnvelopeLetter({ partnerName, letterContent, senderName }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleLetter = () => {
    soundFX.playPop();
    if (!isOpen) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FBBF24', '#FACC15', '#F59E0B', '#E11D48']
      });
    }
    setIsOpen(!isOpen);
  };

  const defaultLetter = `Untuk kamu, sinar matahariku yang tersayang... 🌻

Selamat ulang tahun ya! Di hari yang sangat istimewa ini, amek hanya ingin mengucapkan betapa bersyukurnya amek memiliki vapuy dalam hidup akuh. 

Setiap tawa, setiap momen sederhana, dan setiap cerita yang kita lewati bersama selalu terasa sangat berharga. vavuy adalah alasan di balik senyum nabil dan orang yang selalu berhasil menghangatkan hari quuu di saat apapun.

Semoga di usiamu yang baru ini, kamu semakin bahagia, selalu dikelilingi oleh hal-hal baik, dan meraih semua impian besar yang kamu cita-citakan. Janji ya, untuk selalu bahagia dan menjaga dirimu dengan baik?

Aku akan selalu ada di sini, menemani setiap langkah dan menjadi pendukung nomor satumu.

Sekali lagi, Happy Birthday Sayang! I love you so much. 💛✨`;

  return (
    <section className="py-20 px-4 bg-amber-50 dark:bg-amber-950/60 relative">
      <div className="max-w-4xl mx-auto text-center space-y-8">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-200/90 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Pesan Rahasia Dari Hati</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-amber-950 dark:text-amber-100">
            Surat Cinta Spesial Untuk Dudutku 💛
          </h2>
          <p className="text-amber-800 dark:text-amber-300 max-w-xl mx-auto text-sm sm:text-base">
            Klik amplop di bawah ini cepettttt!!!!!
          </p>
        </div>

        {/* Closed Envelope Graphic */}
        {!isOpen && (
          <div
            onClick={toggleLetter}
            className="group cursor-pointer mx-auto max-w-md p-8 rounded-3xl bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 dark:from-amber-900 dark:via-amber-800 dark:to-yellow-900 shadow-2xl border-2 border-amber-400/80 dark:border-amber-600 transition-all duration-300 hover:scale-105 hover:rotate-1 relative flex flex-col items-center justify-center space-y-4"
          >
            {/* Stamp Ribbon */}
            <div className="absolute top-4 right-4 bg-amber-100 dark:bg-amber-950 px-3 py-1 rounded-md border border-amber-400 text-xs font-bold text-amber-800 dark:text-amber-200 shadow-sm flex items-center gap-1">
              <span>ISTIMEWAAAAA</span>
            </div>

            {/* Envelope Icon / Wax Seal */}
            <div className="w-20 h-20 rounded-full bg-amber-500 dark:bg-amber-700 flex items-center justify-center text-amber-950 shadow-inner border-4 border-amber-300 dark:border-amber-600 group-hover:scale-110 transition-transform">
              <Mail className="w-10 h-10 text-amber-100 animate-pulse" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif-heading text-xl font-bold text-amber-950 dark:text-amber-100">
                Untuk: {partnerName || 'Sayangku'}
              </h3>
              <p className="text-xs font-bold text-amber-800 dark:text-amber-300 tracking-widest uppercase">
                [Pencet aku cepetttt]
              </p>
            </div>
          </div>
        )}

        {/* Opened Letter Content Modal / Expanded Paper */}
        {isOpen && (
          <div className="relative mx-auto max-w-2xl p-8 sm:p-12 rounded-3xl bg-amber-50/95 dark:bg-amber-900/90 shadow-2xl border-2 border-amber-300 dark:border-amber-700 text-left space-y-6 transition-all duration-500 animate-float-slow">

            {/* Top Close Button */}
            <button
              onClick={toggleLetter}
              className="absolute top-4 right-4 p-2 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 hover:bg-amber-300 transition-colors"
              title="Tutup Surat"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Decorative Top Header */}
            <div className="flex items-center justify-between border-b border-amber-200 dark:border-amber-800 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400" />
                <span className="font-serif-heading text-lg font-bold text-amber-900 dark:text-amber-100">
                  Surat Ulang Tahun
                </span>
              </div>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                Spesial Hari Ini ✨
              </span>
            </div>

            {/* Letter Body Text */}
            <div className="whitespace-pre-line font-handwriting text-2xl sm:text-3xl text-amber-950 dark:text-amber-100 leading-relaxed font-semibold">
              {letterContent || defaultLetter}
            </div>

            {/* Signature */}
            <div className="pt-6 border-t border-amber-200 dark:border-amber-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-rose-500" />
                <span className="font-serif-heading font-bold text-amber-900 dark:text-amber-100 text-sm">
                  Tertanda dari hatiku,
                </span>
              </div>
              <span className="font-handwriting text-2xl font-bold text-amber-800 dark:text-amber-200">
                {senderName || 'Pasanganmu'} ❤️
              </span>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
