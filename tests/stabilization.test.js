import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
const source = path => read(path, 'utf8');

test('prompt cards read the checked-in Markdown and expose their advertised anchors', () => {
  const page = source('src/pages/prompts.astro');
  assert.match(page, /promptText\(p\)/);
  assert.match(page, /id=\{slug\(p\.data\.title\)\}/);
});

test('print effects restore focus and stamps at the specificity of the starting state', () => {
  const css = source('src/styles/global.css');
  for (const attr of ['print-in', 'headline-print', 'stamp']) {
    assert.ok(css.includes(`html.motion-ready [data-${attr}].is-visible`), attr);
  }
});

test('tall article columns never depend on intersection percentage to remain readable', () => {
  const post = source('src/layouts/Post.astro');
  assert.doesNotMatch(post, /class="mag-main" data-reveal/);
  assert.match(post, /grid-template-columns: minmax\(0, 1fr\)/);
});
test('Escape is listened for on the mobile toggle and inside the open navigation', () => {
  const layout = source('src/layouts/Base.astro');
  for (const target of ['toggle', 'menu']) {
    assert.ok(layout.includes(`${target}.addEventListener('keydown', closeOnEscape)`), target);
  }
});

test('Extra settles after its entrance so the close control stops moving', () => {
  assert.ok(!source('src/components/ExtraFlash.astro').includes('extra-float'));
});
test('ranking stamp stays in the flow below the heading on narrow screens', () => {
  const ranking = source('src/layouts/Ranking.astro');
  assert.match(ranking, /@media \(max-width: 620px\)[\s\S]*?\.stamp \{ position: static;/);
});
