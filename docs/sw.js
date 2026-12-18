// Service worker de Míster (lo genera build.py; 31a5692180 cambia en cada versión).
const C = 'mister-31a5692180', LIVE = 'mister-live', TAG = 'mister-live';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x !== C && x !== LIVE).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      const cp = res.clone(); caches.open(C).then(c => c.put('index.html', cp)); return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
      return res;
    })));
  }
});

/* ---- Entrenamiento en directo: notificación con el ejercicio actual ---- */
// st = {start, tasks:[{n, m, k}], done:[bool]}
async function saveLive(st) {
  const c = await caches.open(LIVE);
  if (st) await c.put('live', new Response(JSON.stringify(st), { headers: { 'content-type': 'application/json' } }));
  else await c.delete('live');
}
async function readLive() {
  const r = await (await caches.open(LIVE)).match('live');
  return r ? r.json() : null;
}
async function closeLive() {
  (await self.registration.getNotifications({ tag: TAG })).forEach(n => n.close());
}
async function showLive(st, loud) {
  const T = st.tasks || [], n = T.length, cur = T.findIndex((_, i) => !st.done[i]);
  const anyDone = (st.done || []).some(Boolean);
  let title, body, actions = [];
  if (!n) {
    title = 'Entrenamiento en curso';
    body = 'Toca para abrir Míster';
  } else if (cur < 0) {
    title = '✅ Ejercicios completados';
    body = 'Toca para terminar y valorar la sesión';
    actions = [{ action: 'prev', title: '↩ Deshacer' }];
  } else {
    const t = T[cur], nx = T.slice(cur + 1).find((_, j) => !st.done[cur + 1 + j]);
    title = `${cur + 1}/${n} · ${t.n}`;
    body = [t.m ? `${t.m} min` : '', nx ? `Después: ${nx.n}` : 'Último ejercicio'].filter(Boolean).join(' · ') + (t.k ? `\n${t.k}` : '');
    actions = [{ action: 'next', title: '✓ Hecho' }];
    if (anyDone) actions.push({ action: 'prev', title: '↩ Anterior' });
  }
  await self.registration.showNotification(title, {
    body, tag: TAG, renotify: !!loud, silent: !loud, requireInteraction: true,
    icon: 'icon-192.png', badge: 'icon-192.png', timestamp: st.start || Date.now(),
    data: st, actions
  });
}
async function tellClients(st) {
  (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).forEach(c => c.postMessage({ type: 'live', st }));
}
self.addEventListener('message', e => {
  const m = e.data || {};
  if (m.type === 'live') {
    e.waitUntil((async () => {
      if (!m.st) { await saveLive(null); await closeLive(); return; }
      const old = await readLive(), same = old && JSON.stringify(old) === JSON.stringify(m.st);
      const shown = (await self.registration.getNotifications({ tag: TAG })).length;
      await saveLive(m.st);
      if (!same || !shown) await showLive(m.st, !old || old.start !== m.st.start);
    })());
  }
});
self.addEventListener('notificationclick', e => {
  const n = e.notification, a = e.action;
  e.waitUntil((async () => {
    const st = (await readLive()) || n.data;
    if (!st) return;
    if (a === 'next' || a === 'prev') {
      const T = st.tasks || [];
      if (a === 'next') { const i = T.findIndex((_, k) => !st.done[k]); if (i >= 0) st.done[i] = true; }
      else { let i = -1; st.done.forEach((v, k) => { if (v) i = k; }); if (i >= 0) st.done[i] = false; }
      await saveLive(st);
      await showLive(st, a === 'next');
      await tellClients(st);
      return;
    }
    // Toque en la notificación: abrir la app y dejar la notificación visible
    await showLive(st, false);
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (cs.length) { await cs[0].focus(); cs[0].postMessage({ type: 'live', st }); }
    else await self.clients.openWindow('./');
  })());
});
