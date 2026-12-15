import React, { useState, useImperativeHandle, forwardRef, useCallback, useEffect } from 'react';
import { sound } from '../utils/audio';

export interface FloatingBalloonsHandle {
  launchShower: () => void;
}

interface FloatingBalloonsProps {
  onBurstConfetti: (x?: number, y?: number) => void;
}

interface BalloonItem {
  id: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  bodyColor: string;
  highlightColor: string;
  shadowColor: string;
  wishText: string;
  shape: 'oval' | 'heart';
  isBurstWave?: boolean;
}

interface MagicalHeartItem {
  id: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  isSparkle?: boolean;
  isBurstWave?: boolean;
}

interface PopToast {
  id: string;
  x: number;
  y: number;
  text: string;
}

const BALLOON_PALETTE = [
  { body: '#FB7185', highlight: '#FFE4E6', shadow: '#E11D48' }, // Soft Rose
  { body: '#F9A8D4', highlight: '#FDF2F8', shadow: '#EC4899' }, // Blush Pink
  { body: '#FCD34D', highlight: '#FEFCE8', shadow: '#D97706' }, // Champagne Gold
  { body: '#FDBA74', highlight: '#FFF7ED', shadow: '#EA580C' }, // Warm Peach
  { body: '#E879F9', highlight: '#FAF5FF', shadow: '#C026D3' }, // Soft Orchid
  { body: '#FDA4AF', highlight: '#FFF1F2', shadow: '#F43F5E' }, // Petal Coral
];

const HEART_COLORS = ['#F43F5E', '#FB7185', '#F9A8D4', '#FBBF24', '#EC4899', '#FDA4AF'];

const POP_WISHES = [
  'Happy 16 Dec! ✨',
  'Little Princess 👑',
  'Cutest Smile 💗',
  'Stay Shining 🌸',
  'Birthday Magic 🎀',
  'Sweetest Soul 🫶🏻',
  'Make a Wish 🎂',
  'Vaishuuuu Day 🥳',
  'Pure Joy 💫',
  'So Special 💖',
];

function createBottomUpBalloons(): BalloonItem[] {
  // Staggered positive delays so every balloon visibly emerges from the bottom edge and rises upward on open
  const positions = [5, 16, 27, 40, 56, 70, 82, 91];
  return positions.map((left, idx) => {
    const palette = BALLOON_PALETTE[idx % BALLOON_PALETTE.length];
    return {
      id: `ambient-${idx}-${Date.now()}`,
      left,
      size: 48 + (idx % 3) * 7,
      duration: 13 + (idx % 4) * 2.2,
      delay: 0.15 + idx * 0.45,
      swayDuration: 3.6 + (idx % 3) * 0.8,
      bodyColor: palette.body,
      highlightColor: palette.highlight,
      shadowColor: palette.shadow,
      wishText: POP_WISHES[idx % POP_WISHES.length],
      shape: idx % 3 === 1 ? 'heart' : 'oval',
    };
  });
}

function createAmbientHearts(): MagicalHeartItem[] {
  const positions = [8, 19, 31, 47, 62, 76, 87, 94];
  return positions.map((left, idx) => ({
    id: `ambient-heart-${idx}-${Date.now()}`,
    left,
    size: 16 + (idx % 3) * 6,
    duration: 9.5 + (idx % 4) * 1.8,
    delay: 0.25 + idx * 0.6,
    color: HEART_COLORS[idx % HEART_COLORS.length],
    isSparkle: idx % 4 === 3,
  }));
}

