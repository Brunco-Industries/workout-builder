/* sw.js — offline cache for Stephen's workout builder.
   Cache-first for the app's own files, refreshed in the background when there is signal.
   CACHE must change with Engine.APP_VERSION (tests.html checks they match) so a new version replaces the old one.
   At install, each file is fetched with a version stamp in the query string, so a CDN cannot hand back the previous
   version's bytes (GitHub Pages caches files for ten minutes); it is stored under its plain URL. */
const CACHE = 'workout-builder-1.1.42';
const VERSION = CACHE.replace('workout-builder-', '');
/* The exercise pictures (1.1.35; the team's second review, N-10, Stephen: "confirm recommendation"): kept in their own cache, named by the picture set, so an update
   never downloads them again. The stamp is the date of the set (photos.js EXERCISE_PHOTO_SET; index.html stores under the same name; tests.html U57 checks all three
   agree) and changes only when a picture file changes, which retires the old set. Before 1.1.35 the pictures lived in the versioned cache and went with it. */
const PICS = 'workout-builder-pictures-2026-12-05';
const isPic = url => /\/img\/\d{3}-(start|end)\.jpg$/.test(new URL(url).pathname);
/* Pictures stored by an earlier version move to PICS before that version's cache is deleted, so this update costs no download; an older picture set is not moved. */
const movePictures = name => name.startsWith('workout-builder-pictures-') ? Promise.resolve() :
  caches.open(name).then(old => old.keys().then(reqs => caches.open(PICS).then(pics =>
    Promise.all(reqs.filter(r => isPic(r.url)).map(r => pics.match(r).then(have => have ? null : old.match(r).then(res => res ? pics.put(r, res) : null))))))).catch(() => null);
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
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== PICS).map(k => movePictures(k).then(() => caches.delete(k))))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  /* The exercise pictures (img/NNN-start.jpg, img/NNN-end.jpg) are not fetched at install: 12 MB would make the install fragile.
     They are stored the first time each is seen, or when the page stores them all for offline use, and never refreshed in the
     background: a picture never changes under its name, and a new set comes with a new PICS name (1.1.35). */
  if (/\/img\/\d{3}-(start|end)\.jpg$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(PICS).then(c => c.put(req, copy)); }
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
