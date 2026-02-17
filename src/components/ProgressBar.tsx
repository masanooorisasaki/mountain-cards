import type { Rarity } from '../types';
import { RARITY_CONFIG } from '../types';

interface ProgressBarProps {
  current: number;
  total: number;
  rarity?: Rarity;
  label?: string;
}

export default function ProgressBar({ current, total, rarity, label }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  const barColor = rarity
    ? {
        N: 'bg-gray-500',
        R: 'bg-blue-500',
        SR: 'bg-purple-500',
        SSR: 'bg-gradient-to-r from-amber-500 to-yellow-400',
      }[rarity]
    : 'bg-emerald-500';

  return (
    <div>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">
            {rarity && (
              <span
                className={`inline-block px-1.5 py-0.5 rounded text-xs text-white mr-1.5 ${RARITY_CONFIG[rarity].badgeBg}`}
              >
                {rarity}
              </span>
            )}
            {label}
          </span>
          <span className="text-sm text-gray-500">
            {current}/{total}
          </span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
