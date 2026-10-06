import React from 'react';
import { Heart, Sparkles, Calendar, Star, Compass } from 'lucide-react';

export default function LoveTimeline({ partnerName }) {
  const milestones = [
    {
      icon: '✨',
      title: 'Awal pas nembak 10-05-23',
      date: 'Momen Berharga',
      description: 'Saat pertama kali mengenalmu dan menyadari betapa lucunya gemonya senyumanmu.'
    },
    {
      icon: '☕',
      title: 'Kencan Pertama yang Berkesan',
      date: 'Kenangan Manis',
      description: 'Makan di saliwa cuy.'
    },
    {
      icon: '🌻',
      title: 'Momen-Momen Latihan Bersamamu',
      date: 'Setiap Latihan',
      description: 'Setiap latihan basket dulu km lucu bgt '
    },
    {
      icon: '🎂',
      title: 'Ulang Tahun Hari Ini!',
      date: 'Hari Spesial',
      description: `Merayakan hari kelahiranmu dengan penuh rasa syukur dan cinta untuk ${partnerName || 'kamu'}.`
    }
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 bg-amber-200/40 dark:bg-amber-950/70 rounded-3xl border-2 border-amber-300/80 dark:border-amber-800/80 shadow-md relative">
      <div className="max-w-4xl mx-auto text-center space-y-12">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-300 dark:bg-amber-800 text-amber-950 dark:text-amber-100 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Compass className="w-4 h-4 text-amber-700 dark:text-amber-300" />
            <span>Perjalanan Cerita Kita</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-amber-950 dark:text-amber-100">
            Jejak Kenangan Indah Kita ✨💛
          </h2>
          <p className="text-amber-900 dark:text-amber-200 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Setiap detik yang kita lalui bersama membentuk cerita cinta yang manis dan penuh warna.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-2xl mx-auto text-left pl-6 sm:pl-0">
          {/* Vertical Line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-yellow-500 to-amber-600 dark:from-amber-600 dark:via-amber-500 dark:to-amber-700 -translate-x-1/2"></div>

          <div className="space-y-12">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-center ${isEven ? 'sm:flex-row-reverse' : ''
                    }`}
                >
                  {/* Timeline Dot Icon */}
                  <div className="absolute left-0 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 dark:from-amber-600 dark:to-yellow-500 text-amber-950 flex items-center justify-center font-bold text-xl shadow-xl z-10 border-4 border-amber-100 dark:border-amber-900">
                    {item.icon}
                  </div>

                  {/* Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-10 sm:text-right' : 'sm:pl-10'
                    }`}>
                    <div className="p-6 rounded-2xl bg-amber-100 dark:bg-amber-900/95 shadow-xl border-2 border-amber-300 dark:border-amber-700 space-y-2.5 hover:scale-[1.02] transition-transform">
                      <span className="inline-block px-3 py-1 rounded-full bg-amber-300 dark:bg-amber-800 text-amber-950 dark:text-amber-100 text-xs font-extrabold shadow-sm">
                        {item.date}
                      </span>
                      <h3 className="font-serif-heading text-xl font-bold text-amber-950 dark:text-amber-50">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
