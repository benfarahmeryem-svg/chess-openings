/* ═══════════════════════════════════════
   app.js — Navigation & App Bootstrap
   ChessOpener · Meryem Benfarah
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── MOBILE DRAWER ── */
  const sidebar    = document.getElementById('sidebar');
  const overlay    = document.getElementById('nav-overlay');
  const moreTab    = document.getElementById('more-tab');
  const closeNav   = document.getElementById('close-nav');

  function openDrawer() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  moreTab.addEventListener('click', openDrawer);
  closeNav.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  // Close drawer on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ── VIEW SWITCHING ──
     The view is kept in the address (#practice, or #strategy/center for one lesson),
     so the phone's back button works. */
  const links = [...document.querySelectorAll('[data-view]')];

  function showView(path) {
    const [viewId, detail] = path.split('/');
    links.forEach(b => b.classList.toggle('active', b.dataset.view === viewId));
    moreTab.classList.toggle('active', !document.querySelector(`.tab[data-view="${viewId}"]`));

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + viewId).classList.add('active');

    window.scrollTo(0, 0);
    closeDrawer();

    Voice.enter(viewId);

    // Per-view init hooks
    if (viewId === 'progress') renderProgress();
    if (viewId === 'monitor')  renderMonitor();
    if (viewId === 'notation') initNotation();
    if (viewId === 'strategy') renderStrategy(detail);
  }

  function viewFromAddress() {
    const path = location.hash.slice(1);
    return links.some(b => b.dataset.view === path.split('/')[0]) ? path : 'explorer';
  }

  links.forEach(btn => btn.addEventListener('click', () => {
    if (location.hash !== '#' + btn.dataset.view) history.pushState(null, '', '#' + btn.dataset.view);
    showView(btn.dataset.view);
  }));
  window.addEventListener('popstate', () => showView(viewFromAddress()));

  /* ── INITIALISE ALL MODULES ── */
  Voice.init();
  initExplorer();
  initPractice();
  initQuiz();
  initProgress();
  initMonitor();
  initInstall();
  showView(viewFromAddress());

  // SQL Lab loads async (needs sql.js wasm)
  initSQLLab();

});
