import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/layouts/Ranking.astro', import.meta.url), 'utf8');
const section = readFileSync(new URL('../src/components/rank/SectionScore.astro', import.meta.url), 'utf8');

test('ranking discloses that editorial context is not a test or actual use', () => {
  assert.match(page, /data-ranking-evidence/);
  assert.match(page, /no acredita pruebas ni uso real/i);
  assert.match(section, /data-ranking-editorial[^>]*>Contexto editorial/);
});

test('ranking identifies source signals and does not convert MCP counts into confirmed weekly usage', () => {
  assert.match(section, /data-ranking-signal/);
  assert.match(section, /Estrellas semanales/);
  assert.match(section, /Instalaciones reportadas/);
  assert.match(section, /no confirma la unidad ni si el conteo es semanal o acumulado/);
  assert.match(section, /\{item.metricDisplay\}/);
});
