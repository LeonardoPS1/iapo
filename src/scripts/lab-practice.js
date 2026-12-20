export function runPractice(kind, fields) {
  const result = (value, reason) => ({ value, reason });

  if (kind === 'schedule') {
    if (fields.request === 'change') return result('review', 'Un cambio requiere revisar la solicitud; no se reserva otra hora.');
    if (fields.slot === 'busy') return result('review', 'La hora está ocupada; no se confirma una cita.');
    return result('propose', 'La hora está libre: se puede proponer, sin confirmar una cita.');
  }

  if (kind === 'approval') {
    if (fields.checklist === 'missing' || fields.decision === 'correct') return result('correct', 'Se devuelve el borrador a corrección; no se publica.');
    if (fields.decision === 'approve') return result('delivered', 'La persona revisora aprobó la entrega; esto no publica el borrador.');
    return result('review', 'El borrador sigue en espera de una decisión humana.');
  }

  if (kind === 'n8n') {
    const score = Number(fields.score), threshold = Number(fields.threshold);
    const valid = n => Number.isInteger(n) && n >= 0 && n <= 10;
    if (!fields.signal.trim() || !fields.score.trim() || !fields.threshold.trim() || !valid(score) || !valid(threshold)) {
      return result('stop', 'Entrada → Validar → Detener. Falta una señal o un entero válido entre 0 y 10.');
    }
    return score >= threshold
      ? result('priority', 'Entrada → Validar → Comparar → Ruta prioritaria.')
      : result('queue', 'Entrada → Validar → Comparar → Cola normal.');
  }

  throw new TypeError('Unknown lab practice');
}
