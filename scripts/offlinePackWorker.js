// The build prepends the exact production asset catalog before Workbox loads this script.
const packScope = self.registration.scope;
const packPrefix = 'aont-packs:' + packScope + ':';
const packName = packPrefix + offlineCatalog.version;
const launchPage = new URL('?aont-verified-start', packScope);

self.addEventListener('message', (event) => {
  if (event.data === 'aont:offline-catalog') {
    event.ports[0]?.postMessage({ scope: packScope, catalog: offlineCatalog });
  }
});

// Keep the most recent verified predecessor across a deployment. Old tabs
// still request their hashed assets, and a new download can fail mid-transfer.
async function previousPack() {
  for (const name of (await caches.keys()).reverse()) {
    if (name === packName || !name.startsWith(packPrefix)) continue;
    if (await caches.match(launchPage, { cacheName: name })) return name;
  }
}

self.readOfflinePack = async (request) => {
  const url = new URL(request.url);
  if (!url.href.startsWith(packScope)) return;
  const navigation = request.mode === 'navigate';
  const file = url.href.slice(packScope.length);
  const target = navigation ? launchPage : url;
  if (navigation || Object.hasOwn(offlineCatalog.hashes, file)) {
    const current = await caches.match(target, { cacheName: packName });
    if (current) return current;
  }
  // Only serve exact immutable paths from the previous version, never API
  // calls, verification requests or a guessed replacement for a missing file.
  if (!navigation && !/^assets\/[\w.-]+\.(?:js|css|woff2?|ttf)$/.test(file)) return;
  const previous = await previousPack();
  if (previous) return caches.match(target, { cacheName: previous });
};

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const previous = await previousPack();
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) =>
      key.startsWith(packPrefix) && key !== packName && key !== previous
    ).map((key) => caches.delete(key)));
  })());
});
