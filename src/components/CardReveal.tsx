import { useState, useEffect } from 'react';
import type { Mountain } from '../types';
import { RARITY_CONFIG } from '../types';

interface CardRevealProps {
  mountain: Mountain;
  onClose: () => void;
}

export default function CardReveal({ mountain, onClose }: CardRevealProps) {
  const [phase, setPhase] = useState<'enter' | 'reveal' | 'done'>('enter');
  const config = RARITY_CONFIG[mountain.rarity];
  const isSSR = mountain.rarity === 'SSR';
  const isSR = mountain.rarity === 'SR';

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('reveal'), 500);
    const t2 = setTimeout(() => setPhase('done'), 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={() => phase === 'done' && onClose()}
    >
      {/* Sparkle effects for SSR */}
      {isSSR && phase !== 'enter' && (
        <>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl"
              style={{
                left: `${15 + Math.random() * 70}%`,
                top: `${15 + Math.random() * 70}%`,
                animation: `sparkle ${0.8 + Math.random() * 1.2}s ease-in-out ${Math.random() * 0.5}s infinite`,
              }}
            >
              ✨
            </div>
          ))}
        </>
      )}

      {/* SR glow effects */}
      {isSR && phase !== 'enter' && (
        <>
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animation: `sparkle ${1 + Math.random() * 1}s ease-in-out ${Math.random() * 0.8}s infinite`,
              }}
            >
              💫
            </div>
          ))}
        </>
      )}

      {/* Card */}
      <div
        className={`relative w-64 transition-all duration-700 ${
          phase === 'enter'
            ? 'scale-50 opacity-0 rotate-y-180'
            : 'scale-100 opacity-100 rotate-y-0'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform:
            phase === 'enter'
              ? 'scale(0.5) rotateY(180deg)'
              : 'scale(1) rotateY(0deg)',
          transition: 'transform 0.7s ease-out, opacity 0.5s ease-out',
          opacity: phase === 'enter' ? 0 : 1,
        }}
      >
        <div
          className={`rounded-2xl border-3 ${config.borderColor} bg-gradient-to-br ${config.bgGradient} p-6 shadow-2xl ${
            isSSR ? 'card-rainbow-border card-pulse-glow' : ''
          }`}
        >
          {isSSR && <div className="absolute inset-0 rounded-2xl card-shimmer pointer-events-none" />}

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* NEW badge */}
            {phase === 'done' && (
              <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-bounce shadow-md">
                NEW!
              </div>
            )}

            <span className="text-6xl mb-2">🏔️</span>
            <h2 className={`text-xl font-bold ${config.textColor}`}>{mountain.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{mountain.nameKana}</p>
            <p className="text-lg font-semibold text-gray-700 mt-2">{mountain.altitude}m</p>
            <p className="text-sm text-gray-500">{mountain.prefecture}</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-bold text-white mt-3 ${config.badgeBg}`}
            >
              {mountain.rarity}
            </span>
            <p className="text-xs text-gray-500 mt-3 leading-relaxed">{mountain.description}</p>
          </div>
        </div>
      </div>

      {phase === 'done' && (
        <p className="absolute bottom-20 text-white/70 text-sm animate-pulse">
          タップして閉じる
        </p>
      )}
    </div>
  );
}
