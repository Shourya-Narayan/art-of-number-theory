import { CH12_ALL_PYQ_ROWS } from './ch12_pyqs';

export interface PyqMetaEntry {
  chapter: number;
  targetId: string;
  label: string;
  topicTag?: string;
}

/**
 * Slim PYQ exam-label index used by `proofGraph.ts` so opening an Algebraic
 * proof never pulls the full 1,732-line `ch12_pyqs.ts` dataset into the chunk.
 * Vite serializes this as a compact tuple array at build time.
 */
export const pyqMeta: PyqMetaEntry[] = CH12_ALL_PYQ_ROWS.map((row) => ({
  chapter: row.chapter,
  targetId: row.targetId,
  label: `${row.exam} ${row.year} ${row.paperQ}`,
  topicTag: row.topicTag,
}));
