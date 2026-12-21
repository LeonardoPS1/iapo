import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = (file) => readFileSync(new URL(`../src/components/${file}.astro`, import.meta.url), 'utf8');

test('all editable Lab templates include a curated related-resources section', () => {
  assert.match(source('WhatsAppTests'), /<LabResources scenario="whatsapp"/);
  assert.match(source('LabPractices'), /<LabResources scenario=\{id\}/);
});
