// Retires a service worker left on this origin by another app.
//
// A different project once ran on localhost:3000 and registered a cache-first worker at /sw.js.
// That worker keeps answering every page request from its own cache, so this site never shows.
// Browsers re-fetch /sw.js to check for updates; this replacement takes over, deletes the old
// caches, unregisters itself and reloads open tabs, which then load this site from the network.
//
// PixelWebers registers no service worker. Browsers only fetch this file to update an existing
// registration, so for every other visitor it does nothing. It is safe to keep or delete.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: "window" });
      await Promise.all(windows.map((client) => client.navigate(client.url).catch(() => undefined)));
    })(),
  );
});
