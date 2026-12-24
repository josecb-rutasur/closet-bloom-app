import { finalPrice } from './palette.js';

// Monto en soles que se ahorra la clienta. Sin descuento válido devuelve 0.
export function calcularAhorro(product) {
  if (!product.has_discount || !(product.discount_percentage > 0)) return 0;
  return Math.round((product.price - finalPrice(product)) * 100) / 100;
}
