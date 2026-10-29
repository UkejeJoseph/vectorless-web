// The captured frontend keeps its original visual interactions. Route links use
// normal document navigation because this deployment has no Next.js RSC server.
window.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  window.location.assign(url.href);
}, { capture: true });
