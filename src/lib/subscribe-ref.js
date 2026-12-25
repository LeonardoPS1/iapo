/**
 * Página de la que viene una suscripción, para el `?ref=` del formulario de Brevo.
 * Precedencia: `?ref=` de la URL, la página que contiene el formulario (si no es
 * la home), el referrer interno y, por último, `directo`.
 */
export function resolveSubscribeRef({ search, pathname, referrer, hostname }) {
  const explicit = new URLSearchParams(search).get('ref');
  if (explicit) return explicit;
  if (pathname && pathname !== '/') return pathname;
  if (referrer) {
    try {
      const from = new URL(referrer);
      if (from.hostname === hostname || from.hostname.endsWith('.iapo.cl')) return from.pathname;
    } catch { /* referrer no parseable */ }
  }
  return 'directo';
}
