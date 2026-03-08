import { NextRequest, NextResponse } from 'next/server';
import { getAllEvents } from '@/lib/data/events';
import { applyFilters, sortEvents } from '@/lib/utils/filter';
import { DistanceCategory, EventStatus } from '@/types/event';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const search = searchParams.get('search') ?? '';
  const prefecture = searchParams.get('prefecture') ?? '';
  const distances = searchParams.getAll('distance') as DistanceCategory[];
  const dateFrom = searchParams.get('dateFrom') ?? null;
  const dateTo = searchParams.get('dateTo') ?? null;
  const status = (searchParams.get('status') ?? '') as EventStatus | '';
  const officialOnly = searchParams.get('officialOnly') === 'true';

  const allEvents = await getAllEvents();
  const filtered = applyFilters(allEvents, {
    search,
    prefecture,
    distances,
    dateRange: { from: dateFrom, to: dateTo },
    status,
    surface: '',
    officialOnly,
  });

  const sorted = sortEvents(filtered);

  return NextResponse.json({ events: sorted, total: sorted.length });
}
