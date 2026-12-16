/** The service worker supplies this catalog for the exact build it can serve. */
export interface OfflinePackCatalog {
  version: string;
  entry: string;
  shared: string[];
  chapters: Record<number, string[]>;
  hashes: Record<string, string>;
}

export interface OfflinePackStore {
  version: string;
  ensureChapter(chapter: number): Promise<void>;
  verifyChapter(chapter: number): Promise<boolean>;
  isCurrent?(): boolean;
  publishLaunchPage?(): Promise<void>;
}

const PACK_PREFIX = 'aont-packs:';
const DIGEST = /^[0-9a-f]{64}$/;
const CONCURRENCY = 6;

function assetUrl(file: string, scope: string): string {
  if (file !== 'index.html' && !/^assets\/[\w.-]+\.(js|css|woff2?|ttf)$/.test(file)) {
    throw new Error('Invalid offline asset path');
  }
  return new URL(file, scope).href;
}

async function matches(response: Response | undefined, file: string, hash: string): Promise<boolean> {
  if (!response || response.status !== 200 || response.redirected) return false;
  // A browser refuses an ES module served as text/plain, even with the right bytes.
  const mime = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (file === 'index.html' && mime !== 'text/html') return false;
  if (file.endsWith('.css') && mime !== 'text/css') return false;
  if (file.endsWith('.js') && !/^(?:text|application)\/(?:x-)?(?:javascript|ecmascript)$/.test(mime ?? '')) {
    return false;
  }
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength === 0) return false;
  const actual = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(actual, (n) => n.toString(16).padStart(2, '0')).join('') === hash;
}

export async function createOfflinePackStore(
  catalog: OfflinePackCatalog,
  scope: string,
  storage: CacheStorage,
  request: typeof fetch,
  isCurrent: () => boolean = () => true
): Promise<OfflinePackStore> {
  const { version, entry, shared, chapters, hashes } = catalog;
  if (!DIGEST.test(version) || !shared.includes(entry) || !shared.includes('index.html')) {
    throw new Error('Invalid offline build catalog');
  }
  const name = PACK_PREFIX + scope + ':' + version;
  const cache = await storage.open(name);
  const inFlight = new Map<string, Promise<boolean>>();

  async function checkAsset(file: string, repair: boolean) {
    const url = assetUrl(file, scope);
    const hash = hashes[file];
    if (!DIGEST.test(hash)) throw new Error('Missing offline file checksum');
    const cached = await cache.match(url);
    if (await matches(cached, file, hash).catch(() => false)) return true;
    if (!repair) return false;
    // A stale runtime response (including an HTML fallback for a missing chunk)
    // must not win a second time. Bypass Workbox and the browser HTTP cache.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await request(url + '?aont-verify=' + version, {
        cache: 'no-store', credentials: 'same-origin', redirect: 'error', signal: controller.signal,
      });
      if (!await matches(response.clone(), file, hash)) {
        throw new Error(`Could not verify ${file}. Reload the app and retry.`);
      }
      if (!isCurrent()) throw new Error('The app updated during download. Reload and retry.');
      await cache.put(url, response);
    } finally {
      clearTimeout(timeout);
    }
    return true;
  }

  async function checkChapter(chapter: number, repair: boolean): Promise<boolean> {
    if (!Number.isInteger(chapter) || !Array.isArray(chapters[chapter])) {
      throw new Error('Unknown offline chapter');
    }
    if (!isCurrent() || !await storage.has(name)) return false;
    const files = [...new Set([...shared, ...chapters[chapter]])];
    let cursor = 0;
    let valid = true;
    async function next() {
      while (valid && cursor < files.length) {
        const file = files[cursor++];
        const key = (repair ? 'download:' : 'verify:') + file;
        let work = inFlight.get(key);
        if (!work) {
          work = checkAsset(file, repair).finally(() => inFlight.delete(key));
          inFlight.set(key, work);
        }
        try {
          if (!await work) valid = false;
        } catch (error) {
          valid = false;
          throw error;
        }
      }
    }
    // Settle sibling writes before allowing a retry or cache clear.
    const finished = await Promise.allSettled(Array.from({ length: CONCURRENCY }, next));
    for (const result of finished) if (result.status === 'rejected') throw result.reason;
    return valid && isCurrent() && await storage.has(name);
  }

  return {
    version,
    isCurrent,
    async ensureChapter(chapter) {
      if (!await checkChapter(chapter, true)) throw new Error('Offline storage changed. Retry the download.');
    },
    verifyChapter: (chapter) => checkChapter(chapter, false),
    async publishLaunchPage() {
      // A partial update must never displace the last working offline launch.
      const page = await cache.match(assetUrl('index.html', scope));
      if (!page || !isCurrent()) throw new Error('Offline storage changed. Reload and retry.');
      await cache.put(new URL('?aont-verified-start', scope).href, page);
      if (!isCurrent() || !await storage.has(name)) throw new Error('Offline storage changed. Reload and retry.');
    },
  };
}

function appScope(): string {
  return new URL(import.meta.env.BASE_URL, window.location.origin).href;
}

function readCatalog(worker: ServiceWorker): Promise<{ scope: string; catalog: OfflinePackCatalog }> {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const finish = () => {
      clearTimeout(timer);
      channel.port1.close();
    };
    const timer = setTimeout(() => {
      finish();
      reject(new Error('Offline support is updating. Reload and retry.'));
    }, 4_000);
    channel.port1.onmessage = (event) => {
      finish();
      resolve(event.data);
    };
    try {
      worker.postMessage('aont:offline-catalog', [channel.port2]);
    } catch (error) {
      finish();
      reject(error);
    }
  });
}

export async function openOfflinePackStore(): Promise<OfflinePackStore> {
  if (typeof window === 'undefined' || !window.caches || !window.crypto?.subtle) {
    throw new Error('Offline downloads require browser storage and a secure connection.');
  }
  const worker = navigator.serviceWorker?.controller;
  if (!worker) throw new Error('Offline support is not active yet. Reload and retry.');
  const { scope, catalog } = await readCatalog(worker);
  const entries = Array.from(document.querySelectorAll<HTMLScriptElement>('script[type="module"][src]'));
  if (navigator.serviceWorker.controller !== worker || scope !== appScope() ||
      !entries.some((entry) => entry.src === assetUrl(catalog.entry, scope))) {
    throw new Error('A different version of the app is open. Reload and retry.');
  }
  return createOfflinePackStore(
    catalog, scope, window.caches, window.fetch.bind(window),
    () => navigator.serviceWorker.controller === worker
  );
}

export async function clearOfflinePackStore(): Promise<void> {
  if (typeof window === 'undefined' || !window.caches) throw new Error('Offline cache is unavailable.');
  const prefix = PACK_PREFIX + appScope() + ':';
  const names = await window.caches.keys();
  await Promise.all(names.filter((key) => key.startsWith(prefix)).map(async (key) => {
    if (!await window.caches.delete(key) && await window.caches.has(key)) {
      throw new Error('Could not clear offline downloads. Please retry.');
    }
  }));
}
