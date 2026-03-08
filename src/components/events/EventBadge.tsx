import { DistanceCategory } from '@/types/event';

const BADGE_CONFIG: Record<DistanceCategory, { label: string; color: string }> = {
  full:  { label: 'フル', color: 'bg-blue-100 text-blue-800' },
  half:  { label: 'ハーフ', color: 'bg-green-100 text-green-800' },
  '10k': { label: '10km', color: 'bg-yellow-100 text-yellow-800' },
  '5k':  { label: '5km', color: 'bg-orange-100 text-orange-800' },
  trail: { label: 'トレイル', color: 'bg-emerald-100 text-emerald-800' },
  ultra: { label: 'ウルトラ', color: 'bg-purple-100 text-purple-800' },
  relay: { label: '駅伝', color: 'bg-pink-100 text-pink-800' },
  other: { label: 'その他', color: 'bg-gray-100 text-gray-800' },
};

export default function EventBadge({ category }: { category: DistanceCategory }) {
  const config = BADGE_CONFIG[category];
  return (
    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${config.color}`}>
      {config.label}
    </span>
  );
}
