import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import EditModal from './components/EditModal';
import PinLockScreen from './components/PinLockScreen';
import Slide01Opening from './components/slides/Slide01Opening';
import Slide02Greeting from './components/slides/Slide02Greeting';
import Slide03Memories from './components/slides/Slide03Memories';
import Slide04Story from './components/slides/Slide04Story';
import Slide05ThingsILove from './components/slides/Slide05ThingsILove';
import Slide06LoveLetter from './components/slides/Slide06LoveLetter';
import Slide07Gift from './components/slides/Slide07Gift';
import Slide08FinalMessage from './components/slides/Slide08FinalMessage';
import { romanticAudio } from './utils/audioPlayer';
import { romanticSynth } from './utils/romanticMusic';
import { ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';
import { soundFX } from './utils/soundEffects';

export default function App() {
  const [isLocked, setIsLocked] = useState(() => {
    return sessionStorage.getItem('birthday_pin_unlocked') !== 'true';
  });
  const [currentSlide, setCurrentSlide] = useState(1);
  const [partnerName, setPartnerName] = useState('Sayangku');
  const [senderName, setSenderName] = useState('Pasanganmu');
  const [customWish, setCustomWish] = useState(
    'Semoga di usia yang baru ini, kamu senantiasa diberikan kesehatan, kebahagiaan tak terhingga, dan semua impian manismu menjadi kenyataan. Aku akan selalu ada mendukung setiap langkahmu.'
  );
  const [letterContent, setLetterContent] = useState('');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [audioUrl, setAudioUrl] = useState('/assets/The Beatles - Here, There and Everywhere.mp3');

  const handleUnlock = () => {
    setIsLocked(false);
    sessionStorage.setItem('birthday_pin_unlocked', 'true');
  };

  const handleLock = () => {
    setIsLocked(true);
    sessionStorage.removeItem('birthday_pin_unlocked');
  };

  // Handle ambient background music toggle for The Beatles - Here, There and Everywhere
  useEffect(() => {
    if (isPlayingMusic && !isLocked) {
      romanticAudio.play();
    } else {
      romanticAudio.pause();
    }
    return () => romanticAudio.pause();
  }, [isPlayingMusic, isLocked]);


  const slidesInfo = [
    { number: 1, name: 'Opening' },
    { number: 2, name: 'Greeting' },
    { number: 3, name: 'Our Memories' },
    { number: 4, name: 'Our Story' },
    { number: 5, name: 'Things I Love' },
    { number: 6, name: 'Love Letter' },
    { number: 7, name: 'Gift' },
    { number: 8, name: 'Final Message' }
  ];

  const goToSlide = (slideNum) => {
    soundFX.playPop();
    if (slideNum >= 1 && slideNum <= 8) {
      setCurrentSlide(slideNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const nextSlide = () => goToSlide(currentSlide + 1);
  const prevSlide = () => goToSlide(currentSlide - 1);

  return (
    <>
      {isLocked && <PinLockScreen onUnlock={handleUnlock} />}
      <div className={`min-h-screen font-sans-clean transition-colors duration-300 ${isDarkMode ? 'dark bg-pink-950 text-pink-100' : 'bg-pink-50 text-pink-950'}`}>
        <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden">
          
          {/* Top Header */}
          <Header 
            partnerName={partnerName}
            isPlayingMusic={isPlayingMusic}
            setIsPlayingMusic={setIsPlayingMusic}
            onOpenEditModal={() => setIsEditModalOpen(true)}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            onLock={handleLock}
          />


        {/* Slide Progress Navigation Bar */}
        <div className="bg-pink-200/60 dark:bg-pink-900/40 border-b border-pink-300/60 dark:border-pink-800 py-3 px-4 sticky top-[61px] z-40 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* Current Slide Badge */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-pink-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm">
                Slide 0{currentSlide} / 08
              </span>
              <span className="font-serif-heading text-sm font-bold text-pink-900 dark:text-pink-200">
                {slidesInfo[currentSlide - 1].name}
              </span>
            </div>

            {/* Quick Slide Navigation Dots / Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1">
              {slidesInfo.map((slide) => (
                <button
                  key={slide.number}
                  onClick={() => goToSlide(slide.number)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                    currentSlide === slide.number
                      ? 'bg-pink-500 text-white scale-105 shadow-sm'
                      : 'bg-pink-100 dark:bg-pink-950/80 text-pink-800 dark:text-pink-300 hover:bg-pink-300'
                  }`}
                  title={slide.name}
                >
                  {slide.number}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Main Slide Content Area */}
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-4 flex flex-col justify-center">
          {currentSlide === 1 && (
            <Slide01Opening partnerName={partnerName} onNext={nextSlide} setIsPlayingMusic={setIsPlayingMusic} />
          )}

          {currentSlide === 2 && (
            <Slide02Greeting partnerName={partnerName} customWish={customWish} onNext={nextSlide} />
          )}

          {currentSlide === 3 && (
            <Slide03Memories onNext={nextSlide} />
          )}

          {currentSlide === 4 && (
            <Slide04Story partnerName={partnerName} onNext={nextSlide} />
          )}

          {currentSlide === 5 && (
            <Slide05ThingsILove partnerName={partnerName} onNext={nextSlide} />
          )}

          {currentSlide === 6 && (
            <Slide06LoveLetter partnerName={partnerName} letterContent={letterContent} senderName={senderName} onNext={nextSlide} />
          )}

          {currentSlide === 7 && (
            <Slide07Gift partnerName={partnerName} onNext={nextSlide} />
          )}

          {currentSlide === 8 && (
            <Slide08FinalMessage partnerName={partnerName} senderName={senderName} onRestart={() => goToSlide(1)} />
          )}
        </main>

        {/* Bottom Slide Controller Footer */}
        <footer className="sticky bottom-0 z-40 bg-pink-100/90 dark:bg-pink-950/90 border-t border-pink-300/60 dark:border-pink-800 py-3 px-4 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            
            {/* Prev Button */}
            <button
              onClick={prevSlide}
              disabled={currentSlide === 1}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
                currentSlide === 1
                  ? 'opacity-40 cursor-not-allowed text-pink-700 dark:text-pink-500'
                  : 'bg-pink-200 dark:bg-pink-900 hover:bg-pink-300 text-pink-900 dark:text-pink-100 shadow-sm'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>

            {/* Slide Indicators Bar */}
            <div className="flex items-center gap-1 sm:gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <div
                  key={num}
                  onClick={() => goToSlide(num)}
                  className={`cursor-pointer transition-all rounded-full ${
                    currentSlide === num
                      ? 'w-6 sm:w-8 h-2.5 bg-pink-500'
                      : 'w-2.5 h-2.5 bg-pink-300 dark:bg-pink-800 hover:bg-pink-400'
                  }`}
                ></div>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              disabled={currentSlide === 8}
              className={`flex items-center gap-1.5 px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
                currentSlide === 8
                  ? 'opacity-40 cursor-not-allowed text-pink-700 dark:text-pink-500'
                  : 'bg-pink-500 hover:bg-pink-400 text-white shadow-md hover:scale-105'
              }`}
            >
              <span>Lanjut</span>
              <ChevronRight className="w-4 h-4" />
            </button>

          </div>
        </footer>

        {/* Customization Modal */}
        <EditModal 
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          partnerName={partnerName}
          setPartnerName={setPartnerName}
          senderName={senderName}
          setSenderName={setSenderName}
          customWish={customWish}
          setCustomWish={setCustomWish}
          letterContent={letterContent}
          setLetterContent={setLetterContent}
        />

      </div>
    </div>
    </>
  );
}