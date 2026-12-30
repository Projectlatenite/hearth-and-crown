// Made by build.js. Keeps the game on the device, and picks up a newer one when there is internet.
const NAME = 'hearth-9b2b58c342', FILES = ['./', 'index.html', 'app.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))).then(() => c.match('index.html')).then(r => r.text()).then(t => { if (!t.trimEnd().endsWith('</html>')) return caches.delete(NAME).then(() => { throw Error('Only part of the game arrived'); }); })).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hearth-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
