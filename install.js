/* ═══════════════════════════════════════
   install.js — Install as a phone app, offline copy and updates
   The offline copy itself is handled by sw.js.
═══════════════════════════════════════ */

function initInstall() {
  const btn = document.getElementById('install-btn');
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  let prompt = null;   // Android's own install prompt, when the browser offers it

  if (installed) {
    // Ask the browser not to clear saved progress when space runs low
    navigator.storage?.persist?.();
  } else {
    btn.classList.remove('hidden');
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    prompt = e;
  });
  window.addEventListener('appinstalled', () => btn.classList.add('hidden'));

  btn.addEventListener('click', () => {
    if (prompt) {
      prompt.prompt();
      prompt = null;   // a prompt can only be used once
      return;
    }
    document.getElementById('install-ios').classList.toggle('hidden', !isIOS);
    document.getElementById('install-other').classList.toggle('hidden', isIOS);
    document.getElementById('install-help').showModal();
  });

  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const sw = navigator.serviceWorker;

  sw.addEventListener('message', e => {
    if (e.data === 'update-ready') document.getElementById('update-bar').classList.remove('hidden');
  });
  document.getElementById('update-btn').addEventListener('click', () => location.reload());

  // Installed apps can stay open for days, so also check when the app comes back into view
  const check = () => sw.controller?.postMessage('check-update');
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();

  sw.register('sw.js', { updateViaCache: 'none' }).catch(err => console.warn('Offline copy unavailable:', err));
}
