export const C = {
  fog: '#DDD3C9',
  berry: '#ECC4C3',
  blossom: '#B97D7B',
  mauve: '#928E5E',
  green: '#575527',
  cream: '#FBF8F3',
  ink: '#3A3427',
};

export const CATEGORIES = [
  'Polos & Tops',
  'Vestidos',
  'Blusas & Camisas',
  'Pantalones & Jeans',
  'Chompas & Casacas',
  'Accesorios',
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Talla única'];

export const COLOR_OPTIONS = [
  { name: 'Negro', hex: '#1A1A1A' },
  { name: 'Blanco', hex: '#FFFFFF' },
  { name: 'Beige', hex: '#E8DFCE' },
  { name: 'Berry Good', hex: '#ECC4C3' },
  { name: 'Usu Koubai Blossom', hex: '#B97D7B' },
  { name: 'Meadow Mauve', hex: '#928E5E' },
  { name: 'Soldier Green', hex: '#575527' },
];

export const formatPEN = (n) => `S/ ${Number(n).toFixed(2)}`;

export const finalPrice = (p) =>
  p.has_discount ? p.price * (1 - p.discount_percentage / 100) : p.price;

export const colorHex = (name) => COLOR_OPTIONS.find((c) => c.name === name)?.hex || '#CCCCCC';

export function whatsappUrl(settings, product, imageUrl) {
  const base = settings?.whatsapp_default_message || 'Hola, estoy interesad@ en esta prenda:';
  const detail = product ? `\n${product.title} — ${formatPEN(finalPrice(product))}` : '';
  const photoLine = imageUrl ? `\nFoto: ${imageUrl}` : '';
  const text = encodeURIComponent(`${base}${detail}${photoLine}`);
  const number = (settings?.whatsapp_number || '').replace(/[^0-9]/g, '');
  return `https://wa.me/${number}?text=${text}`;
}