import test from 'node:test';
import assert from 'node:assert/strict';
import { ordenarPorPrecio } from '../lib/orden.js';

const prendas = [
  { id: 'casaca', price: 150, has_discount: false },
  { id: 'polo', price: 40, has_discount: false },
  { id: 'vestido', price: 100, has_discount: true, discount_percentage: 70 },
];
const ids = (lista) => lista.map((p) => p.id);

test('ordena de menor a mayor usando el precio con descuento', () => {
  assert.deepEqual(ids(ordenarPorPrecio(prendas, 'menor')), ['vestido', 'polo', 'casaca']);
});

test('ordena de mayor a menor usando el precio con descuento', () => {
  assert.deepEqual(ids(ordenarPorPrecio(prendas, 'mayor')), ['casaca', 'polo', 'vestido']);
});

test('sin orden elegido conserva el orden del catálogo', () => {
  assert.deepEqual(ids(ordenarPorPrecio(prendas, 'recientes')), ['casaca', 'polo', 'vestido']);
});
