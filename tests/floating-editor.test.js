import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const component = readFileSync(new URL('../src/components/EditorMascot.astro', import.meta.url), 'utf8');

test('the pixel mascot opens a closed-by-default companion with accessible native disclosure', () => {
  assert.match(component, /<details[^>]*data-editor-companion[^>]*>\s*<summary[^>]*data-editor-launcher/);
  assert.doesNotMatch(component, /<details[^>]*data-editor-companion[^>]*\bopen(?:\s|>)/);
  assert.match(component, /event.key === 'Escape'/);
  assert.match(component, /launcher\.focus\(\)/);
});

test('the floating companion animates only when reduced motion is not requested', () => {
  assert.match(component, /position:\s*fixed/);
  assert.match(component, /@media \(prefers-reduced-motion: no-preference\)\s*\{\s*\[data-editor-poster\]\s*\{\s*animation:/);
  assert.match(component, /@keyframes editor-idle/);
});
