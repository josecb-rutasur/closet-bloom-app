import { notFound } from 'next/navigation';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import ProductGallery from '@/components/ProductGallery';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import WhatsAppInquiryButton from '@/components/WhatsAppInquiryButton';
import { C, formatPEN, finalPrice } from '@/lib/palette';
import { calcularAhorro } from '@/lib/ahorro';

export const revalidate = 0;

export default async function ProductPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from('products')
    .select(
      `
      *,
      categories ( name ),
      product_images ( image_url, display_order, is_primary ),
      product_colors ( colors ( name, hex_code ) ),
      product_sizes ( sizes ( label, sort_order ) )
    `
    )
    .eq('id', id)
    .eq('is_active', true)
    .order('display_order', { foreignTable: 'product_images' })
    .single();

  if (!product) return notFound();

  const { data: settings } = await supabase.from('site_settings').select('*').single();

  const hasDiscount = product.has_discount && product.discount_percentage > 0;
  const images = (product.product_images || []).map((i) => i.image_url);
  const colors = (product.product_colors || []).map((c) => c.colors).filter(Boolean);
  const sizes = (product.product_sizes || [])
    .map((s) => s.sizes)
    .filter(Boolean)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((s) => s.label);

  return (
    <div style={{ backgroundColor: C.cream, minHeight: '100vh' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <a href="/" className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100 mb-4 w-fit">
          <ArrowLeft size={14} /> Volver a la tienda
        </a>

        <div className="grid sm:grid-cols-2 gap-8 sm:gap-10 bg-white rounded-3xl overflow-hidden" style={{ backgroundColor: '#fff' }}>
          <ProductGallery images={images} title={product.title} />

          <div className="p-6 sm:py-8 sm:pr-8">
            <div className="flex items-center gap-2">
              <p className="text-[11px] uppercase tracking-wide" style={{ color: C.mauve }}>
                {product.categories?.name}
              </p>
              {product.is_sold_out && (
                <span
                  className="text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: C.green }}
                >
                  AGOTADO
                </span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl mt-1" style={{ color: C.green }}>
              {product.title}
            </h1>

            <div className="flex items-center gap-2 mt-3">
              {hasDiscount ? (
                <>
                  <span className="text-sm line-through opacity-50">{formatPEN(product.price)}</span>
                  <span className="text-lg font-semibold" style={{ color: C.blossom }}>
                    {formatPEN(finalPrice(product))}
                  </span>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: C.blossom }}
                  >
                    -{product.discount_percentage}%
                  </span>
                </>
              ) : (
                <span className="text-lg font-semibold">{formatPEN(product.price)}</span>
              )}
            </div>

            {hasDiscount && (
              <p className="text-xs font-semibold mt-1" style={{ color: C.green }}>
                Ahorras {formatPEN(calcularAhorro(product))}
              </p>
            )}

            <p className="text-sm mt-4 leading-relaxed" style={{ color: C.ink, opacity: 0.85, whiteSpace: 'pre-wrap' }}>
              {product.description}
            </p>

            {colors.length > 0 && (
              <div className="mt-5">
                <p className="text-xs uppercase tracking-wide mb-2" style={{ color: C.mauve }}>
                  Colores
                </p>
                <div className="flex gap-2 flex-wrap">
                  {colors.map((c) => (
                    <span
                      key={c.name}
                      className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border"
                      style={{ borderColor: C.fog }}
                    >
                      <span
                        className="w-3 h-3 rounded-full border"
                        style={{ backgroundColor: c.hex_code, borderColor: C.fog }}
                      />
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {sizes.length > 0 && (
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide mb-2" style={{ color: C.mauve }}>
                  Tallas disponibles
                </p>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ backgroundColor: C.fog, color: C.ink }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <WhatsAppInquiryButton
              product={product}
              settings={settings}
              imageUrl={images[0]}
              disabled={product.is_sold_out}
              style={{ backgroundColor: C.mauve }}
            >
              <MessageCircle size={18} />
              {product.is_sold_out ? 'Prenda agotada' : 'Consultar por WhatsApp'}
            </WhatsAppInquiryButton>
          </div>
        </div>
      </div>
      <FloatingWhatsApp settings={settings} />
    </div>
  );
}