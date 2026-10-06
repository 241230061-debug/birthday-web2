import React, { useState } from 'react';
import { X, Save, Settings, Heart, Image as ImageIcon } from 'lucide-react';
import { soundFX } from '../utils/soundEffects';

export default function EditModal({ 
  isOpen, 
  onClose, 
  partnerName, 
  setPartnerName,
  senderName,
  setSenderName,
  customWish,
  setCustomWish,
  letterContent,
  setLetterContent,
  customPhotos,
  setCustomPhotos
}) {
  if (!isOpen) return null;

  const [tempName, setTempName] = useState(partnerName);
  const [tempSender, setTempSender] = useState(senderName);
  const [tempWish, setTempWish] = useState(customWish);
  const [tempLetter, setTempLetter] = useState(letterContent);

  const handleSave = (e) => {
    e.preventDefault();
    soundFX.playFanfare();
    setPartnerName(tempName);
    setSenderName(tempSender);
    setCustomWish(tempWish);
    setLetterContent(tempLetter);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-amber-50 dark:bg-amber-950 shadow-2xl border-2 border-amber-300 dark:border-amber-700 text-left space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-200 dark:border-amber-800 pb-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h3 className="font-serif-heading text-xl font-bold text-amber-950 dark:text-amber-100">
              Personalisasi Web Ulang Tahun 💛
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 hover:bg-amber-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSave} className="space-y-4">
          
          {/* Partner Name Input */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider">
              Nama Pacar / Panggilan Sayang:
            </label>
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Contoh: Sayang, Nabila, Dinda..."
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-amber-900 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 font-semibold focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          {/* Sender Name Input */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider">
              Namamu (Pengirim):
            </label>
            <input
              type="text"
              value={tempSender}
              onChange={(e) => setTempSender(e.target.value)}
              placeholder="Contoh: Pasanganmu / Namamu"
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-amber-900 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 font-semibold focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          {/* Birthday Wish Input */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider">
              Ucapan Saat Tiup Lilin:
            </label>
            <textarea
              rows="3"
              value={tempWish}
              onChange={(e) => setTempWish(e.target.value)}
              placeholder="Tuliskan doa dan harapan singkat untuknya..."
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-amber-900 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
            ></textarea>
          </div>

          {/* Love Letter Content */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider">
              Isi Surat Cinta Spesial:
            </label>
            <textarea
              rows="5"
              value={tempLetter}
              onChange={(e) => setTempLetter(e.target.value)}
              placeholder="Tulis surat cintamu yang panjang dan romantis..."
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-amber-900 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
            ></textarea>
          </div>

          {/* Music Track Note */}
          <div className="p-3 rounded-xl bg-amber-200/60 dark:bg-amber-900/60 border border-amber-300 dark:border-amber-700 text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <span className="font-bold block">🎵 Lagu Latar: Yahya - Keepyoursafe</span>
            <p className="text-[11px] leading-relaxed opacity-90">
              Simpan file MP3 lagu di folder <code>public/assets/keepyoursafe.mp3</code> untuk memutar audio asli di browser!
            </p>
          </div>

          {/* Save Button */}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100 font-bold text-sm hover:bg-amber-300 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-amber-950 font-bold text-sm shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan ✨</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
