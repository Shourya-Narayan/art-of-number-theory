import { ALL_PROOF_ITEMS } from '../src/data/chapterSources.ts';
import {
  getContentId,
  isValidChapterNumber,
  isValidLocalId,
  normalizeLocalId,
  toContentId,
  type ContentId,
} from '../src/data/contentIdentity.ts';
import {
  CURRICULUM_SCHEMA_VERSION,
  ITEM_KINDS,
  PRIORITY_TAGS,
  STAGE_TAGS,
  type ProofItemData,
  type ProofSummary,
  type RelationKind,
} from '../src/data/types.ts';
import type { ProofModule } from '../src/types/proof.ts';
import {
  auditCurriculum,
  compareAscii,
  loadRepoAuditInput,
  type AuditInput,
  type CurriculumAuditReport,
} from './curriculumAudit.ts';

export interface CurriculumValidationIssue {
  code: string;
  sourceId: string;
  field: string;
  target: string;
  message: string;
}

export interface RendererDescriptor {
  readonly id: string;
  readonly chapter: number;
  readonly barrelChapter?: number;
  readonly title?: string;
  readonly stepCount?: number;
}

export interface CurriculumValidationInput extends AuditInput {
  schemaVersion: number;
  renderers: readonly RendererDescriptor[];
}

export interface CurriculumValidationCounts {
  items: number;
  liveItems: number;
  algebraicItems: number;
  renderers: number;
  typedRelations: number;
  typedRelationsByKind: Record<RelationKind, number>;
}

export interface CurriculumValidationReport {
  ok: boolean;
  schemaVersion: number;
  issues: CurriculumValidationIssue[];
  audit: CurriculumAuditReport;
  counts: CurriculumValidationCounts;
}

const CHAPTER_RENDERER_LOADERS: ReadonlyArray<
  readonly [number, () => Promise<Record<string, ProofModule>>]
> = [
  [1, () => import('../src/proofs/ch01.ts')],
  [2, () => import('../src/proofs/ch02.ts')],
  [3, () => import('../src/proofs/ch03.ts')],
  [4, () => import('../src/proofs/ch04.ts')],
  [5, () => import('../src/proofs/ch05.ts')],
  [6, () => import('../src/proofs/ch06.ts')],
  [7, () => import('../src/proofs/ch07.ts')],
  [8, () => import('../src/proofs/ch08.ts')],
  [9, () => import('../src/proofs/ch09.ts')],
  [10, () => import('../src/proofs/ch10.ts')],
  [11, () => import('../src/proofs/ch11.ts')],
  [12, () => import('../src/proofs/ch12.ts')],
];

export async function loadRepoRenderers(): Promise<RendererDescriptor[]> {
  const chapterEntries = await Promise.all(
    CHAPTER_RENDERER_LOADERS.map(async ([barrelChapter, loadBarrel]) => {
      const moduleExports = await loadBarrel();
      return Object.values(moduleExports).map((proofModule) => ({
        id: proofModule.id,
        chapter: proofModule.chapter,
        barrelChapter,
        title: proofModule.title,
        stepCount: proofModule.steps.length,
      }));
    })
  );
  return chapterEntries.flat();
}

export async function loadRepoValidationInput(): Promise<CurriculumValidationInput> {
  const baseAuditInput = loadRepoAuditInput();
  const renderers = await loadRepoRenderers();
  return {
    schemaVersion: CURRICULUM_SCHEMA_VERSION,
    items: ALL_PROOF_ITEMS,
    learningAids: baseAuditInput.learningAids,
    ch12Targets: baseAuditInput.ch12Targets,
    pyqRows: baseAuditInput.pyqRows,
    conceptTaxonomy: baseAuditInput.conceptTaxonomy,
    renderers,
  };
}

function formatSourceId(item: Pick<ProofSummary, 'chapter' | 'id'>): string {
  if (isValidChapterNumber(item.chapter) && isValidLocalId(item.id)) {
    return getContentId(item);
  }
  return `${String(item.chapter)}/${String(item.id ?? '')}`;
}

