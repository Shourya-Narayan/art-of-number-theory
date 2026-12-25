import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const base = new URL(process.argv[2] || '/', 'https://example.test');
const dist = path.resolve(process.argv[3] || 'dist');
const html = await readFile(path.join(dist, 'index.html'), 'utf8');

function assetPath(href, parent = base) {
  const url = new URL(href, parent);
  assert.equal(url.origin, base.origin);
  assert.ok(url.pathname.startsWith(base.pathname), `${url.pathname} is outside ${base.pathname}`);
  return path.join(dist, url.pathname.slice(base.pathname.length));
}

const manifestHref = html.match(/<link rel="manifest" href="([^"]+)"/)?.[1];
const registerHref = html.match(/<script id="vite-plugin-pwa:register-sw" src="([^"]+)"/)?.[1];
assert.ok(manifestHref && registerHref, 'Missing PWA links in index.html');
const manifestUrl = new URL(manifestHref, base);
const manifest = JSON.parse(await readFile(assetPath(manifestHref), 'utf8'));
for (const field of ['id', 'scope', 'start_url']) {
  assert.equal(new URL(manifest[field], manifestUrl).href, base.href, field);
}
assert.ok(manifest.icons.length > 0);
for (const icon of manifest.icons) assert.ok((await stat(assetPath(icon.src, manifestUrl))).isFile());

let registered;
vm.runInNewContext(await readFile(assetPath(registerHref), 'utf8'), {
  window: { addEventListener: (event, callback) => { if (event === 'load') callback(); } },
  navigator: { serviceWorker: { register: (url, options) => { registered = { url, scope: options.scope }; } } },
});
assert.ok(registered, 'No service worker registered');
assert.equal(new URL(registered.scope, base).href, base.href);

