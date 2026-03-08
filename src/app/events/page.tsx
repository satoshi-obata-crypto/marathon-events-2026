'use client';

import { useEffect, useState, Suspense } from 'react';
import { MarathonEvent } from '@/types/event';
import EventList from '@/components/events/EventList';
import FilterPanel from '@/components/filters/FilterPanel';
import { useFilters } from '@/hooks/useFilters';

function EventsContent() {
  const [events, setEvents] = useState<MarathonEvent[]>([]);
  const { filters, dispatch } = useFilters();

  useEffect(() => {
    fetch('/api/events')
      .then(r => r.json())
      .then(data => setEvents(data.events));
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <aside className="lg:w-64 shrink-0">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-bold text-gray-800 mb-4">絞り込み</h2>
          <FilterPanel filters={filters} dispatch={dispatch} />
        </div>
      </aside>
      <div className="flex-1">
        <EventList initialEvents={events} filters={filters} />
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">大会一覧</h1>
      <Suspense fallback={<div className="text-gray-500">読み込み中...</div>}>
        <EventsContent />
      </Suspense>
    </div>
  );
}
