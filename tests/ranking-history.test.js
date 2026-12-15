import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPositionHistory,
  findPreviousComparablePosition,
  compareRepositoryMetrics,
  splitMetricDisplay,
} from '../src/lib/ranking-history.js';

const edition = (snapshotDate, edition, lists) => ({ snapshotDate, edition, lists });
const item = (url, rank, metricNumber, metricDisplay) => ({ url, rank, metricNumber, metricDisplay });

const history = [
  edition('2026-10-09', 3, [
    { kind: 'repos', window: 'GitHub Trending · últimos 7 días', items: [item('https://github.com/acme/one', 2, 100, '+100★ semana')] },
    { kind: 'skills', window: 'instalaciones de las últimas 24 h', items: [item('https://skills.sh/acme/skill', 1, 900, '900 / 24 h')] },
    { kind: 'mcp', window: 'usos por semana', items: [item('https://mcp.so/servers/one', 2, 200, '200 usos/semana')] },
  ]),
  edition('2026-12-15', 4, [
    { kind: 'repos', window: 'GitHub Trending · últimos 7 días', items: [item('https://github.com/acme/one', 1, 140, '+140★ semana')] },
    { kind: 'skills', window: 'instalaciones de las últimas 24 h', items: [item('https://skills.sh/acme/skill', 3, 950, '950 / 24 h')] },
    { kind: 'mcp', window: 'contadores visibles; unidad no especificada', items: [item('https://mcp.so/servers/one', 1, 250, '250 (conteo mostrado)')] },
  ]),
  edition('2027-01-02', 5, [
    { kind: 'repos', window: 'GitHub Trending · últimos 7 días', items: [item('https://github.com/acme/one', 5, 500, '+500★ semana')] },
  ]),
];

test('historical positions stop at the selected archived snapshot and retain missing positions', () => {
  assert.deepEqual(buildPositionHistory(history, '2026-12-15', 'repos', 'https://github.com/acme/one'), [
    { snapshotDate: '2026-10-09', edition: 3, rank: 2 },
    { snapshotDate: '2026-12-15', edition: 4, rank: 1 },
  ]);
  assert.deepEqual(buildPositionHistory(history, '2026-12-15', 'repos', 'https://github.com/acme/missing'), [
    { snapshotDate: '2026-10-09', edition: 3, rank: null },
    { snapshotDate: '2026-12-15', edition: 4, rank: null },
  ]);
});

test('movement uses the previous comparable edition and reports missing rather than zero', () => {
  const current = history[1].lists[0];
  assert.deepEqual(findPreviousComparablePosition(history, '2026-12-15', 'repos', current.items[0].url), {
    snapshotDate: '2026-10-09', edition: 3, rank: 2, movement: 1,
  });
  assert.equal(findPreviousComparablePosition(history, '2026-12-15', 'mcp', history[1].lists[2].items[0].url), null);
  assert.equal(findPreviousComparablePosition(history, '2026-12-15', 'repos', 'https://github.com/acme/new'), null);
  assert.deepEqual(buildPositionHistory(history, '2026-12-15', 'mcp', history[1].lists[2].items[0].url), [
    { snapshotDate: '2026-12-15', edition: 4, rank: 1 },
  ]);
});

test('repository metric comparison is explicit for valid equal-window data only', () => {
  assert.deepEqual(compareRepositoryMetrics(
    history[1].lists[0], history[1].lists[0].items[0],
    { ...history[1].lists[0].items[0], metricNumber: 120, metricDisplay: '+120★ semana' },
  ), { delta: 20, display: '+20★ semana' });
  assert.equal(compareRepositoryMetrics(
    history[1].lists[2], history[1].lists[2].items[0],
    { ...history[1].lists[2].items[0], metricNumber: 100 },
  ), null);
});

test('metric counter parsing preserves the whole display when localized numeric text is not exact', () => {
  assert.deepEqual(splitMetricDisplay('+4.998★ semana', 4998), {
    prefix: '+', value: '4.998', suffix: '★ semana', animatable: true,
  });
  assert.deepEqual(splitMetricDisplay('5,0K (conteo mostrado)', 5000), {
    prefix: '', value: '5,0K (conteo mostrado)', suffix: '', animatable: false,
  });
});
