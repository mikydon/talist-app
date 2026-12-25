/* Talist offline support and updates. The app always starts from its saved copy, so it opens at once and works offline.
   A new version is downloaded complete, next to the old one, and waits until the page says "apply" (js/update.js).
   VERSION must match the first entry in js/news.js. BUILD is filled in by the deploy workflow, so every deploy is noticed. */
var VERSION = "0.3.0", BUILD = "dev", CACHE = "talist-" + VERSION + "-" + BUILD, SPACES = "spaces-of-talist";
var FILES = ["./", "index.html", "css/talist.css", "js/content-lessons.js", "js/content-practice.js", "js/news.js", "js/sk.js", "js/lang.js", "js/memory.js", "js/store.js", "js/art.js", "js/pictures.js", "js/space.js", "js/update.js", "js/app.js", "fonts/hanken.woff2", "fonts/hanken-ext.woff2", "fonts/literata.woff2", "fonts/literata-italic.woff2", "fonts/literata-ext.woff2", "fonts/literata-italic-ext.woff2", "icons/icon.svg", "icons/icon-192.png", "manifest.webmanifest", "pictures/memory-palace.webp", "pictures/dry-rectangle.webp", "pictures/pale-band.webp", "pictures/flashing-clock.webp", "pictures/broken-window.webp", "pictures/newspapers.webp", "pictures/three-colleagues.webp", "pictures/left-hand.webp", "pictures/the-reading.webp", "pictures/the-screening.webp", "pictures/nervous-witness.webp", "pictures/one-way-tracks.webp", "pictures/sunrise-photo.webp", "pictures/fast-drive.webp", "pictures/theater-note.webp", "pictures/silent-log.webp", "pictures/four-rooms.webp", "pictures/two-interviews.webp", "pictures/speed-sign.webp", "pictures/two-hospitals.webp", "pictures/the-match.webp"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return fetch(f + "?v=" + VERSION + "-" + BUILD, { cache: "reload" }).then(function (r) { if (!r.ok) throw new Error(f); return c.put(f, r); });
    })).then(function () { return c.match("js/news.js"); }).then(function (r) { return r.text(); });
  }).then(function (news) {
    if (news.indexOf('v: "' + VERSION + '"') < 0) return caches.delete(CACHE).then(function () { throw new Error("The server still has old files. Try again later."); });
  }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf("talist-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (e) {
  if (e.data === "version") e.ports[0].postMessage(VERSION);
  if (e.data === "apply") self.skipWaiting();
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // The spaces are large, so each one is saved when it is first opened. Its file name changes with its content; an older one is then dropped.
  var space = new URL(e.request.url).pathname.match(/\/spaces\/([\w-]+)-\d+\.webp$/);
  if (space) return e.respondWith(caches.open(SPACES).then(function (c) {
    return c.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (r) {
        if (r.status !== 200) return r;
        var copy = r.clone();
        e.waitUntil(c.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.url.indexOf("/spaces/" + space[1] + "-") > 0; }).map(function (k) { return c.delete(k); })); }).then(function () { return c.put(e.request, copy); }).catch(function () {}));
        return r;
      });
    });
  }));
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true });
  }).then(function (hit) { return hit || fetch(e.request); }));
});
