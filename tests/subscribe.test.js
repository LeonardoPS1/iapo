import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolveSubscribeRef } from '../src/lib/subscribe-ref.js';
import { editorialSlug } from '../src/scripts/editorial-search.js';

const at = (over) => resolveSubscribeRef({ search: '', pathname: '/', referrer: '', hostname: 'iapo.cl', ...over });

test('subscription origin prefers the explicit ref, then the page holding the form', () => {
  assert.equal(at({ search: '?ref=/lab', pathname: '/blog/x/' }), '/lab');
  assert.equal(at({ pathname: '/blog/x/' }), '/blog/x/');
});

test('the home falls back to an internal referrer and ignores external ones', () => {
  assert.equal(at({ referrer: 'https://iapo.cl/sobre' }), '/sobre');
  assert.equal(at({ referrer: 'https://example.com/a' }), 'directo');
  assert.equal(at({ referrer: 'no-es-url' }), 'directo');
});

test('links to a prompt point to an anchor that exists', () => {
  const dir = 'src/content/library/';
  const anchors = readdirSync(dir)
    .map((file) => readFileSync(dir + file, 'utf8'))
    .filter((text) => /^kind: prompt/m.test(text))
    .map((text) => editorialSlug(text.match(/^title:\s*"?(.+?)"?\s*$/m)[1]));
  const sources = ['src/layouts/Post.astro', 'public/llms.txt', ...readdirSync('src/content/blog').map((f) => `src/content/blog/${f}`)];
  for (const file of sources) {
    for (const [, anchor] of readFileSync(file, 'utf8').matchAll(/\/prompts#([\w-]+)/g)) {
      assert.ok(anchors.includes(anchor), `${file}: #${anchor}`);
    }
  }
});
