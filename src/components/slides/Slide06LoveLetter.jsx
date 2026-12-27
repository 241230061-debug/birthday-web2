import React from 'react';
import EnvelopeLetter from '../EnvelopeLetter';
import { ArrowRight } from 'lucide-react';

export default function Slide06LoveLetter({ partnerName, letterContent, senderName, onNext }) {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-between py-6 animate-fadeIn space-y-6">
      <div className="w-full">
        <EnvelopeLetter partnerName={partnerName} letterContent={letterContent} senderName={senderName} />
      </div>

      <div className="pt-4 flex justify-center">
        <button
          onClick={onNext}
          className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 text-white font-bold text-base shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
        >
          <span>Lanjut ke Kadomu 🎁</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
