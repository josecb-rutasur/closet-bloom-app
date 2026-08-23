import { C, formatPEN, finalPrice } from '@/lib/palette';

export default function ProductCard({ product }) {
  const hasDiscount = product.has_discount && product.discount_percentage > 0;
  const cover = product.product_images?.[0]?.image_url || 'https://picsum.photos/seed/placeholder/600/800';
  const colors = product.product_colors?.map((c) => c.colors).filter(Boolean) || [];

  return (
    <a href={`/producto/${product.id}`} className="text-left group block">
      <div className="relative rounded-2xl overflow-hidden" style={{ backgroundColor: C.fog }}>
        <img
          src={cover}
          alt={product.title}
          className="w-full aspect-[3/4] object-cover transition-transform duration-300 group-hover:scale-105"
          style={{ opacity: product.is_sold_out ? 0.55 : 1 }}
        />
        {hasDiscount && !product.is_sold_out && (
          <span
            className="absolute top-2 left-2 text-xs font-semibold px-2 py-1 rounded-full text-white"
            style={{ backgroundColor: C.blossom }}
          >
            -{product.discount_percentage}%
          </span>
        )}
        {product.is_sold_out && (
          <span
            className="absolute inset-0 flex items-center justify-center text-xs font-bold tracking-wide text-white"
            style={{ backgroundColor: 'rgba(58,52,39,0.45)' }}
          >
            AGOTADO
          </span>
        )}
      </div>
      <p className="text-[11px] uppercase tracking-wide mt-3" style={{ color: C.mauve }}>
        {product.categories?.name || ''}
      </p>
      <p className="text-sm font-medium mt-0.5" style={{ color: C.ink }}>
        {product.title}
      </p>
      <div className="flex items-center gap-2 mt-1">
        {hasDiscount ? (
          <>
            <span className="text-xs line-through opacity-50">{formatPEN(product.price)}</span>
            <span className="text-sm font-semibold" style={{ color: C.blossom }}>
              {formatPEN(finalPrice(product))}
            </span>
          </>
        ) : (
          <span className="text-sm font-semibold">{formatPEN(product.price)}</span>
        )}
      </div>
      {colors.length > 0 && (
        <div className="flex items-center gap-1 mt-2">
          {colors.slice(0, 4).map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="w-3.5 h-3.5 rounded-full border"
              style={{ backgroundColor: c.hex_code, borderColor: C.fog }}
            />
          ))}
          {colors.length > 4 && <span className="text-[10px] opacity-60">+{colors.length - 4}</span>}
        </div>
      )}
    </a>
  );
}