const normalize = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function classifyWhatsApp(message, rules) {
  const phrase = ` ${normalize(message)} `;
  const hits = ['price', 'schedule'].map((outcome) => ({
    outcome,
    terms: [...new Set(rules[outcome].split(',').map(normalize).filter(Boolean))]
      .filter((term) => phrase.includes(` ${term} `)),
  })).filter(({ terms }) => terms.length > 0);

  return {
    outcome: hits.length === 1 ? hits[0].outcome : 'review',
    matches: [...new Set(hits.flatMap(({ terms }) => terms))],
  };
}

const articleCaseId = 'whatsapp-horario-ambiguo';
export const whatsappArticleCaseHref = `/lab/?caso=${articleCaseId}#whatsapp-tests`;

export function readWhatsAppPreset(search) {
  const cases = new URLSearchParams(search).getAll('caso');
  return cases.length === 1 && cases[0] === articleCaseId
    ? { message: '¿Tienen algo para la próxima semana?', expected: 'review' }
    : null;
}
