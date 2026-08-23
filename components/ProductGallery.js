'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { C } from '@/lib/palette';

export default function ProductGallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const pics = images.length ? images : ['https://picsum.photos/seed/placeholder/600/800'];

  return (
    <div className="relative">
      <img src={pics[index]} alt={title} className="w-full aspect-[3/4] object-cover" />
      {pics.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + pics.length) % pics.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1.5"
          >
            <ChevronLeft size={18} color={C.green} />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % pics.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1.5"
          >
            <ChevronRight size={18} color={C.green} />
          </button>
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {pics.map((_, i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: i === index ? C.blossom : '#ffffffaa' }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
