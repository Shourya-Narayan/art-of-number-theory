import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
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
assert.ok((await stat(assetPath(registered.url))).isFile());
console.log(`Verified PWA assets, launch URL and worker scope at ${base.pathname}`);
