import { useClimbRecords } from '../hooks/useClimbRecords';
import { getMountainById } from '../data/mountains';
import { RARITY_CONFIG } from '../types';

export default function RecordPage() {
  const { records, deleteRecord } = useClimbRecords();

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-3">📝 登山記録一覧</h2>

      {records.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-3xl mb-2">📋</p>
          <p className="text-sm text-gray-400">まだ登山記録がありません</p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((record) => {
            const mountain = getMountainById(record.mountainId);
            const config = mountain ? RARITY_CONFIG[mountain.rarity] : null;
            return (
              <div
                key={record.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🏔️</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">
                          {mountain?.name ?? '不明な山'}
                        </span>
                        {config && (
                          <span
                            className={`inline-block px-1.5 py-0.5 rounded text-[10px] text-white ${config.badgeBg}`}
                          >
                            {mountain!.rarity}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">📅 {record.date}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm('この記録を削除しますか？')) {
                        deleteRecord(record.id);
                      }
                    }}
                    className="text-gray-400 hover:text-red-500 text-xs transition-colors"
                  >
                    削除
                  </button>
                </div>
                {record.memo && (
                  <p className="text-sm text-gray-600 mt-2 ml-11 bg-gray-50 rounded-lg p-2">
                    {record.memo}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
