import { EventStatus } from '@/types/event';

const STATUS_CONFIG: Record<EventStatus, { label: string; color: string }> = {
  upcoming: { label: '開催予定', color: 'bg-blue-100 text-blue-700' },
  open:     { label: '受付中', color: 'bg-green-100 text-green-700' },
  closed:   { label: '締切', color: 'bg-red-100 text-red-700' },
  cancelled:{ label: '中止', color: 'bg-gray-200 text-gray-600' },
  finished: { label: '終了', color: 'bg-gray-100 text-gray-500' },
};

export default function StatusBadge({ status }: { status: EventStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${config.color}`}>
      {config.label}
    </span>
  );
}
