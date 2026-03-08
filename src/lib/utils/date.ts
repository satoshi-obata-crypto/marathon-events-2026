export function formatDateJa(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
}

export function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatMonthYear(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long' });
}

export function isUpcoming(dateStr: string): boolean {
  return new Date(dateStr + 'T00:00:00') >= new Date();
}

export function daysUntil(dateStr: string): number {
  const now = new Date();
  const race = new Date(dateStr + 'T00:00:00');
  return Math.ceil((race.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}
