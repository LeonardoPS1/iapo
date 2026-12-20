import test from 'node:test';
import assert from 'node:assert/strict';
import { compareBatch, parseBatch } from '../src/scripts/whatsapp-batch.js';
const bank = { version: 1, cases: [{ message: 'precio', expected: 'price' }, { message: 'hora', expected: 'schedule' }], a: { price: 'precio', schedule: 'hora' }, b: { price: 'hora', schedule: '' } };
test('counts exact matches and exposes both classifications', () => {
  const actual = compareBatch(bank);
  assert.deepEqual([actual.a, actual.b], [2, 0]);
  assert.deepEqual(actual.rows[1], { message: 'hora', expected: 'schedule', a: 'schedule', b: 'price' });
});
test('imports only validated bounded data', () => {
  assert.deepEqual(parseBatch(JSON.stringify(bank)), bank);
  for (const bad of [{...bank, version: 2}, {...bank, cases: [{message: 'a', expected:'other'}]}, {...bank, cases: Array(31).fill(bank.cases[0])}, {...bank, a: { price: 3, schedule: '' }}]) {
    assert.throws(() => parseBatch(JSON.stringify(bad)));
  }
  assert.throws(() => parseBatch(' '.repeat(200001)));
});
