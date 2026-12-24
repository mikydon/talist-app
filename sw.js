/* Talist offline support. Network first, so a new version is used as soon as you are online. */
var CACHE = "talist-4";
var FILES = ["./", "index.html", "css/talist.css", "js/content-lessons.js", "js/content-practice.js", "js/memory.js", "js/store.js", "js/art.js", "js/app.js", "fonts/hanken.woff2", "fonts/hanken-ext.woff2", "fonts/literata.woff2", "fonts/literata-italic.woff2", "icons/icon.svg", "icons/icon-192.png", "manifest.webmanifest"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf("talist-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(e.request, copy); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()); }); }));
});
