import { finalPrice } from './palette.js';

// Devuelve una copia ordenada; la lista original no cambia.
export function ordenarPorPrecio(products, orden) {
  if (orden === 'menor') return [...products].sort((a, b) => finalPrice(a) - finalPrice(b));
  if (orden === 'mayor') return [...products].sort((a, b) => finalPrice(b) - finalPrice(a));
  return [...products];
}
