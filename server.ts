import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import {
  apiErrorHandler,
  requestTracingMiddleware,
  securityHeadersMiddleware,
} from './server/middleware.ts';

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
const MAX_COMPRESSED_CACHE_ENTRIES = 160;

interface CachedAssetEntry {
  mtimeMs: number;
  contentType: string;
  body: Buffer;
  encoding: 'br' | 'gzip';
}

export function createCompressedStaticMiddleware(distDir: string): express.RequestHandler {
  const rootDir = path.resolve(distDir);
  const rootPrefix = rootDir.endsWith(path.sep) ? rootDir : `${rootDir}${path.sep}`;
  const cache = new Map<string, CachedAssetEntry>();

  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const acceptEncoding = String(req.headers['accept-encoding'] ?? '').toLowerCase();
    const encoding: 'br' | 'gzip' | null = acceptEncoding.includes('br')
      ? 'br'
      : acceptEncoding.includes('gzip')
        ? 'gzip'
        : null;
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

    let stat: fs.Stats;
    try {
      stat = fs.statSync(fullPath);
    } catch {
      next();
      return;
    }
    if (!stat.isFile() || stat.size < MIN_COMPRESS_BYTES) {
      next();
      return;
    }

    const cacheKey = `${fullPath}|${encoding}`;
    let entry = cache.get(cacheKey);
    if (!entry || entry.mtimeMs !== stat.mtimeMs) {
      const raw = fs.readFileSync(fullPath);
      const compressed =
        encoding === 'br'
          ? zlib.brotliCompressSync(raw, {
              params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
            })
          : zlib.gzipSync(raw, { level: 6 });

      if (cache.size >= MAX_COMPRESSED_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;
        if (oldestKey) cache.delete(oldestKey);
      }
      entry = {
        mtimeMs: stat.mtimeMs,
        contentType,
        body: compressed,
        encoding,
      };
      cache.set(cacheKey, entry);
    }

    res.setHeader('Content-Type', entry.contentType);
    res.setHeader('Content-Encoding', entry.encoding);
    res.setHeader('Vary', 'Accept-Encoding');
    res.setHeader('Content-Length', String(entry.body.byteLength));

    if (relativePath.startsWith('assets/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (
      relativePath === 'index.html' ||
      relativePath === 'sw.js' ||
      relativePath === 'manifest.webmanifest'
    ) {
      res.setHeader('Cache-Control', 'no-cache');
    }

    if (req.method === 'HEAD') {
      res.status(200).end();
    } else {
      res.status(200).send(entry.body);
    }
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
      if (req.path.startsWith('/api/')) {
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