function appendAuditIssues(
  auditReport: CurriculumAuditReport,
  issues: CurriculumValidationIssue[]
): void {
  const auditIssues = auditReport.issues;

  for (const invalidId of auditIssues.invalidItemIds) {
    issues.push({
      code: 'invalid-item-id',
      sourceId: invalidId.id ? `${String(invalidId.chapter)}/${invalidId.id}` : `items[${invalidId.index}]`,
      field: invalidId.field,
      target: String(invalidId[invalidId.field]),
      message: invalidId.reason,
    });
  }

  for (const collision of auditIssues.canonicalIdCollisions) {
    issues.push({
      code: 'canonical-id-collision',
      sourceId: collision.key,
      field: 'id',
      target: collision.items.join(', '),
      message: `Duplicate canonical ContentId "${collision.key}" across ${collision.items.join(', ')}`,
    });
  }

  for (const collision of auditIssues.storageKeyCollisions) {
    issues.push({
      code: 'storage-key-collision',
      sourceId: collision.items[0] ?? collision.key,
      field: 'id',
      target: collision.key,
      message: `Storage key "${collision.key}" collides across ${collision.items.join(', ')}`,
    });
  }

  for (const collision of auditIssues.aliasCollisions) {
    issues.push({
      code: 'alias-collision',
      sourceId: collision.items[0] ?? collision.alias,
      field: 'liveModuleId',
      target: collision.alias,
      message: collision.reason,
    });
  }

  for (const unexpectedRef of auditIssues.unexpectedLegacyRefs) {
    issues.push({
      code: 'unexpected-legacy-refs',
      sourceId: unexpectedRef.sourceId,
      field: 'refs',
      target: unexpectedRef.target,
      message: unexpectedRef.reason,
    });
  }

  for (const relationIssue of auditIssues.typedRelationIssues) {
    issues.push({
      code: relationIssue.code,
      sourceId: relationIssue.sourceId,
      field: relationIssue.field,
      target: relationIssue.target,
      message: relationIssue.message,
    });
  }

  for (const brokenAid of auditIssues.brokenLearningAids) {
    issues.push({
      code: 'broken-learning-aid',
      sourceId: brokenAid.key,
      field: 'learningAids',
      target: brokenAid.key,
      message: brokenAid.reason,
    });
  }

  for (const brokenCh12 of auditIssues.brokenCh12Targets) {
    issues.push({
      code: 'broken-ch12-target',
      sourceId: brokenCh12.location,
      field: `ch12.${brokenCh12.source}`,
      target: `${brokenCh12.chapter}/${brokenCh12.targetId}`,
      message: brokenCh12.reason,
    });
  }

  for (const brokenPyq of auditIssues.brokenPyqTargets) {
    issues.push({
      code: 'broken-pyq-target',
      sourceId: `pyq:${brokenPyq.index}:${brokenPyq.label}`,
      field: 'pyqRows',
      target: `${brokenPyq.chapter}/${brokenPyq.targetId}`,
      message: brokenPyq.reason,
    });
  }

  for (const brokenConcept of auditIssues.brokenConceptTargets) {
    issues.push({
      code: 'broken-concept-target',
      sourceId: `concept:${brokenConcept.conceptId}`,
      field: brokenConcept.field,
      target: brokenConcept.target,
      message: brokenConcept.reason,
    });
  }
}

function compareIssues(
  left: CurriculumValidationIssue,
  right: CurriculumValidationIssue
): number {
  return (
    compareAscii(left.sourceId, right.sourceId) ||
    compareAscii(left.field, right.field) ||
    compareAscii(left.code, right.code) ||
    compareAscii(left.target, right.target) ||
    compareAscii(left.message, right.message)
  );
}

