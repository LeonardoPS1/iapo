import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { editorBlocks } from '../src/scripts/editor-voxel.js';
const component = name => readFileSync(new URL(`../src/components/${name}.astro`, import.meta.url), 'utf8');

test('editor carries two pixel eyeglass frames and a bridge', () => {
  const glasses = editorBlocks().filter(block => block.part === 'glasses');
  assert.equal(glasses.length, 9);
  assert.ok(glasses.every(block => block.z > 2.6));
});
test('editor offers editorial choices before WebGL is available', () => {
  const source = component('EditorMascot');
  assert.match(source, /<details name="editor-guidance">/);
  for (const href of ['/extra', '/prompts', '/lab', '/rankings']) assert.ok(source.includes(href));
});
test('both renderers progressively start when they enter view', () => {
  for (const name of ['EditorMascot', 'EditorialScene']) {
    const source = component(name);
    assert.match(source, /watchEditorialViewport/);
    assert.match(source, /prefers-reduced-motion/);
    assert.match(source, /saveData/);
  }
});
test('lead Extra uses an immediate dismissible modal, independent of persistent storage or the cover loader', () => {
  const source = component('ExtraFlash');
  assert.match(source, /<dialog/);
  assert.match(source, /\.showModal\(\)/);
  assert.match(source, /autofocus/);
  assert.doesNotMatch(source, /localStorage|whenCoverCleared|FLOOR_MS/);
  assert.match(source, /translateZ\(-/);
});
