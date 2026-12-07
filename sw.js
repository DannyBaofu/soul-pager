/* Soul Pager offline support.
   The page, news.json and the guide content in data/ come from the network first (so updates show up),
   with the saved copy as fallback. Pictures, icons and fonts come from the saved copy first.
   Change V whenever pictures or icons change, so phones fetch the new ones. */
const V = 'soulpager-2026-12-04-guide2', FONTS = 'soulpager-fonts';
const DATA = ['news.json', 'data/chars.json', 'data/today.json', 'data/guides.json', 'data/glossary.json', 'data/materials.json'];
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', ...DATA];

self.addEventListener('install', e => {
  /* one missing file must not stop the install */
  e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (key, res) => { if (res && res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(key, c)); } return res; };

function networkFirst(e, key, wait) {
  const net = fetch(e.request).then(r => put(key, r));
  e.waitUntil(net.catch(() => {}));
  return new Promise(done => {
    const t = setTimeout(() => caches.match(key).then(m => { if (m) done(m); }), wait);
    net.then(r => { clearTimeout(t); done(r); })
       .catch(() => { clearTimeout(t); caches.match(key).then(m => done(m || Response.error())); });
  });
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate') { e.respondWith(networkFirst(e, './', 3500)); return; }
  if (u.origin === location.origin) {
    const scope = new URL(self.registration.scope).pathname, rel = u.pathname.startsWith(scope) ? u.pathname.slice(scope.length) : '';
    if (DATA.includes(rel)) { e.respondWith(networkFirst(e, rel, 4000)); return; }
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => put(r, res))));
    return;
  }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => m);
      return m || net;
    })));
  }
});
