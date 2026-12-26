const CACHE = "jhanbereh-v4";

self.addEventListener("install", e => {
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener("fetch", e => {
  // Songs: play direct, no cache
  if (
    e.request.url.includes("itunes.apple.com") ||
    e.request.url.includes("audio-ssl") ||
    e.request.url.includes(".m4a") ||
    e.request.headers.has("range")
  ) return;

  // Website: always get fresh version first
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
