import { useCallback, useSyncExternalStore } from 'react';

export const SM_BREAKPOINT_QUERY = '(min-width: 640px)';

/**
 * Subscribes to a CSS media query via React's `useSyncExternalStore`.
 * Returns `serverFallback` cleanly during SSR / Node tests where `window.matchMedia` is absent.
 */
export function useMediaQuery(query: string, serverFallback = true): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return () => {};
      }
      const mql = window.matchMedia(query);
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onStoreChange);
        return () => mql.removeEventListener('change', onStoreChange);
      }
      if (typeof mql.addListener === 'function') {
        mql.addListener(onStoreChange);
        return () => mql.removeListener?.(onStoreChange);
      }
      return () => {};
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return serverFallback;
    }
    return window.matchMedia(query).matches;
  }, [query, serverFallback]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
