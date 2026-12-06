/* sw.js — offline cache for Stephen's workout builder.
   Cache-first for the app's own files, refreshed in the background when there is signal.
   CACHE must change with Engine.APP_VERSION (tests.html checks they match) so a new version replaces the old one.
   At install, each file is fetched with a version stamp in the query string, so a CDN cannot hand back the previous
   version's bytes (GitHub Pages caches files for ten minutes); it is stored under its plain URL. */
const CACHE = 'workout-builder-1.1.24';
const VERSION = CACHE.replace('workout-builder-', '');
const REQUIRED = ['./', './index.html', './engine.js', './library.js', './photos.js'];        // without these there is no app offline
const OPTIONAL = ['./manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png']; // nice to have; a blocked icon must not stop the install

const fresh = url => fetch(url + '?v=' + VERSION, { cache: 'no-store' }).then(res => {
  if (!res.ok) throw new Error(url + ' ' + res.status);
  return res;
});
const putFresh = (cache, url) => fresh(url).then(res => cache.put(new Request(url), res));

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.all(REQUIRED.map(u => putFresh(cache, u)))
        .then(() => Promise.allSettled(OPTIONAL.map(u => putFresh(cache, u).catch(() => null))))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  /* The exercise pictures (img/NNN-start.jpg, img/NNN-end.jpg) are not fetched at install: 12 MB would make the install fragile.
     They are stored the first time each is seen, or when the page stores them all for offline use, and never refreshed in the
     background: a picture never changes under its name, and a new set comes with a new CACHE. */
  if (/\/img\/\d{3}-(start|end)\.jpg$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }))
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      const refresh = fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || refresh;
    })
  );
});
