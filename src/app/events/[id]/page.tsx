import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllEvents, getEventById } from '@/lib/data/events';
import { formatDateJa, daysUntil } from '@/lib/utils/date';
import EventBadge from '@/components/events/EventBadge';
import StatusBadge from '@/components/events/StatusBadge';

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map(e => ({ id: e.id }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  const days = daysUntil(event.raceDate);

  return (
    <div className="max-w-3xl">
      <Link href="/events" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
        ← 大会一覧に戻る
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {event.distances.map((d, i) => <EventBadge key={i} category={d.category} />)}
          <StatusBadge status={event.status} />
          {event.isOfficial && (
            <span className="inline-block text-xs font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-700">
              日本陸連公認
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-1">{event.name}</h1>
        {event.edition && <p className="text-sm text-gray-400 mb-6">{event.edition}</p>}

        {/* 開催日 */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs text-blue-500 font-semibold mb-0.5">開催日</p>
            <p className="text-lg font-bold text-blue-800">{formatDateJa(event.raceDate)}</p>
          </div>
          {days >= 0 && event.status !== 'finished' && (
            <span className="text-2xl font-bold text-orange-500">
              {days === 0 ? '本日！' : `あと${days}日`}
            </span>
          )}
        </div>

        {/* 会場 */}
        <section className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-2">開催地</h2>
          <p className="text-gray-800 font-medium">{event.venue.name}</p>
          <p className="text-sm text-gray-500">{event.venue.address}</p>
        </section>

        {/* 距離・料金 */}
        <section className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 mb-2">種目</h2>
          <div className="space-y-2">
            {event.distances.map((d, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  <EventBadge category={d.category} />
                  <span className="text-sm font-medium text-gray-800">{d.label}</span>
                  {d.capacity && <span className="text-xs text-gray-400">定員 {d.capacity.toLocaleString()}名</span>}
                </div>
                {d.entryFee && (
                  <span className="text-sm font-semibold text-gray-700">
                    ¥{d.entryFee.toLocaleString()}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* エントリー */}
        {event.entryPeriod && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 mb-2">エントリー</h2>
            <p className="text-sm text-gray-700">
              {formatDateJa(event.entryPeriod.opensAt)} ～ {formatDateJa(event.entryPeriod.closesAt)}
            </p>
            {event.entryPeriod.platform && (
              <p className="text-sm text-gray-500 mt-1">
                受付サイト: {event.entryPeriod.platform}
              </p>
            )}
          </section>
        )}

        {/* 説明 */}
        {event.description && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 mb-2">大会について</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{event.description}</p>
          </section>
        )}

        {/* タグ */}
        {event.tags && event.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {event.tags.map(tag => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* 公式サイト */}
        {event.website && (
          <a
            href={event.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            公式サイトを見る →
          </a>
        )}
      </div>
    </div>
  );
}
