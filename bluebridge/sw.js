// Offline copy of the page. Paths are relative to this file, so the page works under a sub-path such as /bluebridge/.
// Change this name whenever any cached file changes: files are served cache-first, so returning visitors keep the old copies until a new worker installs, and it installs only when this file changes.
var CACHE = "bb-v2";
var SHELL = ["./", "index.html", "styles.css", "main.js", "tray.js", "manifest.webmanifest",
  "assets/fonts/stix-two-text-latin-wght-normal.woff2", "assets/fonts/stix-two-text-latin-wght-italic.woff2", "assets/fonts/figtree.woff2",
  "assets/art/room.webp", "assets/art/env.webp", "assets/art/mayac.webp", "assets/art/maya.webp", "assets/art/doc.webp", "assets/art/doc2.webp",
  "assets/art/p1.webp", "assets/art/p2.webp", "assets/art/p3.webp", "assets/art/p4.webp", "assets/art/p5.webp", "assets/art/p6.webp",
  "assets/art/p8.webp", "assets/art/p9.webp", "assets/art/p10.webp", "assets/art/p11.webp", "assets/art/p12.webp", "assets/art/p13.webp",
  "icons/icon-192.png", "icons/apple-touch-icon.png"];
// "reload" skips the browser's HTTP cache, which can still hold the old files for a while after a visit.
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// The page itself: network first, so a new version shows at once; everything else: cache first.
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(function (res) {
      var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copy); }); return res;
    }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match("./"); }); }));
    return;
  }
  e.respondWith(caches.match(r).then(function (m) { return m || fetch(r); }));
});
