import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { sound } from '../utils/audio';
import { MediaService, VAISHUUUU_PHOTO_1 } from '../utils/mediaStore';
import { ProgressiveImage } from './ProgressiveImage';

interface OpeningGateProps {
  onUnlock: () => void;
  onBurstConfetti: (x?: number, y?: number) => void;
  onLaunchBalloons: () => void;
}

export const OpeningGate: React.FC<OpeningGateProps> = ({
  onUnlock,
  onBurstConfetti,
  onLaunchBalloons,
}) => {
  const [isPressing, setIsPressing] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const photoUrl = MediaService.getPhoto('photo-1') || VAISHUUUU_PHOTO_1;

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = rect.left + rect.width / 2;
    const clickY = rect.top + rect.height / 2;

    sound.playSparkle();
    onBurstConfetti(clickX, clickY);
    onLaunchBalloons();

    setIsTransitioning(true);
    setTimeout(() => {
      onUnlock();
    }, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-30 pointer-events-none flex items-center justify-center p-5 transition-all duration-700 ${
        isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      {/* Main Glass Card */}
      <div className="liquid-glass liquid-sheen overflow-hidden pointer-events-auto relative w-full max-w-sm rounded-3xl p-8 sm:p-10 text-center shadow-2xl shadow-rose-900/10 border border-white/80 animate-soft-float">
        {/* Soft Specular Light Flare */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-28 h-28 bg-rose-300/30 rounded-full blur-2xl pointer-events-none" />

        {/* Quiet Editorial Date Kicker */}
        <p className="text-xs font-semibold text-rose-800/80 tracking-wide mb-5">
          16 December · A Special Birthday Surprise
        </p>

        {/* Real Portrait of Vaishuuuu with Soft Glass Frame */}
        <div className="relative mx-auto mb-6 w-24 h-24 rounded-full p-1.5 liquid-glass shadow-xl border border-white/95">
          <div className="w-full h-full rounded-full overflow-hidden bg-rose-100 shadow-inner">
            <ProgressiveImage
              src={photoUrl}
              alt="Vaishuuuu"
              priority={true}
              aspectRatio="aspect-square"
              className="w-full h-full rounded-full"
              imgClassName="w-full h-full object-cover object-[52%_22%] rounded-full"
            />
          </div>
          {/* Subtle Glowing Heart Accent */}
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-lg border-2 border-white z-10">
            <Heart className="w-4 h-4 fill-white" />
          </div>
        </div>

        {/* Primary Welcome Prompt */}
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-rose-950 mb-3 text-balance">
          Hey Vaishuuuu...
        </h1>

        <p className="text-sm sm:text-base text-rose-900/85 font-normal leading-relaxed mb-3">
          It&rsquo;s 16 December — your birthday is finally here! A little world full of balloons, childhood memories, wishes &amp; sweet surprises is waiting inside just for you.
        </p>

        <p className="text-xs text-rose-800/70 mb-7">
          Try popping a floating balloon around you, then tap below to enter ✨
        </p>

        {/* Liquid Glass Surprise Button */}
        <button
          type="button"
          onClick={handleOpen}
          onMouseDown={() => setIsPressing(true)}
          onMouseUp={() => setIsPressing(false)}
          onMouseLeave={() => setIsPressing(false)}
          className={`group relative w-full min-h-[52px] py-3.5 px-6 rounded-2xl font-serif text-lg font-medium text-white transition-all duration-200 shadow-lg cursor-pointer flex items-center justify-center gap-2 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 ${
            isPressing ? 'scale-95' : 'hover:scale-[1.02] hover:shadow-xl'
          }`}
          style={{
            background: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 50%, #BE123C 100%)',
          }}
        >
          {/* Shimmer sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

          <Sparkles className="w-5 h-5 text-amber-200 shrink-0" />
          <span className="whitespace-nowrap">Open Your Birthday World</span>
          <Heart className="w-4 h-4 text-pink-200 fill-pink-200 shrink-0" />
        </button>
      </div>
    </div>
  );
};
