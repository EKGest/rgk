// Äpi failid on telefonis olemas ka levita. Uus versioon tuleb võrgust, kui see on käes.
const NIMI = 'rgk-11', FAILID = ['./', 'index.html', 'app.js', 'stiil.css', 'seaded.js', 'ankeet.html', 'juht.html', 'juht.js', 'klient.html', 'klient.js', 'juht.webmanifest', 'manifest.webmanifest', 'logo-192.png', 'karu-192.png', 'karu-mark.png', 'karu.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(NIMI).then(c => c.addAll(FAILID)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== NIMI && x !== 'rgk-keel').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(NIMI).then(c => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || Response.error())));
});
// Õhtune meeldetuletus: server saadab tühja märguande, tekst on siin.
// Raigo vaatel on oma registreering (scope juht.html), seal tähendab sama tühi märguanne uut päringut.
const JUHT = self.registration.scope.endsWith('/juht.html');
self.addEventListener('push', e => e.waitUntil(JUHT ? self.registration.showNotification('RGK', {
  body: 'Kodulehelt tuli uus päring. Vajuta ja vaata.', icon: 'logo-192.png', badge: 'karu-mark.png', tag: 'paring', renotify: true}) : caches.match('keel').then(r => r ? r.text() : 'et').then(k => self.registration.showNotification('RGK', {
  body: k === 'en' ? 'Fill in your working hours for today.' : k === 'ru' ? 'Запишите сегодняшние рабочие часы.' : 'Pange tänased töötunnid kirja.', icon: 'logo-192.png', badge: 'karu-mark.png', tag: 'tunnid'}))));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window'}).then(a => { const k = a.find(x => /juht/.test(x.url) === JUHT && !/klient|ankeet/.test(x.url)); if (k && JUHT) k.postMessage('uuenda'); return k ? k.focus() : self.clients.openWindow(JUHT ? 'juht.html' : './'); })); });
