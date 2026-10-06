import React, { useState } from 'react';
import { Camera, Heart, Sparkles, X, Plus, Image as ImageIcon } from 'lucide-react';

export default function PhotoMemories({ customPhotos }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const defaultPhotos = [
    {
      id: 1,
      url: '/assets/fotok.jpeg',
      caption: 'Beyum balikan',
      date: 'Momen Manis',
      rotation: '-rotate-2'
    },
    {
      id: 2,
      url: '/assets/fotow.jpeg',
      caption: 'Ngopi di 180',
      date: 'Ngopiiii',
      rotation: 'rotate-3'
    },
    {
      id: 3,
      url: '/assets/fotog.jpeg',
      caption: 'Photobooth terniat kita',
      date: 'Hari Spesial',
      rotation: '-rotate-1'
    }
  ];

  const photos = customPhotos && customPhotos.length > 0 ? customPhotos : defaultPhotos;

  return (
    <section className="py-20 px-4 bg-amber-100/50 dark:bg-amber-950/40 relative">
      <div className="max-w-6xl mx-auto text-center space-y-12">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-200/90 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Galeri Kenangan Indah</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-amber-950 dark:text-amber-100">
            Galeri Momen Spesial Kita 📸💛
          </h2>
          <p className="text-amber-800 dark:text-amber-300 max-w-xl mx-auto text-sm sm:text-base">
            Setiap potret menyimpan tawa, kehangatan, dan ribuan cerita indah yang pernah kita lewati bersama.
          </p>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
          {photos.map((photo, idx) => (
            <div
              key={photo.id || idx}
              onClick={() => setSelectedPhoto(photo)}
              className={`group cursor-pointer p-4 rounded-xl bg-white dark:bg-amber-900 shadow-xl border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:scale-105 hover:z-20 ${photo.rotation || (idx % 2 === 0 ? 'rotate-2' : '-rotate-2')} relative`}
            >
              {/* Yellow Washi Tape Decoration on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-yellow-300/80 dark:bg-amber-500/80 backdrop-blur-sm shadow-sm border border-yellow-400/50 rotate-1 z-10 pointer-events-none"></div>

              {/* Photo Frame */}
              <div className="relative overflow-hidden rounded-lg aspect-square mb-4 bg-amber-100">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-amber-900/0 group-hover:bg-amber-900/20 transition-colors flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md fill-white" />
                </div>
              </div>

              {/* Polaroid Caption */}
              <div className="text-center space-y-1 py-1">
                <p className="font-handwriting text-2xl font-bold text-amber-950 dark:text-amber-100">
                  {photo.caption}
                </p>
                {photo.date && (
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider">
                    ✨ {photo.date}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn" onClick={() => setSelectedPhoto(null)}>
            <div
              className="relative max-w-2xl w-full p-6 rounded-3xl bg-amber-50 dark:bg-amber-950 shadow-2xl border border-amber-300 dark:border-amber-700 text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 hover:bg-amber-300 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-hidden rounded-2xl max-h-[60vh] bg-amber-100">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-2 py-2">
                <h3 className="font-handwriting text-3xl font-bold text-amber-950 dark:text-amber-100">
                  {selectedPhoto.caption}
                </h3>
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
                  {selectedPhoto.date || 'Kenangan Terindah'}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
