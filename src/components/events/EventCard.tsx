import Link from 'next/link';
import { MarathonEvent } from '@/types/event';
import { formatDateJa, daysUntil } from '@/lib/utils/date';
import EventBadge from './EventBadge';
import StatusBadge from './StatusBadge';

interface EventCardProps {
  event: MarathonEvent;
}

export default function EventCard({ event }: EventCardProps) {
  const primary = event.distances[0];
  const days = daysUntil(event.raceDate);
  const showCountdown = days >= 0 && days <= 90 && event.status !== 'finished' && event.status !== 'cancelled';

  return (
    <Link href={`/events/${event.id}`}>
      <div className="group rounded-xl border border-gray-200 bg-white p-5 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer h-full flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap gap-1">
            <EventBadge category={primary.category} />
            {event.distances.length > 1 && (
              <span className="text-xs text-gray-400">+{event.distances.length - 1}</span>
            )}
          </div>
          <StatusBadge status={event.status} />
        </div>

        <h3 className="font-bold text-gray-900 text-base leading-tight mb-1 group-hover:text-blue-700 transition-colors">
          {event.name}
        </h3>

        <p className="text-sm text-gray-600 mb-1">{formatDateJa(event.raceDate)}</p>
        <p className="text-sm text-gray-500 mb-3">
          📍 {event.venue.prefecture} · {event.venue.name}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {event.isOfficial && (
              <span className="text-xs text-blue-600 font-medium">陸連公認</span>
            )}
            {primary.entryFee && (
              <span className="text-xs text-gray-500">¥{primary.entryFee.toLocaleString()}</span>
            )}
          </div>
          {showCountdown && (
            <span className="text-xs font-semibold text-orange-600">
              {days === 0 ? '本日開催' : `あと${days}日`}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
