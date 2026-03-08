import { getAllEvents } from '@/lib/data/events';
import EventCalendar from '@/components/calendar/EventCalendar';

export default async function CalendarPage() {
  const events = await getAllEvents();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">カレンダー</h1>
      <EventCalendar events={events} />
    </div>
  );
}
