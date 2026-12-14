/* Chess Screenshot to FEN service worker.
   - Makes the site installable (PWA) so Android can share images to it.
   - Intercepts the share-target POST, stashes the image in Cache Storage,
     then redirects to the page, which picks it up and auto-detects.
   - Caches the app shell (and the engine, once fetched) for offline use. */
"use strict";
var CACHE = "chess-fen-v1";
var SHARE_CACHE = "chess-fen-shared";
var SHELL = ["./", "./index.html", "./manifest.webmanifest",
             "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return (k === CACHE || k === SHARE_CACHE) ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);

  /* Share target: Android POSTs the image here (no server on GitHub Pages,
     so the service worker itself receives it). */
  if (e.request.method === "POST" && /\/share$/.test(url.pathname)) {
    e.respondWith((async function () {
      try {
        var form = await e.request.formData();
        var file = form.get("image");
        if (file && file.size) {
          var cache = await caches.open(SHARE_CACHE);
          await cache.put("./shared-image", new Response(file, {
            headers: { "Content-Type": file.type || "image/png" }
          }));
        }
      } catch (err) { /* fall through to the page anyway */ }
      return Response.redirect(new URL("./?shared=1", self.location.href).href, 303);
    })());
    return;
  }

  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;

  /* Network-first for the page itself so updates land immediately;
     cache-first for static assets (icons, engine) so analysis works offline. */
  var isPage = e.request.mode === "navigate" || /index\.html$/.test(url.pathname);
  if (isPage) {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        return res;
      }).catch(function () { return caches.match("./index.html"); })
    );
  } else {
    e.respondWith(
      caches.match(e.request).then(function (hit) {
        return hit || fetch(e.request).then(function (res) {
          if (res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
          }
          return res;
        });
      })
    );
  }
});
