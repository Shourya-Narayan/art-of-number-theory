import { ALL_PROOF_ITEMS } from './chapterSources';
import type { ProofSummary } from './types';

// Vite serializes these at build time so looking up a proof never loads its derivation.
export const atlasEntries: ProofSummary[] = ALL_PROOF_ITEMS.map(
  ({ chapter, id, badge, title, kind, stage, mode, liveModuleId, source, isPyq, priority, refs }) =>
    ({ chapter, id, badge, title, kind, stage, mode, liveModuleId, source, isPyq, priority, refs })
);
