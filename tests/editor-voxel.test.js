import test from 'node:test';
import assert from 'node:assert/strict';
import { editorBlocks } from '../src/scripts/editor-voxel.js';

test('The editor is a thin stack of paper with depth and stepped corners', () => {
  const blocks = editorBlocks();
  const layers = [...new Set(blocks.filter(block => block.part === 'paper').map(block => block.z))];
  assert.equal(layers.length, 3);
  assert.ok(blocks.some(block => block.part === 'fold'));
  assert.equal(blocks.some(block => block.part === 'paper' && block.y === 24 && block.width >= 18), false);
  assert.ok(Math.max(...layers) - Math.min(...layers) < 5);
});

test('The silhouette retains eyes, teal print, feet and the pencil', () => {
  const blocks = editorBlocks();
  for (const [part, count] of Object.entries({ eye: 2, print: 3, heel: 2, pencil: 5 })) {
    assert.equal(blocks.filter(block => block.part === part).length, count);
  }
});

test('Turned views expose three paper layers between the ink covers', () => {
  const blocks = editorBlocks();
  for (const x of [-.1, 20]) {
    const side = blocks.filter(block => block.part === 'paper-edge' && block.x === x);
    assert.equal(new Set(side.map(block => block.color)).size, 3);
    assert.ok(side.every(block => block.z > -2 && block.z + block.depth < 2.5));
  }
});
