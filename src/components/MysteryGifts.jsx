import React, { useState } from 'react';
import { Gift, Sparkles, Heart, CheckCircle2, Ticket } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function MysteryGifts({ partnerName }) {
  const [openedGifts, setOpenedGifts] = useState({});

  const giftItems = [
    {
      id: 1,
      title: 'COMING SOON! 🎁✨',
      description: 'Sabar ya sayang, kado spesial ini lagi disiapin khusus buat kamu! Ditunggu di Jogja ya!! dijamin bikin penasaraan 💖',
      code: 'SOON — Stay Excited!! 😍',
      color: 'from-pink-400 to-rose-300'
    }
  ];

  const handleOpenGift = (id) => {
    soundFX.playFanfare();
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#F472B6', '#FB7185', '#FBCFE8', '#10B981']
    });
    setOpenedGifts((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-20 px-4 bg-pink-50 dark:bg-pink-950/60 relative rounded-3xl">
      <div className="max-w-5xl mx-auto text-center space-y-10">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-200/90 dark:bg-pink-900/80 text-pink-900 dark:text-pink-200 text-xs font-bold uppercase tracking-wider">
            <Gift className="w-4 h-4 text-pink-600 dark:text-pink-400" />
            <span>Kado & Voucher Spesial</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-pink-950 dark:text-pink-100">
            Buka Kado Rahasiamu! 🎁✨
          </h2>
          <p className="text-pink-800 dark:text-pink-300 max-w-xl mx-auto text-sm sm:text-base">
            Ada 1 kotak kado pink misterius spesial untukmu. Klik kotak di bawah untuk intip kejutannya!
          </p>
        </div>

        {/* Gift Box Centered */}
        <div className="flex justify-center px-4">
          {giftItems.map((gift) => {
            const isOpened = openedGifts[gift.id];

            return (
              <div
                key={gift.id}
                onClick={() => !isOpened && handleOpenGift(gift.id)}
                className={`group cursor-pointer w-full max-w-md p-8 rounded-3xl transition-all duration-500 shadow-xl border-2 flex flex-col items-center justify-between min-h-[320px] relative ${isOpened
                  ? 'bg-gradient-to-b from-pink-100 to-rose-50 dark:from-pink-900 dark:to-pink-950 border-pink-400 dark:border-pink-600'
                  : 'bg-gradient-to-br from-pink-300 via-rose-200 to-pink-400 dark:from-pink-800 dark:via-rose-800 dark:to-pink-900 border-pink-400 dark:border-pink-500 hover:scale-105 hover:-translate-y-1'
                  }`}
              >
                {!isOpened ? (
                  /* Sealed Gift Visual */
                  <div className="flex flex-col items-center justify-center my-auto space-y-4">
                    {/* Ribbon Bow */}
                    <div className="w-20 h-20 rounded-2xl bg-pink-500 dark:bg-pink-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Gift className="w-10 h-10 text-pink-100 animate-bounce" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif-heading text-xl font-bold text-pink-950 dark:text-pink-100">
                        Kado Misteri Spesial
                      </h3>
                      <span className="inline-block text-xs font-bold bg-pink-100/90 dark:bg-pink-950/80 text-pink-900 dark:text-pink-200 px-3 py-1 rounded-full uppercase tracking-wider">
                        Klik Untuk Buka 🎁
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Opened Voucher Card */
                  <div className="w-full flex flex-col items-center justify-between h-full space-y-4 animate-fadeIn">
                    <div className="w-12 h-12 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-md">
                      <Ticket className="w-6 h-6" />
                    </div>

                    <div className="space-y-2 text-center">
                      <h3 className="font-serif-heading text-lg font-bold text-pink-950 dark:text-pink-100">
                        {gift.title}
                      </h3>
                      <p className="text-xs text-pink-800 dark:text-pink-300 font-medium leading-relaxed">
                        {gift.description}
                      </p>
                    </div>

                    {/* Voucher Coupon Code */}
                    <div className="w-full p-2 rounded-xl bg-pink-200/80 dark:bg-pink-800/80 border border-dashed border-pink-400 dark:border-pink-600 text-pink-900 dark:text-pink-100 text-xs font-mono font-bold flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>{gift.code}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
