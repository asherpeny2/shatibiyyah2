/* Service Worker — يحفظ الموقع محليًّا على الآيباد والآيفون والأندرويد للعمل أوفلاين */
const CACHE_NAME = "sd-guide-cache-v28";
const CORE_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon.svg",
  "./assets/utils.js",
  "./assets/prefs.js",
  "./assets/styles.css",
  "./assets/supabase_config.js",
  "./assets/auth.js",
  "./assets/halaqah.js",
  "./assets/analytics.js",
  "./assets/explorer.js",
  "./assets/usul_readers.js",
  "./assets/faraid.js",
  "./assets/tahrirat.js",
  "./assets/palette.js",
  "./assets/app.js",
  "./assets/planner.js",
  "./assets/flashcards.js",
  "./assets/buhur.js",
  "./assets/buhur_flashcards.js",
  "./assets/memorize.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(CORE_FILES.map(url => cache.add(url).catch(() => {})))
    )
  );
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first: عند وجود إنترنت يجلب التحديثات، وعند انقطاع الإنترنت يعمل من الكاش المحلي
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then(cached => cached || caches.match("./index.html")))
  );
});
