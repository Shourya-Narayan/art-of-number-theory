const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError|Unable to preload CSS/i;

const RELOAD_GUARD_KEY = 'nt_chunk_recover_ts';
const RELOAD_COOLDOWN_MS = 20_000;

/** Returns true when an error was caused by a stale/missing lazy ES module chunk after deployment. */
export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;
  const msg =
    typeof error === 'string'
      ? error
      : error instanceof Error
        ? error.message
        : typeof (error as { message?: unknown }).message === 'string'
          ? String((error as { message?: unknown }).message)
          : '';
  return CHUNK_ERROR_RE.test(msg);
}

/** Checks and records a bounded cooldown in sessionStorage to prevent reload loops when offline. */
export function canTriggerAutoReload(
  storage: Pick<Storage, 'getItem' | 'setItem'> | null | undefined,
  nowMs = Date.now(),
  cooldownMs = RELOAD_COOLDOWN_MS
): boolean {
  if (!storage) return true;
  try {
    const prev = Number(storage.getItem(RELOAD_GUARD_KEY) || '0');
    if (Number.isFinite(prev) && nowMs - prev < cooldownMs) {
      return false;
    }
    storage.setItem(RELOAD_GUARD_KEY, String(nowMs));
    return true;
  } catch {
    return true;
  }
}

let recoveryInFlight = false;

/**
 * Clears stale cached HTML/Workbox precaches, updates Service Worker registrations,
 * and reloads once cleanly when an outdated HTML shell tries to load a replaced chunk hash.
 */
export async function recoverFromChunkError(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (!force && recoveryInFlight) return false;
  if (!force && !canTriggerAutoReload(window.sessionStorage)) return false;

  recoveryInFlight = true;
  try {
    if ('caches' in window) {
      const keys = await window.caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.includes('html-shell') || k.includes('workbox-precache'))
          .map((k) => window.caches.delete(k))
      );
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        regs.map((r) => (force ? r.unregister() : r.update().catch(() => {})))
      );
    }
  } catch {
    // Ignore storage/SW permission errors in private browsing
  }
  window.location.reload();
  return true;
}

/** Installs global listeners for Vite preload/module-fetch errors caused by stale cached shells. */
export function installGlobalChunkRecovery(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    void recoverFromChunkError(false);
  });
}
