export type HoverTagListener = (tag: string | null) => void;

export interface HoverTagStore {
  get: () => string | null;
  set: (tag: string | null) => void;
  subscribe: (listener: HoverTagListener) => () => void;
}

/**
 * Lightweight pub/sub store for live-canvas / algebraic-step / formula-chip hover tags.
 * Isolates rapid pointer hover transitions from root React tree reconciliation.
 */
export function createHoverTagStore(initialTag: string | null = null): HoverTagStore {
  let current: string | null = initialTag;
  const listeners = new Set<HoverTagListener>();

  return {
    get: () => current,
    set: (next: string | null) => {
      if (next === current) return;
      current = next;
      for (const listener of listeners) {
        listener(current);
      }
    },
    subscribe: (listener: HoverTagListener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
