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

test('the desktop companion walks in its own reserved lane and only with motion enabled', () => {
  assert.match(component, /@keyframes editor-stroll/);
  assert.match(component, /@media \(prefers-reduced-motion: no-preference\)/);
  assert.match(component, /data-editor-track/);
});

test('the proactive bubble has a direct contextual link outside the closed disclosure on mobile too', () => {
  assert.match(component, /<\/details>\s*\{recommendation && <a[^>]*data-editor-bubble[^>]*href=\{recommendation.href\}/);
  assert.doesNotMatch(component, /max-width:\s*700px[^\n]*editor-preview[^\n]*display:\s*none/);
});

test('the visible launcher is a sprite with an accessible name, not a text badge', () => {
  assert.match(component, /<summary[^>]*aria-label="Abrir El Editor"/);
  assert.doesNotMatch(component, /<summary[^>]*>[\s\S]*?<span>El Editor<\/span>\s*<\/summary>/);
});

test('the walk waits until the lane is in view and does not run behind Extra', () => {
  assert.match(component, /IntersectionObserver/);
  assert.match(component, /dialog\[data-extra-id\]\[open\]/);
});

test('the open panel has a visible close control that uses the same focus-restoring path as Escape', () => {
  assert.match(component, /<button[^>]+data-editor-close[^>]*>Cerrar panel<\/button>/);
  assert.match(component, /closeButton\.addEventListener\('click', closePanel, options\)/);
  assert.match(component, /const closePanel = \(\) => \{\s*companion.open = false;\s*launcher.focus\(\);/);
});

test('hiding the editor removes both the panel and the suggestion and leaves a way back', () => {
  assert.match(component, /<button[^>]+data-editor-hide[^>]*>Ocultar El Editor<\/button>/);
  assert.match(component, /<button[^>]+data-editor-restore[^>]*>Mostrar El Editor<\/button>/);
  assert.match(component, /companion\.hidden = hidden/);
  assert.match(component, /bubble\.hidden = hidden/);
  assert.match(component, /restoreButton\.hidden = !hidden/);
});

test('the visibility preference is read and written without requiring working storage', () => {
  assert.match(component, /try \{[\s\S]*?localStorage\.getItem\(visibilityKey\)[\s\S]*?\} catch/);
  assert.match(component, /try \{[\s\S]*?localStorage\.(?:setItem|removeItem)\(visibilityKey[\s\S]*?\} catch/);
});

test('the pixel figure has a light edge specifically behind its dark feet', () => {
  assert.match(component, /const feet = blocks\.filter\(\(\{ part \}\) => part === 'leg' \|\| part === 'heel'\)/);
  assert.match(component, /<g class="editor-feet-edge">\s*\{feet\.map[\s\S]*?<\/g>\s*\{blocks\.map/);
  assert.match(component, /\.editor-feet-edge\s*\{[^}]*stroke:\s*#f6e4c6/);
});

test('the discrete control remains legible on the dark home background', () => {
  assert.match(component, /\.editor-mascot-home\s*\{[^}]*--editor-visibility-ink:\s*var\(--paper\)/);
  assert.match(component, /\.editor-visibility:has\(button:not\(\[hidden\]\)\) button\s*\{[^}]*color:\s*var\(--editor-visibility-ink,\s*var\(--ink\)\)/);
});