export function validateCurriculumSchema(
  input: CurriculumValidationInput
): CurriculumValidationReport {
  const issues: CurriculumValidationIssue[] = [];

  if (input.schemaVersion !== CURRICULUM_SCHEMA_VERSION) {
    issues.push({
      code: 'invalid-schema-version',
      sourceId: '<curriculum>',
      field: 'schemaVersion',
      target: String(input.schemaVersion),
      message: `Expected curriculum schemaVersion ${CURRICULUM_SCHEMA_VERSION}, got ${String(input.schemaVersion)}`,
    });
  }

  const audit = auditCurriculum({
    items: input.items,
    learningAids: input.learningAids,
    ch12Targets: input.ch12Targets,
    pyqRows: input.pyqRows,
    conceptTaxonomy: input.conceptTaxonomy,
  });
  appendAuditIssues(audit, issues);

  const renderersByChapterAndId = new Map<ContentId, RendererDescriptor>();
  const renderersById = new Map<string, RendererDescriptor[]>();
  const seenGlobalRendererIds = new Map<string, RendererDescriptor>();

  for (const renderer of input.renderers) {
    const effectiveChapter = renderer.barrelChapter ?? renderer.chapter;
    const rendererSourceId = `renderer:${effectiveChapter}/${renderer.id}`;
    if (!isValidChapterNumber(renderer.chapter)) {
      issues.push({
        code: 'invalid-renderer-chapter',
        sourceId: rendererSourceId,
        field: 'renderers',
        target: renderer.id,
        message: `Renderer "${renderer.id}" declares invalid chapter ${String(renderer.chapter)}`,
      });
    }
    if (!isValidLocalId(renderer.id)) {
      issues.push({
        code: 'invalid-renderer-id',
        sourceId: rendererSourceId,
        field: 'renderers',
        target: String(renderer.id ?? ''),
        message: `Renderer ID "${String(renderer.id ?? '')}" is malformed`,
      });
      continue;
    }
    if (renderer.barrelChapter !== undefined && renderer.barrelChapter !== renderer.chapter) {
      issues.push({
        code: 'renderer-barrel-chapter-mismatch',
        sourceId: rendererSourceId,
        field: 'renderers',
        target: renderer.id,
        message: `Renderer "${renderer.id}" is exported by chapter ${renderer.barrelChapter} barrel but declares chapter ${renderer.chapter}`,
      });
    }

    const normalizedId = normalizeLocalId(renderer.id);
    const previous = seenGlobalRendererIds.get(normalizedId);
    if (previous) {
      issues.push({
        code: 'duplicate-renderer',
        sourceId: rendererSourceId,
        field: 'renderers',
        target: renderer.id,
        message: `Duplicate renderer ID "${renderer.id}" already registered in chapter ${previous.barrelChapter ?? previous.chapter}`,
      });
    } else {
      seenGlobalRendererIds.set(normalizedId, renderer);
    }

    const existingForId = renderersById.get(normalizedId);
    if (existingForId) {
      existingForId.push(renderer);
    } else {
      renderersById.set(normalizedId, [renderer]);
    }

    if (isValidChapterNumber(effectiveChapter)) {
      const chapterRendererKey = toContentId(effectiveChapter, renderer.id);
      if (!renderersByChapterAndId.has(chapterRendererKey)) {
        renderersByChapterAndId.set(chapterRendererKey, renderer);
      }
    }
  }

  const claimedRendererKeys = new Set<ContentId>();
  let liveItemsCount = 0;
  let algebraicItemsCount = 0;

  for (const item of input.items) {
    const sourceId = formatSourceId(item);

    if (!(ITEM_KINDS as readonly string[]).includes(item.kind)) {
      issues.push({
        code: 'invalid-kind',
        sourceId,
        field: 'kind',
        target: String(item.kind),
        message: `Invalid item kind "${String(item.kind)}" on ${sourceId}`,
      });
    }
    if (!(STAGE_TAGS as readonly string[]).includes(item.stage)) {
      issues.push({
        code: 'invalid-stage',
        sourceId,
        field: 'stage',
        target: String(item.stage),
        message: `Invalid stage "${String(item.stage)}" on ${sourceId}`,
      });
    }
    if (
      item.priority !== undefined &&
      !(PRIORITY_TAGS as readonly string[]).includes(item.priority)
    ) {
      issues.push({
        code: 'invalid-priority',
        sourceId,
        field: 'priority',
        target: String(item.priority),
        message: `Invalid priority "${String(item.priority)}" on ${sourceId}`,
      });
    }

    const rawMode = (item as { mode?: unknown }).mode;
    const rawLiveModuleId = (item as { liveModuleId?: unknown }).liveModuleId;

    if (rawMode === 'live') {
      liveItemsCount += 1;
      if (typeof rawLiveModuleId !== 'string' || rawLiveModuleId.trim().length === 0) {
        issues.push({
          code: 'missing-live-module-id',
          sourceId,
          field: 'liveModuleId',
          target: String(rawLiveModuleId ?? ''),
          message: `Live item ${sourceId} must declare a non-empty liveModuleId`,
        });
      } else if (!isValidLocalId(rawLiveModuleId)) {
        issues.push({
          code: 'invalid-live-module-id',
          sourceId,
          field: 'liveModuleId',
          target: rawLiveModuleId,
          message: `Live item ${sourceId} has malformed liveModuleId "${rawLiveModuleId}"`,
        });
      } else if (isValidChapterNumber(item.chapter)) {
        const expectedRendererKey = toContentId(item.chapter, rawLiveModuleId);
        const matchedRenderer = renderersByChapterAndId.get(expectedRendererKey);
        if (matchedRenderer) {
          claimedRendererKeys.add(expectedRendererKey);
          if (matchedRenderer.id !== rawLiveModuleId) {
            issues.push({
              code: 'renderer-id-case-mismatch',
              sourceId,
              field: 'liveModuleId',
              target: rawLiveModuleId,
              message: `Renderer ID case mismatch on ${sourceId}: expected "${matchedRenderer.id}", got "${rawLiveModuleId}"`,
            });
          }
          if (
            'steps' in item &&
            Array.isArray((item as ProofItemData).steps) &&
            matchedRenderer.stepCount !== undefined &&
            (item as ProofItemData).steps.length !== matchedRenderer.stepCount
          ) {
            issues.push({
              code: 'renderer-step-count-mismatch',
              sourceId,
              field: 'steps',
              target: rawLiveModuleId,
              message: `Split-mode step count mismatch on ${sourceId}: item has ${(item as ProofItemData).steps.length}, renderer "${rawLiveModuleId}" has ${matchedRenderer.stepCount}`,
            });
          }
        } else {
          const otherChapterMatches = renderersById.get(normalizeLocalId(rawLiveModuleId));
          if (otherChapterMatches && otherChapterMatches.length > 0) {
            const chapterList = otherChapterMatches
              .map((entry) => String(entry.barrelChapter ?? entry.chapter))
              .join(', ');
            issues.push({
              code: 'renderer-chapter-mismatch',
              sourceId,
              field: 'liveModuleId',
              target: rawLiveModuleId,
              message: `Renderer "${rawLiveModuleId}" requested by ${sourceId} exists in chapter ${chapterList}, not chapter ${item.chapter}`,
            });
          } else {
            issues.push({
              code: 'missing-renderer',
              sourceId,
              field: 'liveModuleId',
              target: rawLiveModuleId,
              message: `Live item ${sourceId} references unavailable renderer "${rawLiveModuleId}"`,
            });
          }
        }
      }
    } else if (rawMode === 'algebraic') {
      algebraicItemsCount += 1;
      if (rawLiveModuleId !== undefined) {
        issues.push({
          code: 'algebraic-with-live-module-id',
          sourceId,
          field: 'liveModuleId',
          target: String(rawLiveModuleId),
          message: `Algebraic item ${sourceId} cannot declare liveModuleId "${String(rawLiveModuleId)}"`,
        });
      }
    } else {
      issues.push({
        code: 'invalid-mode',
        sourceId,
        field: 'mode',
        target: String(rawMode ?? ''),
        message: `Item ${sourceId} has invalid mode "${String(rawMode ?? '')}" (expected "live" or "algebraic")`,
      });
    }
  }

  for (const renderer of input.renderers) {
    const effectiveChapter = renderer.barrelChapter ?? renderer.chapter;
    if (!isValidChapterNumber(effectiveChapter) || !isValidLocalId(renderer.id)) {
      continue;
    }
    const rendererKey = toContentId(effectiveChapter, renderer.id);
    if (!claimedRendererKeys.has(rendererKey)) {
      issues.push({
        code: 'unused-renderer',
        sourceId: `renderer:${effectiveChapter}/${renderer.id}`,
        field: 'renderers',
        target: renderer.id,
        message: `Renderer "${renderer.id}" in chapter ${effectiveChapter} is not claimed by any live item`,
      });
    }
  }

  issues.sort(compareIssues);

  return {
    ok: issues.length === 0,
    schemaVersion: input.schemaVersion,
    issues,
    audit,
    counts: {
      items: input.items.length,
      liveItems: liveItemsCount,
      algebraicItems: algebraicItemsCount,
      renderers: input.renderers.length,
      typedRelations: audit.counts.typedRelations,
      typedRelationsByKind: audit.counts.typedRelationsByKind,
    },
  };
}

export async function validateRepoCurriculum(): Promise<CurriculumValidationReport> {
  const input = await loadRepoValidationInput();
  return validateCurriculumSchema(input);
}

export function formatValidationIssues(issues: readonly CurriculumValidationIssue[]): string {
  return [
    `Curriculum schema validation failed with ${issues.length} issue(s):`,
    ...issues.map(
      (issue) =>
        `  [${issue.code}] source=${issue.sourceId} field=${issue.field} target=${issue.target}: ${issue.message}`
    ),
  ].join('\n');
}
