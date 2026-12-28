// Äpi failid on telefonis olemas ka levita. Uus versioon tuleb võrgust, kui see on käes.
const NIMI = 'rgk-1', FAILID = ['./', 'index.html', 'app.js', 'stiil.css', 'seaded.js', 'ankeet.html', 'juht.html', 'juht.js', 'juht.webmanifest', 'manifest.webmanifest', 'ikoon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NIMI).then(c => c.addAll(FAILID)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== NIMI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(NIMI).then(c => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || Response.error())));
});
