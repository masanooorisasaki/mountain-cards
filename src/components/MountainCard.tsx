import type { Mountain } from '../types';
import { RARITY_CONFIG } from '../types';

interface MountainCardProps {
  mountain: Mountain;
  climbed: boolean;
  climbDate?: string | null;
  onClick?: () => void;
  compact?: boolean;
}

export default function MountainCard({
  mountain,
  climbed,
  climbDate,
  onClick,
  compact = false,
}: MountainCardProps) {
  const config = RARITY_CONFIG[mountain.rarity];
  const isSSR = mountain.rarity === 'SSR';

  if (!climbed) {
    return (
      <div
        onClick={onClick}
        className={`relative rounded-xl border-2 border-gray-300 bg-gray-100 overflow-hidden cursor-pointer transition-transform hover:scale-105 ${
          compact ? 'p-2' : 'p-4'
        }`}
      >
        <div className="flex flex-col items-center justify-center text-gray-400">
          <span className={compact ? 'text-3xl' : 'text-5xl'}>❓</span>
          <span className={`font-bold mt-1 ${compact ? 'text-xs' : 'text-sm'}`}>???</span>
          <span
            className={`inline-block px-1.5 py-0.5 rounded text-xs text-white mt-1 ${config.badgeBg}`}
          >
            {mountain.rarity}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl border-2 ${config.borderColor} bg-gradient-to-br ${config.bgGradient} overflow-hidden cursor-pointer transition-transform hover:scale-105 ${
        compact ? 'p-2' : 'p-4'
      } ${isSSR ? 'card-rainbow-border card-pulse-glow' : ''}`}
    >
      {isSSR && <div className="absolute inset-0 card-shimmer pointer-events-none" />}

      <div className="relative z-10 flex flex-col items-center text-center">
        <span className={compact ? 'text-3xl' : 'text-5xl'}>🏔️</span>
        <h3 className={`font-bold mt-1 ${config.textColor} ${compact ? 'text-xs' : 'text-sm'}`}>
          {mountain.name}
        </h3>
        <p className={`text-gray-500 ${compact ? 'text-[10px]' : 'text-xs'}`}>
          {mountain.altitude}m
        </p>
        <span
          className={`inline-block px-1.5 py-0.5 rounded text-xs text-white mt-1 ${config.badgeBg}`}
        >
          {mountain.rarity}
        </span>
        {!compact && (
          <p className="text-xs text-gray-500 mt-1">{mountain.prefecture}</p>
        )}
        {climbDate && (
          <p className={`text-gray-400 mt-1 ${compact ? 'text-[10px]' : 'text-xs'}`}>
            🎌 {climbDate}
          </p>
        )}
      </div>
    </div>
  );
}
