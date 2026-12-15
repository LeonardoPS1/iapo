const dateOnly = (value) => value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);

function compatibleWindow(kind, currentWindow, previousWindow) {
  if (kind === 'repos') {
    return /github trending/i.test(currentWindow) && /últimos?\s*7 días/i.test(currentWindow)
      && /github trending/i.test(previousWindow) && /últimos?\s*7 días/i.test(previousWindow);
  }
  if (kind === 'skills') {
    return /24\s*h|24 horas/i.test(currentWindow) && /24\s*h|24 horas/i.test(previousWindow);
  }
  return false;
}

function findList(ranking, kind) {
  return ranking.lists?.find((list) => list.kind === kind);
}

export function buildPositionHistory(rankings, cutoff, kind, itemUrl) {
  const limit = dateOnly(cutoff);
  const current = rankings.find((ranking) => dateOnly(ranking.snapshotDate) === limit);
  const currentList = current && findList(current, kind);
  if (!current || !currentList) return [];
  return rankings
    .filter((ranking) => dateOnly(ranking.snapshotDate) <= limit)
    .sort((a, b) => dateOnly(a.snapshotDate).localeCompare(dateOnly(b.snapshotDate)))
    .flatMap((ranking) => {
      const list = findList(ranking, kind);
      if (!list || (ranking !== current && !compatibleWindow(kind, currentList.window, list.window))) return [];
      const item = list.items.find((entry) => entry.url === itemUrl);
      return [{ snapshotDate: dateOnly(ranking.snapshotDate), edition: ranking.edition, rank: item?.rank ?? null }];
    });
}

export function findPreviousComparablePosition(rankings, cutoff, kind, itemUrl) {
  const limit = dateOnly(cutoff);
  const current = rankings.find((ranking) => dateOnly(ranking.snapshotDate) === limit);
  const currentList = current && findList(current, kind);
  const currentItem = currentList?.items.find((entry) => entry.url === itemUrl);
  if (!current || !currentList || !currentItem) return null;

  const previous = rankings
    .filter((ranking) => dateOnly(ranking.snapshotDate) < limit)
    .sort((a, b) => dateOnly(b.snapshotDate).localeCompare(dateOnly(a.snapshotDate)))
    .find((ranking) => {
      const list = findList(ranking, kind);
      return list && compatibleWindow(kind, currentList.window, list.window);
    });
  if (!previous) return null;
  const previousItem = findList(previous, kind).items.find((entry) => entry.url === itemUrl);
  if (!previousItem) return null;

  return {
    snapshotDate: dateOnly(previous.snapshotDate),
    edition: previous.edition,
    rank: previousItem.rank,
    movement: previousItem.rank - currentItem.rank,
  };
}

export function compareRepositoryMetrics(list, first, second) {
  if (list.kind !== 'repos' || !compatibleWindow('repos', list.window, list.window)) return null;
  if (!Number.isFinite(first.metricNumber) || !Number.isFinite(second.metricNumber)) return null;
  if (!/★\s*semana/i.test(first.metricDisplay) || !/★\s*semana/i.test(second.metricDisplay)) return null;
  const delta = first.metricNumber - second.metricNumber;
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
  return { delta, display: `${sign}${new Intl.NumberFormat('es-CL').format(Math.abs(delta))}★ semana` };
}

export function splitMetricDisplay(display, number) {
  const numericText = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(number);
  const index = display.indexOf(numericText);
  if (index < 0 || !Number.isFinite(number)) {
    return { prefix: '', value: display, suffix: '', animatable: false };
  }
  return {
    prefix: display.slice(0, index),
    value: numericText,
    suffix: display.slice(index + numericText.length),
    animatable: true,
  };
}
