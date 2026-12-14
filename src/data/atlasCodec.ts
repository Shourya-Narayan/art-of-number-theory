import type { ContentId } from './contentIdentity';
import {
  ITEM_KINDS,
  PRIORITY_TAGS,
  RELATION_KINDS,
  STAGE_TAGS,
  type ProofSummary,
  type ProofSummaryBase,
  type TypedRelation,
} from './types';

export type PackedRelationTuple = readonly [kindIndex: number, target: ContentId];

export type PackedAtlasRowBase = readonly [
  chapter: number,
  id: string,
  badge: string,
  title: string,
  kindIndex: number,
  stageIndex: number,
  liveFlag: 0 | 1,
  liveModuleId: string,
  source: string,
  isPyqFlag: 0 | 1,
  priorityIndex: number,
];

export type PackedAtlasRowWithRelations = readonly [
  ...PackedAtlasRowBase,
  relations: readonly PackedRelationTuple[],
];

export type PackedAtlasRow = PackedAtlasRowBase | PackedAtlasRowWithRelations;

const ABSENT_PRIORITY_INDEX = -1;

export function packAtlasRow(entry: ProofSummary): PackedAtlasRow {
  const entryId = `${entry.chapter}/${entry.id}`;
  const kindIndex = ITEM_KINDS.indexOf(entry.kind);
  if (kindIndex < 0) {
    throw new Error(`Invalid item kind "${String(entry.kind)}" on ${entryId} (field: kind)`);
  }
  const stageIndex = STAGE_TAGS.indexOf(entry.stage);
  if (stageIndex < 0) {
    throw new Error(`Invalid stage tag "${String(entry.stage)}" on ${entryId} (field: stage)`);
  }

  let priorityIndex = ABSENT_PRIORITY_INDEX;
  if (entry.priority !== undefined) {
    priorityIndex = PRIORITY_TAGS.indexOf(entry.priority);
    if (priorityIndex < 0) {
      throw new Error(
        `Invalid priority "${String(entry.priority)}" on ${entryId} (field: priority)`
      );
    }
  }

  let liveFlag: 0 | 1;
  let liveModuleId: string;
  if (entry.mode === 'live') {
    if (typeof entry.liveModuleId !== 'string' || entry.liveModuleId.trim().length === 0) {
      throw new Error(`Live item ${entryId} is missing liveModuleId (field: liveModuleId)`);
    }
    liveFlag = 1;
    liveModuleId = entry.liveModuleId;
  } else if (entry.mode === 'algebraic') {
    if ((entry as { liveModuleId?: unknown }).liveModuleId !== undefined) {
      throw new Error(
        `Algebraic item ${entryId} cannot declare liveModuleId (field: liveModuleId)`
      );
    }
    liveFlag = 0;
    liveModuleId = '';
  } else {
    throw new Error(
      `Invalid mode "${String((entry as { mode?: unknown }).mode)}" on ${entryId} (field: mode)`
    );
  }

  if ((entry as { refs?: unknown }).refs !== undefined) {
    throw new Error(`Legacy refs field is not supported on ${entryId} (field: refs)`);
  }

  const baseRow: PackedAtlasRowBase = [
    entry.chapter,
    entry.id,
    entry.badge,
    entry.title,
    kindIndex,
    stageIndex,
    liveFlag,
    liveModuleId,
    entry.source || '',
    entry.isPyq ? 1 : 0,
    priorityIndex,
  ];

  if (!entry.relations || entry.relations.length === 0) {
    return baseRow;
  }

  const packedRelations: PackedRelationTuple[] = entry.relations.map((relation, relationIndex) => {
    const relationKindIndex = RELATION_KINDS.indexOf(relation.kind);
    if (relationKindIndex < 0) {
      throw new Error(
        `Invalid relation kind "${String(relation.kind)}" on ${entryId} (field: relations[${relationIndex}].kind)`
      );
    }
    return [relationKindIndex, relation.target];
  });

  return [...baseRow, packedRelations];
}

export function packAtlasEntries(entries: readonly ProofSummary[]): PackedAtlasRow[] {
  return entries.map(packAtlasRow);
}

export function unpackAtlasRow(row: PackedAtlasRow): ProofSummary {
  const [
    chapter,
    id,
    badge,
    title,
    kindIndex,
    stageIndex,
    liveFlag,
    liveModuleId,
    source,
    isPyqFlag,
    priorityIndex,
    packedRelations,
  ] = row;

  const kind = ITEM_KINDS[kindIndex];
  if (!kind) {
    throw new Error(`Invalid packed kind index ${String(kindIndex)} on ${chapter}/${id}`);
  }
  const stage = STAGE_TAGS[stageIndex];
  if (!stage) {
    throw new Error(`Invalid packed stage index ${String(stageIndex)} on ${chapter}/${id}`);
  }

  const summaryBase: ProofSummaryBase = {
    chapter,
    id,
    badge,
    title,
    kind,
    stage,
  };

  if (source) {
    summaryBase.source = source;
  }
  if (isPyqFlag === 1) {
    summaryBase.isPyq = true;
  }
  if (priorityIndex >= 0) {
    const priority = PRIORITY_TAGS[priorityIndex];
    if (!priority) {
      throw new Error(`Invalid packed priority index ${String(priorityIndex)} on ${chapter}/${id}`);
    }
    summaryBase.priority = priority;
  }
  if (packedRelations && packedRelations.length > 0) {
    const unpackedRelations: TypedRelation[] = packedRelations.map(
      ([relationKindIndex, target]) => {
        const relationKind = RELATION_KINDS[relationKindIndex];
        if (!relationKind) {
          throw new Error(
            `Invalid packed relation kind index ${String(relationKindIndex)} on ${chapter}/${id}`
          );
        }
        return { kind: relationKind, target };
      }
    );
    summaryBase.relations = unpackedRelations;
  }

  if (liveFlag === 1) {
    return {
      ...summaryBase,
      mode: 'live',
      liveModuleId,
    };
  }

  return {
    ...summaryBase,
    mode: 'algebraic',
  };
}

export function unpackAtlasEntries(rows: readonly PackedAtlasRow[]): ProofSummary[] {
  return rows.map(unpackAtlasRow);
}
