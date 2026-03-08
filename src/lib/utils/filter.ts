import { MarathonEvent } from '@/types/event';
import { EventFilters } from '@/types/filters';

export function applyFilters(events: MarathonEvent[], filters: EventFilters): MarathonEvent[] {
  return events.filter(event => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matches =
        event.name.toLowerCase().includes(q) ||
        event.venue.name.toLowerCase().includes(q) ||
        event.venue.prefecture.toLowerCase().includes(q) ||
        event.venue.address.toLowerCase().includes(q) ||
        event.tags?.some(t => t.toLowerCase().includes(q)) ||
        event.description?.toLowerCase().includes(q);
      if (!matches) return false;
    }

    if (filters.prefecture) {
      if (event.venue.prefectureCode !== filters.prefecture) return false;
    }

    if (filters.distances.length > 0) {
      const hasMatch = event.distances.some(d => filters.distances.includes(d.category));
      if (!hasMatch) return false;
    }

    if (filters.dateRange.from) {
      if (event.raceDate < filters.dateRange.from) return false;
    }
    if (filters.dateRange.to) {
      if (event.raceDate > filters.dateRange.to) return false;
    }

    if (filters.status) {
      if (event.status !== filters.status) return false;
    }

    if (filters.officialOnly && !event.isOfficial) return false;

    return true;
  });
}

export function sortEvents(events: MarathonEvent[], order: 'date-asc' | 'date-desc' = 'date-asc'): MarathonEvent[] {
  return [...events].sort((a, b) => {
    const diff = a.raceDate.localeCompare(b.raceDate);
    return order === 'date-asc' ? diff : -diff;
  });
}
