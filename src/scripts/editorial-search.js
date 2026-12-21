const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const editorialSlug = value => normalize(value).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const stop = new Set('a al algo alguna ayuda busco con como cosa cuando cual cuales da dame de del donde el en es esta este hay la las lo los me mi necesito o para por puedo que quiero recomienda recomiendame se sirve sobre su tu un una y usar uso hacer hace hacer puede puedo'.split(' '));
const kinds = {
  article: ['articulo', 'articulos', 'guia', 'guias', 'tutorial', 'tutoriales'],
  prompt: ['prompt', 'prompts', 'instruccion', 'instrucciones', 'plantilla', 'plantillas'],
  repo: ['repo', 'repos', 'repositorio', 'repositorios', 'herramienta', 'herramientas', 'github'],
};
const aliases = [
  ['whatsapp', 'wsp', 'wasap'], ['lead', 'leads', 'cliente', 'clientes', 'prospecto', 'prospectos'],
  ['clasificar', 'clasifica', 'clasificacion'], ['local', 'locales'], ['modelo', 'modelos', 'llm'],
  ['automatizar', 'automatizacion', 'automatizaciones'], ['flujo', 'flujos', 'workflow', 'workflows'],
];
const equivalents = new Map(aliases.flatMap(group => group.map(word => [word, group[0]])));
const tokenize = value => (normalize(value).match(/[a-z0-9]+/g) ?? []).filter(word => word.length > 1);
const canonical = words => new Set(words.map(word => equivalents.get(word) ?? word));
const allKindWords = new Set(Object.values(kinds).flat());

export function searchEditorial(index, query) {
  const words = tokenize(query.slice(0, 240));
  const relevantKinds = new Set(Object.keys(kinds).filter(kind => words.some(word => kinds[kind].includes(word))));
  const terms = [...canonical(words.filter(word => !stop.has(word) && !allKindWords.has(word)))];
  if (terms.length === 0) return [];
  return index.map((item, order) => {
    const title = canonical(tokenize(item.title));
    const secondary = canonical(tokenize(item.description + ' ' + (item.keywords ?? '')));
    const topic = terms.reduce((score, word) => score + (title.has(word) ? 5 : secondary.has(word) ? 2 : 0), 0);
    return { item, order, topic, score: topic + (relevantKinds.has(item.kind) ? 4 : 0) };
  }).filter(result => result.topic > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, 5)
    .map(result => result.item);
}

const cleanPath = value => value.replace(/\/+$/, '') || '/';

import { whatsappArticleCaseHref } from './whatsapp-tests.js';

const practices = new Map([
  ['detectar-datos-inventados-leads-whatsapp', whatsappArticleCaseHref],
]);

export function recommendEditorialPractice(articles, pathname) {
  const path = cleanPath(pathname);
  const article = articles.find(({ id }) => path === `/blog/${id}`);
  const href = practices.get(article?.id);
  if (!href) return null;
  const references = Array.from(article.body?.matchAll(/\]\((\/lab\/\?caso=[a-z0-9-]+#[a-z0-9-]+)\)/g) ?? [], match => match[1]);
  return references.includes(href) ? href : null;
}

export function recommendEditorial(index, pathname) {
  const path = cleanPath(pathname);
  if (path.startsWith('/blog/')) {
    const current = index.find(item => cleanPath(item.href) === path);
    if (!current) return null;
    return searchEditorial(
      index.filter(item => cleanPath(item.href) !== path),
      `${current.title} ${current.keywords ?? ''}`,
    )[0] ?? null;
  }
  const defaultKind = {
    '/': 'article', '/blog': 'article', '/prompts': 'prompt', '/repos': 'repo',
    '/rankings': 'repo', '/lab': 'prompt', '/extra': 'article',
  }[path.split('/').slice(0, 2).join('/')];
  if (!defaultKind) return null;
  return index.filter(item => item.kind === defaultKind)
    .sort((a, b) => (b.date ?? 0) - (a.date ?? 0) || a.href.localeCompare(b.href, 'es'))[0] ?? null;
}
