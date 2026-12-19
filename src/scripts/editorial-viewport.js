// Start once the scene is visible and the lead Extra no longer blocks it.
export function watchEditorialViewport(target, signal, start) {
  let near = !('IntersectionObserver' in window);
  let observer;
  function release() {
    observer?.disconnect();
    document.removeEventListener('iapo:extra-ready', activate);
    signal.removeEventListener('abort', release);
  }
  function activate() {
    if (signal.aborted || !near || document.querySelector('[data-extra-pending], dialog[data-extra-id][open]')) return;
    release();
    start();
  }
  if (signal.aborted) return;
  signal.addEventListener('abort', release, { once: true });
  document.addEventListener('iapo:extra-ready', activate, { signal });
  if (!near) {
    observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      activate();
    }, { rootMargin: '140px' });
    observer.observe(target);
  }
  activate();
}
