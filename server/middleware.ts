import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

/** Returns true for exact `/api` as well as `/api/*` paths. */
export function isApiPath(pathname: string): boolean {
  return pathname === '/api' || pathname.startsWith('/api/');
}

/**
 * Sets iframe-safe security headers across all responses.
 * Intentionally omits X-Frame-Options so embedded AI Studio preview iframes keep working.
 */
export function securityHeadersMiddleware(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  next();
}

/**
 * Attaches a unique X-Request-Id and logs concise structured API telemetry on response finish
 * without logging sensitive user prompts, credentials, or PII.
 */
export function requestTracingMiddleware(req: Request, res: Response, next: NextFunction): void {
  const requestId =
    typeof req.headers['x-request-id'] === 'string' &&
    /^[a-zA-Z0-9._-]{4,64}$/.test(req.headers['x-request-id'])
      ? req.headers['x-request-id']
      : crypto.randomUUID();
  const startedAt = Date.now();

  res.locals.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  if (isApiPath(req.path)) {
    res.setHeader('Cache-Control', 'no-store');
    res.on('finish', () => {
      const durationMs = Date.now() - startedAt;
      const cacheHeader = res.getHeader('X-Cache');
      const cacheTag = typeof cacheHeader === 'string' ? ` cache=${cacheHeader}` : '';
      console.info(
        `[api] ${req.method} ${req.path} ${res.statusCode} ${durationMs}ms reqId=${requestId}${cacheTag}`
      );
    });
  }

  next();
}

/**
 * Converts malformed JSON body parse errors and unexpected server exceptions into consistent JSON responses.
 */
export function apiErrorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (!isApiPath(req.path)) {
    next(err);
    return;
  }
  if (res.headersSent) {
    next(err);
    return;
  }

  const obj = err as { type?: string; status?: number; statusCode?: number } | null;
  if (obj && (obj.type === 'entity.parse.failed' || (err instanceof SyntaxError && obj.status === 400))) {
    res.status(400).json({ error: 'Invalid JSON request body.' });
    return;
  }
  if (obj && obj.type === 'entity.too.large') {
    res.status(413).json({ error: 'Request payload exceeds the 1 MB size limit.' });
    return;
  }

  const requestId = typeof res.locals.requestId === 'string' ? res.locals.requestId : undefined;
  console.error('[api] unhandled error', { path: req.path, requestId });
  res.status(500).json({ error: 'Unexpected internal server error.', requestId });
}
