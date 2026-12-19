import test from 'node:test';
import assert from 'node:assert/strict';
import { searchEditorial, editorialSlug } from '../src/scripts/editorial-search.js';

const index = [
  { kind: 'article', title: 'Clasificación de leads por WhatsApp', description: 'Cómo asignar clientes potenciales.', href: '/blog/leads' },
  { kind: 'prompt', title: 'Clasificar leads', description: 'Extrae necesidades de conversaciones de WhatsApp.', href: '/prompts#clasificar-leads' },
  { kind: 'repo', title: 'Ollama', description: 'Ejecuta modelos locales sin enviar tus datos.', href: '/repos#ollama' },
  { kind: 'repo', title: 'n8n', description: 'Una herramienta de automatización.', href: '/repos#n8n' },
];

test('normalizes accents and titles for anchored links', () => {
  assert.equal(editorialSlug('  ¡Clasificación de IA!  '), 'clasificacion-de-ia');
});
test('ranks a prompt for a natural query without excluding a relevant article', () => {
  const results = searchEditorial(index, 'Busco un prompt para clasificar clientes por WhatsApp');
  assert.deepEqual(results.map(row => row.href), ['/prompts#clasificar-leads', '/blog/leads']);
});
test('finds local model tooling for a query with accents and a type hint', () => {
  assert.equal(searchEditorial(index, '¿Qué repositorio sirve para modelos locales?')[0].href, '/repos#ollama');
});
test('unknown topics and filler alone do not produce invented recommendations', () => {
  for (const query of ['telemetría orbital', 'necesito ayuda', '  ', 'herramienta para telemetría orbital']) {
    assert.deepEqual(searchEditorial(index, query), []);
  }
});
