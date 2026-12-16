import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import {
  createOfflinePackStore,
  openOfflinePackStore,
  type OfflinePackCatalog,
} from '../src/lib/offlinePack';

const hash = (text: string) => createHash('sha256').update(text).digest('hex');
const shared = ['index.html', 'assets/entry.js', 'assets/reader.css', 'assets/katex.woff2'];
const chapters = { 1: ['assets/a.js'], 2: ['assets/b.js'] };
const files = [...shared, ...Object.values(chapters).flat()];
const catalog: OfflinePackCatalog = {
  version: hash('release-1'), entry: 'assets/entry.js', shared, chapters,
  hashes: Object.fromEntries(files.map((file) => [file, hash('data-' + file)])),
};

function packFixture(scope = 'https://example.test/art-of-number-theory/') {
  const stores = new Map<string, Map<string, Response>>();
  const downloads: string[] = [];
  const cacheStorage = {
    has: async (name: string) => stores.has(name),
    async open(name: string) {
      const entries = stores.get(name) ?? new Map<string, Response>();
      stores.set(name, entries);
      return {
        match: async (url: string) => entries.get(url)?.clone(),
        async put(url: string, response: Response) {
          entries.set(url, response.clone());
        },
      };
    },
  } as unknown as CacheStorage;
  const fetchFile: typeof fetch = async (input, init) => {
    const url = new URL(String(input));
    assert.equal(init?.cache, 'no-store');
    assert.equal(url.searchParams.get('aont-verify'), catalog.version);
    assert.ok(url.href.startsWith(scope));
    const file = url.href.slice(scope.length).split('?')[0];
    downloads.push(file);
    const mime = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css'
      : file === 'index.html' ? 'text/html' : 'font/woff2';
    return new Response('data-' + file, { headers: { 'Content-Type': mime + '; charset=utf-8' } });
  };
  const name = 'aont-packs:' + scope + ':' + catalog.version;
  const open = (request = fetchFile, current?: () => boolean) =>
    createOfflinePackStore(catalog, scope, cacheStorage, request, current);
  return { stores, open, downloads, cacheStorage, name, scope, fetchFile };
}

test('a shell and a different chapter do not prove offline availability, and missing files can be repaired', async () => {
  for (const scope of ['https://example.test/', 'https://example.test/art-of-number-theory/']) {
    const fixture = packFixture(scope);
    const { stores, downloads, name } = fixture;
    stores.set('html-shell', new Map([[scope, new Response('shell')]]));
    const store = await fixture.open();
    assert.equal(await store.verifyChapter(1), false);
    await store.ensureChapter(1);
    assert.equal(await store.verifyChapter(1), true);
    const launchKey = new URL('?aont-verified-start', scope).href;
    assert.equal(stores.get(name)?.has(launchKey), false);
    await store.publishLaunchPage?.();
    assert.equal(await stores.get(name)?.get(launchKey)?.clone().text(), 'data-index.html');
    assert.equal(await store.verifyChapter(2), false);
    await store.ensureChapter(2);
    assert.deepEqual(downloads.toSorted(), files.toSorted());
    const cache = stores.get(name)!;
    cache.delete(scope + 'assets/b.js');
    assert.equal(await store.verifyChapter(1), true);
    assert.equal(await store.verifyChapter(2), false);
    cache.set(scope + 'assets/b.js', new Response('<html>Not found</html>'));
    assert.equal(await store.verifyChapter(2), false);
    await store.ensureChapter(2);
    assert.equal(downloads.length, files.length + 1);
    assert.equal(downloads.at(-1), 'assets/b.js');
    assert.equal(await store.verifyChapter(2), true);
    cache.delete(scope + 'assets/katex.woff2');
    assert.equal(await store.verifyChapter(1), false);
    assert.equal(await store.verifyChapter(2), false);
    stores.delete(name);
    assert.equal(await store.verifyChapter(1), false);
    assert.ok(stores.has('html-shell'));
  }
});

test('a failed, truncated or replaced reader fails verification until a successful retry', async () => {
  const fixture = packFixture();
  for (const response of [
    new Response('data-assets/entry.js', { status: 404 }),
    new Response('data-assets/entry.js', { status: 206 }),
    new Response('data-assets/entry.js', { headers: { 'Content-Type': 'text/plain' } }),
    new Response('<html>fallback</html>'),
  ]) {
    const broken = await fixture.open((input, init) =>
      String(input).includes('/entry.js') ? Promise.resolve(response) : fixture.fetchFile(input, init)
    );
    await assert.rejects(broken.ensureChapter(1), /verify/);
    assert.equal(await broken.verifyChapter(1), false);
  }
  const retry = await fixture.open();
  await retry.ensureChapter(1);
  assert.equal(await retry.verifyChapter(1), true);
  const next = await createOfflinePackStore(
    { ...catalog, version: hash('release-2') }, fixture.scope, fixture.cacheStorage, fixture.fetchFile
  );
  assert.equal(await next.verifyChapter(1), false);
});

test('a controller change during download invalidates the pack and concurrent requests share files', async () => {
  const fixture = packFixture();
  let current = true;
  const store = await fixture.open(async (input, init) => {
    current = false;
    return fixture.fetchFile(input, init);
  }, () => current);
  await assert.rejects(store.ensureChapter(1), /updated/);
  assert.equal(await store.verifyChapter(1), false);
  fixture.downloads.length = 0;
  const next = await fixture.open();
  await Promise.all([next.ensureChapter(1), next.ensureChapter(2)]);
  assert.deepEqual(fixture.downloads.toSorted(), files.toSorted());
});

test('offline downloads require browser support, a valid chapter and same-scope build paths', async () => {
  await assert.rejects(openOfflinePackStore(), /storage/);
  const { open, scope, cacheStorage, fetchFile } = packFixture();
  await assert.rejects((await open()).ensureChapter(0), /Unknown/);
  for (const file of ['https://example.test/other.js', '../index.html', 'assets/../../other.js']) {
    const store = await createOfflinePackStore(
      { ...catalog, chapters: { 1: [file] } }, scope, cacheStorage, fetchFile
    );
    await assert.rejects(store.ensureChapter(1), /asset path/);
  }
});
