export type Rarity = 'N' | 'R' | 'SR' | 'SSR';

export interface Mountain {
  id: string;
  name: string;
  nameKana: string;
  altitude: number;
  prefecture: string;
  rarity: Rarity;
  description: string;
  hyakumeizan: boolean;
}

export interface ClimbRecord {
  id: string;
  mountainId: string;
  date: string;
  memo: string;
  createdAt: string;
}

export const RARITY_CONFIG: Record<Rarity, {
  label: string;
  color: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
  badgeBg: string;
}> = {
  N: {
    label: 'N',
    color: '#6b7280',
    bgGradient: 'from-gray-100 to-gray-200',
    borderColor: 'border-gray-400',
    textColor: 'text-gray-600',
    badgeBg: 'bg-gray-500',
  },
  R: {
    label: 'R',
    color: '#3b82f6',
    bgGradient: 'from-blue-50 to-blue-100',
    borderColor: 'border-blue-400',
    textColor: 'text-blue-600',
    badgeBg: 'bg-blue-500',
  },
  SR: {
    label: 'SR',
    color: '#a855f7',
    bgGradient: 'from-purple-50 to-purple-100',
    borderColor: 'border-purple-400',
    textColor: 'text-purple-600',
    badgeBg: 'bg-purple-500',
  },
  SSR: {
    label: 'SSR',
    color: '#f59e0b',
    bgGradient: 'from-amber-50 to-yellow-100',
    borderColor: 'border-yellow-400',
    textColor: 'text-amber-600',
    badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-400',
  },
};
