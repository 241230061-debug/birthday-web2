import React, { useState, useEffect } from 'react';
import { Heart, Lock, Sparkles, Delete, HelpCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/soundEffects';

export default function PinLockScreen({ onUnlock }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const CORRECT_PIN = '040926';

  const handleKeyPress = (num) => {
    soundFX.playPop();
    if (error) {
      setError(false);
      setErrorMessage('');
    }
    if (pin.length < 6) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 6) {
        verifyPin(newPin);
      }
    }
  };

  const handleDelete = () => {
    soundFX.playPop();
    setError(false);
    setErrorMessage('');
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    soundFX.playPop();
    setError(false);
    setErrorMessage('');
    setPin('');
  };

  const verifyPin = (enteredPin) => {
    if (enteredPin === CORRECT_PIN) {
      setIsSuccess(true);
      soundFX.playFanfare();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#EC4899', '#F472B6', '#FB7185', '#F43F5E', '#FBCFE8', '#FFFFFF']
      });
      setTimeout(() => {
        onUnlock();
      }, 1000);
    } else {
      setError(true);
      setErrorMessage('Pin-nya salah nih sayang 🥺 Coba ingat-ingat lagi tanggal jadian kita ya!');
      soundFX.playPop();
      setTimeout(() => {
        setPin('');
      }, 700);
    }
  };

  // Physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isSuccess) return;
      if (e.key >= '0' && e.key <= '9') {
        handleKeyPress(e.key);
      } else if (e.key === 'Backspace') {
        handleDelete();
      } else if (e.key === 'Escape') {
        handleClear();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pin, isSuccess, error]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-pink-950/85 backdrop-blur-xl p-4 animate-fadeIn">
      {/* Ambient background decorative light glow & floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/25 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-rose-400/25 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className={`relative w-full max-w-md bg-pink-900/90 dark:bg-pink-950/95 border-2 ${error ? 'border-rose-500 animate-shake' : isSuccess ? 'border-emerald-400 scale-105' : 'border-pink-400/40'} rounded-3xl p-6 sm:p-8 shadow-2xl text-pink-100 backdrop-blur-md transition-all duration-300 flex flex-col items-center text-center`}>

        {/* Top Lock Badge Icon */}
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 ${isSuccess ? 'bg-emerald-500 text-white animate-bounce' : error ? 'bg-rose-500 text-white' : 'bg-gradient-to-tr from-pink-500 via-rose-400 to-pink-400 text-white pink-glow'}`}>
          {isSuccess ? (
            <CheckCircle2 className="w-10 h-10 animate-pulse" />
          ) : (
            <Lock className="w-9 h-9" />
          )}
        </div>

        {/* User requested Header Text */}
        <h2 className="font-serif-heading text-2xl sm:text-3xl font-extrabold text-pink-100 tracking-wide mb-2 flex items-center gap-2 justify-center">
          <span>masukin tanggal jadian kita</span>
          <Heart className="w-6 h-6 text-pink-300 fill-pink-400 animate-pulse inline-block" />
        </h2>

        <p className="text-pink-200/85 text-xs sm:text-sm font-sans mb-6">
          Ketik 6 digit PIN untuk membuka pesan ulang tahun manis ini 💕
        </p>

        {/* PIN Dots (6 slots) */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-6">
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isFilled = pin.length > index;
            return (
              <div
                key={index}
                className={`w-10 h-12 sm:w-12 sm:h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ${isSuccess
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 scale-105'
                  : error
                    ? 'border-rose-500 bg-rose-500/20 text-rose-300'
                    : isFilled
                      ? 'border-pink-300 bg-pink-400 text-white scale-105 shadow-md shadow-pink-400/30'
                      : 'border-pink-700/60 bg-pink-950/50 text-pink-400/30'
                  }`}
              >
                {isFilled ? (
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white animate-pop" />
                ) : (
                  <span className="text-sm font-semibold opacity-30">•</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Error notification banner */}
        {error && (
          <div className="mb-4 text-xs sm:text-sm text-rose-200 bg-rose-950/80 border border-rose-500/50 px-4 py-2 rounded-full flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Keypad Grid (1-9, Clear, 0, Delete) */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-xs mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleKeyPress(num.toString())}
              className="h-13 sm:h-15 rounded-2xl bg-pink-800/60 hover:bg-pink-500 hover:text-white active:scale-95 border border-pink-600/50 hover:border-pink-300 font-bold text-xl text-pink-100 transition-all duration-150 flex items-center justify-center shadow-sm"
            >
              {num}
            </button>
          ))}

          {/* Bottom row: Clear / 0 / Delete */}
          <button
            onClick={handleClear}
            className="h-13 sm:h-15 rounded-2xl bg-pink-950/50 hover:bg-rose-900/50 active:scale-95 border border-pink-800/40 text-xs font-semibold text-pink-200/80 hover:text-rose-100 transition-all flex items-center justify-center"
          >
            Clear
          </button>

          <button
            onClick={() => handleKeyPress('0')}
            className="h-13 sm:h-15 rounded-2xl bg-pink-800/60 hover:bg-pink-500 hover:text-white active:scale-95 border border-pink-600/50 hover:border-pink-300 font-bold text-xl text-pink-100 transition-all duration-150 flex items-center justify-center shadow-sm"
          >
            0
          </button>

          <button
            onClick={handleDelete}
            className="h-13 sm:h-15 rounded-2xl bg-pink-950/50 hover:bg-pink-800/60 active:scale-95 border border-pink-800/40 text-pink-300 hover:text-pink-100 transition-all flex items-center justify-center"
            title="Hapus Digit"
          >
            <Delete className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Hint toggle */}
        <div className="mt-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="text-xs text-pink-300/80 hover:text-pink-200 underline decoration-dotted underline-offset-4 flex items-center gap-1.5 mx-auto transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5 text-pink-400" />
            <span>{showHint ? 'Sembunyikan petunjuk' : 'Lupa tanggalnya? Lihat petunjuk 💡'}</span>
          </button>

          {showHint && (
            <div className="mt-2 text-xs text-pink-200 bg-pink-950/80 border border-pink-600/40 px-3 py-1.5 rounded-xl animate-fadeIn font-mono">
              Petunjuk: <span className="font-bold text-pink-300">4 September 2026</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
