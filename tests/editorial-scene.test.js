import test from 'node:test';
import assert from 'node:assert/strict';
import { canActivateEditorialScene, foldAngleForProgress, scrollProgressForElement, formatEditorialMasthead } from '../src/scripts/editorial-scene-motion.js';

test('scene metadata follows the live masthead rather than the latest ranking edition', () => {
  assert.deepEqual(formatEditorialMasthead({ edition: 18, month: 'DICIEMBRE', year: '2026' }), {
    edition: 18,
    date: 'DICIEMBRE 2026',
  });
});

test('WebGL scene loads only after explicit request on a capable motion-friendly device', () => {
  const supported = { userRequested: true, webgl2: true, reducedMotion: false, saveData: false };

  assert.equal(canActivateEditorialScene({ ...supported, userRequested: false }), false);
  assert.equal(canActivateEditorialScene({ ...supported, reducedMotion: true }), false);
  assert.equal(canActivateEditorialScene({ ...supported, saveData: true }), false);
  assert.equal(canActivateEditorialScene({ ...supported, webgl2: false }), false);
  assert.equal(canActivateEditorialScene(supported), true);
});

test('scroll progress opens the hinged broadsheet continuously and clamps at both ends', () => {
  assert.equal(foldAngleForProgress(0), Math.PI / 2);
  assert.equal(foldAngleForProgress(0.5), Math.PI / 4);
  assert.equal(foldAngleForProgress(1), 0);
  assert.equal(foldAngleForProgress(-1), Math.PI / 2);
  assert.equal(foldAngleForProgress(2), 0);
});

test('native scroll position maps the whole scene travel into a bounded progress value', () => {
  assert.equal(scrollProgressForElement({ top: 800, height: 400 }, 800), 0);
  assert.equal(scrollProgressForElement({ top: 0, height: 400 }, 800), 2 / 3);
  assert.equal(scrollProgressForElement({ top: -400, height: 400 }, 800), 1);
});