export const FloatingBalloons = forwardRef<FloatingBalloonsHandle, FloatingBalloonsProps>(
  ({ onBurstConfetti }, ref) => {
    const [balloons, setBalloons] = useState<BalloonItem[]>(() => createBottomUpBalloons());
    const [hearts, setHearts] = useState<MagicalHeartItem[]>(() => createAmbientHearts());
    const [popToasts, setPopToasts] = useState<PopToast[]>([]);

    const launchShower = useCallback(() => {
      const waveId = Date.now();

      // Grand upward birthday wave of oval & heart balloons rising strictly from the bottom edge
      const extraBalloons: BalloonItem[] = Array.from({ length: 14 }).map((_, idx) => {
        const palette =
          BALLOON_PALETTE[(idx + Math.floor(Math.random() * BALLOON_PALETTE.length)) % BALLOON_PALETTE.length];
        return {
          id: `wave-${waveId}-${idx}`,
          left: Math.min(93, Math.max(4, 5 + idx * 6.8 + (Math.random() * 4 - 2))),
          size: 50 + Math.floor(Math.random() * 14),
          duration: 7.5 + Math.random() * 3.4,
          delay: idx * 0.16,
          swayDuration: 3.0 + Math.random() * 1.5,
          bodyColor: palette.body,
          highlightColor: palette.highlight,
          shadowColor: palette.shadow,
          wishText: POP_WISHES[(idx + Math.floor(Math.random() * POP_WISHES.length)) % POP_WISHES.length],
          shape: idx % 2 === 0 ? 'oval' : 'heart',
          isBurstWave: true,
        };
      });

      // Magical celebratory hearts & golden sparkles rising from bottom alongside balloons
      const extraHearts: MagicalHeartItem[] = Array.from({ length: 18 }).map((_, idx) => ({
        id: `heart-wave-${waveId}-${idx}`,
        left: Math.min(95, Math.max(4, 4 + idx * 5.2 + (Math.random() * 4 - 2))),
        size: 16 + Math.floor(Math.random() * 14),
        duration: 4.8 + Math.random() * 2.8,
        delay: idx * 0.11,
        color: HEART_COLORS[idx % HEART_COLORS.length],
        isSparkle: idx % 3 === 2,
        isBurstWave: true,
      }));

      setBalloons((prev) => [...prev, ...extraBalloons]);
      setHearts((prev) => [...prev, ...extraHearts]);

      setTimeout(() => {
        setBalloons((prev) => prev.filter((b) => !b.id.startsWith(`wave-${waveId}-`)));
        setHearts((prev) => prev.filter((h) => !h.id.startsWith(`heart-wave-${waveId}-`)));
      }, 14000);
    }, []);

    // Automatically greet Vaishuuuu with a soft bottom-to-top balloon & magical heart lift when first opening the site
    useEffect(() => {
      const timer = window.setTimeout(() => {
        launchShower();
      }, 150);
      return () => clearTimeout(timer);
    }, [launchShower]);

    useImperativeHandle(ref, () => ({
      launchShower,
    }));

    const handlePop = (balloon: BalloonItem, e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height * 0.35;

      sound.playBalloonPop();
      onBurstConfetti(x, y);

      const toastId = `toast-${Date.now()}-${Math.random()}`;
      setPopToasts((prev) => [...prev, { id: toastId, x, y, text: balloon.wishText }]);
      setTimeout(() => {
        setPopToasts((prev) => prev.filter((t) => t.id !== toastId));
      }, 1200);

      setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));

      if (!balloon.isBurstWave) {
        setTimeout(() => {
          const palette = BALLOON_PALETTE[Math.floor(Math.random() * BALLOON_PALETTE.length)];
          setBalloons((prev) => [
            ...prev,
            {
              ...balloon,
              id: `respawn-${Date.now()}-${Math.random()}`,
              left: Math.min(92, Math.max(5, balloon.left + (Math.random() * 14 - 7))),
              delay: 0.2,
              bodyColor: palette.body,
              highlightColor: palette.highlight,
              shadowColor: palette.shadow,
              wishText: POP_WISHES[Math.floor(Math.random() * POP_WISHES.length)],
              shape: Math.random() > 0.55 ? 'heart' : 'oval',
            },
          ]);
        }, 2400);
      }
    };

    return (
      <>
        {/* Cute Rising Magical Hearts & Starlight Sparkles (Bottom-to-Top) */}
        <div
          className="fixed inset-0 pointer-events-none overflow-hidden z-20"
          aria-hidden="true"
        >
          {hearts.map((h) => (
            <div
              key={h.id}
              className={`absolute -bottom-16 ${
                h.isBurstWave ? 'animate-heart-rise-once' : 'animate-heart-rise-loop'
              }`}
              style={
                {
                  left: `${h.left}%`,
                  '--heart-duration': `${h.duration}s`,
                  '--heart-delay': `${h.delay}s`,
                } as React.CSSProperties
              }
            >
              {h.isSparkle ? (
                <svg
                  width={h.size}
                  height={h.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  className="drop-shadow-[0_0_8px_rgba(251,191,36,0.55)]"
                >
                  <path
                    d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z"
                    fill="#FCD34D"
                    fillOpacity="0.92"
                  />
                </svg>
              ) : (
                <svg
                  width={h.size}
                  height={h.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  className="drop-shadow-[0_4px_10px_rgba(244,63,94,0.3)]"
                >
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill={h.color}
                    fillOpacity="0.88"
                  />
                  <ellipse cx="8" cy="7.5" rx="2" ry="1.1" transform="rotate(-25 8 7.5)" fill="#FFFFFF" fillOpacity="0.55" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Floating Interactive Balloons Layer (Strictly anchored below bottom edge, rising upward) */}
        <div
          className="fixed inset-0 pointer-events-none overflow-hidden z-20"
          aria-label="Interactive floating birthday balloons"
        >
          {balloons.map((b) => {
            const height = Math.round(b.size * 1.26);
            return (
              <div
                key={b.id}
                className={`absolute -bottom-44 ${
                  b.isBurstWave ? 'animate-balloon-rise-once' : 'animate-balloon-rise'
                }`}
                style={
                  {
                    left: `${b.left}%`,
                    '--rise-duration': `${b.duration}s`,
                    '--rise-delay': `${b.delay}s`,
                  } as React.CSSProperties
                }
              >
                <div
                  className="animate-balloon-sway"
                  style={
                    {
                      '--sway-duration': `${b.swayDuration}s`,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    onClick={(e) => handlePop(b, e)}
                    aria-label="Pop birthday balloon for a sweet wish"
                    title="Tap to pop!"
                    className="pointer-events-auto cursor-pointer group p-1 -m-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-full transition-transform duration-150 hover:scale-110 active:scale-90"
                  >
                    <svg
                      width={b.size}
                      height={height + 36}
                      viewBox="0 0 64 114"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="drop-shadow-[0_8px_14px_rgba(190,18,60,0.18)]"
                    >
                      <defs>
                        <radialGradient id={`grad-${b.id}`} cx="35%" cy="28%" r="70%">
                          <stop offset="0%" stopColor={b.highlightColor} stopOpacity="0.96" />
                          <stop offset="40%" stopColor={b.bodyColor} stopOpacity="0.93" />
                          <stop offset="100%" stopColor={b.shadowColor} stopOpacity="0.96" />
                        </radialGradient>
                      </defs>

                      {/* Delicate Curled Ribbon String */}
                      <path
                        d="M32 74 C 27 84, 37 92, 31 102 C 28 107, 33 111, 32 114"
                        stroke="#E11D48"
                        strokeOpacity="0.4"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* Balloon Knot */}
                      <path d="M29 73 L35 73 L32 69 Z" fill={b.shadowColor} />

                      {b.shape === 'heart' ? (
                        <>
                          {/* Cute Satin Heart-Shaped Balloon */}
                          <path
                            d="M32 69 C16 58 4 44 4 28 C4 15 14 7 24 7 C29 7 31.5 11 32 14 C32.5 11 35 7 40 7 C50 7 60 15 60 28 C60 44 48 58 32 69 Z"
                            fill={`url(#grad-${b.id})`}
                          />
                          <ellipse
                            cx="19"
                            cy="22"
                            rx="5"
                            ry="7.5"
                            transform="rotate(-28 19 22)"
                            fill="#FFFFFF"
                            fillOpacity="0.48"
                          />
                        </>
                      ) : (
                        <>
                          {/* Classic Satin Birthday Balloon */}
                          <path
                            d="M32 4 C14 4 4 18 4 36 C4 54 19 67 32 70 C45 67 60 54 60 36 C60 18 50 4 32 4 Z"
                            fill={`url(#grad-${b.id})`}
                          />
                          <ellipse
                            cx="21"
                            cy="23"
                            rx="5.5"
                            ry="10"
                            transform="rotate(-22 21 23)"
                            fill="#FFFFFF"
                            fillOpacity="0.48"
                          />
                          <circle cx="17" cy="36" r="2.2" fill="#FFFFFF" fillOpacity="0.4" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Wish Pop Toasts */}
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-live="polite">
          {popToasts.map((toast) => (
            <div
              key={toast.id}
              className="fixed animate-pop-toast px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-rose-200/80 shadow-lg shadow-rose-900/10 text-xs sm:text-sm font-serif font-semibold text-rose-900 whitespace-nowrap"
              style={{ left: toast.x, top: toast.y }}
            >
              {toast.text}
            </div>
          ))}
        </div>
      </>
    );
  }
);
