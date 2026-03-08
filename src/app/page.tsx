import Link from 'next/link';
import { getAllEvents } from '@/lib/data/events';
import { sortEvents } from '@/lib/utils/filter';
import EventCard from '@/components/events/EventCard';

export default async function HomePage() {
  const allEvents = await getAllEvents();
  const upcoming = sortEvents(
    allEvents.filter(e => e.status !== 'finished' && e.status !== 'cancelled')
  ).slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="text-center py-12 mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          🏃 マラソン大会まとめ
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
          日本全国のマラソン・ランニング大会情報を一覧で確認できます。
          フルマラソンからトレイルラン、ウルトラマラソンまで。
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/events"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            大会を探す
          </Link>
          <Link
            href="/calendar"
            className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            カレンダーで見る
          </Link>
        </div>
      </section>

      {/* 注目大会 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">近日開催の大会</h2>
          <Link href="/events" className="text-sm text-blue-600 hover:underline">
            すべて見る →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcoming.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* 統計 */}
      <section className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        {[
          { label: '掲載大会数', value: allEvents.length },
          { label: '都道府県', value: new Set(allEvents.map(e => e.venue.prefectureCode)).size },
          { label: '陸連公認', value: allEvents.filter(e => e.isOfficial).length },
          { label: '受付中', value: allEvents.filter(e => e.status === 'open').length },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
