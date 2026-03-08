'use client';

import { useMemo, useState } from 'react';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { ja } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { MarathonEvent } from '@/types/event';
import Link from 'next/link';

const localizer = dateFnsLocalizer({
  format: (date: Date, fmt: string) => format(date, fmt, { locale: ja }),
  parse: (value: string, fmt: string, base: Date) => parse(value, fmt, base, { locale: ja }),
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales: { ja },
});

const messages = {
  month: '月',
  week: '週',
  day: '日',
  agenda: '一覧',
  today: '今日',
  previous: '前',
  next: '次',
  showMore: (count: number) => `+${count}件`,
  noEventsInRange: 'この期間に大会はありません',
};

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: MarathonEvent;
}

export default function EventCalendar({ events }: { events: MarathonEvent[] }) {
  const [selected, setSelected] = useState<MarathonEvent | null>(null);

  const calendarEvents: CalendarEvent[] = useMemo(() =>
    events.map(e => ({
      id: e.id,
      title: e.name,
      start: new Date(e.raceDate + 'T00:00:00'),
      end: new Date((e.raceDateEnd ?? e.raceDate) + 'T23:59:59'),
      resource: e,
    })), [events]);

  return (
    <div>
      <div className="h-[640px] bg-white rounded-xl border border-gray-200 p-4">
        <Calendar
          localizer={localizer}
          events={calendarEvents}
          culture="ja"
          messages={messages}
          views={[Views.MONTH, Views.AGENDA]}
          defaultView={Views.MONTH}
          defaultDate={new Date()}
          onSelectEvent={(ev: CalendarEvent) => setSelected(ev.resource)}
          eventPropGetter={() => ({
            style: { backgroundColor: '#2563eb', borderRadius: '4px', border: 'none' },
          })}
        />
      </div>

      {/* 選択された大会のポップアップ */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-lg text-gray-900 mb-2">{selected.name}</h3>
            <p className="text-sm text-gray-600 mb-1">{new Date(selected.raceDate + 'T00:00:00').toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p className="text-sm text-gray-500 mb-4">📍 {selected.venue.prefecture} · {selected.venue.name}</p>
            <div className="flex gap-3">
              <Link
                href={`/events/${selected.id}`}
                className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                onClick={() => setSelected(null)}
              >
                詳細を見る
              </Link>
              <button
                onClick={() => setSelected(null)}
                className="flex-1 text-center border border-gray-300 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
