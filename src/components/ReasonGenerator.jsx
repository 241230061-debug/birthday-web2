import React, { useState } from 'react';
import { Heart, Sparkles, RefreshCw, Quote } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function ReasonGenerator({ partnerName }) {
  const displayName = partnerName && partnerName !== 'Sayangku' ? partnerName : 'Icut';

  const reasons = [
    `Pertemuan kita di himpunan Atma Jaya ternyata jadi awal cerita terbaik dalam hidupku ✨💖`,
    `Jogja selalu terasa jauh lebih hangat dan istimewa setiap kali ada kamu, ${displayName} 🌸`,
    `Senyum dan tawa manismu selalu sukses bikin capek kuliah dan rapat himpunan langsung hilang 😊🎉`,
    `Kamu selalu sabar, perhatian, dan jadi tempat pulang paling nyaman di tengah sibuknya Jogja 💕`,
    `Dengan adanya kamu di sisiku, kuliah di Jogja rasanya jauh lebih semangat dan penuh warna 💖`,
    `Dari sekadar ketemu di himpunan Atma Jaya, sekarang malah jadi orang yang paling aku sayang 🥺❤️`,
    `Setiap momen sederhana bareng kamu—dari makan bareng sampai keliling Jogja—selalu bikin kangen ✨🌸`,
    `Terima kasih sudah hadir dan selalu ada buat aku, ${displayName}. Tetap bahagia terus ya! 💖🎂`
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
      colors: ['#EC4899', '#F472B6', '#FB7185', '#FBCFE8']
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
    <section className="py-20 px-4 bg-pink-50 dark:bg-pink-950/60 relative rounded-3xl">
      <div className="max-w-3xl mx-auto text-center space-y-8">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-200/90 dark:bg-pink-900/80 text-pink-900 dark:text-pink-200 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4 text-pink-600 dark:text-pink-400 fill-pink-500" />
            <span>Alasan Kamu Begitu Spesial</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-pink-950 dark:text-pink-100">
            Kenapa Aku Begitu Sayang Kamu? 🌸
          </h2>
          <p className="text-pink-800 dark:text-pink-300 max-w-xl mx-auto text-sm sm:text-base">
            Ada ribuan alasan, tapi ini beberapa di antaranya! Klik tombol untuk melihat alasan manis berikutnya.
          </p>
        </div>

        {/* Reason Display Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-pink-200 via-rose-100 to-pink-200 dark:from-pink-900 dark:via-pink-800 dark:to-pink-900 shadow-2xl border-2 border-pink-300 dark:border-pink-700 relative flex flex-col items-center justify-center space-y-6">
          <Quote className="w-12 h-12 text-pink-500/40 dark:text-pink-400/30" />

          <p className={`font-handwriting text-2xl sm:text-4xl text-pink-950 dark:text-pink-100 font-bold leading-relaxed transition-all duration-300 ${animating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}>
            "{reasons[currentIndex]}"
          </p>

          <button
            onClick={getRandomReason}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-white font-bold shadow-lg shadow-pink-400/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 text-sm sm:text-base"
          >
            <RefreshCw className={`w-4 h-4 text-white ${animating ? 'animate-spin' : ''}`} />
            <span>Alasan Berikutnya ✨</span>
          </button>
        </div>

      </div>
    </section>
  );
}
