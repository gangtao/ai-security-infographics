/* Shared helpers for the framework pages */
window.U = {
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => [...r.querySelectorAll(s)],
  // route on #id: call fn(id) on load and on hash change
  route(fn) {
    const go = () => { const h = decodeURIComponent(location.hash.slice(1)); fn(h ? (U.ids.get(h) || h) : null); };
    addEventListener('hashchange', go); go();
  },
  // hashes use letters, digits and hyphens only: dots become hyphens, U.ids maps them back
  ids: new Map(),
  key: id => String(id).replace(/\./g, '-'),
  known(list) { list.forEach(id => U.ids.set(U.key(id), id)); },
  pick(id) { const k = U.key(id || ''); if (location.hash.slice(1) === k) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = k; },
  // highlight query in escaped text
  hl(text, q) {
    const t = U.esc(text);
    if (!q) return t;
    const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    return t.replace(re, '<mark>$1</mark>');
  },
  // on narrow screens, bring the panel into view after a pick
  reveal(panel) { if (matchMedia('(max-width:1100px)').matches) panel.scrollIntoView({behavior: 'smooth', block: 'start'}); }
};
// Poster / interactive view: poster by default, interactive when the link points at an item
{
  const sw = document.querySelector('.switch');
  if (sw) {
    const set = v => { document.body.dataset.view = v; sw.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v))); dispatchEvent(new Event('resize')); };
    set(location.hash.length > 1 ? 'live' : 'poster');
    sw.addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) set(b.dataset.view); });
    addEventListener('hashchange', () => { if (location.hash.length > 1) set('live'); });
  }
}
