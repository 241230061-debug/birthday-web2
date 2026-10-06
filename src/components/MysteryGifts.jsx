import React, { useState } from 'react';
import { Gift, Sparkles, Heart, CheckCircle2, Ticket } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function MysteryGifts({ partnerName }) {
  const [openedGifts, setOpenedGifts] = useState({});

  const giftItems = [
    {
      id: 1,
      title: 'TAS RANSEL',
      description: 'Tas nya aku pilih kok dengan cinta',
      code: 'Semoga kamu suka ya',
      color: 'from-amber-400 to-yellow-300'
    },
    {
      id: 2,
      title: 'CARDIGAN',
      description: 'Buat penghangat kalo km ke ceting',
      code: 'Semoga warnanya coock dengan outfit harian mu',
      color: 'from-yellow-400 to-amber-500'
    },
    {
      id: 3,
      title: 'KIPAS TANGAN XIXI',
      description: 'pontianak panas bos',
      code: 'cluE nya brand J',
      color: 'from-amber-300 to-yellow-400'
    }
  ];

  const handleOpenGift = (id) => {
    soundFX.playFanfare();
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FBBF24', '#FACC15', '#F59E0B', '#10B981']
    });
    setOpenedGifts((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-20 px-4 bg-amber-50 dark:bg-amber-950/60 relative">
      <div className="max-w-5xl mx-auto text-center space-y-10">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-200/90 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Gift className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Kado & Voucher Spesial</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-amber-950 dark:text-amber-100">
            Buka Kado Rahasiamu! 🎁✨
          </h2>
          <p className="text-amber-800 dark:text-amber-300 max-w-xl mx-auto text-sm sm:text-base">
            Ada 3 kotak kado kuning misterius untukmu. Klik kotak di bawah untuk klaim vouchernya!
          </p>
        </div>

        {/* Gift Boxes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          {giftItems.map((gift) => {
            const isOpened = openedGifts[gift.id];

            return (
              <div
                key={gift.id}
                onClick={() => !isOpened && handleOpenGift(gift.id)}
                className={`group cursor-pointer p-6 rounded-3xl transition-all duration-500 shadow-xl border-2 flex flex-col items-center justify-between min-h-[300px] relative ${isOpened
                  ? 'bg-gradient-to-b from-amber-100 to-yellow-50 dark:from-amber-900 dark:to-amber-950 border-amber-400 dark:border-amber-600'
                  : 'bg-gradient-to-br from-amber-300 via-yellow-300 to-amber-400 dark:from-amber-800 dark:via-yellow-800 dark:to-amber-900 border-amber-400 dark:border-amber-500 hover:scale-105 hover:-translate-y-1'
                  }`}
              >
                {!isOpened ? (
                  /* Sealed Gift Visual */
                  <div className="flex flex-col items-center justify-center my-auto space-y-4">
                    {/* Ribbon Bow */}
                    <div className="w-20 h-20 rounded-2xl bg-amber-500 dark:bg-amber-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Gift className="w-10 h-10 text-amber-100 animate-bounce" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif-heading text-xl font-bold text-amber-950 dark:text-amber-100">
                        Kado Misteri #{gift.id}
                      </h3>
                      <span className="inline-block text-xs font-bold bg-amber-200/80 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 px-3 py-1 rounded-full uppercase tracking-wider">
                        Klik Untuk Buka 🎁
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Opened Voucher Card */
                  <div className="w-full flex flex-col items-center justify-between h-full space-y-4 animate-fadeIn">
                    <div className="w-12 h-12 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shadow-md">
                      <Ticket className="w-6 h-6" />
                    </div>

                    <div className="space-y-2 text-center">
                      <h3 className="font-serif-heading text-lg font-bold text-amber-950 dark:text-amber-100">
                        {gift.title}
                      </h3>
                      <p className="text-xs text-amber-800 dark:text-amber-300 font-medium leading-relaxed">
                        {gift.description}
                      </p>
                    </div>

                    {/* Voucher Coupon Code */}
                    <div className="w-full p-2 rounded-xl bg-amber-200/80 dark:bg-amber-800/80 border border-dashed border-amber-400 dark:border-amber-600 text-amber-900 dark:text-amber-100 text-xs font-mono font-bold flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Ucapan: {gift.code}</span>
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
