import React, { useState, useRef } from 'react';
import { PartyPopper } from 'lucide-react';
import { ConfettiCanvas, ConfettiHandle } from './components/ConfettiCanvas';
import { FloatingBalloons, FloatingBalloonsHandle } from './components/FloatingBalloons';
import { AmbientBackground } from './components/AmbientBackground';
import { MusicController } from './components/MusicController';
import { OpeningGate } from './components/OpeningGate';
import { HeroSection } from './components/HeroSection';
import { PhotoGallery } from './components/PhotoGallery';
import { MemoryCards } from './components/MemoryCards';
import { CuteBirthdayExtras } from './components/CuteBirthdayExtras';
import { BirthdayLetter } from './components/BirthdayLetter';
import { InteractiveCake } from './components/InteractiveCake';
import { SurpriseGift } from './components/SurpriseGift';
import { AiMemoryCompliments } from './components/AiMemoryCompliments';
import { FinalCelebration } from './components/FinalCelebration';
import { sound } from './utils/audio';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [showMagicBanner, setShowMagicBanner] = useState(false);
  const confettiRef = useRef<ConfettiHandle | null>(null);
  const balloonsRef = useRef<FloatingBalloonsHandle | null>(null);

  const handleBurstConfetti = (x?: number, y?: number) => {
    confettiRef.current?.burst(x, y);
  };

  const handleLaunchBalloons = () => {
    balloonsRef.current?.launchShower();
  };

  const handleUnlock = () => {
    setIsUnlocked(true);
    setShowMagicBanner(true);
    sound.playSparkle();
    // Second celebratory burst of confetti + bottom-up balloons & magical hearts right as world appears
    setTimeout(() => {
      confettiRef.current?.burst(window.innerWidth / 2, window.innerHeight * 0.35);
      balloonsRef.current?.launchShower();
    }, 180);
    setTimeout(() => {
      setShowMagicBanner(false);
    }, 4000);
  };

  const handleToggleMusic = () => {
    const newState = sound.toggleMelody();
    setIsPlayingMusic(newState);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsUnlocked(false);
    }, 600);
  };

  return (
    <AmbientBackground>
      {/* Interactive Confetti & Particles Canvas */}
      <ConfettiCanvas ref={confettiRef} />

      {/* Interactive Floating Poppable Birthday Balloons */}
      <FloatingBalloons ref={balloonsRef} onBurstConfetti={handleBurstConfetti} />

      {/* Floating Quick Balloon Shower Trigger (Top-Left, matches MusicController) */}
      <div className="fixed top-4 left-4 z-40">
        <button
          type="button"
          onClick={(e) => {
            sound.playSparkle();
            const rect = e.currentTarget.getBoundingClientRect();
            handleBurstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
            handleLaunchBalloons();
          }}
          aria-label="Release birthday balloons"
          className="liquid-pill min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-full cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 shadow-md shadow-rose-900/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-rose-50 text-rose-500">
            <PartyPopper className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-medium tracking-tight text-rose-950/80 whitespace-nowrap">
            Balloons
          </span>
        </button>
      </div>

      {/* Floating Ambient Music Controller */}
      <MusicController isPlaying={isPlayingMusic} onToggle={handleToggleMusic} />

      {/* Magical Liquid-Glass Birthday Celebration Toast on Unlock */}
      {showMagicBanner && (
        <div
          className="fixed top-20 left-1/2 z-50 pointer-events-none animate-magic-banner"
          aria-live="polite"
        >
          <div className="liquid-glass liquid-sheen overflow-hidden px-5 py-2.5 rounded-full border border-white/90 shadow-xl shadow-rose-500/20 flex items-center gap-2 whitespace-nowrap">
            <span className="text-sm sm:text-base font-serif font-bold text-rose-950">
              Happy Birthday Vaishuuuu! 🎂💗✨
            </span>
          </div>
        </div>
      )}

      {/* Opening Gate (First Prompt Step) */}
      {!isUnlocked && (
        <OpeningGate
          onUnlock={handleUnlock}
          onBurstConfetti={handleBurstConfetti}
          onLaunchBalloons={handleLaunchBalloons}
        />
      )}

      {/* Main Handcrafted Birthday Experience */}
      {isUnlocked && (
        <main className="relative z-10 w-full pb-16 animate-fade-in transition-opacity duration-1000">
          {/* Section 1: Hero Celebration */}
          <HeroSection
            onBurstConfetti={handleBurstConfetti}
          />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 2: Photo Memory Gallery (Vaishuuuu's Photos) */}
          <PhotoGallery
            onBurstConfetti={handleBurstConfetti}
          />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 3: Emotional Memory Messages */}
          <MemoryCards />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 4: Cute Wish Jar, Balloon Launcher & Birthday Hugs */}
          <CuteBirthdayExtras
            onBurstConfetti={handleBurstConfetti}
            onLaunchBalloons={handleLaunchBalloons}
          />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 5: Handwritten Birthday Letter */}
          <BirthdayLetter onBurstConfetti={handleBurstConfetti} />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 6: Interactive Birthday Cake */}
          <InteractiveCake onBurstConfetti={handleBurstConfetti} />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 7: Surprise Gift Box */}
          <SurpriseGift onBurstConfetti={handleBurstConfetti} />

          {/* Hairline Divider */}
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-4" />

          {/* Section 8: Photo Memory Appreciation & Aura */}
          <AiMemoryCompliments onBurstConfetti={handleBurstConfetti} />

          {/* Hairline Divider */}
          <div className="w-24 h-0.5 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent my-6" />

          {/* Section 9: Final Emotional Screen & Replay */}
          <FinalCelebration
            onReplay={handleReplay}
            onBurstConfetti={handleBurstConfetti}
          />
        </main>
      )}
    </AmbientBackground>
  );
}
