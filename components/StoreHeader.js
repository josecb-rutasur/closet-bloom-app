'use client';
import { Search, Lock } from 'lucide-react';
import { C } from '@/lib/palette';

export default function StoreHeader({ storeName, query, onQuery }) {
  return (
    <header
      className="sticky top-0 z-30 backdrop-blur border-b"
      style={{ backgroundColor: `${C.cream}E6`, borderColor: C.fog }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <a href="/" className="font-display text-2xl sm:text-3xl tracking-tight" style={{ color: C.green }}>
          {storeName}
        </a>
        <div className="flex items-center gap-3 flex-1 justify-end">
          <div
            className="hidden sm:flex items-center gap-2 rounded-full px-4 py-2 flex-1 max-w-xs"
            style={{ backgroundColor: C.fog }}
          >
            <Search size={16} color={C.green} />
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Buscar prendas..."
              className="bg-transparent outline-none text-sm w-full"
              style={{ color: C.ink }}
            />
          </div>
          <a
            href="/admin/login"
            aria-label="Acceder al panel del administrador"
            className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full hover:opacity-80 transition-opacity"
            style={{ backgroundColor: C.fog }}
          >
            <Lock size={15} color={C.green} />
          </a>
        </div>
      </div>
      <div className="sm:hidden px-4 pb-3">
        <div className="flex items-center gap-2 rounded-full px-4 py-2" style={{ backgroundColor: C.fog }}>
          <Search size={16} color={C.green} />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Buscar prendas..."
            className="bg-transparent outline-none text-sm w-full"
            style={{ color: C.ink }}
          />
        </div>
      </div>
    </header>
  );
}