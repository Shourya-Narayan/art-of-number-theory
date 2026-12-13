import type { LiveViewMode } from '../data/types';

export interface HistoryEntry {
  chapter: number;
  id: string;
  badge: string;
  title: string;
  stepIdx: number;
  view?: LiveViewMode;
  solution?: number;
}

export interface NavHistoryState {
  entries: HistoryEntry[];
  index: number;
}

export const MAX_NAV_HISTORY = 30;

export function createNavHistory(initial: HistoryEntry): NavHistoryState {
  return {
    entries: [initial],
    index: 0,
  };
}

export function pushNavHistory(
  state: NavHistoryState,
  next: HistoryEntry,
  maxEntries: number = MAX_NAV_HISTORY
): NavHistoryState {
  const current = state.entries[state.index];
  if (current && current.chapter === next.chapter && current.id === next.id) {
    return updateCurrentHistoryStep(state, next.stepIdx, next.view, next.solution);
  }

  const trimmed = state.entries.slice(0, state.index + 1);
  trimmed.push(next);

  const overflow = Math.max(0, trimmed.length - Math.max(2, maxEntries));
  const entries = overflow > 0 ? trimmed.slice(overflow) : trimmed;
  return {
    entries,
    index: entries.length - 1,
  };
}

export function updateCurrentHistoryStep(
  state: NavHistoryState,
  stepIdx: number,
  view = state.entries[state.index]?.view,
  solution = state.entries[state.index]?.solution
): NavHistoryState {
  const current = state.entries[state.index];
  if (!current || (current.stepIdx === stepIdx && current.view === view && current.solution === solution)) return state;
  const entries = state.entries.slice();
  entries[state.index] = { ...current, stepIdx, view, solution };
  return { entries, index: state.index };
}

export function canGoBackNav(state: NavHistoryState): boolean {
  return state.index > 0;
}

export function canGoForwardNav(state: NavHistoryState): boolean {
  return state.index < state.entries.length - 1;
}

export function goBackNavHistory(state: NavHistoryState): {
  state: NavHistoryState;
  target: HistoryEntry | null;
} {
  if (!canGoBackNav(state)) return { state, target: null };
  const nextIndex = state.index - 1;
  return {
    state: { ...state, index: nextIndex },
    target: state.entries[nextIndex],
  };
}

export function goForwardNavHistory(state: NavHistoryState): {
  state: NavHistoryState;
  target: HistoryEntry | null;
} {
  if (!canGoForwardNav(state)) return { state, target: null };
  const nextIndex = state.index + 1;
  return {
    state: { ...state, index: nextIndex },
    target: state.entries[nextIndex],
  };
}

export function jumpToNavHistory(
  state: NavHistoryState,
  targetIndex: number
): {
  state: NavHistoryState;
  target: HistoryEntry | null;
} {
  if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex >= state.entries.length) {
    return { state, target: null };
  }
  return {
    state: { ...state, index: targetIndex },
    target: state.entries[targetIndex],
  };
}
