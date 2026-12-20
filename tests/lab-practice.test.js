import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runPractice } from '../src/scripts/lab-practice.js';

test('schedule requires human review for conflict or change', () => {
  assert.equal(runPractice('schedule', { slot: 'available', request: 'new' }).value, 'propose');
  assert.equal(runPractice('schedule', { slot: 'busy', request: 'new' }).value, 'review');
  assert.equal(runPractice('schedule', { slot: 'available', request: 'change' }).value, 'review');
});

test('task acceptance requires a human decision and never publishes', () => {
  assert.equal(runPractice('approval', { checklist: 'ready', decision: 'approve' }).value, 'delivered');
  assert.equal(runPractice('approval', { checklist: 'ready', decision: 'pending' }).value, 'review');
  assert.equal(runPractice('approval', { checklist: 'missing', decision: 'approve' }).value, 'correct');
  assert.equal(runPractice('approval', { checklist: 'ready', decision: 'correct' }).value, 'correct');
});

test('n8n fixture normalizes, stops on invalid data and branches at threshold', () => {
  assert.equal(runPractice('n8n', { signal: '   ', score: '9', threshold: '5' }).value, 'stop');
  assert.equal(runPractice('n8n', { signal: '   Demo  ', score: '5', threshold: '5' }).value, 'priority');
  assert.equal(runPractice('n8n', { signal: 'Demo', score: '4', threshold: '5' }).value, 'queue');
  assert.equal(runPractice('n8n', { signal: 'Demo', score: 'bad', threshold: '5' }).value, 'stop');
});
