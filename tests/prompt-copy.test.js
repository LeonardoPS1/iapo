import assert from 'node:assert/strict';
import { test } from 'node:test';

test('extracts distinct variables in reading order without treating JSON as a variable', async () => {
  const { promptVariables } = await import('../src/scripts/prompt-copy.js');
  assert.deepEqual(promptVariables('{{ negocio }} {{mensaje}} {{negocio}} {"accion":"ok"} {{}}'), ['negocio', 'mensaje']);
  assert.deepEqual(promptVariables('No replacements needed'), []);
});

test('copies the original string without modifications', async () => {
  const { copyPrompt } = await import('../src/scripts/prompt-copy.js');
  const original = 'Hola {{nombre}}\n\n  {"accion":"sí"}\n';
  let copied;
  assert.equal(await copyPrompt(original, { async writeText(text) { copied = text; } }), true);
  assert.equal(copied, original);
});

test('reports a denied or unavailable clipboard', async () => {
  const { copyPrompt } = await import('../src/scripts/prompt-copy.js');
  assert.equal(await copyPrompt('text', null), false);
  assert.equal(await copyPrompt('text', { async writeText() { throw new Error('denied'); } }), false);
});
