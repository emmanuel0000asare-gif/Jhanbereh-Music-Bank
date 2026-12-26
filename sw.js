const CACHE = "jhanbereh-v3";

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c =>
      c.addAll([".", "index.html", "manifest.json", "icon.png"])
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => clients.claim())
  );
});

self.addEventListener("fetch", e => {
  // NO touch songs / Apple links - make dem play direct
  if (
    e.request.url.includes("itunes.apple.com") ||
    e.request.url.includes("audio-ssl") ||
    e.request.url.includes(".m4a") ||
    e.request.headers.has("range")
  ) {
    return;
  }

  e.respondWith(
    caches.match(e.request).then(r =>
      r || fetch(e.request).then(res => {
        let copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
    )
  );
});
