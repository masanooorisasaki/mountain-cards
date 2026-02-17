import { useState, useMemo } from 'react';
import type { Mountain, Rarity } from '../types';
import { RARITY_CONFIG } from '../types';
import { mountains } from '../data/mountains';
import { useClimbRecords } from '../hooks/useClimbRecords';
import MountainCard from '../components/MountainCard';

type Filter = 'ALL' | 'CLIMBED' | 'NOT_CLIMBED' | Rarity;
const filters: { value: Filter; label: string }[] = [
  { value: 'ALL', label: 'すべて' },
  { value: 'CLIMBED', label: '獲得済み' },
  { value: 'NOT_CLIMBED', label: '未獲得' },
  { value: 'SSR', label: 'SSR' },
  { value: 'SR', label: 'SR' },
  { value: 'R', label: 'R' },
  { value: 'N', label: 'N' },
];

export default function CollectionPage() {
  const { isClimbed, getFirstClimbDate, getClimbedMountainIds } = useClimbRecords();
  const [filter, setFilter] = useState<Filter>('ALL');
  const [selectedCard, setSelectedCard] = useState<Mountain | null>(null);
  const climbedIds = getClimbedMountainIds();

  const filtered = useMemo(() => {
    return mountains.filter((m) => {
      switch (filter) {
        case 'ALL':
          return true;
        case 'CLIMBED':
          return climbedIds.has(m.id);
        case 'NOT_CLIMBED':
          return !climbedIds.has(m.id);
        default:
          return m.rarity === filter;
      }
    });
  }, [filter, climbedIds]);

  const sortedMountains = useMemo(() => {
    const rarityOrder: Record<Rarity, number> = { SSR: 0, SR: 1, R: 2, N: 3 };
    return [...filtered].sort((a, b) => {
      const ra = rarityOrder[a.rarity];
      const rb = rarityOrder[b.rarity];
      if (ra !== rb) return ra - rb;
      return b.altitude - a.altitude;
    });
  }, [filtered]);

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-1">🃏 コレクション</h2>
      <p className="text-xs text-gray-500 mb-3">
        {climbedIds.size} / {mountains.length} カード獲得済み
      </p>

      {/* Filter tabs */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
        {filters.map((f) => {
          const isRarity = ['SSR', 'SR', 'R', 'N'].includes(f.value);
          return (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                filter === f.value
                  ? isRarity
                    ? `${RARITY_CONFIG[f.value as Rarity].badgeBg} text-white`
                    : 'bg-emerald-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-3 gap-2.5">
        {sortedMountains.map((mountain) => (
          <MountainCard
            key={mountain.id}
            mountain={mountain}
            climbed={isClimbed(mountain.id)}
            climbDate={getFirstClimbDate(mountain.id)}
            onClick={() => setSelectedCard(mountain)}
            compact
          />
        ))}
      </div>

      {sortedMountains.length === 0 && (
        <p className="text-center text-gray-400 py-12 text-sm">
          該当するカードがありません
        </p>
      )}

      {/* Card detail modal */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedCard(null)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <MountainCard
              mountain={selectedCard}
              climbed={isClimbed(selectedCard.id)}
              climbDate={getFirstClimbDate(selectedCard.id)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
