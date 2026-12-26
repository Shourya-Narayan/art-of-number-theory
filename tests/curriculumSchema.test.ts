import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import * as esbuild from 'esbuild';
import {
  assertCompactCatalogParity,
  buildCompactAtlasSearchModule,
  createAtlasCompactPlugin,
  type CompactCatalogSource,
} from '../scripts/compactCatalogModules.ts';
import {
  formatValidationIssues,
  validateCurriculumSchema,
  validateRepoCurriculum,
  type CurriculumValidationInput,
} from '../scripts/curriculumValidation.ts';
import { packAtlasRow } from '../src/data/atlasCodec.ts';
import { atlasEntries } from '../src/data/atlasEntries.ts';
import { atlasSearch } from '../src/data/atlasSearch.ts';
import { getContentId, type ContentId } from '../src/data/contentIdentity.ts';
import { pyqMeta, type PyqMetaEntry } from '../src/data/pyqMeta.ts';
import { CONCEPT_TAXONOMY, type ConceptDefinition } from '../src/engine/conceptSearch.ts';
import {
  CURRICULUM_SCHEMA_VERSION,
  RELATION_KINDS,
  isLiveProofItem,
  toProofSummary,
  type AlgebraicProofItemData,
  type AlgebraicProofSummary,
  type CurriculumContract,
  type CurriculumSummaryContract,
  type LiveProofItemData,
  type LiveProofSummary,
  type ProofItemData,
  type ProofSummary,
  type TypedRelation,
} from '../src/data/types.ts';

type AssertTrue<Value extends true> = Value;
type IsAssignable<Source, Target> = [Source] extends [Target] ? true : false;

type LiveSummaryModuleIdIsString = AssertTrue<
  IsAssignable<Extract<ProofSummary, { mode: 'live' }>['liveModuleId'], string>
>;
type LiveSummaryModuleIdNotOptional = AssertTrue<
  IsAssignable<undefined, Extract<ProofSummary, { mode: 'live' }>['liveModuleId']> extends false
    ? true
    : false
>;
type LiveSummaryWithoutModuleIdRejected = AssertTrue<
  IsAssignable<Omit<LiveProofSummary, 'liveModuleId'>, ProofSummary> extends false ? true : false
>;
type AlgebraicSummaryWithModuleIdRejected = AssertTrue<
  IsAssignable<
    Omit<AlgebraicProofSummary, 'liveModuleId'> & { liveModuleId: string },
    ProofSummary
  > extends false
    ? true
    : false
>;
type LiveItemModuleIdIsString = AssertTrue<
  IsAssignable<Extract<ProofItemData, { mode: 'live' }>['liveModuleId'], string>
>;
type AlgebraicItemWithModuleIdRejected = AssertTrue<
  IsAssignable<
    Omit<AlgebraicProofItemData, 'liveModuleId'> & { liveModuleId: string },
    ProofItemData
  > extends false
    ? true
    : false
>;
type LegacyRefsRemovedFromSummary = AssertTrue<
  'refs' extends keyof ProofSummary ? false : true
>;
type LegacyRefsRemovedFromItem = AssertTrue<
  'refs' extends keyof ProofItemData ? false : true
>;
type RelationRequiresQualifiedContentId = AssertTrue<
  IsAssignable<{ kind: 'requires'; target: 'thm-1.10' }, TypedRelation> extends false ? true : false
>;
type RelationRejectsUnknownKind = AssertTrue<
  IsAssignable<{ kind: 'dependsOn'; target: '1/thm-1.10' }, TypedRelation> extends false
    ? true
    : false
>;
type ContractVersionMatchesLiteral = AssertTrue<
  IsAssignable<CurriculumContract['schemaVersion'], 1> &
    IsAssignable<CurriculumSummaryContract['schemaVersion'], 1>
>;

