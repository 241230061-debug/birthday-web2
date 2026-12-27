import React from 'react';
import { Heart, Sparkles, Calendar, Star, Compass } from 'lucide-react';

export default function LoveTimeline({ partnerName }) {
  const milestones = [
    {
      icon: '✨',
      title: 'Awal ketemu bulan mei',
      date: 'Momen Berharga',
      description: 'Pada bulan itu aku pertama kalinya melihat dan bicara dengan seorang keripiktempeenak yang ternyata imut, lucu dan menggemaskan'
    },
    {
      icon: '☕',
      title: 'Kencan Pertama yang Josjis',
      date: 'Kenangan Manis',
      description: 'Ke Gereja bareng yang janjinya pagi jadinya malah sore salah siapa ya....'
    },
    {
      icon: '🌸',
      title: 'Momen-Momen menjelajahi jogja bersamamu',
      date: 'Setiap Waktu',
      description: ''
    },
    {
      icon: '🎂',
      title: 'Ulang Tahun Hari Ini!',
      date: 'Hari Spesial',
      description: `Hari ini adalah hari yang spesial karena pertama kalinya aku merayakan hari ulang tahun putri selebak yang menggemaskan.`
    }
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 bg-pink-200/40 dark:bg-pink-950/70 rounded-3xl border-2 border-pink-300/80 dark:border-pink-800/80 shadow-md relative">
      <div className="max-w-4xl mx-auto text-center space-y-12">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-300 dark:bg-pink-800 text-pink-950 dark:text-pink-100 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Compass className="w-4 h-4 text-pink-700 dark:text-pink-300" />
            <span>Perjalanan Cerita Kita</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-pink-950 dark:text-pink-100">
            Jejak Kenangan Indah Kita ✨💖
          </h2>
          <p className="text-pink-900 dark:text-pink-200 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Setiap detik yang kita lalui bersama membentuk cerita cinta yang manis dan penuh warna.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-2xl mx-auto text-left pl-6 sm:pl-0">
          {/* Vertical Line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-400 via-rose-400 to-pink-500 dark:from-pink-600 dark:via-pink-500 dark:to-pink-700 -translate-x-1/2"></div>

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
                  <div className="absolute left-0 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 dark:from-pink-600 dark:to-rose-500 text-white flex items-center justify-center font-bold text-xl shadow-xl z-10 border-4 border-pink-100 dark:border-pink-900">
                    {item.icon}
                  </div>

                  {/* Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-10 sm:text-right' : 'sm:pl-10'
                    }`}>
                    <div className="p-6 rounded-2xl bg-pink-100 dark:bg-pink-900/95 shadow-xl border-2 border-pink-300 dark:border-pink-700 space-y-2.5 hover:scale-[1.02] transition-transform">
                      <span className="inline-block px-3 py-1 rounded-full bg-pink-300 dark:bg-pink-800 text-pink-950 dark:text-pink-100 text-xs font-extrabold shadow-sm">
                        {item.date}
                      </span>
                      <h3 className="font-serif-heading text-xl font-bold text-pink-950 dark:text-pink-50">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-pink-900 dark:text-pink-200 leading-relaxed font-medium">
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
