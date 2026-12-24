import test from 'node:test';
import assert from 'node:assert/strict';
import { coincideBusqueda } from '../lib/busqueda.js';

test('encuentra la prenda aunque se escriba sin tilde', () => {
  assert.equal(coincideBusqueda('Pantalón de lino', 'pantalon'), true);
});

test('no distingue mayúsculas y ignora espacios sobrantes', () => {
  assert.equal(coincideBusqueda('Vestido floral', '  VESTIDO '), true);
});

test('no devuelve prendas que no coinciden', () => {
  assert.equal(coincideBusqueda('Vestido floral', 'casaca'), false);
});
