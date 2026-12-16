import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import zlib from 'node:zlib';
import {
  apiErrorHandler,
  isApiPath,
  requestTracingMiddleware,
  securityHeadersMiddleware,
} from './server/middleware.ts';

const brotliCompressAsync = promisify(zlib.brotliCompress);
const gzipAsync = promisify(zlib.gzip);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const NAMED_TRUSTED_PROXIES = new Set(['loopback', 'linklocal', 'uniquelocal']);

function isValidTrustedProxyEntry(entry: string): boolean {
  if (!entry) return false;
  if (NAMED_TRUSTED_PROXIES.has(entry.toLowerCase())) return true;
  if (net.isIP(entry) !== 0) return true;
  const slashIdx = entry.indexOf('/');
  if (slashIdx <= 0 || slashIdx !== entry.lastIndexOf('/')) return false;
  const ip = entry.slice(0, slashIdx);
  const prefixRaw = entry.slice(slashIdx + 1);
  if (!/^\d{1,3}$/.test(prefixRaw)) return false;
  const prefix = Number(prefixRaw);
  if (net.isIPv4(ip)) return prefix >= 0 && prefix <= 32;
  if (net.isIPv6(ip)) return prefix >= 0 && prefix <= 128;
  return false;
}

export function parseTrustedProxyCidrs(raw?: string): string[] {
  if (!raw?.trim()) return [];
  const valid: string[] = [];
  let ignoredCount = 0;
  for (const part of raw.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (isValidTrustedProxyEntry(trimmed)) {
      valid.push(trimmed);
    } else {
      ignoredCount += 1;
    }
  }
  if (ignoredCount > 0) {
    console.warn(
      `[server] Ignored ${ignoredCount} invalid TRUSTED_PROXY_CIDRS ${ignoredCount === 1 ? 'entry' : 'entries'}.`
    );
  }
  return valid;
}

export function createApiApp({
  trustedProxyCidrs = process.env.TRUSTED_PROXY_CIDRS,
} = {}) {
  const app = express();
  const startedAtMs = Date.now();

  app.disable('x-powered-by');
  const parsedProxies = parseTrustedProxyCidrs(trustedProxyCidrs);
  if (parsedProxies.length > 0) {
    try {
      app.set('trust proxy', parsedProxies);
    } catch {
      console.warn('[server] Failed to apply TRUSTED_PROXY_CIDRS; falling back to default proxy settings.');
    }
  }

  app.use(securityHeadersMiddleware);
  app.use(requestTracingMiddleware);

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      uptimeSec: Math.floor((Date.now() - startedAtMs) / 1000),
      routes: ['/api/health'],
    });
  });

  // Unknown /api/* endpoints return JSON 404 instead of falling through to SPA HTML
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  // Consistent JSON errors for unexpected API failures
  app.use(apiErrorHandler);
  return app;
}

