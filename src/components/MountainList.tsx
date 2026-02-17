import { useState, useMemo } from 'react';
import type { Mountain, Rarity } from '../types';
import { RARITY_CONFIG } from '../types';
import { mountains } from '../data/mountains';

interface MountainListProps {
  climbedIds: Set<string>;
  onSelect: (mountain: Mountain) => void;
}

const rarityFilters: (Rarity | 'ALL')[] = ['ALL', 'SSR', 'SR', 'R', 'N'];

export default function MountainList({ climbedIds, onSelect }: MountainListProps) {
  const [search, setSearch] = useState('');
  const [rarityFilter, setRarityFilter] = useState<Rarity | 'ALL'>('ALL');

  const filtered = useMemo(() => {
    return mountains.filter((m) => {
      const matchesSearch =
        !search ||
        m.name.includes(search) ||
        m.nameKana.includes(search) ||
        m.prefecture.includes(search);
      const matchesRarity = rarityFilter === 'ALL' || m.rarity === rarityFilter;
      return matchesSearch && matchesRarity;
    });
  }, [search, rarityFilter]);

  return (
    <div>
      {/* Search */}
      <div className="mb-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 山名・県名で検索..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>

      {/* Rarity filter tabs */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto">
        {rarityFilters.map((r) => (
          <button
            key={r}
            onClick={() => setRarityFilter(r)}
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              rarityFilter === r
                ? r === 'ALL'
                  ? 'bg-emerald-600 text-white'
                  : `${RARITY_CONFIG[r].badgeBg} text-white`
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            {r === 'ALL' ? 'すべて' : r}
          </button>
        ))}
      </div>

      {/* Mountain list */}
      <div className="space-y-2">
        {filtered.map((mountain) => {
          const climbed = climbedIds.has(mountain.id);
          const config = RARITY_CONFIG[mountain.rarity];
          return (
            <button
              key={mountain.id}
              onClick={() => onSelect(mountain)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all hover:shadow-md active:scale-[0.98] text-left ${
                climbed
                  ? `${config.borderColor} bg-gradient-to-r ${config.bgGradient}`
                  : 'border-gray-200 bg-white'
              }`}
            >
              <span className="text-2xl">{climbed ? '🏔️' : '❓'}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-sm ${climbed ? config.textColor : 'text-gray-700'}`}>
                    {climbed ? mountain.name : '???'}
                  </span>
                  <span
                    className={`inline-block px-1.5 py-0.5 rounded text-[10px] text-white ${config.badgeBg}`}
                  >
                    {mountain.rarity}
                  </span>
                  {mountain.hyakumeizan && (
                    <span className="text-[10px] text-orange-500 font-medium">百名山</span>
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  {mountain.altitude}m · {mountain.prefecture}
                </p>
              </div>
              <div className="flex-shrink-0">
                {climbed ? (
                  <span className="text-emerald-600 text-sm">✅</span>
                ) : (
                  <span className="text-gray-400 text-xs">未登頂</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 py-8 text-sm">
          該当する山が見つかりません
        </p>
      )}
    </div>
  );
}
