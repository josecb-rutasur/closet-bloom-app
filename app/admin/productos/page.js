'use client';
import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, PackageOpen, Ban, RotateCcw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { C, formatPEN, finalPrice } from '@/lib/palette';
import AdminShell from '@/components/AdminShell';

export default function AdminProductsPage() {
  const [products, setProducts] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState('');

  const supabase = createClient();

  const load = async () => {
    const { data, error: fetchError } = await supabase
      .from('products')
      .select(
        `
        id, title, price, has_discount, discount_percentage, is_sold_out,
        categories ( name ),
        product_images ( image_url, display_order, is_primary )
      `
      )
      .order('display_order', { foreignTable: 'product_images' })
      .order('created_at', { ascending: false });
    if (fetchError) setError('No se pudieron cargar los productos.');
    else setProducts(data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    const { error: deleteError } = await supabase.from('products').delete().eq('id', id);
    if (deleteError) setError('No se pudo eliminar el producto.');
    else setProducts((prev) => prev.filter((p) => p.id !== id));
    setConfirmId(null);
  };

  const toggleSoldOut = async (id, current) => {
    // actualiza la vista al toque para que se sienta instantáneo
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, is_sold_out: !current } : p)));
    const { error: updErr } = await supabase.from('products').update({ is_sold_out: !current }).eq('id', id);
    if (updErr) {
      setError('No se pudo actualizar el estado de "agotado".');
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, is_sold_out: current } : p))); // revertir
    }
  };

  return (
    <AdminShell>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm" style={{ color: C.ink, opacity: 0.7 }}>
          {products ? `${products.length} producto${products.length !== 1 ? 's' : ''}` : 'Cargando...'}
        </p>
        <a
          href="/admin/productos/nuevo"
          className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full text-white"
          style={{ backgroundColor: C.blossom }}
        >
          <Plus size={16} /> Nuevo producto
        </a>
      </div>

      {error && (
        <div className="rounded-2xl p-3 mb-4 text-xs" style={{ backgroundColor: '#F3D9D8', color: '#7A2E2E' }}>
          {error}
        </div>
      )}

      {!products ? null : products.length === 0 ? (
        <div className="text-center py-16 rounded-2xl" style={{ backgroundColor: C.fog }}>
          <PackageOpen className="mx-auto mb-2" size={28} color={C.green} />
          <p className="text-sm" style={{ color: C.green }}>Aún no hay productos. Agrega el primero.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {products.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 p-3 rounded-2xl border"
              style={{ borderColor: C.fog, opacity: p.is_sold_out ? 0.6 : 1 }}
            >
              <div className="relative shrink-0">
                <img
                  src={p.product_images?.[0]?.image_url || 'https://picsum.photos/seed/placeholder/100/120'}
                  alt={p.title}
                  className="w-14 h-16 object-cover rounded-xl"
                  style={{ backgroundColor: C.fog }}
                />
                {p.is_sold_out && (
                  <span
                    className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white rounded-xl"
                    style={{ backgroundColor: 'rgba(58,52,39,0.55)' }}
                  >
                    AGOTADO
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{p.title}</p>
                <p className="text-xs opacity-60 truncate">{p.categories?.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  {p.has_discount ? (
                    <>
                      <span className="text-xs line-through opacity-50">{formatPEN(p.price)}</span>
                      <span className="text-xs font-semibold" style={{ color: C.blossom }}>
                        {formatPEN(finalPrice(p))}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs font-semibold">{formatPEN(p.price)}</span>
                  )}
                </div>
              </div>

              {confirmId === p.id ? (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => remove(p.id)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                    style={{ backgroundColor: '#B23A3A' }}
                  >
                    Confirmar
                  </button>
                  <button onClick={() => setConfirmId(null)} className="text-xs px-3 py-1.5 rounded-full" style={{ backgroundColor: C.fog }}>
                    Cancelar
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => toggleSoldOut(p.id, p.is_sold_out)}
                    className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border whitespace-nowrap"
                    style={
                      p.is_sold_out
                        ? { backgroundColor: C.green, borderColor: C.green, color: '#fff' }
                        : { backgroundColor: 'transparent', borderColor: C.fog, color: C.ink }
                    }
                  >
                    {p.is_sold_out ? (
                      <>
                        <RotateCcw size={13} /> Disponible
                      </>
                    ) : (
                      <>
                        <Ban size={13} /> Agotado
                      </>
                    )}
                  </button>
                  <a href={`/admin/productos/${p.id}/editar`} className="p-2 rounded-full hover:bg-black/5">
                    <Pencil size={16} color={C.green} />
                  </a>
                  <button onClick={() => setConfirmId(p.id)} className="p-2 rounded-full hover:bg-black/5">
                    <Trash2 size={16} color="#B23A3A" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}