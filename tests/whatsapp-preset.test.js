import test from 'node:test';
import assert from 'node:assert/strict';
import * as whatsapp from '../src/scripts/whatsapp-tests.js';

test('the article case loads the editable ambiguous time example', () => {
  assert.deepEqual(whatsapp.readWhatsAppPreset('?caso=whatsapp-horario-ambiguo'), {
    message: '¿Tienen algo para la próxima semana?',
    expected: 'review',
  });
});

test('ordinary URLs and unrecognized or duplicate cases do not populate inputs', () => {
  for (const query of ['', '?mensaje=<script>', '?caso=constructor', '?caso=whatsapp-horario-ambiguo&caso=otro']) {
    assert.equal(whatsapp.readWhatsAppPreset(query), null);
  }
});
