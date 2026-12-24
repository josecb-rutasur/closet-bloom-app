'use client';
import { useMemo, useState } from 'react';
import StoreHeader from './StoreHeader';
import Hero from './Hero';
import FilterBar from './FilterBar';
import ProductCard from './ProductCard';
import Footer from './Footer';
import WhatsAppPickerModal from './WhatsAppPickerModal';
import { C } from '@/lib/palette';
import { coincideBusqueda } from '@/lib/busqueda';
import { ordenarPorPrecio } from '@/lib/orden';
import { PackageOpen } from 'lucide-react';

export default function StoreClient({ products, settings }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todo');
  const [activeSize, setActiveSize] = useState('Todo');
  const [orden, setOrden] = useState('recientes');

  const filtered = useMemo(() => {
    const visibles = products.filter((p) => {
      const matchesQuery = coincideBusqueda(p.title, query);
      const matchesCategory = category === 'Todo' || p.categories?.name === category;
      const sizes = p.product_sizes?.map((s) => s.sizes?.label) || [];
      const matchesSize = activeSize === 'Todo' || sizes.includes(activeSize);
      return matchesQuery && matchesCategory && matchesSize;
    });
    return ordenarPorPrecio(visibles, orden);
  }, [products, query, category, activeSize, orden]);

  return (
    <div>
      <StoreHeader storeName={settings.store_name} query={query} onQuery={setQuery} />
      <Hero />
      <FilterBar category={category} onCategory={setCategory} activeSize={activeSize} onSize={setActiveSize} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 pt-6">
        <label className="flex items-center justify-end gap-2 text-xs mb-4" style={{ color: C.ink }}>
          Ordenar por
          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            className="rounded-full border px-3 py-1 bg-transparent"
            style={{ borderColor: C.fog }}
          >
            <option value="recientes">Más recientes</option>
            <option value="menor">Precio: menor a mayor</option>
            <option value="mayor">Precio: mayor a menor</option>
          </select>
        </label>
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <PackageOpen className="mx-auto mb-3" size={32} color={C.mauve} />
            <p className="font-display text-xl" style={{ color: C.green }}>
              No encontramos prendas con esos filtros
            </p>
            <p className="text-sm mt-1" style={{ color: C.ink, opacity: 0.7 }}>
              Prueba con otra categoría, talla o búsqueda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>

      <Footer storeName={settings.store_name} />
      <WhatsAppPickerModal products={products} settings={settings} />
    </div>
  );
}