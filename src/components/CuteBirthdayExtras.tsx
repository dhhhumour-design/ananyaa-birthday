import React, { useState } from 'react';
import { Sparkles, Heart, PartyPopper, RefreshCw } from 'lucide-react';
import { sound } from '../utils/audio';

interface CuteBirthdayExtrasProps {
  onBurstConfetti: (x?: number, y?: number) => void;
  onLaunchBalloons: () => void;
}

const CUTE_WISH_NOTES = [
  'Even in that tiny childhood tiara, you were already the cutest princess in the room 👑',
  'Those oversized childhood glasses deserve their very own fan club — iconic from day one 🎀',
  'May 16 December bring you warm cake, happy tears, and laughter that hurts your cheeks 🎂',
  'You make ordinary days feel lighter just by being yourself ✨',
  'Never lose that sweet, genuine smile — it is literally sunshine in human form ☀️',
  'Wishing you 365 days of cozy evenings, big dreams coming true, and zero stress 💗',
  'Reminder: You are genuinely appreciated more than words can ever fit on a screen 🫶🏻',
  'May every wish you whisper tonight find its way right back to you 🌟',
  'Stay soft, stay glowing, and keep being the most adorable birthday girl ever 🌸',
  'Here is to new memories, spontaneous giggles, and everything your heart hopes for 💫',
  'If happiness had a favorite date on the calendar, it would definitely be 16 December 🥳',
  'Sending you the biggest, warmest virtual birthday hug today and always 💖',
];

const HUG_STORAGE_KEY = 'vaishuuuu_birthday_hugs_v1';

