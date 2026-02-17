import { useState } from 'react';
import type { Mountain } from '../types';
import { RARITY_CONFIG } from '../types';

interface ClimbFormProps {
  mountain: Mountain;
  onSubmit: (date: string, memo: string) => void;
  onCancel: () => void;
}

export default function ClimbForm({ mountain, onSubmit, onCancel }: ClimbFormProps) {
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [memo, setMemo] = useState('');
  const config = RARITY_CONFIG[mountain.rarity];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;
    onSubmit(date, memo);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-lg p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🏔️</span>
          <div>
            <h3 className="font-bold text-lg">{mountain.name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{mountain.altitude}m</span>
              <span
                className={`inline-block px-1.5 py-0.5 rounded text-xs text-white ${config.badgeBg}`}
              >
                {mountain.rarity}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              登頂日
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              メモ（感想など）
            </label>
            <textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="天気が良くて最高の眺めでした！"
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors shadow-md"
            >
              🎉 登頂を記録する！
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
