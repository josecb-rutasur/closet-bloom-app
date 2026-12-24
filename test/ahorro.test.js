import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularAhorro } from '../lib/ahorro.js';

test('calcula el ahorro en soles de una prenda con descuento', () => {
  assert.equal(calcularAhorro({ price: 89.9, has_discount: true, discount_percentage: 20 }), 17.98);
});

test('sin descuento no hay ahorro', () => {
  assert.equal(calcularAhorro({ price: 89.9, has_discount: false, discount_percentage: 20 }), 0);
});

test('con descuento activo pero sin porcentaje no hay ahorro', () => {
  assert.equal(calcularAhorro({ price: 89.9, has_discount: true, discount_percentage: null }), 0);
});
