import React from 'react';
import { Heart, Music, VolumeX, Settings, Sun, Moon, Lock } from 'lucide-react';

export default function Header({ 
  partnerName, 
  isPlayingMusic, 
  setIsPlayingMusic, 
  onOpenEditModal,
  isDarkMode,
  setIsDarkMode,
  onLock 
}) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-pink-100/85 dark:bg-pink-950/85 border-b border-pink-200/70 dark:border-pink-900/60 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white shadow-md animate-pulse">
            <Heart className="w-5 h-5 fill-white stroke-white" />
          </div>
          <div>
            <h1 className="font-serif-heading text-lg font-bold text-pink-950 dark:text-pink-100 leading-tight flex items-center gap-1.5">
              HBD {partnerName || 'Sayang'}
              <Heart className="w-4 h-4 fill-pink-500 text-pink-500 inline" />
            </h1>
            <p className="text-xs text-pink-700 dark:text-pink-300 font-medium">
              Sweet Pink Birthday Special ✨
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Lock Screen Button */}
          {onLock && (
            <button
              onClick={onLock}
              className="p-2 rounded-full bg-pink-200/80 dark:bg-pink-900/80 text-pink-900 dark:text-pink-200 hover:bg-pink-300 dark:hover:bg-pink-800 transition-colors"
              title="Kunci Web Kembali (Tampilkan Layar PIN)"
            >
              <Lock className="w-4 h-4" />
            </button>
          )}

          {/* Music Toggle */}
          <button
            onClick={() => setIsPlayingMusic(!isPlayingMusic)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 shadow-sm ${
              isPlayingMusic
                ? 'bg-pink-500 text-white shadow-pink-300/50 animate-bounce-soft'
                : 'bg-pink-200/80 dark:bg-pink-900/80 text-pink-800 dark:text-pink-200 hover:bg-pink-300'
            }`}
            title={isPlayingMusic ? 'Matikan Musik' : 'Putar Lagu: The Beatles - Here, There and Everywhere 🎵'}
          >
            {isPlayingMusic ? (
              <>
                <Music className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span className="hidden sm:inline">The Beatles - Here, There and Everywhere 🎵</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span className="hidden sm:inline">Putar Lagu 🎵</span>
              </>
            )}
          </button>

          {/* Edit Custom Info Button */}
          <button
            onClick={onOpenEditModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-white font-semibold text-xs shadow-md transition-all hover:scale-105 active:scale-95"
            title="Ubah Nama & Ucapan"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden md:inline">Edit Pesan</span>
          </button>

          {/* Dark / Light Pink Theme Switcher */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-pink-200/80 dark:bg-pink-900/80 text-pink-900 dark:text-pink-200 hover:bg-pink-300 dark:hover:bg-pink-800 transition-colors"
            title="Ganti Tema"
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-pink-300" /> : <Moon className="w-4.5 h-4.5 text-pink-800" />}
          </button>
        </div>
      </div>
    </header>
  );
}
