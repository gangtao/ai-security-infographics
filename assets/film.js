// Explainer films: any element with data-film="<mp4>" (and data-title, optional data-poster) opens one shared player dialog.
// owasp.html keeps its own player for its per-risk films; this one serves the framework pages and the home page.
(function () {
  let dlg, vid;
  function make() {
    dlg = document.createElement('dialog'); dlg.className = 'film'; dlg.setAttribute('aria-label', 'Explainer film');
    dlg.innerHTML = '<div class="bar"><b></b><span><a href="#">MP4</a> &nbsp;<button type="button">Close</button></span></div><video controls playsinline preload="none"></video>';
    document.body.append(dlg); vid = dlg.querySelector('video');
    dlg.querySelector('button').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { vid.pause(); vid.removeAttribute('src'); vid.removeAttribute('poster'); vid.load(); });
  }
  function open(el) {
    if (!dlg) make();
    dlg.querySelector('b').textContent = el.dataset.title || 'Explainer film';
    if (el.dataset.poster) vid.poster = el.dataset.poster;
    vid.src = el.dataset.film; dlg.querySelector('a').href = el.dataset.film;
    dlg.showModal(); vid.play().catch(() => {});
  }
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-film]'); if (!el) return;
    e.preventDefault(); e.stopPropagation(); open(el);
  }, true);
})();
