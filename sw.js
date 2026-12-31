// Smart Dairy Mitra Fresh — Service Worker (V31.26.2)
const CACHE_NAME = "dairy-mitra-v31.26.2";
const CORE_ASSETS = [
  "/",
  "/erp/",
  "/shop/",
  "/delivery/",
  "/master/",
  "/css/company.css",
  "/css/admin.css",
  "/css/shop.css",
  "/js/config.js",
  "/js/offline-vault.js",
  "/js/master-gate.js",
  "/js/admin.js",
  "/js/delivery.js",
  "/js/company.js",
  "/js/shop.js",
  "/manifest.json",
  "/images/icon-192x192.png",
  "/images/icon-512x512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.includes("script.google.com") || url.hostname.includes("cashfree.com") || url.hostname.includes("googleusercontent.com")) {
    return;
  }
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
