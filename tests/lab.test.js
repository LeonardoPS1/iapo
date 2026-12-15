import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialLabState, reduceLabState } from '../src/scripts/lab-simulation.js';

test('appointment simulation only confirms one of its synthetic slots', () => {
  const initial = createInitialLabState();
  const invalidSlot = reduceLabState(initial, { type: 'schedule/set-slot', slot: '09:00' });
  assert.equal(invalidSlot.schedule.slot, initial.schedule.slot);
  assert.equal(reduceLabState(invalidSlot, { type: 'schedule/confirm' }).schedule.confirmed, true);
});

test('lead classification is deterministic and score changes stay within the fixture range', () => {
  let state = createInitialLabState();
  state = reduceLabState(state, { type: 'lead/set-score', score: 101 });
  assert.equal(state.lead.score, 72);
  state = reduceLabState(state, { type: 'lead/set-score', score: 34 });
  state = reduceLabState(state, { type: 'lead/classify' });
  assert.equal(state.lead.classification, 'Baja prioridad');
});

test('approval requires a submitted proposal and resets independently from other demos', () => {
  let state = createInitialLabState();
  state = reduceLabState(state, { type: 'schedule/set-slot', slot: '15:30' });
  state = reduceLabState(state, { type: 'collab/decide', approved: true });
  assert.equal(state.collaboration.status, 'draft');
  state = reduceLabState(state, { type: 'collab/submit' });
  state = reduceLabState(state, { type: 'collab/decide', approved: true });
  assert.equal(state.collaboration.status, 'approved');
  state = reduceLabState(state, { type: 'reset-demo', demo: 'collaboration' });
  assert.equal(state.collaboration.status, 'draft');
  assert.equal(state.schedule.slot, '15:30');
});

test('3D agent office moves a synthetic draft through correction or approved delivery without publishing', () => {
  let state = createInitialLabState();
  state = reduceLabState(state, { type: 'agents3d/assign' });
  state = reduceLabState(state, { type: 'agents3d/request-approval' });
  state = reduceLabState(state, { type: 'agents3d/decide', approved: false });
  assert.equal(state.agents3d.status, 'revise');
  state = reduceLabState(state, { type: 'agents3d/assign' });
  state = reduceLabState(state, { type: 'agents3d/request-approval' });
  state = reduceLabState(state, { type: 'agents3d/decide', approved: true });
  assert.equal(state.agents3d.status, 'delivered');
  assert.equal(reduceLabState(state, { type: 'reset-demo', demo: 'agents3d' }).agents3d.status, 'draft');
});

test('workflow advances one deterministic node at a time and reset clears all state', () => {
  let state = createInitialLabState();
  state = reduceLabState(state, { type: 'workflow/next' });
  state = reduceLabState(state, { type: 'workflow/next' });
  state = reduceLabState(state, { type: 'workflow/next' });
  state = reduceLabState(state, { type: 'workflow/next' });
  assert.equal(state.workflow.completedNodes, 4);
  state = reduceLabState(state, { type: 'workflow/next' });
  assert.equal(state.workflow.completedNodes, 4);
  state = reduceLabState(state, { type: 'reset-all' });
  assert.deepEqual(state, createInitialLabState());
});