function makeSyntheticInput(): CurriculumValidationInput {
  const items: ProofSummary[] = [
    {
      chapter: 1,
      id: 'bridge-1.0',
      badge: 'Bridge 1.0',
      title: 'Divisibility Warmup',
      kind: 'Bridge',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'motivates', target: '2/thm-2.1' }],
    },
    {
      chapter: 1,
      id: 'lem-1.1',
      badge: 'Lem 1.1',
      title: 'Base Lemma',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      priority: 'low-prob',
      relations: [{ kind: 'appliesTo', target: '2/l2.1' }],
    },
    {
      chapter: 1,
      id: 'thm-1.2',
      badge: 'Thm 1.2',
      title: 'Live Core Theorem',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'live',
      liveModuleId: 'demo-live',
      priority: 'essential',
      relations: [
        { kind: 'requires', target: '1/lem-1.1' },
        { kind: 'alternativeOf', target: '2/thm-2.1' },
        { kind: 'commonlyConfusedWith', target: '1/lem-1.1' },
      ],
    },
    {
      chapter: 2,
      id: 'thm-2.1',
      badge: 'Thm 2.1',
      title: 'General Synthesis Theorem',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      priority: 'both',
      relations: [
        { kind: 'requires', target: '1/thm-1.2' },
        { kind: 'generalizes', target: '1/lem-1.1' },
      ],
    },
    {
      chapter: 2,
      id: 'l2.1',
      badge: 'L2.1',
      title: 'Exam Application Problem',
      kind: 'L2',
      stage: 'L2',
      mode: 'algebraic',
      source: 'Demo Exam 2025 Q1',
      isPyq: true,
      relations: [{ kind: 'requires', target: '2/thm-2.1' }],
    },
  ];

  return {
    schemaVersion: CURRICULUM_SCHEMA_VERSION,
    items,
    learningAids: {
      '1/lem-1.1': { whyItWorks: 'Base intuition.' },
      '1/thm-1.2': { whyItWorks: 'Core intuition.' },
    },
    ch12Targets: [
      {
        source: 'formula-primary',
        location: 'formula-card:1.primaryTarget',
        chapter: 1,
        targetId: 'thm-1.2',
      },
      {
        source: 'pyq',
        location: 'pyq:demo-1',
        chapter: 2,
        targetId: 'l2.1',
      },
    ],
    pyqRows: [
      {
        chapter: 2,
        targetId: 'l2.1',
        label: 'Demo Exam 2025 Q1',
        topicTag: 'Divisibility',
      },
    ],
    renderers: [
      {
        id: 'demo-live',
        chapter: 1,
        barrelChapter: 1,
        title: 'Demo Live Visual',
        stepCount: 3,
      },
    ],
  };
}

async function executePackedCatalogModules(source: CompactCatalogSource): Promise<{
  atlasEntries: ProofSummary[];
  atlasSearch: Record<string, string>;
  pyqMeta: PyqMetaEntry[];
  inputs: string[];
}> {
  const plugin = createAtlasCompactPlugin(source);
  const transformHook = plugin.transform;
  if (typeof transformHook !== 'function') {
    assert.fail('Expected function transform hook on atlas compact plugin');
  }
  const runTransform = (modulePath: string): string => {
    const transformed = (
      transformHook as unknown as (this: Record<string, never>, code: string, id: string) => unknown
    ).call({}, '', modulePath);
    assert.equal(typeof transformed, 'string', `Expected packed module code for ${modulePath}`);
    return transformed as string;
  };

  const dataDir = path.resolve(process.cwd(), 'src', 'data');
  const packedAtlasCode = runTransform(path.join(dataDir, 'atlasEntries.ts'));
  const packedSearchCode = runTransform(path.join(dataDir, 'atlasSearch.ts'));
  const packedPyqCode = runTransform(path.join(dataDir, 'pyqMeta.ts'));

  const virtualNamespace = 'packed-catalog-test';
  const virtualModules = new Map<string, string>([
    ['entry', "export { atlasEntries } from './atlasEntries';\nexport { atlasSearch } from './atlasSearch';\nexport { pyqMeta } from './pyqMeta';"],
    ['atlasEntries', packedAtlasCode],
    ['atlasSearch', packedSearchCode],
    ['pyqMeta', packedPyqCode],
  ]);

  const buildResult = await esbuild.build({
    stdin: {
      contents: virtualModules.get('entry')!,
      resolveDir: dataDir,
      sourcefile: 'packed-entry.ts',
    },
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    metafile: true,
    plugins: [
      {
        name: 'virtual-packed-catalog',
        setup(buildApi) {
          buildApi.onResolve({ filter: /^\.\/(?:atlasEntries|atlasSearch|pyqMeta)$/ }, (args) => ({
            path: args.path.slice(2),
            namespace: virtualNamespace,
          }));
          buildApi.onLoad({ filter: /.*/, namespace: virtualNamespace }, (args) => ({
            contents: virtualModules.get(args.path)!,
            loader: 'js',
            resolveDir: dataDir,
          }));
        },
      },
    ],
  });

  const compiledCode = buildResult.outputFiles[0].text;
  const moduleScope: { exports: Record<string, unknown> } = { exports: {} };
  const evaluator = new vm.Script(
    `(function(exports, module) { ${compiledCode} })`
  ).runInThisContext() as (
    exportsObj: Record<string, unknown>,
    moduleObj: { exports: Record<string, unknown> }
  ) => void;
  evaluator(moduleScope.exports, moduleScope);

  return {
    atlasEntries: moduleScope.exports.atlasEntries as ProofSummary[],
    atlasSearch: moduleScope.exports.atlasSearch as Record<string, string>,
    pyqMeta: moduleScope.exports.pyqMeta as PyqMetaEntry[],
    inputs: Object.keys(buildResult.metafile.inputs),
  };
}