const COMPRESSIBLE_CONTENT_TYPES: Record<string, string> = {
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const MIN_COMPRESS_BYTES = 1024;
const MAX_COMPRESSED_CACHE_ENTRIES = 240;
const MAX_COMPRESSED_CACHE_BYTES = 32 * 1024 * 1024;

interface CachedAssetEntry {
  mtimeMs: number;
  etag: string;
  contentType: string;
  body: Buffer;
  encoding: 'br' | 'gzip';
}

export function negotiateCompressionEncoding(header: string | undefined): 'br' | 'gzip' | null {
  if (!header) return null;
  let brQ = -1;
  let gzipQ = -1;
  let wildcardQ = -1;

  for (const part of header.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const segments = trimmed.split(';').map((s) => s.trim().toLowerCase());
    const token = segments[0];
    let q = 1;
    for (let i = 1; i < segments.length; i++) {
      if (segments[i].startsWith('q=')) {
        const parsed = Number(segments[i].slice(2));
        q = Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : 0;
        break;
      }
    }
    if (token === 'br') brQ = q;
    else if (token === 'gzip') gzipQ = q;
    else if (token === '*') wildcardQ = q;
  }

  const effectiveBr = brQ >= 0 ? brQ : wildcardQ > 0 ? wildcardQ : 0;
  const effectiveGzip = gzipQ >= 0 ? gzipQ : wildcardQ > 0 ? wildcardQ : 0;
  if (effectiveBr <= 0 && effectiveGzip <= 0) return null;
  return effectiveBr >= effectiveGzip ? 'br' : 'gzip';
}

export function createCompressedStaticMiddleware(distDir: string): express.RequestHandler {
  const rootDir = path.resolve(distDir);
  const rootPrefix = rootDir.endsWith(path.sep) ? rootDir : `${rootDir}${path.sep}`;
  const cache = new Map<string, CachedAssetEntry>();
  const inFlight = new Map<string, Promise<CachedAssetEntry>>();
  let cachedBytes = 0;

  const setCacheEntry = (key: string, entry: CachedAssetEntry) => {
    const existing = cache.get(key);
    if (existing) {
      cachedBytes -= existing.body.byteLength;
      cache.delete(key);
    }
    cache.set(key, entry);
    cachedBytes += entry.body.byteLength;

    while (cache.size > MAX_COMPRESSED_CACHE_ENTRIES || cachedBytes > MAX_COMPRESSED_CACHE_BYTES) {
      const oldestKey = cache.keys().next().value;
      if (!oldestKey || oldestKey === key) break;
      const oldest = cache.get(oldestKey);
      if (oldest) cachedBytes -= oldest.body.byteLength;
      cache.delete(oldestKey);
    }
  };

  const getCacheEntry = (key: string): CachedAssetEntry | undefined => {
    const existing = cache.get(key);
    if (!existing) return undefined;
    // Promote hit to MRU.
    cache.delete(key);
    cache.set(key, existing);
    return existing;
  };

  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const encoding = negotiateCompressionEncoding(
      typeof req.headers['accept-encoding'] === 'string' ? req.headers['accept-encoding'] : undefined
    );
    if (!encoding) {
      next();
      return;
    }

    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      next();
      return;
    }

    const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    const ext = path.extname(relativePath).toLowerCase();
    const contentType = COMPRESSIBLE_CONTENT_TYPES[ext];
    if (!contentType) {
      next();
      return;
    }

    const fullPath = path.resolve(rootDir, relativePath);
    if (!fullPath.startsWith(rootPrefix)) {
      next();
      return;
    }

    const normalizedRel = path.relative(rootDir, fullPath).split(path.sep).join('/');
    const isImmutableAsset = normalizedRel.startsWith('assets/');
    const cacheKey = `${fullPath}|${encoding}`;

    const respondWithEntry = (entry: CachedAssetEntry) => {
      if (res.headersSent) return;
      res.setHeader('Content-Type', entry.contentType);
      res.setHeader('Content-Encoding', entry.encoding);
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('ETag', entry.etag);

      if (isImmutableAsset) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (
        normalizedRel === 'index.html' ||
        normalizedRel === 'sw.js' ||
        normalizedRel === 'manifest.webmanifest'
      ) {
        res.setHeader('Cache-Control', 'no-cache');
      }

      const ifNoneMatch = req.headers['if-none-match'];
      if (typeof ifNoneMatch === 'string' && ifNoneMatch.includes(entry.etag)) {
        res.status(304).end();
        return;
      }

      res.setHeader('Content-Length', String(entry.body.byteLength));
      if (req.method === 'HEAD') {
        res.status(200).end();
      } else {
        res.status(200).send(entry.body);
      }
    };

    const cached = getCacheEntry(cacheKey);
    if (cached && isImmutableAsset) {
      respondWithEntry(cached);
      return;
    }

    void (async () => {
      let stat: fs.Stats;
      try {
        stat = await fs.promises.stat(fullPath);
      } catch {
        next();
        return;
      }
      if (!stat.isFile() || stat.size < MIN_COMPRESS_BYTES) {
        next();
        return;
      }

      let entry = getCacheEntry(cacheKey);
      if (!entry || entry.mtimeMs !== stat.mtimeMs) {
        let pending = inFlight.get(cacheKey);
        if (!pending) {
          pending = (async () => {
            const raw = await fs.promises.readFile(fullPath);
            const compressed =
              encoding === 'br'
                ? await brotliCompressAsync(raw, {
                    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
                  })
                : await gzipAsync(raw, { level: 6 });
            const built: CachedAssetEntry = {
              mtimeMs: stat.mtimeMs,
              etag: `W/"${stat.size}-${Math.trunc(stat.mtimeMs)}-${encoding}"`,
              contentType,
              body: compressed,
              encoding,
            };
            setCacheEntry(cacheKey, built);
            return built;
          })().finally(() => {
            inFlight.delete(cacheKey);
          });
          inFlight.set(cacheKey, pending);
        }
        entry = await pending;
      }

      respondWithEntry(entry);
    })().catch((err) => {
      next(err);
    });
  };
}

async function startServer() {
  const app = createApiApp();
  const httpServer = http.createServer(app);
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(createCompressedStaticMiddleware(distDir));
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      express.static(distDir, {
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('index.html') ||
            filePath.endsWith('sw.js') ||
            filePath.endsWith('manifest.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req, res, next) => {
      if (isApiPath(req.path)) {
        next();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.keepAliveTimeout = 65_000;
  httpServer.headersTimeout = 66_000;

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });

  let shuttingDown = false;
  const shutdown = (signalName: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.info(`Received ${signalName}, closing HTTP server gracefully...`);
    httpServer.close(() => {
      process.exit(0);
    });
    httpServer.closeIdleConnections?.();
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
