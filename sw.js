// Kill switch for the service worker left behind by the old Gatsby site
// (gatsby-plugin-offline registered /sw.js). Browsers that still have it
// fetch this file on their next visit, install it, and it removes itself:
// clears every cache, unregisters, then reloads open tabs from the network.
// The current site registers no service worker. Keep this file at /sw.js.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(key => caches.delete(key)));
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({type: 'window'});
    tabs.forEach(tab => tab.navigate(tab.url));
  })());
});
