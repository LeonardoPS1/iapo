import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyWhatsApp } from '../src/scripts/whatsapp-tests.js';

const rules = { price: 'precio, cuesta', schedule: 'hora, jueves' };

test('matches complete normalized words or phrases, not fragments', () => {
  assert.deepEqual(classifyWhatsApp('¿Cuánto CUESTA?', rules), { outcome: 'price', matches: ['cuesta'] });
  assert.equal(classifyWhatsApp('Ahora te cuento', rules).outcome, 'review');
  assert.equal(classifyWhatsApp('CONSULTA RÁPIDA', { ...rules, price: 'consulta rapida' }).outcome, 'price');
});

test('ambiguous and insufficient messages go to human review with evidence', () => {
  assert.deepEqual(classifyWhatsApp('¿Cuánto cuesta y hay hora?', rules), { outcome: 'review', matches: ['cuesta', 'hora'] });
  assert.deepEqual(classifyWhatsApp('Hola', rules), { outcome: 'review', matches: [] });
});

test('changing rules changes the same case; punctuation-only rules do not match', () => {
  assert.equal(classifyWhatsApp('¿Valor?', { ...rules, price: 'valor' }).outcome, 'price');
  assert.equal(classifyWhatsApp('¿Valor?', { ...rules, price: '???' }).outcome, 'review');
});
