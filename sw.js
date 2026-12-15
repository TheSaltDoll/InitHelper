// Offline support. Network first, so a new version you push to GitHub
// shows up the next time the app opens online. The cached copy is used
// when there's no connection, or when the network hasn't answered within
// NET_WAIT, so a weak or dead connection at the table can't hold the app up.
// The download carries on in the background and updates the cache for next time.
const CACHE = 'initiative-helper-v10';
const NET_WAIT = 3000;
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Ask the network, copying a good answer before anything reads its body.
  let copy = null;
  const network = fetch(req).then(res => {
    if (res.ok) copy = res.clone();
    return res;
  });
  // Keep the worker alive until that copy is in the cache, even if we answered from the cache first.
  event.waitUntil(
    network.then(() => copy && caches.open(CACHE).then(cache => cache.put(req, copy))).catch(() => {})
  );

  const fromCache = () =>
    caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      .catch(() => undefined);

  event.respondWith(new Promise(resolve => {
    let answered = false;
    const answer = res => { if (!answered && res) { answered = true; resolve(res); } };
    // Slow network: answer from the cache if there's a copy; if not, keep waiting for the network.
    const timer = setTimeout(() => fromCache().then(answer), NET_WAIT);
    network.then(
      res => { clearTimeout(timer); answer(res); },
      () => { clearTimeout(timer); fromCache().then(hit => answer(hit || Response.error())); }
    );
  }));
});
