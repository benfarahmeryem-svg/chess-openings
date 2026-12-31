/* ═══════════════════════════════════════
   sw.js — Offline copy of the app

   Every page load uses one complete saved copy, so old and new files never mix.
   After loading, the page asks for a check ('check-update'): all files are fetched
   again, and if anything changed they are saved as a new copy for the next load.
   Nothing in this file needs changing when you publish.
═══════════════════════════════════════ */

const PREFIX = 'chessopener-';

// Files that index.html does not link to directly. Those it does link to are found automatically.
const EXTRA = [
  'vendor/sql.js/sql-wasm.wasm',
  'vendor/inter/inter-latin-wght-normal.woff2',
  'icons/icon-192.png',
  ...['w', 'b'].flatMap(c => [...'KQRBNP'].map(p => `pieces/${c}${p}.webp`))
];

const bare = url => url.split(/[?#]/)[0];

async function fetchFresh(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res;
}

/** The newest complete copy, or null. The page itself is saved last, so it marks a copy as complete. */
async function currentCopy() {
  const names = (await caches.keys()).filter(n => n.startsWith(PREFIX)).sort().reverse();
  for (const name of names) {
    const copy = await caches.open(name);
    if (await copy.match('./')) return { name, copy };
  }
  return null;
}

async function sameBody(a, b) {
  if (!a || !b) return false;
  const [x, y] = (await Promise.all([a.clone().arrayBuffer(), b.clone().arrayBuffer()])).map(v => new Uint8Array(v));
  return x.length === y.length && x.every((v, i) => v === y[i]);
}

/** Fetch every file; save them as a new copy if any differ. Returns true if a new copy was saved. */
async function refresh() {
  const page = await fetchFresh('./');
  const html = await page.clone().text();
  const linked = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => bare(m[1]));
  const paths = [...new Set([...linked, ...EXTRA])];
  const files = await Promise.all(paths.map(async p => [p, await fetchFresh(p)]));
  files.push(['./', page]);

  const old = await currentCopy();
  if (old) {
    const same = await Promise.all(files.map(async ([p, res]) => sameBody(await old.copy.match(p), res)));
    if (same.every(Boolean)) return false;
  }

  const name = PREFIX + Date.now();
  const copy = await caches.open(name);
  await Promise.all(files.slice(0, -1).map(([p, res]) => copy.put(p, res)));
  await copy.put('./', page);

  const outdated = (await caches.keys()).filter(n => n.startsWith(PREFIX) && n !== name);
  await Promise.all(outdated.map(n => caches.delete(n)));
  return true;
}

let checking = null;   // one check at a time
const checkUpdate = () => (checking ??= refresh().finally(() => { checking = null; }));

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(checkUpdate());
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('message', e => {
  if (e.data !== 'check-update') return;
  e.waitUntil(checkUpdate()
    .then(changed => { if (changed) e.source.postMessage('update-ready'); })
    .catch(() => {}));   // offline: keep using the saved copy
});

self.addEventListener('fetch', e => {
  const { request } = e;
  const scope = self.registration.scope;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;

  const path = bare(request.url).slice(scope.length);
  const key = path === '' || path === 'index.html' ? './' : path;
  e.respondWith((async () => {
    const saved = await currentCopy();
    return (saved && await saved.copy.match(key)) || fetch(request);
  })());
});
