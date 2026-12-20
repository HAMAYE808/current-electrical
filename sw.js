const CACHE_NAME = "current-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./calculator.html",
    "./conduit.html",
    "./stub.html",
    "./saddle.html",
    "./fourpoint.html",
    "./rolling.html",
    "./voltage.html",
    "./fraction.html",
    "./fill.html",
    "./reference.html",
    "./theme.css",
    "./theme.js",
    "./manifest.json",
    "./images/hero.png",
    "./images/icon-192.png",
    "./images/icon-512.png"
];

// Install and cache website files
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
    self.skipWaiting();
});

// Remove outdated caches
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key.startsWith("current-") && key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        }).then(() => self.clients.claim())
    );
});

// Serve cached files when offline
self.addEventListener("fetch", event => {
    if (
        event.request.method !== "GET" ||
        new URL(event.request.url).origin !== self.location.origin
    ) return;

    event.respondWith(
        caches.match(event.request).then(cached => {
            return cached || fetch(event.request);
        })
    );
});