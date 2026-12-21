import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { recommendEditorialPractice } from '../src/scripts/editorial-search.js';

const id = 'detectar-datos-inventados-leads-whatsapp';
const pathname = '/blog/' + id;
const body = readFileSync(new URL('../src/content/blog/' + id + '.md', import.meta.url), 'utf8');

test('offers the planned WhatsApp exercise only when the current published article links to it', () => {
  assert.equal(recommendEditorialPractice([{ id, body }], pathname + '/'), '/lab/?caso=whatsapp-horario-ambiguo#whatsapp-tests');
  assert.equal(recommendEditorialPractice([{ id, body: 'No practice link.' }], pathname), null);
  assert.equal(recommendEditorialPractice([], pathname), null);
  assert.equal(recommendEditorialPractice([{ id, body }], '/lab/'), null);
  assert.equal(recommendEditorialPractice([{ id: 'other', body }], '/blog/other/'), null);
});