// Run the generated worker and its real route callbacks with a small Workbox
// adapter. Missing files, wrong scopes and incorrect cache names fail this build.
const routes = [];
const handlers = new Map();
const cached = new Map();
const cacheStores = new Map();
let cacheName = '';
let precache = [];
class Strategy {
  constructor(options) { this.options = options; }
}
const workbox = {
  clientsClaim() {}, cleanupOutdatedCaches() {},
  precacheAndRoute(entries) { precache = entries.map((entry) => entry.url); },
  registerRoute(match, strategy) { routes.push({ match, strategy }); },
  CacheFirst: Strategy, NetworkFirst: Strategy,
  ExpirationPlugin: class {}, CacheableResponsePlugin: class {},
};
const offlineCode = await readFile(assetPath('offline-pack-worker.js'), 'utf8');
const worker = vm.createContext({
  self: {
    location: base, registration: { scope: base.href }, skipWaiting() {},
    addEventListener(type, callback) { handlers.set(type, callback); },
    define: () => {},
  },
  caches: {
    async keys() { return [...cacheStores.keys()]; },
    async delete(name) { return cacheStores.delete(name); },
    async match(url, options) {
      assert.ok(options.cacheName.startsWith('aont-packs:' + base.href + ':'));
      return cacheStores.get(options.cacheName)?.get(url.href);
    },
  },
  importScripts(name) {
    assert.equal(name, 'offline-pack-worker.js');
    vm.runInContext(offlineCode, worker);
  },
  define(_modules, init) { init(workbox); },
  URL,
});
vm.runInContext(await readFile(assetPath(registered.url), 'utf8'), worker);
for (const name of ['offline-pack-worker.js', 'registerSW.js', 'manifest.webmanifest']) {
  assert.ok(precache.includes(name), `Missing precache entry for ${name}`);
}
let catalog;
handlers.get('message')({
  data: 'aont:offline-catalog',
  ports: [{ postMessage: (message) => {
    assert.equal(message.scope, base.href);
    catalog = message.catalog;
  } }],
});
const { version, ...content } = catalog;
const hash = (input) => createHash('sha256').update(input).digest('hex');
assert.equal(version, hash(JSON.stringify(content)));
cacheName = 'aont-packs:' + base.href + ':' + version;
cacheStores.set(cacheName, cached);
const launchKey = new URL('?aont-verified-start', base).href;
const entryHref = html.match(/<script type="module"[^>]* src="([^"]+)"/)?.[1];
assert.equal(new URL(entryHref, base).href, new URL(catalog.entry, base).href);
assert.doesNotMatch(
  html,
  /vendor-katex/,
  'Initial index.html boot must stay KaTeX-free for Visual-mode first paint'
);
for (const prefix of ['AlgebraicWhiteboard', 'AtlasDrawer', 'atlasSearch', 'vendor-katex', 'SettingsModal', 'TheoremPreviewPopover']) {
  assert.ok(catalog.shared.some((name) => name.startsWith('assets/' + prefix + '-')), 'Missing ' + prefix);
}
assert.ok(catalog.shared.some((file) => file.endsWith('.woff2')));
assert.ok(catalog.shared.some((file) => file.endsWith('.css')));
assert.ok(catalog.shared.includes('index.html') && catalog.shared.includes(catalog.entry));
const faviconStat = await stat(assetPath('favicon.ico'));
assert.ok(faviconStat.size > 0 && faviconStat.size <= 32 * 1024, `favicon.ico unexpectedly large: ${faviconStat.size} bytes`);
const assets = await readdir(assetPath('assets/'));
assert.ok(
  !assets.some((file) => /\.(?:woff|ttf)$/.test(file)),
  'Legacy .woff/.ttf fonts should be stripped in favor of .woff2'
);
for (const name of assets.filter((file) => /\.(?:js|css|ttf|woff2?)$/.test(file))) {
  const needed = !/firebase|firestore|studyStore/i.test(name);
  assert.equal(Object.hasOwn(catalog.hashes, 'assets/' + name), needed, name);
}
for (const [file, expected] of Object.entries(catalog.hashes)) {
  assert.match(file, /^(?:index\.html|assets\/[\w.-]+\.(?:js|css|woff2?|ttf))$/);
  assert.equal(hash(await readFile(assetPath(file))), expected, file);
}
async function readPack(file) {
  const navigation = file === 'index.html';
  const url = navigation ? new URL('?launch=home', base) : new URL(file, base);
  const request = { url: url.href, mode: navigation ? 'navigate' : 'cors' };
  const route = routes.find(({ match }) => typeof match === 'function' && match({ request, url }));
  assert.ok(route, `No worker route for ${url.href}`);
  assert.equal(route.strategy.options.cacheName,
    (navigation ? 'aont-html-shell:' : 'aont-assets:') + base.pathname);
  const plugins = route.strategy.options.plugins;
  const lookup = plugins.find((plugin) => plugin.cachedResponseWillBeUsed);
  assert.ok(lookup, `No offline fallback for ${file}`);
  assert.ok(plugins.indexOf(lookup) > plugins.findIndex((p) => p instanceof workbox.ExpirationPlugin),
    'Explicit downloads must outlive the runtime cache TTL');
  return lookup.cachedResponseWillBeUsed({ request });
}
for (let ch = 1; ch <= 12; ch++) {
  const files = [...catalog.shared, ...catalog.chapters[ch]];
  const prefix = 'assets/ch' + String(ch).padStart(2, '0') + '-';
  const roots = assets.filter((file) => ('assets/' + file).startsWith(prefix));
  assert.ok(roots.length > 0);
  for (const root of roots) assert.ok(files.includes('assets/' + root), 'Missing chapter file ' + root);
  cached.clear();
  for (const file of files) {
    assert.ok(catalog.hashes[file], 'Missing checksum for ' + file);
    cached.set(new URL(file, base).href, file);
  }
  assert.equal(await readPack('index.html'), null, 'An incomplete pack cannot publish the shell');
  cached.set(launchKey, 'index.html');
  for (const file of files) assert.equal(await readPack(file), file);
  cached.delete(new URL(catalog.entry, base).href);
  assert.equal(await readPack(catalog.entry), null, 'A partial pack must miss the evicted entry');
}
// A deployment can activate between downloading files and going offline.
// A partially staged shell must not strand an old tab or a cold offline launch.
const prefix = 'aont-packs:' + base.href + ':';
const oldEntry = 'assets/index-older-version.js';
const otherScope = 'aont-packs:' + new URL('elsewhere/', base).href + ':old';
cacheStores.set(otherScope, new Map());
cacheStores.set(prefix + 'obsolete', new Map([[launchKey, 'obsolete']]));
cacheStores.set(prefix + 'previous', new Map([
  [launchKey, 'previous'], [new URL(oldEntry, base).href, 'old-script'],
]));
cacheStores.set(prefix + 'interrupted', new Map());
cached.delete(launchKey);
let activated;
handlers.get('activate')({ waitUntil(promise) { activated = promise; } });
await activated;
assert.ok(cacheStores.has(otherScope));
assert.ok(cacheStores.has(cacheName));
assert.ok(!cacheStores.has(prefix + 'obsolete'));
assert.ok(!cacheStores.has(prefix + 'interrupted'));
assert.equal(await readPack('index.html'), 'previous');
assert.equal(await readPack(oldEntry), 'old-script');
cached.set(launchKey, 'current');
assert.equal(await readPack('index.html'), 'current');
assert.equal(await readPack(oldEntry), 'old-script');
assert.equal(await worker.self.readOfflinePack({ url: new URL('api/data', base).href }), undefined);
console.log(`Verified worker routes, hashes and all 12 chapter packs at ${base.pathname}`);
