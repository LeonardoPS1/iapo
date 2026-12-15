import { appointmentSlots, leadSample, workflowNodes } from '../data/lab/scenarios.js';

const initialDemos = () => ({
  schedule: { slot: appointmentSlots[0].value, confirmed: false },
  lead: { score: leadSample.score, classification: 'Sin clasificar' },
  collaboration: { status: 'draft' },
  agents3d: { status: 'draft' },
  workflow: { completedNodes: 0 },
});

export function createInitialLabState() {
  return initialDemos();
}

export function reduceLabState(state, action) {
  if (action.type === 'reset-all') return createInitialLabState();
  if (action.type === 'reset-demo') {
    const initial = createInitialLabState();
    if (!(action.demo in initial)) return state;
    return { ...state, [action.demo]: initial[action.demo] };
  }

  switch (action.type) {
    case 'schedule/set-slot':
      if (!appointmentSlots.some((slot) => slot.value === action.slot)) return state;
      return { ...state, schedule: { slot: action.slot, confirmed: false } };
    case 'schedule/confirm':
      if (!appointmentSlots.some((slot) => slot.value === state.schedule.slot)) return state;
      return { ...state, schedule: { ...state.schedule, confirmed: true } };
    case 'lead/set-score':
      if (!Number.isInteger(action.score) || action.score < 0 || action.score > 100) return state;
      return { ...state, lead: { ...state.lead, score: action.score, classification: 'Sin clasificar' } };
    case 'lead/classify': {
      const classification = state.lead.score >= 75
        ? 'Prioridad alta'
        : state.lead.score >= 40 ? 'Seguimiento manual' : 'Baja prioridad';
      return { ...state, lead: { ...state.lead, classification } };
    }
    case 'collab/submit':
      if (state.collaboration.status !== 'draft') return state;
      return { ...state, collaboration: { status: 'pending' } };
    case 'collab/decide':
      if (state.collaboration.status !== 'pending') return state;
      return { ...state, collaboration: { status: action.approved ? 'approved' : 'rejected' } };
    case 'agents3d/assign':
      if (!['draft', 'revise'].includes(state.agents3d.status)) return state;
      return { ...state, agents3d: { status: 'in-progress' } };
    case 'agents3d/request-approval':
      if (state.agents3d.status !== 'in-progress') return state;
      return { ...state, agents3d: { status: 'pending-approval' } };
    case 'agents3d/decide':
      if (state.agents3d.status !== 'pending-approval') return state;
      return { ...state, agents3d: { status: action.approved ? 'delivered' : 'revise' } };
    case 'workflow/next':
      return { ...state, workflow: { completedNodes: Math.min(state.workflow.completedNodes + 1, workflowNodes.length) } };
    default:
      return state;
  }
}
