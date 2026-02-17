import { useMemo } from 'react';
import { useClimbRecords } from '../hooks/useClimbRecords';
import { mountains, getMountainById } from '../data/mountains';
import type { Rarity } from '../types';
import { RARITY_CONFIG } from '../types';
import ProgressBar from '../components/ProgressBar';
import { Link } from 'react-router-dom';

const rarities: Rarity[] = ['SSR', 'SR', 'R', 'N'];

export default function HomePage() {
  const { records, getClimbedMountainIds } = useClimbRecords();
  const climbedIds = getClimbedMountainIds();

  const stats = useMemo(() => {
    const byRarity: Record<Rarity, { total: number; climbed: number }> = {
      N: { total: 0, climbed: 0 },
      R: { total: 0, climbed: 0 },
      SR: { total: 0, climbed: 0 },
      SSR: { total: 0, climbed: 0 },
    };

    mountains.forEach((m) => {
      byRarity[m.rarity].total++;
      if (climbedIds.has(m.id)) {
        byRarity[m.rarity].climbed++;
      }
    });

    const highestRarity = rarities.find((r) =>
      mountains.some((m) => m.rarity === r && climbedIds.has(m.id))
    );

    return { byRarity, highestRarity };
  }, [climbedIds]);

  const recentRecords = useMemo(() => {
    return records.slice(0, 3).map((r) => ({
      ...r,
      mountain: getMountainById(r.mountainId),
    }));
  }, [records]);

  return (
    <div className="space-y-6">
      {/* Stats card */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg">
        <h2 className="text-sm font-medium opacity-80 mb-1">コレクション進捗</h2>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold">{climbedIds.size}</span>
          <span className="text-lg opacity-80 mb-1">/ {mountains.length}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2 mt-3">
          <div
            className="bg-white rounded-full h-2 transition-all duration-500"
            style={{ width: `${(climbedIds.size / mountains.length) * 100}%` }}
          />
        </div>
        {stats.highestRarity && (
          <p className="mt-2 text-sm opacity-90">
            最高レア:{' '}
            <span className="font-bold">{stats.highestRarity}</span>
          </p>
        )}
      </div>

      {/* Rarity breakdown */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-sm text-gray-700 mb-3">レア度別進捗</h3>
        <div className="space-y-3">
          {rarities.map((r) => (
            <ProgressBar
              key={r}
              rarity={r}
              label={RARITY_CONFIG[r].label}
              current={stats.byRarity[r].climbed}
              total={stats.byRarity[r].total}
            />
          ))}
        </div>
      </div>

      {/* Recent records */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-sm text-gray-700">最近の登山記録</h3>
          <Link to="/mountains" className="text-emerald-600 text-xs font-medium">
            山一覧 →
          </Link>
        </div>

        {recentRecords.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-3xl mb-2">🥾</p>
            <p className="text-sm text-gray-400">
              まだ記録がありません
            </p>
            <Link
              to="/mountains"
              className="inline-block mt-3 px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              登山を記録する
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recentRecords.map((r) => {
              const config = r.mountain ? RARITY_CONFIG[r.mountain.rarity] : null;
              return (
                <div
                  key={r.id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-gray-50"
                >
                  <span className="text-xl">🏔️</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gray-800">
                        {r.mountain?.name ?? '不明な山'}
                      </span>
                      {config && (
                        <span
                          className={`inline-block px-1 py-0.5 rounded text-[10px] text-white ${config.badgeBg}`}
                        >
                          {r.mountain!.rarity}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{r.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
