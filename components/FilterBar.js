'use client';
import { C, CATEGORIES, SIZES } from '@/lib/palette';
import Pill from './Pill';

export default function FilterBar({ category, onCategory, activeSize, onSize }) {
  return (
    <div className="border-b" style={{ borderColor: C.fog, backgroundColor: C.cream }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-2">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['Todo', ...CATEGORIES].map((cat) => (
            <Pill key={cat} active={category === cat} onClick={() => onCategory(cat)}>
              {cat}
            </Pill>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['Todo', ...SIZES].map((s) => (
            <Pill key={s} small active={activeSize === s} onClick={() => onSize(s)}>
              {s}
            </Pill>
          ))}
        </div>
      </div>
    </div>
  );
}
