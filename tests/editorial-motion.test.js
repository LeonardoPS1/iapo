import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const globalCss = read('../src/styles/global.css');
const home = read('../src/pages/index.astro');
const base = read('../src/layouts/Base.astro');
const header = read('../src/components/Header.astro');

test('scroll reveals are hidden only after progressive enhancement initializes', () => {
  assert.match(globalCss, /html\.motion-ready\s+\[data-reveal\]/);
  assert.doesNotMatch(globalCss, /^\[data-reveal\]\s*\{[^}]*opacity:\s*0/sm);
  assert.match(base, /classList\.add\(['"]motion-ready['"]\)/);
  assert.match(base, /catch\s*\{[^}]*is-visible/);
});

test('home loader and sheet remain readable without JavaScript', () => {
  assert.match(home, /html\.motion-ready\s+\.loader/);
  assert.match(home, /html:not\(\.motion-ready\)\s+\.sheet/);
  assert.match(home, /<article class="sheet"[^>]*>/);
});

test('desktop and home navigation have accessible mobile toggles and keyboard close', () => {
  for (const source of [header, home]) {
    assert.match(source, /<button[^>]*data-nav-toggle[^>]*aria-expanded="false"/s);
    assert.match(source, /aria-controls="[^"]+"/);
    assert.match(source, /data-mobile-nav/);
  }
  assert.match(base, /keydown/);
  assert.match(base, /Escape/);
  assert.match(base, /aria-expanded/);
});

test('display typography scales fluidly and reduced motion preserves visibility', () => {
  assert.match(globalCss, /--type-display:\s*clamp\(/);
  assert.match(home, /font-size:\s*var\(--type-display\)/);
  assert.match(home, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?opacity:\s*1/s);
});
