import test from 'node:test';
import assert from 'node:assert/strict';
import { finalPrice, formatPEN, whatsappUrl } from '../lib/palette.js';

test('aplica el porcentaje de descuento al precio', () => {
  assert.equal(finalPrice({ price: 100, has_discount: true, discount_percentage: 20 }), 80);
});

test('sin descuento, el precio final es el precio original', () => {
  assert.equal(finalPrice({ price: 59.9, has_discount: false, discount_percentage: 20 }), 59.9);
});

test('muestra el precio en soles con dos decimales', () => {
  assert.equal(formatPEN(45), 'S/ 45.00');
});

test('el enlace de WhatsApp usa solo los dígitos del número configurado', () => {
  const url = whatsappUrl({ whatsapp_number: '+51 900-000-000' });
  assert.ok(url.startsWith('https://wa.me/51900000000?text='));
});
