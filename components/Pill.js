'use client';
import { C } from '@/lib/palette';

export default function Pill({ children, active, onClick, small }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border transition-colors ${small ? 'text-xs px-3 py-1' : 'text-sm px-4 py-1.5'}`}
      style={{
        borderColor: active ? C.blossom : C.fog,
        backgroundColor: active ? C.blossom : 'transparent',
        color: active ? '#fff' : C.ink,
      }}
    >
      {children}
    </button>
  );
}
