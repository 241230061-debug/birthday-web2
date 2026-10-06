import React from 'react';
import { Sparkles, Heart, Music, VolumeX, Settings, Sun, Moon, Lock } from 'lucide-react';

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
    <header className="sticky top-0 z-50 backdrop-blur-md bg-amber-100/80 dark:bg-amber-950/80 border-b border-amber-200/60 dark:border-amber-900/50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-amber-900 shadow-md animate-pulse">
            <Sun className="w-6 h-6 fill-amber-500 stroke-amber-900" />
          </div>
          <div>
            <h1 className="font-serif-heading text-lg font-bold text-amber-900 dark:text-amber-100 leading-tight flex items-center gap-1.5">
              HBD {partnerName || 'Sayang'}
              <Heart className="w-4 h-4 fill-amber-500 text-amber-500 inline" />
            </h1>
            <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
              Sunshine Birthday Special ✨
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Lock Screen Button */}
          {onLock && (
            <button
              onClick={onLock}
              className="p-2 rounded-full bg-amber-200/80 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 hover:bg-amber-300 dark:hover:bg-amber-800 transition-colors"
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
                ? 'bg-amber-400 text-amber-950 shadow-amber-300/50 animate-bounce-soft'
                : 'bg-amber-200/80 dark:bg-amber-900/80 text-amber-800 dark:text-amber-200 hover:bg-amber-300'
            }`}
            title={isPlayingMusic ? 'Matikan Musik' : 'Putar Lagu: keepyoursafe - Yahya 🎵'}
          >
            {isPlayingMusic ? (
              <>
                <Music className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span className="hidden sm:inline">keepyoursafe - Yahya 🎵</span>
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
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-400 hover:bg-yellow-300 text-amber-950 font-semibold text-xs shadow-md transition-all hover:scale-105 active:scale-95"
            title="Ubah Nama & Ucapan"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden md:inline">Edit Pesan</span>
          </button>

          {/* Dark / Light Warm Theme Switcher */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-amber-200/80 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 hover:bg-amber-300 dark:hover:bg-amber-800 transition-colors"
            title="Ganti Tema"
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5 text-amber-800" />}
          </button>
        </div>
      </div>
    </header>
  );
}
