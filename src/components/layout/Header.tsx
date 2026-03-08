import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-blue-700 hover:text-blue-800">
          🏃 マラソン大会まとめ
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/events" className="text-sm text-gray-600 hover:text-blue-700 font-medium transition-colors">
            大会一覧
          </Link>
          <Link href="/calendar" className="text-sm text-gray-600 hover:text-blue-700 font-medium transition-colors">
            カレンダー
          </Link>
        </nav>
      </div>
    </header>
  );
}