test('versioned curriculum contract enforces discriminated live/algebraic narrowing, removes refs, and defines 6 typed relation kinds', () => {
  const compileChecks: [
    LiveSummaryModuleIdIsString,
    LiveSummaryModuleIdNotOptional,
    LiveSummaryWithoutModuleIdRejected,
    AlgebraicSummaryWithModuleIdRejected,
    LiveItemModuleIdIsString,
    AlgebraicItemWithModuleIdRejected,
    LegacyRefsRemovedFromSummary,
    LegacyRefsRemovedFromItem,
    RelationRequiresQualifiedContentId,
    RelationRejectsUnknownKind,
    ContractVersionMatchesLiteral,
  ] = [true, true, true, true, true, true, true, true, true, true, true];
  assert.equal(compileChecks.every(Boolean), true);
  assert.equal(CURRICULUM_SCHEMA_VERSION, 1);
  assert.deepEqual(RELATION_KINDS, [
    'requires',
    'appliesTo',
    'motivates',
    'generalizes',
    'alternativeOf',
    'commonlyConfusedWith',
  ]);

  const liveItem: LiveProofItemData = {
    chapter: 1,
    id: 'thm-1.2',
    badge: 'Thm 1.2',
    title: 'Live Theorem',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'demo-live',
    statement: 'Sample statement for live item.',
    keyIdea: 'Sample key idea for live item.',
    steps: [{ label: '1. Step', note: 'Detailed explanation of the proof step for verification.' }],
    takeaway: 'Sample takeaway for live item.',
    relations: [{ kind: 'requires', target: '1/lem-1.1' }],
  };
  const summary: ProofSummary = toProofSummary(liveItem);
  assert.equal(isLiveProofItem(summary), true);
  if (summary.mode === 'live') {
    const resolvedModuleId: string = summary.liveModuleId;
    assert.equal(resolvedModuleId, 'demo-live');
  } else {
    assert.fail('Expected live summary branch');
  }
  assert.deepEqual(summary.relations, [{ kind: 'requires', target: '1/lem-1.1' }]);
  assert.equal(Object.prototype.hasOwnProperty.call(summary, 'priority'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(summary, 'refs'), false);
});

test('full repository curriculum passes Stage 1E schema validation with exact renderer and target parity', async () => {
  const report = await validateRepoCurriculum();
  assert.equal(report.ok, true, formatValidationIssues(report.issues));
  assert.equal(report.schemaVersion, CURRICULUM_SCHEMA_VERSION);
  assert.deepEqual(report.issues, []);
  assert.equal(report.audit.ok, true);
  assert.equal(report.counts.items, 550);
  assert.equal(report.counts.liveItems, 63);
  assert.equal(report.counts.algebraicItems, 487);
  assert.equal(report.counts.renderers, 63);
  assert.equal(report.counts.typedRelations, 1049);
  assert.deepEqual(report.counts.typedRelationsByKind, {
    requires: 783,
    appliesTo: 47,
    motivates: 194,
    generalizes: 15,
    alternativeOf: 5,
    commonlyConfusedWith: 5,
  });
  assert.equal(report.audit.counts.conceptDefinitions, CONCEPT_TAXONOMY.length);
  assert.equal(report.audit.counts.conceptStarterTargets >= 40, true);
  assert.deepEqual(report.audit.issues.brokenConceptTargets, []);
});

test('positive synthetic fixture with all 6 typed relation kinds and forward non-requires links passes', () => {
  const report = validateCurriculumSchema(makeSyntheticInput());
  assert.equal(report.ok, true, formatValidationIssues(report.issues));
  assert.deepEqual(report.issues, []);
  assert.equal(report.counts.items, 5);
  assert.equal(report.counts.liveItems, 1);
  assert.equal(report.counts.algebraicItems, 4);
  assert.equal(report.counts.renderers, 1);
  assert.equal(report.counts.typedRelations, 8);
  assert.deepEqual(report.counts.typedRelationsByKind, {
    requires: 3,
    appliesTo: 1,
    motivates: 1,
    generalizes: 1,
    alternativeOf: 1,
    commonlyConfusedWith: 1,
  });
  assert.equal(report.audit.counts.conceptDefinitions, 0);
  assert.equal(report.audit.counts.conceptStarterTargets, 0);

  const withConcepts = makeSyntheticInput();
  withConcepts.conceptTaxonomy = [
    {
      id: 'demo-concept',
      label: 'Demo Concept',
      shortLabel: 'Demo',
      category: 'technique',
      chapters: [1, 2],
      aliases: ['demo'],
      keywords: ['base'],
      starterIds: ['1/lem-1.1', '1/thm-1.2', '2/thm-2.1'],
      description: 'Valid synthetic concept definition.',
    },
  ];
  const withConceptsReport = validateCurriculumSchema(withConcepts);
  assert.equal(withConceptsReport.ok, true, formatValidationIssues(withConceptsReport.issues));
  assert.equal(withConceptsReport.audit.counts.conceptDefinitions, 1);
  assert.equal(withConceptsReport.audit.counts.conceptStarterTargets, 3);
  assert.deepEqual(withConceptsReport.audit.issues.brokenConceptTargets, []);
});

test('negative fixtures report sourceId, field, and target for schema version, renderers, aliases, aids, ch12, unexpected refs, and supplied-corpus isolation', () => {
  const invalidInput = makeSyntheticInput();
  invalidInput.schemaVersion = 99;

  const liveItemWithWrongStepCount: LiveProofItemData = {
    chapter: 1,
    id: 'thm-1.2',
    badge: 'Thm 1.2',
    title: 'Live Core Theorem',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'demo-live',
    priority: 'essential',
    statement: 'Statement for step mismatch check.',
    keyIdea: 'Key idea for step mismatch check.',
    steps: [
      { label: '1. Only step', note: 'Single step deliberately mismatched against 3-step renderer.' },
    ],
    takeaway: 'Takeaway for step mismatch check.',
  };
  invalidInput.items = [
    invalidInput.items[0],
    invalidInput.items[1],
    liveItemWithWrongStepCount,
    invalidInput.items[3],
    invalidInput.items[4],
    {
      chapter: 1,
      id: 'thm-1.3',
      badge: 'Thm 1.3',
      title: 'Missing Renderer Live Item',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'live',
      liveModuleId: 'missing-visual',
    },
    {
      chapter: 2,
      id: 'thm-2.2',
      badge: 'Thm 2.2',
      title: 'Wrong Chapter Renderer Live Item',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'live',
      liveModuleId: 'ch1-only-visual',
    },
    {
      chapter: 2,
      id: 'thm-2.3',
      badge: 'Thm 2.3',
      title: 'Alias Colliding With Canonical Id',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'live',
      liveModuleId: 'lem-1.1',
    },
    {
      chapter: 1,
      id: 'thm-1.4',
      badge: 'Thm 1.4',
      title: 'Algebraic Claiming Renderer',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      liveModuleId: 'demo-live',
    } as unknown as ProofSummary,
    {
      chapter: 1,
      id: 'thm-1.5',
      badge: 'Thm 1.5',
      title: 'Live Missing Module Id',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'live',
    } as unknown as ProofSummary,
    {
      chapter: 2,
      id: 'thm-2.4',
      badge: 'Thm 2.4',
      title: 'References Global Repo Item Absent Here And Unexpected Legacy Refs',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      refs: ['ch1/thm-1.10'],
      relations: [{ kind: 'requires', target: '1/thm-1.10' }],
    } as unknown as ProofSummary,
  ];

  invalidInput.renderers = [
    ...invalidInput.renderers,
    { id: 'ch1-only-visual', chapter: 1, barrelChapter: 1, stepCount: 3 },
    { id: 'orphan-visual', chapter: 2, barrelChapter: 2, stepCount: 3 },
    { id: 'demo-live', chapter: 2, barrelChapter: 2, stepCount: 3 },
    { id: 'mismatched-barrel', chapter: 1, barrelChapter: 2, stepCount: 3 },
  ];
  invalidInput.learningAids = {
    ...invalidInput.learningAids,
    '2/lem-1.1': { whyItWorks: 'Wrong chapter aid.' },
  };
  invalidInput.ch12Targets = [
    ...invalidInput.ch12Targets,
    {
      source: 'trigger-target',
      location: 'trigger:99.target',
      chapter: 1,
      targetId: 'demo-live',
    },
    {
      source: 'formula-ref',
      location: 'formula-card:99.row[0].ref[0]',
      chapter: 2,
      targetId: 'lem-1.1',
    },
  ];
  invalidInput.pyqRows = [
    ...invalidInput.pyqRows,
    { chapter: 1, targetId: 'l2.1', label: 'Wrong Chapter PYQ' },
  ];

  const report = validateCurriculumSchema(invalidInput);
  assert.equal(report.ok, false);

  const hasIssue = (code: string, sourceId: string, field: string, target: string): boolean =>
    report.issues.some(
      (issue) =>
        issue.code === code &&
        issue.sourceId === sourceId &&
        issue.field === field &&
        issue.target === target
    );

  assert.equal(hasIssue('invalid-schema-version', '<curriculum>', 'schemaVersion', '99'), true);
  assert.equal(hasIssue('renderer-step-count-mismatch', '1/thm-1.2', 'steps', 'demo-live'), true);
  assert.equal(hasIssue('missing-renderer', '1/thm-1.3', 'liveModuleId', 'missing-visual'), true);
  assert.equal(
    hasIssue('renderer-chapter-mismatch', '2/thm-2.2', 'liveModuleId', 'ch1-only-visual'),
    true
  );
  assert.equal(
    hasIssue('algebraic-with-live-module-id', '1/thm-1.4', 'liveModuleId', 'demo-live'),
    true
  );
  assert.equal(hasIssue('missing-live-module-id', '1/thm-1.5', 'liveModuleId', ''), true);
  assert.equal(hasIssue('duplicate-renderer', 'renderer:2/demo-live', 'renderers', 'demo-live'), true);
  assert.equal(hasIssue('unused-renderer', 'renderer:2/orphan-visual', 'renderers', 'orphan-visual'), true);
  assert.equal(
    hasIssue('renderer-barrel-chapter-mismatch', 'renderer:2/mismatched-barrel', 'renderers', 'mismatched-barrel'),
    true
  );
  assert.equal(
    report.issues.some((issue) => issue.code === 'alias-collision' && issue.target === 'lem-1.1'),
    true
  );
  assert.equal(hasIssue('broken-learning-aid', '2/lem-1.1', 'learningAids', '2/lem-1.1'), true);
  assert.equal(
    hasIssue('broken-ch12-target', 'trigger:99.target', 'ch12.trigger-target', '1/demo-live'),
    true
  );
  assert.equal(
    hasIssue('broken-ch12-target', 'formula-card:99.row[0].ref[0]', 'ch12.formula-ref', '2/lem-1.1'),
    true
  );
  assert.equal(
    hasIssue('broken-pyq-target', 'pyq:1:Wrong Chapter PYQ', 'pyqRows', '1/l2.1'),
    true
  );
  assert.equal(
    hasIssue('missing-target', '2/thm-2.4', 'relations[0].target', '1/thm-1.10'),
    true
  );
  assert.equal(hasIssue('unexpected-legacy-refs', '2/thm-2.4', 'refs', 'ch1/thm-1.10'), true);

  const formatted = formatValidationIssues(report.issues);
  assert.equal(formatted.includes('source=1/thm-1.4 field=liveModuleId target=demo-live'), true);
  assert.equal(formatted.includes('\u2014'), false);
});

test('negative fixtures reject every malformed, ambiguous, duplicate, symmetric-duplicate, forward-requires, and cyclic typed relation', () => {
  const mutated = makeSyntheticInput();
  mutated.items = [
    ...mutated.items,
    {
      chapter: 1,
      id: 'l2.1',
      badge: 'L2.1',
      title: 'Chapter 1 Repeated L2.1',
      kind: 'L2',
      stage: 'L2',
      mode: 'algebraic',
    },
    {
      chapter: 1,
      id: 'bad-rel-array',
      badge: 'Bad 1',
      title: 'Non-Array Relations',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      relations: '1/lem-1.1',
    } as unknown as ProofSummary,
    {
      chapter: 1,
      id: 'bad-rel-entries',
      badge: 'Bad 2',
      title: 'Malformed Typed Relations',
      kind: 'Thm',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [
        null,
        { kind: 'dependsOn', target: '1/lem-1.1' },
        { kind: 'requires', target: 'l2.1' },
        { kind: 'requires', target: 'lem-1.1' },
        { kind: 'requires', target: 'ch1/lem-1.1' },
        { kind: 'requires', target: '1/LEM-1.1' },
        { kind: 'requires', target: '1/demo-live' },
        { kind: 'requires', target: '2/lem-1.1' },
        { kind: 'requires', target: '1/not-in-corpus' },
        { kind: 'requires', target: '1/bad-rel-entries' },
        { kind: 'requires', target: '1/lem-1.1' },
        { kind: 'requires', target: '1/lem-1.1' },
        { kind: 'requires', target: '2/thm-2.1' },
      ],
    } as unknown as ProofSummary,
    {
      chapter: 1,
      id: 'cycle-alpha',
      badge: 'Cyc A',
      title: 'Cycle Alpha',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/cycle-beta' }],
    },
    {
      chapter: 1,
      id: 'cycle-beta',
      badge: 'Cyc B',
      title: 'Cycle Beta',
      kind: 'Lem',
      stage: 'Thm',
      mode: 'algebraic',
      relations: [{ kind: 'requires', target: '1/cycle-alpha' }],
    },
  ];

  const mutableItems = [...mutated.items];
  const thm21Index = mutableItems.findIndex(
    (item) => item.chapter === 2 && item.id === 'thm-2.1'
  );
  mutableItems[thm21Index] = {
    ...mutableItems[thm21Index],
    relations: [
      ...(mutableItems[thm21Index].relations ?? []),
      { kind: 'alternativeOf', target: '1/thm-1.2' },
    ],
  };

  const lem11Index = mutableItems.findIndex(
    (item) => item.chapter === 1 && item.id === 'lem-1.1'
  );
  mutableItems[lem11Index] = {
    ...mutableItems[lem11Index],
    relations: [
      ...(mutableItems[lem11Index].relations ?? []),
      { kind: 'commonlyConfusedWith', target: '1/thm-1.2' },
    ],
  };
  mutated.items = mutableItems;

  const report = validateCurriculumSchema(mutated);
  assert.equal(report.ok, false);

  const hasIssue = (code: string, sourceId: string, field: string, target: string): boolean =>
    report.issues.some(
      (issue) =>
        issue.code === code &&
        issue.sourceId === sourceId &&
        issue.field === field &&
        issue.target === target
    );

  assert.equal(hasIssue('malformed-relations', '1/bad-rel-array', 'relations', '1/lem-1.1'), true);
  assert.equal(hasIssue('malformed-relation', '1/bad-rel-entries', 'relations[0]', 'null'), true);
  assert.equal(
    hasIssue('invalid-relation-kind', '1/bad-rel-entries', 'relations[1].kind', '1/lem-1.1'),
    true
  );
  assert.equal(
    hasIssue('ambiguous-target', '1/bad-rel-entries', 'relations[2].target', 'l2.1'),
    true
  );
  assert.equal(
    hasIssue('noncanonical-target', '1/bad-rel-entries', 'relations[3].target', 'lem-1.1'),
    true
  );
  assert.equal(
    hasIssue('noncanonical-target', '1/bad-rel-entries', 'relations[4].target', 'ch1/lem-1.1'),
    true
  );
  assert.equal(
    hasIssue('noncanonical-target', '1/bad-rel-entries', 'relations[5].target', '1/LEM-1.1'),
    true
  );
  assert.equal(
    hasIssue('noncanonical-target', '1/bad-rel-entries', 'relations[6].target', '1/demo-live'),
    true
  );
  assert.equal(
    hasIssue('wrong-chapter-target', '1/bad-rel-entries', 'relations[7].target', '2/lem-1.1'),
    true
  );
  assert.equal(
    hasIssue('missing-target', '1/bad-rel-entries', 'relations[8].target', '1/not-in-corpus'),
    true
  );
  assert.equal(
    hasIssue('self-relation', '1/bad-rel-entries', 'relations[9].target', '1/bad-rel-entries'),
    true
  );
  assert.equal(
    hasIssue('duplicate-relation', '1/bad-rel-entries', 'relations[11]', '1/lem-1.1'),
    true
  );
  assert.equal(
    hasIssue('forward-requires', '1/bad-rel-entries', 'relations[12].target', '2/thm-2.1'),
    true
  );
  assert.equal(
    hasIssue('duplicate-symmetric-relation', '2/thm-2.1', 'relations[2]', '1/thm-1.2'),
    true
  );
  assert.equal(
    hasIssue('duplicate-symmetric-relation', '1/thm-1.2', 'relations[2]', '1/lem-1.1'),
    true
  );
  assert.equal(
    report.issues.some(
      (issue) =>
        issue.code === 'requires-cycle' &&
        issue.field === 'relations' &&
        issue.message.includes('1/cycle-alpha -> 1/cycle-beta -> 1/cycle-alpha')
    ),
    true
  );
});

test('real Vite packed modules match source atlasEntries, atlasSearch, and pyqMeta without pulling heavy dependencies', async () => {
  const packed = await executePackedCatalogModules({
    entries: atlasEntries,
    searchByContentId: atlasSearch,
    pyqRows: pyqMeta,
  });

  assert.deepStrictEqual(packed.atlasEntries, atlasEntries);
  assert.deepStrictEqual(packed.atlasSearch, atlasSearch);
  assert.deepStrictEqual(packed.pyqMeta, pyqMeta);

  const packedSearchKeys = Object.keys(packed.atlasSearch);
  assert.equal(packedSearchKeys.length, atlasEntries.length);
  for (let entryIndex = 0; entryIndex < atlasEntries.length; entryIndex++) {
    const entry = packed.atlasEntries[entryIndex];
    const expectedContentId = getContentId(atlasEntries[entryIndex]);
    assert.equal(getContentId(entry), expectedContentId);
    assert.equal(packedSearchKeys[entryIndex], expectedContentId);
    assert.equal(packed.atlasSearch[expectedContentId], atlasSearch[expectedContentId]);
    assert.equal(Object.prototype.hasOwnProperty.call(entry, 'refs'), false);
    if (atlasEntries[entryIndex].priority === undefined) {
      assert.equal(Object.prototype.hasOwnProperty.call(entry, 'priority'), false);
    } else {
      assert.equal(entry.priority, atlasEntries[entryIndex].priority);
    }
    if (entry.mode === 'live') {
      assert.equal(typeof entry.liveModuleId, 'string');
      assert.equal(entry.liveModuleId.length > 0, true);
    } else {
      assert.equal(Object.prototype.hasOwnProperty.call(entry, 'liveModuleId'), false);
    }
  }

  const forbiddenInputPatterns = [
    /chapterSources/,
    /src\/data\/ch\d+/,
    /learningAids/,
    /src\/data\/aids\//,
    /src\/data\/bridges/,
    /src\/proofs\//,
    /curriculumAudit/,
    /curriculumValidation/,
    /katex/,
  ];
  for (const inputPath of packed.inputs) {
    const normalizedPath = inputPath.replace(/\\/g, '/');
    for (const pattern of forbiddenInputPatterns) {
      assert.equal(
        pattern.test(normalizedPath),
        false,
        `Packed catalog unexpectedly imported forbidden module: ${normalizedPath}`
      );
    }
  }
});

test('real Vite packed modules round-trip all 6 typed relation kinds, optional priorities, and reject legacy refs or misaligned search', async () => {
  const synthetic = makeSyntheticInput();
  const syntheticSearch: Record<string, string> = {
    '1/bridge-1.0': 'divisibility warmup',
    '1/lem-1.1': 'base lemma',
    '1/thm-1.2': 'live core theorem',
    '2/thm-2.1': 'general synthesis theorem',
    '2/l2.1': 'exam application problem',
  };

  const packed = await executePackedCatalogModules({
    entries: synthetic.items,
    searchByContentId: syntheticSearch,
    pyqRows: synthetic.pyqRows,
  });

  assert.deepStrictEqual(packed.atlasEntries, synthetic.items);
  assert.deepStrictEqual(packed.atlasSearch, syntheticSearch);
  assert.deepStrictEqual(packed.pyqMeta, synthetic.pyqRows);
  assert.equal(Object.prototype.hasOwnProperty.call(packed.atlasEntries[0], 'priority'), false);
  assert.equal(packed.atlasEntries[1].priority, 'low-prob');
  assert.equal(packed.atlasEntries[2].priority, 'essential');
  assert.equal(packed.atlasEntries[3].priority, 'both');
  assert.deepStrictEqual(packed.atlasEntries[2].relations, [
    { kind: 'requires', target: '1/lem-1.1' },
    { kind: 'alternativeOf', target: '2/thm-2.1' },
    { kind: 'commonlyConfusedWith', target: '1/lem-1.1' },
  ]);

  assert.throws(
    () => buildCompactAtlasSearchModule(synthetic.items, { '1/bridge-1.0': 'only one' }),
    /Missing atlasSearch text for 1\/lem-1\.1/
  );
  assert.throws(
    () =>
      assertCompactCatalogParity({
        entries: synthetic.items,
        searchByContentId: { ...syntheticSearch, '9/orphan-item': 'extra text' },
        pyqRows: synthetic.pyqRows,
      }),
    /9\/orphan-item/
  );
  assert.throws(
    () =>
      packAtlasRow({
        ...synthetic.items[0],
        priority: 'normal' as unknown as ProofSummary['priority'],
      }),
    /Invalid priority "normal" on 1\/bridge-1\.0/
  );
  assert.throws(
    () =>
      packAtlasRow({
        ...synthetic.items[0],
        relations: [{ kind: 'dependsOn' as unknown as TypedRelation['kind'], target: '1/lem-1.1' }],
      }),
    /Invalid relation kind "dependsOn" on 1\/bridge-1\.0/
  );
  assert.throws(
    () =>
      packAtlasRow({
        ...synthetic.items[0],
        liveModuleId: 'demo-live',
      } as unknown as ProofSummary),
    /Algebraic item 1\/bridge-1\.0 cannot declare liveModuleId/
  );
  assert.throws(
    () =>
      packAtlasRow({
        ...synthetic.items[0],
        refs: ['lem-1.1'],
      } as unknown as ProofSummary),
    /Legacy refs field is not supported on 1\/bridge-1\.0/
  );
});

test('negative fixtures reject broken, noncanonical, duplicate, out-of-chapter, and empty conceptTaxonomy definitions', () => {
  const invalidInput = makeSyntheticInput();
  const conceptBase = {
    label: 'Broken Concept',
    shortLabel: 'Broken',
    category: 'technique' as const,
    chapters: [1] as const,
    aliases: ['broken'],
    keywords: ['broken'],
    description: 'Synthetic negative concept fixture.',
  };

  invalidInput.conceptTaxonomy = [
    {
      ...conceptBase,
      id: 'bad-targets',
      starterIds: [
        '1/missing-99',
        '1/demo-live',
        '2/lem-1.1',
        'ch1/lem-1.1' as unknown as ContentId,
        '2/thm-2.1',
        '1/lem-1.1',
        '1/lem-1.1',
      ],
    },
    {
      ...conceptBase,
      id: 'bad-targets',
      starterIds: ['1/thm-1.2'],
    },
    {
      ...conceptBase,
      id: 'empty-starters',
      starterIds: [],
    },
  ] satisfies readonly ConceptDefinition[];

  const report = validateCurriculumSchema(invalidInput);
  assert.equal(report.ok, false);
  assert.equal(report.audit.counts.conceptDefinitions, 3);
  assert.equal(report.audit.counts.conceptStarterTargets, 8);

  const hasIssue = (code: string, sourceId: string, field: string, target: string): boolean =>
    report.issues.some(
      (issue) =>
        issue.code === code &&
        issue.sourceId === sourceId &&
        issue.field === field &&
        issue.target === target
    );

  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'starterIds[0]', '1/missing-99'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'starterIds[1]', '1/demo-live'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'starterIds[2]', '2/lem-1.1'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'starterIds[3]', 'ch1/lem-1.1'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'starterIds[4]', '2/thm-2.1'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'starterIds[6]', '1/lem-1.1'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:bad-targets', 'id', 'bad-targets'), true);
  assert.equal(hasIssue('broken-concept-target', 'concept:empty-starters', 'starterIds', ''), true);

  const formatted = formatValidationIssues(report.issues);
  assert.equal(formatted.includes('\u2014'), false);
});
