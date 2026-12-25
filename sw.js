/* Waddesdon KS5 flashcards: opens from the copy saved on this device, so it is quick and works offline.
   index.html checks GitHub for a newer version and refreshes the saved copy.
   Change the number in CACHE if a file is added, removed or renamed. */
const CACHE = 'wadd-ks5-3';
const FILES = ['./', 'biology.js', 'chemistry.js', 'physics.js', 'applied.js', 'diagrams.js', 'structures.js', 'whatsnew.json', 'manifest.webmanifest', 'hero.webp',
  'icon-32.png', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png',
  'Poppins-600.woff2', 'Poppins-700.woff2', 'OpenSans-400.woff2', 'OpenSans-700.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
/* only tidy up this app's own caches: the other Waddesdon apps share the same web address */
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('wadd-ks5-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.searchParams.has('fresh')) return;
  const key = r.mode === 'navigate' ? './' : r.url.split('?')[0];
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(s => s || fetch(r)));
});
