import test from 'node:test';
import assert from 'node:assert/strict';
import { recommendEditorial } from '../src/scripts/editorial-search.js';

const index = [
  { kind: 'article', title: 'WhatsApp con n8n', description: 'Flujos', href: '/blog/whatsapp', date: 1 },
  { kind: 'prompt', title: 'Clasificar clientes por WhatsApp', description: 'Consultas', href: '/prompts#clientes' },
  { kind: 'article', title: 'Probar modelos locales', description: 'Modelos', href: '/blog/modelos', date: 2 },
  { kind: 'repo', title: 'n8n', description: 'Automatización', href: '/repos#repo-n8n' },
];

test('article context finds a related item other than the article itself', () => {
  assert.equal(recommendEditorial(index, '/blog/whatsapp/').href, '/prompts#clientes');
  assert.equal(recommendEditorial(index, '/blog/modelos/'), null);
});

test('home selects latest article without typing; PROMPTS recommends the newest related editorial type', () => {
  assert.equal(recommendEditorial(index, '/').href, '/blog/modelos');
  assert.equal(recommendEditorial(index, '/prompts/').href, '/prompts#clientes');
  assert.equal(recommendEditorial(index, '/rankings/ranking-2026-12-15/').href, '/repos#repo-n8n');
  assert.equal(recommendEditorial(index, '/privacidad/'), null);
});
