'use client';

import { EventFilters, FilterAction } from '@/types/filters';
import { DistanceCategory } from '@/types/event';
import { PREFECTURES, REGIONS } from '@/lib/data/prefectures';
import { Dispatch } from 'react';

const DISTANCE_OPTIONS: { value: DistanceCategory; label: string }[] = [
  { value: 'full', label: 'フルマラソン' },
  { value: 'half', label: 'ハーフマラソン' },
  { value: '10k', label: '10km' },
  { value: '5k', label: '5km' },
  { value: 'ultra', label: 'ウルトラ' },
  { value: 'trail', label: 'トレイル' },
  { value: 'relay', label: '駅伝・リレー' },
];

interface FilterPanelProps {
  filters: EventFilters;
  dispatch: Dispatch<FilterAction>;
}

export default function FilterPanel({ filters, dispatch }: FilterPanelProps) {
  const prefecturesByRegion = REGIONS.map(region => ({
    region,
    prefectures: PREFECTURES.filter(p => p.region === region),
  }));

  return (
    <div className="space-y-6">
      {/* テキスト検索 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">キーワード検索</label>
        <input
          type="text"
          value={filters.search}
          onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
          placeholder="大会名・地域・タグ..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 距離カテゴリ */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">種目</label>
        <div className="space-y-1">
          {DISTANCE_OPTIONS.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.distances.includes(opt.value)}
                onChange={() => dispatch({ type: 'TOGGLE_DISTANCE', payload: opt.value })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 都道府県 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">都道府県</label>
        <select
          value={filters.prefecture}
          onChange={e => dispatch({ type: 'SET_PREFECTURE', payload: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">すべて</option>
          {prefecturesByRegion.map(({ region, prefectures }) => (
            <optgroup key={region} label={region}>
              {prefectures.map(p => (
                <option key={p.code} value={p.code}>{p.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* 開催日 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">開催日</label>
        <div className="space-y-2">
          <input
            type="date"
            value={filters.dateRange.from ?? ''}
            onChange={e => dispatch({ type: 'SET_DATE_RANGE', payload: { ...filters.dateRange, from: e.target.value || null } })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="date"
            value={filters.dateRange.to ?? ''}
            onChange={e => dispatch({ type: 'SET_DATE_RANGE', payload: { ...filters.dateRange, to: e.target.value || null } })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* 日本陸連公認 */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.officialOnly}
          onChange={() => dispatch({ type: 'SET_STATUS', payload: '' })}
          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm text-gray-700">日本陸連公認のみ</span>
      </label>

      {/* リセット */}
      <button
        onClick={() => dispatch({ type: 'RESET_FILTERS' })}
        className="w-full text-sm text-gray-500 hover:text-gray-800 border border-gray-300 rounded-lg py-2 transition-colors"
      >
        フィルターをリセット
      </button>
    </div>
  );
}
