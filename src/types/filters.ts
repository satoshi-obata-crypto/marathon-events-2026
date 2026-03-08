import { DistanceCategory, EventStatus, Surface } from './event';

export interface DateRange {
  from: string | null;
  to: string | null;
}

export interface EventFilters {
  search: string;
  prefecture: string;
  distances: DistanceCategory[];
  dateRange: DateRange;
  status: EventStatus | '';
  surface: Surface | '';
  officialOnly: boolean;
}

export type FilterAction =
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_PREFECTURE'; payload: string }
  | { type: 'TOGGLE_DISTANCE'; payload: DistanceCategory }
  | { type: 'SET_DATE_RANGE'; payload: DateRange }
  | { type: 'SET_STATUS'; payload: EventStatus | '' }
  | { type: 'RESET_FILTERS' };
