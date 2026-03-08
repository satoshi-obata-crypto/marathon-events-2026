'use client';

import { useReducer, useCallback, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { EventFilters, FilterAction, DateRange } from '@/types/filters';
import { DistanceCategory } from '@/types/event';

export const initialFilters: EventFilters = {
  search: '',
  prefecture: '',
  distances: [],
  dateRange: { from: null, to: null },
  status: '',
  surface: '',
  officialOnly: false,
};

function filterReducer(state: EventFilters, action: FilterAction): EventFilters {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_PREFECTURE':
      return { ...state, prefecture: action.payload };
    case 'TOGGLE_DISTANCE': {
      const exists = state.distances.includes(action.payload);
      return {
        ...state,
        distances: exists
          ? state.distances.filter(d => d !== action.payload)
          : [...state.distances, action.payload],
      };
    }
    case 'SET_DATE_RANGE':
      return { ...state, dateRange: action.payload };
    case 'SET_STATUS':
      return { ...state, status: action.payload };
    case 'RESET_FILTERS':
      return initialFilters;
    default:
      return state;
  }
}

function filtersFromParams(searchParams: URLSearchParams): EventFilters {
  return {
    search: searchParams.get('search') ?? '',
    prefecture: searchParams.get('prefecture') ?? '',
    distances: searchParams.getAll('distance') as DistanceCategory[],
    dateRange: {
      from: searchParams.get('dateFrom') ?? null,
      to: searchParams.get('dateTo') ?? null,
    } as DateRange,
    status: '' as const,
    surface: '' as const,
    officialOnly: searchParams.get('officialOnly') === 'true',
  };
}

export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filters, dispatch] = useReducer(
    filterReducer,
    searchParams ? filtersFromParams(searchParams) : initialFilters
  );

  // URLにフィルター状態を同期
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.prefecture) params.set('prefecture', filters.prefecture);
    filters.distances.forEach(d => params.append('distance', d));
    if (filters.dateRange.from) params.set('dateFrom', filters.dateRange.from);
    if (filters.dateRange.to) params.set('dateTo', filters.dateRange.to);
    if (filters.officialOnly) params.set('officialOnly', 'true');
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [filters, pathname, router]);

  return { filters, dispatch };
}
