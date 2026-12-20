import { classifyWhatsApp } from './whatsapp-tests.js';

export const MAX_CASES = 30;
export const MAX_BYTES = 200000;
const outcomes = ['price', 'schedule', 'review'];
const validText = (value, max) => typeof value === 'string' && value.length <= max;

export function parseBatch(text) {
  if (new TextEncoder().encode(text).length > MAX_BYTES) throw new Error('El archivo supera el límite.');
  const value = JSON.parse(text);
  const invalid = () => new Error('El archivo no contiene un banco válido.');
  if (value?.version !== 1 || !Array.isArray(value.cases) || value.cases.length > MAX_CASES) throw invalid();
  const rules = (rule) => {
    if (!validText(rule?.price, 240) || !validText(rule.schedule, 240)) throw invalid();
    return { price: rule.price, schedule: rule.schedule };
  };
  const cases = value.cases.map((item) => {
    if (!validText(item?.message, 1200) || !item.message.trim() || !outcomes.includes(item.expected)) throw invalid();
    return { message: item.message, expected: item.expected };
  });
  return { version: 1, cases, a: rules(value.a), b: rules(value.b) };
}

export function compareBatch({ cases, a, b }) {
  const rows = cases.map((item) => ({
    ...item,
    a: classifyWhatsApp(item.message, a).outcome,
    b: classifyWhatsApp(item.message, b).outcome,
  }));
  return {
    rows,
    a: rows.filter((row) => row.a === row.expected).length,
    b: rows.filter((row) => row.b === row.expected).length,
  };
}
