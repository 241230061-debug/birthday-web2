import React, { useState } from 'react';
import { Camera, Heart, X } from 'lucide-react';

export default function PhotoMemories({ customPhotos }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const defaultPhotos = [
    {
      id: 1,
      url: '/assets/foto1.jpg',
      caption: 'Photobooth Gemas Kita',
      date: 'Momen Manis',
      rotation: '-rotate-2',
      objectPosition: 'object-center'
    },
    {
      id: 2,
      url: '/assets/foto2.jpg',
      caption: 'Duo Kacamata Kece 😎',
      date: 'Photobooth Time',
      rotation: 'rotate-2',
      objectPosition: 'object-center'
    },
    {
      id: 3,
      url: '/assets/foto3.jpg',
      caption: 'Photobooth Retro Terseru',
      date: 'Kenangan Manis',
      rotation: '-rotate-1',
      objectPosition: 'object-[50%_70%]'
    },
    {
      id: 4,
      url: '/assets/foto4.jpg',
      caption: 'Selfie Gemoy Bareng Kamu ✌️',
      date: 'Hari Spesial',
      rotation: 'rotate-2',
      objectPosition: 'object-center'
    },
    {
      id: 5,
      url: '/assets/foto5.jpg',
      caption: 'Couple Maroon Favorit 💕',
      date: 'Momen Berdua',
      rotation: '-rotate-2',
      objectPosition: 'object-[50%_40%]'
    }
  ];

  const photos = customPhotos && customPhotos.length > 0 ? customPhotos : defaultPhotos;

  return (
    <section className="py-20 px-4 bg-pink-100/60 dark:bg-pink-950/40 relative rounded-3xl">
      <div className="max-w-6xl mx-auto text-center space-y-12">

        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-200/90 dark:bg-pink-900/80 text-pink-900 dark:text-pink-200 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-4 h-4 text-pink-600 dark:text-pink-400" />
            <span>Galeri Kenangan Indah</span>
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-bold text-pink-950 dark:text-pink-100">
            Galeri Momen Spesial Kita 📸💖
          </h2>
          <p className="text-pink-800 dark:text-pink-300 max-w-xl mx-auto text-sm sm:text-base">
            Setiap potret menyimpan tawa, kehangatan, dan ribuan cerita indah yang pernah kita lewati bersama.
          </p>
        </div>

        {/* Polaroid Grid */}
        <div className="flex flex-wrap justify-center gap-8 px-4">
          {photos.map((photo, idx) => (
            <div
              key={photo.id || idx}
              onClick={() => setSelectedPhoto(photo)}
              className={`group cursor-pointer w-full sm:w-[calc(50%-1rem)] md:w-[calc(33.333%-1.5rem)] max-w-xs p-4 rounded-xl bg-white dark:bg-pink-900 shadow-xl border border-pink-200 dark:border-pink-800 transition-all duration-300 hover:scale-105 hover:z-20 ${photo.rotation || (idx % 2 === 0 ? 'rotate-2' : '-rotate-2')} relative`}
            >
              {/* Pink Washi Tape Decoration on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-pink-300/85 dark:bg-pink-500/80 backdrop-blur-sm shadow-sm border border-pink-400/50 rotate-1 z-10 pointer-events-none"></div>

              {/* Photo Frame */}
              <div className="relative overflow-hidden rounded-lg aspect-square mb-4 bg-pink-100">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-pink-900/0 group-hover:bg-pink-900/20 transition-colors flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md fill-white" />
                </div>
              </div>

              {/* Polaroid Caption */}
              <div className="text-center space-y-1 py-1">
                <p className="font-handwriting text-2xl font-bold text-pink-950 dark:text-pink-100">
                  {photo.caption}
                </p>
                {photo.date && (
                  <span className="text-xs font-semibold text-pink-600 dark:text-pink-300 tracking-wider">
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
              className="relative max-w-2xl w-full p-6 rounded-3xl bg-pink-50 dark:bg-pink-950 shadow-2xl border border-pink-300 dark:border-pink-700 text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-200 dark:bg-pink-800 text-pink-900 dark:text-pink-100 hover:bg-pink-300 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-hidden rounded-2xl max-h-[60vh] bg-pink-100 flex items-center justify-center">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>

              <div className="space-y-2 py-2">
                <h3 className="font-handwriting text-3xl font-bold text-pink-950 dark:text-pink-100">
                  {selectedPhoto.caption}
                </h3>
                <p className="text-xs font-bold text-pink-700 dark:text-pink-300 uppercase tracking-widest">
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
