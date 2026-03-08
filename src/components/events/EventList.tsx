'use client';

import { MarathonEvent } from '@/types/event';
import { EventFilters } from '@/types/filters';
import { applyFilters, sortEvents } from '@/lib/utils/filter';
import { useMemo } from 'react';
import EventCard from './EventCard';

interface EventListProps {
  initialEvents: MarathonEvent[];
  filters: EventFilters;
}

export default function EventList({ initialEvents, filters }: EventListProps) {
  const events = useMemo(() => {
    const filtered = applyFilters(initialEvents, filters);
    return sortEvents(filtered);
  }, [initialEvents, filters]);

  if (events.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p className="text-lg">条件に合う大会が見つかりませんでした。</p>
        <p className="text-sm mt-1">検索条件を変えてお試しください。</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">{events.length}件の大会</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