export const CuteBirthdayExtras: React.FC<CuteBirthdayExtrasProps> = ({
  onBurstConfetti,
  onLaunchBalloons,
}) => {
  const [noteIndex, setNoteIndex] = useState<number>(0);
  const [hasPulledNote, setHasPulledNote] = useState<boolean>(false);
  const [isShakingJar, setIsShakingJar] = useState<boolean>(false);
  const [hugSentFlash, setHugSentFlash] = useState<boolean>(false);
  const [hugCount, setHugCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HUG_STORAGE_KEY);
      return saved ? Math.max(16, parseInt(saved, 10) || 16) : 16;
    } catch {
      return 16;
    }
  });

  const handlePullNote = (e: React.MouseEvent) => {
    sound.playCuteChime();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);

    setIsShakingJar(true);
    setTimeout(() => setIsShakingJar(false), 380);

    if (!hasPulledNote) {
      setHasPulledNote(true);
      setNoteIndex(0);
    } else {
      setNoteIndex((prev) => (prev + 1) % CUTE_WISH_NOTES.length);
    }
  };

  const handleSendHug = (e: React.MouseEvent) => {
    sound.playGiftPop();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);

    setHugCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(HUG_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    setHugSentFlash(true);
    setTimeout(() => setHugSentFlash(false), 1400);
  };

  const handleBalloonShower = (e: React.MouseEvent) => {
    sound.playSparkle();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    onLaunchBalloons();
  };

  return (
    <section className="py-14 px-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <p className="text-xs font-semibold text-rose-800/80 tracking-wide mb-2">
          16 December · Little Birthday Delights
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-rose-950 text-balance">
          Vaishuuuu&rsquo;s Cute Wish Jar
        </h2>
        <p className="text-sm text-rose-900/70 mt-1 max-w-md mx-auto">
          Tap the jar to pull a sweet note, send a birthday hug, or fill the sky with poppable balloons.
        </p>
      </div>

      {/* Main Wish Jar Card */}
      <div className="liquid-glass liquid-sheen overflow-hidden relative rounded-3xl p-6 sm:p-8 shadow-xl shadow-rose-950/10 border border-white/90 text-center">
        {/* Handcrafted SVG Glass Wish Jar */}
        <button
          type="button"
          onClick={handlePullNote}
          aria-label="Tap wish jar to pull a sweet birthday note"
          className={`mx-auto mb-5 block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-3xl p-2 transition-transform duration-200 hover:scale-105 active:scale-95 ${
            isShakingJar ? 'scale-105 -rotate-3' : ''
          }`}
        >
          <svg
            width="124"
            height="136"
            viewBox="0 0 124 136"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto drop-shadow-[0_10px_20px_rgba(225,29,72,0.12)]"
          >
            {/* Cork / Champagne Lid */}
            <rect x="34" y="10" width="56" height="14" rx="5" fill="#FDE68A" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="28" y="22" width="68" height="9" rx="4.5" fill="#FFFBEB" stroke="#F59E0B" strokeOpacity="0.4" strokeWidth="1.5" />

            {/* Rose Satin Ribbon Around Jar Neck */}
            <rect x="33" y="31" width="58" height="8" rx="4" fill="#FB7185" />
            <path d="M62 35 C52 27 42 30 45 38 C48 43 56 40 62 36 Z" fill="#F43F5E" />
            <path d="M62 35 C72 27 82 30 79 38 C76 43 68 40 62 36 Z" fill="#F43F5E" />
            <circle cx="62" cy="36" r="3.5" fill="#FFE4E6" />

            {/* Translucent Glass Jar Body */}
            <path
              d="M35 39 H89 C97 44 104 54 104 68 V108 C104 120 94 128 82 128 H42 C30 128 20 120 20 108 V68 C20 54 27 44 35 39 Z"
              fill="url(#jarGlass)"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />

            {/* Rolled Pastel Wish Notes & Glowing Stars Inside */}
            <rect x="33" y="96" width="24" height="10" rx="5" transform="rotate(-14 33 96)" fill="#FDA4AF" />
            <rect x="58" y="102" width="26" height="10" rx="5" transform="rotate(11 58 102)" fill="#FDE68A" />
            <rect x="44" y="83" width="24" height="10" rx="5" transform="rotate(8 44 83)" fill="#FBCFE8" />
            <rect x="66" y="84" width="22" height="10" rx="5" transform="rotate(-18 66 84)" fill="#FED7AA" />
            <rect x="36" y="70" width="22" height="9" rx="4.5" transform="rotate(-6 36 70)" fill="#F9A8D4" />

            {/* Tiny Floating Hearts & Sparkles Inside Jar */}
            <circle cx="52" cy="60" r="3.5" fill="#F59E0B" fillOpacity="0.65" />
            <circle cx="76" cy="65" r="2.8" fill="#F43F5E" fillOpacity="0.6" />
            <circle cx="64" cy="52" r="2.2" fill="#EC4899" fillOpacity="0.55" />

            {/* Glass Reflection Highlight */}
            <path
              d="M30 62 C30 54 33 49 38 45"
              stroke="#FFFFFF"
              strokeOpacity="0.8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M29 74 V102"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <defs>
              <linearGradient id="jarGlass" x1="20" y1="39" x2="104" y2="128" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF1F2" stopOpacity="0.88" />
                <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.62" />
                <stop offset="1" stopColor="#FFE4E6" stopOpacity="0.82" />
              </linearGradient>
            </defs>
          </svg>
        </button>

        {/* Drawn Note Display */}
        <div className="min-h-[88px] flex flex-col items-center justify-center mb-5 px-2">
          {hasPulledNote ? (
            <div key={noteIndex} className="animate-fade-in max-w-md mx-auto">
              <p className="font-['Caveat',_cursive] text-2xl sm:text-3xl text-rose-950 leading-snug">
                &ldquo;{CUTE_WISH_NOTES[noteIndex]}&rdquo;
              </p>
              <p className="mt-2 text-xs text-rose-800/70 tabular-nums">
                Wish {noteIndex + 1} of {CUTE_WISH_NOTES.length}
              </p>
            </div>
          ) : (
            <p className="font-serif italic text-base sm:text-lg text-rose-900/75 max-w-sm mx-auto">
              12 handwritten birthday wishes tucked inside — tap the jar to pull your first note.
            </p>
          )}
        </div>

        {/* Primary Jar Action */}
        <button
          type="button"
          onClick={handlePullNote}
          className="min-h-[46px] px-7 py-3 rounded-2xl font-semibold text-white text-sm shadow-lg shadow-rose-500/20 hover:scale-[1.03] active:scale-[0.98] transition-transform inline-flex items-center justify-center gap-2 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 60%, #BE123C 100%)',
          }}
        >
          {hasPulledNote ? (
            <>
              <RefreshCw className="w-4 h-4 text-amber-200" />
              <span>Pull Another Cute Note</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Open a Birthday Note</span>
            </>
          )}
        </button>

        {/* Hairline Divider */}
        <div className="w-full h-px bg-rose-200/50 my-7" />

        {/* Playful Interactive Celebration Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Launch Balloons Button */}
          <button
            type="button"
            onClick={handleBalloonShower}
            className="min-h-[48px] px-5 py-3 rounded-2xl bg-white/80 hover:bg-white border border-rose-200/70 text-rose-950 font-semibold text-sm shadow-sm hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <PartyPopper className="w-4 h-4 text-rose-500 shrink-0" />
            <span className="whitespace-nowrap">Release Birthday Balloons</span>
          </button>

          {/* Send a Birthday Hug Button */}
          <button
            type="button"
            onClick={handleSendHug}
            className="min-h-[48px] px-5 py-3 rounded-2xl bg-rose-50/90 hover:bg-rose-100/80 border border-rose-200/80 text-rose-950 font-semibold text-sm shadow-sm hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart className={`w-4 h-4 text-rose-500 fill-rose-500 shrink-0 transition-transform ${hugSentFlash ? 'scale-125' : ''}`} />
            <span className="whitespace-nowrap">Send a Birthday Hug</span>
            <span className="text-xs font-bold text-rose-600 tabular-nums">({hugCount})</span>
          </button>
        </div>

        <p className="mt-3 text-xs text-rose-900/65 min-h-[18px]">
          {hugSentFlash
            ? 'Warmest birthday hug delivered straight to Vaishuuuu! 🫶🏻💗'
            : 'Tip: You can tap any floating balloon on screen to pop it for a secret wish.'}
        </p>
      </div>
    </section>
  );
};
