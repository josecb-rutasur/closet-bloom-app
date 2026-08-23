'use client';
import { useMemo, useState } from 'react';
import { MessageCircle, X, Search, PackageOpen } from 'lucide-react';
import { C, formatPEN, finalPrice } from '@/lib/palette';
import { openWhatsAppChat } from '@/lib/shareWhatsApp';

export default function WhatsAppPickerModal({ products, settings }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter((p) => p.title.toLowerCase().includes(q) || p.categories?.name?.toLowerCase().includes(q));
  }, [products, query]);

  const selectProduct = (product) => {
    if (product.is_sold_out) return;
    const imageUrl = product.product_images?.[0]?.image_url;
    openWhatsAppChat(product, settings, imageUrl);
    setOpen(false);
    setQuery('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center justify-center rounded-full shadow-lg w-14 h-14"
        style={{ backgroundColor: C.mauve }}
        aria-label="Consultar por WhatsApp"
      >
        <MessageCircle color="#fff" size={26} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          style={{ backgroundColor: 'rgba(58,52,39,0.55)' }}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full sm:max-w-md sm:rounded-3xl rounded-t-3xl overflow-hidden max-h-[85vh] flex flex-col"
            style={{ backgroundColor: C.cream }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 pb-3 border-b flex items-center justify-between" style={{ borderColor: C.fog }}>
              <div>
                <p className="font-display text-xl" style={{ color: C.green }}>
                  ¿Sobre qué prenda quieres consultar?
                </p>
                <p className="text-xs mt-0.5" style={{ color: C.ink, opacity: 0.65 }}>
                  Selecciona una para escribirnos por WhatsApp.
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-full hover:bg-black/5 shrink-0 ml-2">
                <X size={18} color={C.ink} />
              </button>
            </div>

            <div className="px-5 pt-3">
              <div className="flex items-center gap-2 rounded-full px-4 py-2" style={{ backgroundColor: C.fog }}>
                <Search size={15} color={C.green} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar prenda..."
                  className="bg-transparent outline-none text-sm w-full"
                  style={{ color: C.ink }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-3">
              {filtered.length === 0 ? (
                <div className="text-center py-10">
                  <PackageOpen className="mx-auto mb-2" size={24} color={C.mauve} />
                  <p className="text-sm" style={{ color: C.ink, opacity: 0.7 }}>No encontramos ninguna prenda con eso.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {filtered.map((p) => {
                    const hasDiscount = p.has_discount && p.discount_percentage > 0;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={p.is_sold_out}
                        onClick={() => selectProduct(p)}
                        className="flex items-center gap-3 p-2 rounded-2xl hover:bg-black/5 text-left disabled:hover:bg-transparent disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="relative shrink-0">
                          <img
                            src={p.product_images?.[0]?.image_url || 'https://picsum.photos/seed/placeholder/100/120'}
                            alt={p.title}
                            className="w-12 h-14 object-cover rounded-xl"
                            style={{ backgroundColor: C.fog }}
                          />
                          {p.is_sold_out && (
                            <span
                              className="absolute inset-0 flex items-center justify-center text-[7px] font-bold text-white rounded-xl"
                              style={{ backgroundColor: 'rgba(58,52,39,0.55)' }}
                            >
                              AGOTADO
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{p.title}</p>
                          <p className="text-[11px] opacity-60 truncate">{p.categories?.name}</p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            {hasDiscount ? (
                              <>
                                <span className="text-[11px] line-through opacity-50">{formatPEN(p.price)}</span>
                                <span className="text-xs font-semibold" style={{ color: C.blossom }}>
                                  {formatPEN(finalPrice(p))}
                                </span>
                              </>
                            ) : (
                              <span className="text-xs font-semibold">{formatPEN(p.price)}</span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}