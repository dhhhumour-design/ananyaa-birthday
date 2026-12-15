import React, { useState, useImperativeHandle, forwardRef, useCallback } from 'react';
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

function createAmbientBalloons(): BalloonItem[] {
  const positions = [6, 16, 28, 42, 58, 72, 84, 92];
  return positions.map((left, idx) => {
    const palette = BALLOON_PALETTE[idx % BALLOON_PALETTE.length];
    return {
      id: `ambient-${idx}-${Date.now()}`,
      left,
      size: 46 + (idx % 3) * 8,
      duration: 15 + (idx % 4) * 3,
      delay: -(idx * 2.1),
      swayDuration: 3.8 + (idx % 3) * 0.9,
      bodyColor: palette.body,
      highlightColor: palette.highlight,
      shadowColor: palette.shadow,
      wishText: POP_WISHES[idx % POP_WISHES.length],
    };
  });
}

export const FloatingBalloons = forwardRef<FloatingBalloonsHandle, FloatingBalloonsProps>(
  ({ onBurstConfetti }, ref) => {
    const [balloons, setBalloons] = useState<BalloonItem[]>(() => createAmbientBalloons());
    const [popToasts, setPopToasts] = useState<PopToast[]>([]);

    const launchShower = useCallback(() => {
      const waveId = Date.now();
      const extraBalloons: BalloonItem[] = Array.from({ length: 10 }).map((_, idx) => {
        const palette = BALLOON_PALETTE[(idx + Math.floor(Math.random() * 6)) % BALLOON_PALETTE.length];
        return {
          id: `wave-${waveId}-${idx}`,
          left: 6 + idx * 9.2 + (Math.random() * 4 - 2),
          size: 50 + Math.floor(Math.random() * 14),
          duration: 8.5 + Math.random() * 4,
          delay: idx * 0.22,
          swayDuration: 3.2 + Math.random() * 1.6,
          bodyColor: palette.body,
          highlightColor: palette.highlight,
          shadowColor: palette.shadow,
          wishText: POP_WISHES[(idx + Math.floor(Math.random() * POP_WISHES.length)) % POP_WISHES.length],
          isBurstWave: true,
        };
      });

      setBalloons((prev) => [...prev, ...extraBalloons]);

      // Clean up one-shot wave balloons after they float off screen
      setTimeout(() => {
        setBalloons((prev) => prev.filter((b) => !b.id.startsWith(`wave-${waveId}-`)));
      }, 15000);
    }, []);

    useImperativeHandle(ref, () => ({
      launchShower,
    }));

    const handlePop = (balloon: BalloonItem, e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height * 0.38;

      sound.playBalloonPop();
      onBurstConfetti(x, y);

      // Show floating sweet wish toast at pop position
      const toastId = `toast-${Date.now()}-${Math.random()}`;
      setPopToasts((prev) => [...prev, { id: toastId, x, y, text: balloon.wishText }]);
      setTimeout(() => {
        setPopToasts((prev) => prev.filter((t) => t.id !== toastId));
      }, 1200);

      // Remove popped balloon, and respawn ambient balloon gently from bottom
      setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));

      if (!balloon.isBurstWave) {
        setTimeout(() => {
          const palette = BALLOON_PALETTE[Math.floor(Math.random() * BALLOON_PALETTE.length)];
          setBalloons((prev) => [
            ...prev,
            {
              ...balloon,
              id: `respawn-${Date.now()}-${Math.random()}`,
              left: Math.min(92, Math.max(6, balloon.left + (Math.random() * 14 - 7))),
              delay: 0.2,
              bodyColor: palette.body,
              highlightColor: palette.highlight,
              shadowColor: palette.shadow,
              wishText: POP_WISHES[Math.floor(Math.random() * POP_WISHES.length)],
            },
          ]);
        }, 2800);
      }
    };

    return (
      <>
        {/* Floating Interactive Balloons Layer */}
        <div
          className="fixed inset-0 pointer-events-none overflow-hidden z-20"
          aria-label="Interactive floating birthday balloons"
        >
          {balloons.map((b) => {
            const height = Math.round(b.size * 1.26);
            return (
              <div
                key={b.id}
                className={`absolute top-0 ${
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
                      className="drop-shadow-[0_6px_12px_rgba(190,18,60,0.16)]"
                    >
                      <defs>
                        <radialGradient
                          id={`grad-${b.id}`}
                          cx="35%"
                          cy="28%"
                          r="70%"
                        >
                          <stop offset="0%" stopColor={b.highlightColor} stopOpacity="0.95" />
                          <stop offset="38%" stopColor={b.bodyColor} stopOpacity="0.92" />
                          <stop offset="100%" stopColor={b.shadowColor} stopOpacity="0.95" />
                        </radialGradient>
                      </defs>

                      {/* Delicate Curled Ribbon String */}
                      <path
                        d="M32 74 C 28 84, 37 92, 31 102 C 28 107, 33 111, 32 114"
                        stroke="#E11D48"
                        strokeOpacity="0.38"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* Balloon Knot */}
                      <path
                        d="M29 73 L35 73 L32 69 Z"
                        fill={b.shadowColor}
                      />

                      {/* Satin Balloon Body */}
                      <path
                        d="M32 4 C14 4 4 18 4 36 C4 54 19 67 32 70 C45 67 60 54 60 36 C60 18 50 4 32 4 Z"
                        fill={`url(#grad-${b.id})`}
                      />

                      {/* Soft Curved Specular Shine */}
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
