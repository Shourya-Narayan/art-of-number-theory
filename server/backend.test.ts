import assert from 'node:assert/strict';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import zlib from 'node:zlib';
import express from 'express';
import {
  createApiApp,
  createCompressedStaticMiddleware,
  negotiateCompressionEncoding,
  parseTrustedProxyCidrs,
} from '../server';

test('parseTrustedProxyCidrs accepts valid IPs/CIDRs/aliases and ignores malformed tokens', () => {
  assert.deepEqual(
    parseTrustedProxyCidrs('loopback, 10.0.0.0/8, 2001:db8::/32, not-an-ip, AQ.Ab8RN6Token'),
    ['loopback', '10.0.0.0/8', '2001:db8::/32']
  );
  assert.deepEqual(parseTrustedProxyCidrs('AQ.Ab8RN6Token'), []);
  assert.doesNotThrow(() => createApiApp({ trustedProxyCidrs: 'AQ.Ab8RN6Token' }));
});

test('server exposes /api/health with security headers and returns JSON 404 for unknown /api routes', async () => {
  const app = createApiApp();
  const server = app.listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const base = `http://127.0.0.1:${address.port}`;

    const healthRes = await fetch(`${base}/api/health`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(healthRes.headers.get('cross-origin-opener-policy'), 'same-origin-allow-popups');
    assert.equal(healthRes.headers.get('x-frame-options'), null);
    assert.ok(healthRes.headers.get('x-request-id'));
    const body = (await healthRes.json()) as { ok: boolean; routes: string[] };
    assert.equal(body.ok, true);
    assert.deepEqual(body.routes, ['/api/health']);

    const missingRes = await fetch(`${base}/api/does-not-exist`);
    assert.equal(missingRes.status, 404);
    assert.equal(missingRes.headers.get('cache-control'), 'no-store');
    const missingBody = (await missingRes.json()) as { error: string };
    assert.match(missingBody.error, /not found/i);

    const exactApiRes = await fetch(`${base}/api`);
    assert.equal(exactApiRes.status, 404);
    assert.equal(exactApiRes.headers.get('cache-control'), 'no-store');
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  }
});

test('createCompressedStaticMiddleware serves cached brotli/gzip assets with immutable headers', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'nt-static-test-'));
  const assetsDir = path.join(tmpDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  const payload = 'export const theorem = "Euler";\n'.repeat(120);
  fs.writeFileSync(path.join(assetsDir, 'app.js'), payload, 'utf8');

  const app = express();
  app.use(createCompressedStaticMiddleware(tmpDir));
  app.use((_req, res) => res.status(404).end());

  const server = app.listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const base = `http://127.0.0.1:${address.port}`;

    const brRes = await fetch(`${base}/assets/app.js`, {
      headers: { 'Accept-Encoding': 'br, gzip' },
    });
    assert.equal(brRes.status, 200);
    assert.equal(brRes.headers.get('content-encoding'), 'br');
    assert.equal(brRes.headers.get('vary'), 'Accept-Encoding');
    assert.match(brRes.headers.get('cache-control') ?? '', /immutable/);
    const etag = brRes.headers.get('etag');
    assert.ok(etag);
    assert.equal(await brRes.text(), payload);

    const notModifiedRes = await fetch(`${base}/assets/app.js`, {
      headers: { 'Accept-Encoding': 'br, gzip', 'If-None-Match': etag },
    });
    assert.equal(notModifiedRes.status, 304);

    assert.equal(negotiateCompressionEncoding('br;q=0, gzip;q=1'), 'gzip');
    assert.equal(negotiateCompressionEncoding('br;q=0, gzip;q=0'), null);
    assert.equal(negotiateCompressionEncoding('gzip;q=0.8, br;q=0.9'), 'br');

    const gzRes = await fetch(`${base}/assets/app.js`, {
      headers: { 'Accept-Encoding': 'gzip' },
    });
    assert.equal(gzRes.status, 200);
    assert.equal(gzRes.headers.get('content-encoding'), 'gzip');
    assert.equal(await gzRes.text(), payload);
    assert.ok(zlib.gzipSync(Buffer.from(payload)).byteLength < Buffer.byteLength(payload));

    const traversalRes = await fetch(`${base}/../package.json`, {
      headers: { 'Accept-Encoding': 'br' },
    });
    assert.equal(traversalRes.status, 404);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
