const CACHE = 'temon-v7';
const ASSETS = [
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './logo.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './content_adj.js',
  './content_adj2.js',
  './content_ai.js',
  './content_arabic.js',
  './content_cyber.js',
  './content_phrases.js',
  './content_python.js',
  './content_talk.js',
  './content_verbs.js',
  './content_verbs2.js',
  './content_videos.js',
  './content_vocab.js',
  './content_vocab2.js',
  './content_vocab3.js',
  './content_vocab4.js',
  './content_vocab5.js',
  './content_web.js',
  './content_writing.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.indexOf('youtube') > -1 || req.url.indexOf('googleapis') > -1) return;
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
