import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { getContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';

export interface TheoremLinkContextValue {
  currentItemKey: string | null;
  currentChapter?: number;
  navigateToItem: ((item: ProofSummary) => void) | null;
}

const TheoremLinkContext = createContext<TheoremLinkContextValue>({
  currentItemKey: null,
  currentChapter: undefined,
  navigateToItem: null,
});

interface TheoremLinkProviderProps {
  currentItem?: Pick<ProofSummary, 'chapter' | 'id'> | null;
  onNavigate: (item: ProofSummary) => void;
  children: ReactNode;
}

export function TheoremLinkProvider({
  currentItem,
  onNavigate,
  children,
}: TheoremLinkProviderProps) {
  const currentItemKey = currentItem ? getContentId(currentItem) : null;
  const currentChapter = currentItem?.chapter;

  const value = useMemo<TheoremLinkContextValue>(
    () => ({
      currentItemKey,
      currentChapter,
      navigateToItem: onNavigate,
    }),
    [currentItemKey, currentChapter, onNavigate]
  );

  return (
    <TheoremLinkContext.Provider value={value}>{children}</TheoremLinkContext.Provider>
  );
}

export function useTheoremLink(): TheoremLinkContextValue {
  return useContext(TheoremLinkContext);
}
