const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError|Unable to preload CSS/i;

const appBase = import.meta.env?.BASE_URL ?? '/';
const RELOAD_GUARD_KEY = 'nt_chunk_recover_ts:' + appBase;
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
  if (!storage) return false;
  try {
    const prev = Number(storage.getItem(RELOAD_GUARD_KEY) || '0');
    if (Number.isFinite(prev) && nowMs - prev < cooldownMs) {
      return false;
    }
    storage.setItem(RELOAD_GUARD_KEY, String(nowMs));
    return true;
  } catch {
    // A reload cannot be bounded if this browser will not persist the guard.
    return false;
  }
}

const SW_UPDATE_TIMEOUT_MS = 3_000;

let recoveryInFlight = false;

/**
 * Recover an outdated shell without removing other apps' registrations or the
 * current learner's offline packs. An unavailable chapter offline is expected.
 */
export async function recoverFromChunkError(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    if (force) window.location.reload();
    return force;
  }
  if (!force && recoveryInFlight) return false;
  if (!force) {
    try {
      if (!canTriggerAutoReload(window.sessionStorage)) return false;
    } catch {
      return false;
    }
  }

  recoveryInFlight = true;
  try {
    const scope = new URL(appBase, window.location.origin);
    const shellName = 'aont-html-shell:' + appBase;
    if ('caches' in window && await window.caches.has(shellName)) {
      const shell = await window.caches.open(shellName);
      await shell.delete(scope, { ignoreSearch: true });
      await shell.delete(new URL('index.html', scope), { ignoreSearch: true });
    }
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.getRegistration(scope.href);
      if (registration?.scope === scope.href) {
        let timerId: ReturnType<typeof setTimeout> | undefined;
        try {
          await Promise.race([
            registration.update(),
            new Promise<void>((resolve) => {
              timerId = setTimeout(resolve, SW_UPDATE_TIMEOUT_MS);
            }),
          ]);
        } finally {
          if (timerId !== undefined) clearTimeout(timerId);
        }
      }
    }
  } catch {
    // Ignore storage/SW permission errors in private browsing
  }
  try {
    window.location.reload();
    return true;
  } catch {
    recoveryInFlight = false;
    return false;
  }
}
