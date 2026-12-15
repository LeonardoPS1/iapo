export const appointmentSlots = [
  { value: '10:30', label: '10:30 · Evaluación inicial' },
  { value: '12:00', label: '12:00 · Control de muestra' },
  { value: '15:30', label: '15:30 · Consulta demostrativa' },
];

export const workflowNodes = [
  { id: 'receive', label: 'Recibir muestra', detail: 'Entrada ficticia' },
  { id: 'normalize', label: 'Normalizar campos', detail: 'Nombre y canal' },
  { id: 'classify', label: 'Clasificar señal', detail: 'Reglas visibles' },
  { id: 'review', label: 'Enviar a revisión', detail: 'Aprobación humana' },
];

export const leadSample = {
  score: 72,
  message: 'Consulta ficticia: busco ordenar mensajes y conocer alternativas.',
};

export const agents3dDraft = 'Borrador editorial: Automatización con criterio';

export const agents3dStages = [
  'Coordinación asigna el borrador',
  'Redacción trabaja la entrega',
  'Espera aprobación humana',
  'Corregir o aprobar entrega',
];

export const labSafetyNotice = 'Datos sintéticos. Todo ocurre en esta página: no hay llamadas externas ni se guarda o envía información.';
