// Äpi failid on telefonis olemas ka levita. Uus versioon tuleb võrgust, kui see on käes.
const NIMI = 'rgk-20', FAILID = ['./', 'index.html', 'app.js', 'stiil.css', 'seaded.js', 'ankeet.html', 'juht.html', 'juht.js', 'klient.html', 'klient.js', 'juht.webmanifest', 'manifest.webmanifest', 'logo-192.png', 'karu-192.png', 'karu-mark.png', 'karu.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(NIMI).then(c => c.addAll(FAILID)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^rgk-\d+$/.test(x) && x !== NIMI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
let aeglane = 0; // kuni selle ajani võetakse failid kohe telefonist, muidu ootaks iga fail eraldi
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const vork = fetch(e.request, {cache: 'no-cache'}).then(async r => {
    if (r.ok) await caches.open(NIMI).then(c => c.put(e.request.url.split('#')[0], r.clone())).catch(() => {});
    return r;
  });
  e.waitUntil(vork.catch(() => {}));
  // Nõrga levi korral ei oodata üle nelja sekundi, siis avaneb telefonis olev versioon.
  e.respondWith(Promise.race([vork, new Promise((_, ei) => setTimeout(ei, Date.now() < aeglane ? 0 : 4000))])
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => { if (r) aeglane = Date.now() + 15000; return r || vork; })).catch(() => Response.error()));
});
// Õhtune meeldetuletus: server saadab tühja märguande, tekst on siin.
// Raigo vaatel on oma registreering (scope juht.html), seal tähendab sama tühi märguanne uut päringut.
const JUHT = self.registration.scope.endsWith('/juht.html');
self.addEventListener('push', e => e.waitUntil(JUHT ? self.registration.showNotification('RGK', {
  body: 'Uus kliendi päring või töölise vastus. Vajuta ja vaata.', icon: 'logo-192.png', badge: 'karu-mark.png', tag: 'paring', renotify: true}) : Promise.all([caches.match('keel').then(r => r ? r.text() : 'et'), caches.match('ampsud')]).then(([k, a]) => {
  // Märguanne on tühi. Enne kella 18 saab see olla ainult tööpakkumine, hiljem võib olla kumbki.
  const i = {ru: 1, en: 2}[k] || 0, amps = !!a, ohtu = new Date().getHours() >= 18;
  const body = (!amps ? ['Pange töötunnid kirja. Äpp näitab, mis päev on puudu.', 'Запишите рабочие часы. Приложение покажет, какой день не заполнен.', 'Fill in your working hours. The app shows which day is missing.'] : ohtu ? ['Vaadake tööpakkumisi ja pange puuduvad tunnid kirja.', 'Посмотрите предложения работы и запишите недостающие часы.', 'Check your job offers and fill in the missing hours.'] : ['Teie tööpakkumistes on midagi uut. Vaadake äppi.', 'В предложениях работы есть новое. Откройте приложение.', 'There is news in your job offers. Open the app.'])[i];
  return self.registration.showNotification('RGK', {body, icon: 'logo-192.png', badge: 'karu-mark.png', tag: amps && !ohtu ? 'ampsud' : 'tunnid'});
})));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window'}).then(a => { const k = a.find(x => /juht/.test(x.url) === JUHT && !/klient|ankeet/.test(x.url)); if (k && JUHT) k.postMessage('uuenda'); return k ? k.focus() : self.clients.openWindow(JUHT ? 'juht.html' : './'); })); });
