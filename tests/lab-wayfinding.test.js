import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/lab.astro');
const practices = read('../src/components/LabPractices.astro');

test('the Lab indexes its editable cases separately from the demos', () => {
  const editable = page.match(/<nav[^>]*data-lab-editable-index[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  const demos = page.match(/<nav[^>]*data-lab-demo-index[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  for (const anchor of ['whatsapp-tests', 'practice-schedule', 'practice-approval', 'practice-n8n']) {
    assert.ok(editable.includes(`href="#${anchor}"`), `missing editable case: #${anchor}`);
  }
  for (const anchor of ['aicoremed', 'aicorelink', 'agents3d', 'openfang', 'n8n']) {
    assert.ok(demos.includes(`href="#${anchor}"`), `missing demo: #${anchor}`);
  }
  assert.match(practices, /<form id={`practice-\$\{id\}`}/);
});
