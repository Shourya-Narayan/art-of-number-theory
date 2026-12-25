# AGENTS.md

Concise operating manual for AI coding agents working on **The Art of Number Theory** (React 19 + Vite 8 + TypeScript + HTML5 Canvas + KaTeX + Express + Firebase).

For the full feature-to-file index, data flow, storage map, and performance bottleneck audit, see [`ARCHITECTURE.md`](./ARCHITECTURE.md).

---

## 1. Fast Discovery & Verification Commands

```bash
# 1. Inspect repo before reading large files (outputs exact file:start-end ranges)
npm run ai:inspect -- --summary             # Totals, chapters & 56 live proofs
npm run ai:inspect -- --audit               # Read-only identity, strict target & relationship audit
npm run ai:inspect -- --files               # Full module map with line counts
npm run ai:inspect -- --live                # Live proof modules, sliders & hover flags
npm run ai:inspect -- --bridges             # All 22 Foundation Bridges & learning aids
npm run ai:inspect -- --chapter 11          # Every item in a chapter with line ranges
npm run ai:inspect -- --show carrom         # Full item dump without opening 1,000-line TS files
npm run ai:inspect -- --graph 1/thm-1.10   # Prerequisites, uses, exam routes and optional links
npm run ai:compare                          # Explain changes since a93b6fe
# Append --json to any command above for structured JSON output

# 2. Fast tests skip the 12-chapter KaTeX sweep
npm run test:fast
npm run test:reliability                   # Focused integration and reliability tests

# 3. Full verification gate (strict unused-code tsc + prose hygiene + voice linter + ESLint rules + doc checks + all tests)
npm run check
npm run check:voice                         # Audit Ch.1-12 prose voice, aids & notation (add -- --chapter N)

# 4. Individual checks & builds
npm run typecheck                           # tsc --noEmit --noUnusedLocals --noUnusedParameters
npm run lint:rules                          # ESLint security rules check on firestore.rules
npm run build                               # Production Vite + PWA + compact metadata build
npm run verify:pwa -- /                     # Verify manifest, icons & service worker scope
```

Prefer `npm run ai:inspect` with `--show` or `--chapter` over opening multi-thousand-line `src/data/chXX_*.ts` files directly.

---

## 2. Hard Invariants (Never Break These)

1. **Zero em-dashes and clean math prose**: Never write the Unicode em-dash character (`\u2014`) or banned promotional buzzwords (`effortless`, `effortlessly`, `superpower`, `crush`, `devastating`, `seamless`, `seamlessly`) in `src/`, `server/`, `scripts/`, `index.html`, `README.md`, `ARCHITECTURE.md`, `AGENTS.md`, `CLAUDE.md`, or `.github/` templates. Use commas, colons, parentheses, or short sentences instead. Keep all curriculum prose, learning aids, and Chapter 12 tables in calm textbook voice with zero prose exclamation marks (outside factorials), shouting uppercase emphasis, hype metaphors, AI-tutor templates, or mid-sentence `**bold**` outside statements (enforced by `scripts/proseVoiceCheck.ts` and `npm run check:voice`). Split long multi-sentence explanations into readable `\n\n` paragraphs (`StructuredMathText.tsx` renders blank-line paragraphs natively).
2. **Strict KaTeX & step depth**: Every `ProofItemData` field (`statement`, `keyIdea`, `whyItWorks`, `takeaway`, `pitfall`, `steps[].note`, `steps[].math[]`) must parse cleanly with `katex.renderToString(..., { throwOnError: true })` and contain zero stray unescaped `$`. Chapters 2 to 11 require 3 to 6 steps per item; Chapters 1 to 11 require `step.note.trim().length >= 75` explaining *why* the move works. Step `label` strings must be plain Unicode text (no `$`, `\`, `_{`, or `_letter/digit`).
3. **Mathematical notation rigor** (`src/data/syllabus.test.ts`): In curriculum data, aids, and Ch. 12 tables, never write `\mathbb{P}`, composite-base valuations (`v_4(...)`, `v_6(...)`, `v_{10}(...)`, etc.), `\square` or `□` shorthand, `\}` before `\pmod`, `\pmod{...} =`, multi-modulus `\pmod{a, b}`, bare Iverson brackets `[n=1]`, or bare `gcd(` (always use `\gcd(`).
4. **Proof relationships, Bridge aids, and Concept taxonomy**. Use canonical `relations` targets. Only `requires` creates prerequisites. It must be acyclic and point to the same or an earlier chapter. Every `Bridge` needs `toyExample` and `quickCheck` in `src/data/aids/chXX.ts`. Every `CONCEPT_TAXONOMY` entry in `src/engine/conceptSearch.ts` must keep unique IDs, valid chapter numbers, and canonical `ContentId` `starterIds` belonging to its declared chapters (`scripts/curriculumAudit.ts`, `scripts/curriculumValidation.ts`).
5. **Lazy KaTeX boundary (no eager KaTeX in root entry & no CSS in `MathText.tsx`)**: `src/data/syllabus.test.ts` imports `src/components/MathText.tsx` directly under Node/`tsx`, and Visual-mode initial loads should avoid bundling KaTeX. Never put `import 'katex/dist/katex.min.css'` inside `src/components/MathText.tsx` or `src/main.tsx`, and keep KaTeX consumers mounted from root providers (such as `src/components/TheoremPreviewPopover.tsx` in `src/context/TheoremLinkContext.tsx`) behind `React.lazy` so `vendor-katex` stays out of `index.html`. Keep KaTeX CSS inside browser-only lazy shells (`src/components/LazyMath.tsx`, `src/components/AlgebraicWhiteboard.tsx`, `src/components/Chapter12CommandCenter.tsx`). See [Performance Architecture & Known Bottlenecks](./ARCHITECTURE.md#4-performance-architecture--known-bottlenecks).
6. **Canvas strokes, hover declaration, hit spacing & title cap**: Every hand-drawn shape in `src/proofs/` must draw through `src/engine/roughEngine.ts` and shared `src/engine/canvasUi.ts` seeded with `mulberry32`, staying deterministic and allocation-free. `drawModularWheel`, `drawNumberLine`, and `findHitRegion` in `src/engine/canvasUi.ts` clamp interactive target radii against neighbor spacing and prefer the nearest matching circle center so dense wheels and grids stay selectable without overlap on mobile viewports (`tests/canvasInteraction.test.ts`). `ProofModule.title` must be `<= 38` characters (`src/types/proof.ts`). `WhiteboardCanvas` only runs `requestAnimationFrame` while playing, dragging, or hovering modules declaring `usesPointerHover: true` inside their `ProofModule` (enforced against `render({ pointer })` usage by `scripts/check-repo.mjs`).
7. **GPU-only hot-path animations & build compaction**: Progress bar ticks in `src/components/StoryDock.tsx` use CSS `transform: scaleX(...)` via `progressBarRef` rather than React state updates per frame. `vite.config.ts` compacts `src/data/atlasEntries.ts`, `src/data/atlasSearch.ts` (positional tuple array aligned with `atlasEntries`), and `src/data/pyqMeta.ts` at build time; edit the underlying chapter sources instead. `tsconfig.json` enforces `"strict": true`.
8. **Lazy Firebase SDK split, Incognito storage & island ID**: Keep `src/lib/firebaseAuth.ts` (Auth only, eager-safe) separate from `src/lib/firebase.ts` (Firestore, dynamically imported only after sign-in via `src/lib/studyStore.ts` and `src/lib/firestoreLearningHistory.ts`). Keep `src/engine/learningHistory.ts`, `src/engine/activeProofSession.ts`, `src/engine/mastery.ts`, `src/engine/learningPath.ts`, `src/engine/sessionLifecycle.ts`, `src/engine/learningSession.ts`, `src/engine/mockExam.ts`, and `src/engine/studyInsights.ts` pure (zero React, DOM, or Firebase imports), and never alter `aont:local-progress:v1` (`toSafeItemKey`) when updating `aont:learning-history:v1`. Any new browser preference (like `nt-split-ratio-v1` in `src/hooks/useSplitViewRatio.ts`) must skip `localStorage` reads/writes while `incognito` is active. Do not rename floating island ID `'studio'` in `src/engine/personalization.ts` (`#studioIsland`), or existing users' saved `localStorage` coordinates will reset.
9. **Security, metadata & environment**: Never weaken `firestore.rules`, keep `src/lib/studyValidation.ts` aligned with `firebase-blueprint.json`, never hardcode secrets, never rename `metadata.json`, set `DISABLE_HMR=true` (see `.env.example`) when running `npm run dev` during automated edits, and always run `npm run check` before finishing.

---

## 3. Focused Module Map

### Workspace Shell & Hooks (`src/App.tsx`, `src/hooks/`)
- `src/App.tsx`: Thin workspace orchestrator composing hooks and top-level chrome
- `src/hooks/useProofNavigation.ts`: Deep-link routing, history stack, chapter stepping, and idle neighbor prefetching
- `src/hooks/usePlaybackController.ts`: Step playback, Algebraic RAF timer, Practice Mode, and speed presets
- `src/hooks/usePersonalization.ts`, `src/hooks/useFloatingIsland.ts`, `src/hooks/useSplitViewRatio.ts`, `src/hooks/useMediaQuery.ts`, `src/hooks/useProofProgress.ts`, `src/hooks/useLearningHistory.ts`, `src/hooks/useActiveProofSession.ts`, `src/hooks/useGuidedSession.ts`, `src/hooks/useOfflineChapters.ts`, `src/hooks/useWorkspaceShortcuts.ts`, `src/hooks/useWorkspaceOverlays.ts`, `src/hooks/useCanvasViewportGestures.ts`, `src/hooks/useScribbleInk.ts`, `src/hooks/usePWAInstall.ts`

### Styles (`src/index.css` -> `src/styles/*.css`)
- `src/styles/tokens.css`: CSS variables, surface/accent themes, scrollbars, grid textures, stage & canvas base
- `src/styles/toolbar.css`: Floating islands, `.tool-btn`, responsive TopToolbar, SliderIsland
- `src/styles/dock.css`: StoryDock, ZoomIsland, progress bar, `.sketch-range`, step pills, formula chips
- `src/styles/drawers.css`: AtlasDrawer, toast notifications, LiveModeToggle, visual dependency popover
- `src/styles/whiteboard.css`: KaTeX scaling, inline theorem links, AlgebraicWhiteboard, mobile bottom sheets
- `src/styles/islands.css`: Sketch cards, floating island drag states, per-island color tones, vertical snap layouts

### Math & Graph Engine (`src/engine/`)
- `src/engine/math/core.ts`: `mulberry32`, `clamp`, `lerp`, `easeOutCubic`, `computePanelLayout`
- `src/engine/math/routing.ts`: `parseHash`, `formatHash`, cached `filterProofItems`
- `src/engine/math/numberTheory.ts`: Pure primitives (`gcd`, `lcm`, `mod`, `modInverse`, `extendedGcd`, `vp`, `mobius`, `eulerPhi`, `carmichaelLambda`, `jacobiSymbol`, `computeContinuedFractionSqrt`, etc.)
- `src/engine/math/bigMath.ts`: Shared BigInt helpers (`bigGcd`, `bigModInv`, `solveBigCrt`, `vpBig`, `distinctPrimeFactorsBig`)
- `src/engine/math/models/ch01.ts` .. `ch11.ts`: Per-chapter simulation models for live canvases (also re-exported via `src/engine/mathUtils.ts` for tests)
- `src/engine/canvasUi.ts`: Shared `drawPillBar`, `drawModularWheel`, `drawCellGrid`, `createPlotFrame` / `drawPlotGridAndAxes`, `drawNumberLine`, `hitTestRegion`, and `findHitRegion` visualization primitives with mobile spacing clamps
- `src/engine/hoverTagStore.ts`: Lightweight pub/sub hover-tag store isolating Split View & chip spotlighting from root React reconciliation
- `src/engine/statementLayout.ts`: Multi-paragraph (`\n\n`), multi-part `(a)/(b)/(c)`, and MCQ statement parser backing `StructuredMathText.tsx` (`src/engine/statementLayout.test.ts`)
- `src/engine/theoremLinks.ts`: Single-pass compiled regex tokenizer + O(1) lookup map for inline theorem links
- `src/engine/proofGraph.ts` builds a directed graph from `relations`. Use `getProofNeighborhood` for the catalog and `getProofNeighborhoodFromGraph` for custom input. `auditTypedRelationGraph` reports invalid links and cycles.
- `src/engine/learningHistory.ts`: Append-only `LearningEvent` contract, validation, rollup compaction, merge & summary reducer
- `src/engine/activeProofSession.ts` allocates each foreground second once across actions and `study_time`. Keep visit throttling tied to actual visits and reviews tied to first answers. See [study time and first attempts](ARCHITECTURE.md#study-time-and-first-attempts).
- `src/engine/mastery.ts`: Pure item mastery scoring, prerequisite readiness diagnostics, bottom-up foundation ordering & chapter summaries
- `src/engine/learningPath.ts`: Chapter learning-stage grouper, prerequisite-aware next-step recommender & study target planner
- `src/engine/learningSession.ts`: Unified study/practice phase view (`src/engine/sessionLifecycle.ts`) and multi-item guided session queue state machine. `src/hooks/useGuidedSession.ts` confirms destination proof loads (`isNavigating`, `needsResume`, `AbortSignal` cancellation via `tests/guidedNavigation.test.ts`) before advancing or marking items complete.
- `src/engine/revisionPlanner.ts`: Spaced-repetition retention decay, adaptive ISI/CMI exam-yield prioritizer, and prerequisite-first daily budget blocks (`ScheduledRevisionItem`) aligned 1-for-1 with launched sessions.
- `src/engine/conceptSearch.ts`: Normalized concept, notation symbol, and Olympiad/exam technique search across the catalog and Chapter 12 triggers, with validated canonical `starterIds` (`src/engine/conceptSearch.test.ts`).
- `src/engine/mockExam.ts`: Deterministic timed ISI/CMI mock paper builder, spoiler-locked session state machine, honest self-grading scorecards, and weak-spot repair session generator (`src/engine/mockExam.test.ts`).
- `src/engine/studyInsights.ts`: Pure study analytics, 14-day local activity heatmap, 23-technique mastery radar, auto-curated Mistake Notebook, and KaTeX-ready Markdown study-sheet exporter (`src/engine/studyInsights.test.ts`).

### Persistent History & Firestore Sync (`src/lib/`)

- Keep guest, authenticated and Incognito state separate. Use the authenticated UID for local ownership even while the profile loads. Only start cloud work after the profile is ready. Never upload another learner's records or discard pending edits on sign-out.
- `tests/helpers/hookHarness.ts` mounts real React hooks without a browser. Use `tests/learnerIsolation.test.ts` for account changes, pending plans, practice attempts and legacy storage regressions.
- `src/lib/localStudyStore.ts`, `src/lib/studyStore.ts`, `src/lib/firestoreProgress.ts` manage local and cloud progress. `useScribbleInk` keeps ink on the device. See [learner isolation](ARCHITECTURE.md#learner-isolation) for storage keys.
- `src/lib/localLearningStore.ts` and `src/lib/firestoreLearningHistory.ts` handle bounded per-learner history, v1 migration and append-only Firestore `/users/{userId}/learningEvents/{eventId}` sync.
- Run `npm run test:reliability` for real React hook transitions and chapter verification. `tests/progressSync.test.ts` and `tests/historySync.test.ts` cover failed reads, batch continuation and races. Keep `getDocsFromServer` and reject cached or uncommitted snapshots. Run `npm run test:emulator` with Java 21 after changing the adapters, schema or rules.
- `src/lib/offlineChapters.ts` and `src/hooks/useOfflineChapters.ts` manage chapter download lifecycle. `src/lib/offlinePack.ts` verifies exact files using the catalog from `scripts/offlinePackBuild.ts` and `scripts/offlinePackWorker.js`; an import or a nonempty cache cannot prove readiness. `src/lib/chunkRecovery.ts`, `src/lib/initialProofRecovery.ts`, and `src/components/ChunkBoundary.tsx` handle offline/stale chunk fallback and boundary isolation (`tests/readerRecovery.test.ts`, `tests/offlinePack.test.ts`, `tests/offlineStatus.test.ts`). Rebuild and run `npm run verify:pwa` with both public base paths after changing bundling or worker routes.

### Curriculum Data (`src/data/`)
- `src/data/types.ts`: Versioned curriculum contract (`CURRICULUM_SCHEMA_VERSION`), discriminated live/algebraic `ProofItemData`/`ProofSummary`, `TypedRelation`, `AlgebraicStep`, `LiveViewMode`
- `src/data/contentIdentity.ts`: Dependency-free `ContentId`, exact authoring lookup, and public link resolution
- `src/data/atlasCodec.ts`: Dependency-free tuple pack/unpack codec shared by `vite.config.ts` and packed catalog modules
- `src/data/bridges/ch01.ts` .. `ch11.ts` (barrel `src/data/bridges.ts`): Per-chapter Foundation Bridges
- `src/data/aids/ch01.ts` .. `ch11.ts` (barrel `src/data/learningAids.ts`): Per-chapter worked examples and 10-second checks
- `src/data/chXX_{theory,examples,problems}.ts` + barrel `src/data/chXX.ts` (`ch11` splits problems into `partA`/`partB`)
- `src/data/ch12_{formulas,triggers,pyqs,sprint}.ts` + barrel `src/data/ch12.ts`
- `src/data/catalogIndex.ts`, `src/data/atlasEntries.ts`, `src/data/atlasSearch.ts`, `src/data/pyqMeta.ts`, `src/data/loadProof.ts`

### UI Components (`src/components/`)
- `src/components/TopToolbar.tsx` + `src/components/toolbar/MobileToolbarSheets.tsx` (includes on-demand `Annotate` pill in reading-only mode, Command Palette & `?` triggers)
- `src/components/LiveModeToggle.tsx` + `src/components/SplitViewDivider.tsx`: Floating Visual / Algebraic / Split switcher, draggable desktop `35%-65%` Split View divider & dependency map popover
- `src/components/CommandPaletteModal.tsx` + `src/components/KeyboardShortcutsModal.tsx`: Lazy `Ctrl/Cmd+K` jump palette and `?` keyboard shortcuts sheet
- `src/components/LoadingSkeleton.tsx`: Theme-aware cold-load (`page`) and Suspense (`pane`) proof skeletons
- `src/components/ProofOutlineRail.tsx` + `src/components/TheoremPreviewPopover.tsx`: Right-margin `On this proof` outline rail and hover/tap theorem preview card
- `src/components/LazyMath.tsx` + `src/components/MathText.tsx` + `src/components/StructuredMathText.tsx`
- `src/components/Chapter12CommandCenter.tsx` + `src/components/ch12/{FormulaSheetTab,TriggersTab,PyqExplorerTab,SprintPlannerTab,MockExamTab}.tsx`
- `src/components/SettingsModal.tsx` + `src/components/settings/{AppearanceTab,BoardTab,ReadingTab,AccountTab,OfflineChaptersCard}.tsx`
- `src/components/WhiteboardCanvas.tsx`, `src/components/WorkspaceOverlays.tsx`, `src/components/ChunkBoundary.tsx`, `src/components/AlgebraicWhiteboard.tsx`, `src/components/StoryDock.tsx`, `src/components/AtlasDrawer.tsx`, `src/components/NotesDrawer.tsx`, `src/components/ProgressNotesTab.tsx`, `src/components/StudyInsightsTab.tsx`, `src/components/ProofDependencyGraph.tsx`

---

## 4. Common Task Recipes

### Edit an existing theorem, bridge, learning aid, or problem
1. Run `npm run ai:inspect -- --show <id-or-keyword>` to read its current structure and get exact `data:`, `aid:`, and `renderer:` `file:start-end` line ranges.
2. Read and edit only those lines. Keep step notes `>= 75` chars, step labels plain Unicode, KaTeX valid, notation rigorous, and prose free of em-dashes.
3. Run `npm run check`.

### Add or upgrade a Live Visual Proof
1. Put pure math helpers in `src/engine/math/models/ch01.ts`..`ch11.ts` (for Chapter 1-11) and add unit tests in `src/engine/mathUtils.test.ts`.
2. Implement the `ProofModule` renderer under `src/proofs/` (import directly from `src/engine/math/models/chXX`, `src/engine/math/core.ts`, `src/engine/roughEngine.ts`, and `src/engine/canvasUi.ts`; keep `title.length <= 38` and exact Split-mode step-count parity).
3. Link the curriculum item in `src/data/chXX_*.ts` with `mode: 'live'` and `liveModuleId: '<module-id>'`.
4. If the proof reads `pointer` inside `render`, set `usesPointerHover: true` directly on its `ProofModule` object.
5. Update `CHAPTER_SPECS` / global live proof counts in `src/data/syllabus.test.ts` if the live proof count changes, then run `npm run check`.

### Add a new workspace setting
1. Add the field, default, and clamp/sanitizer in `src/engine/personalization.ts` and test it in `src/engine/personalization.test.ts`.
2. Sync any CSS variable or `data-*` attribute in `src/hooks/usePersonalization.ts` and style it under `src/styles/`.
3. Add the UI control in the appropriate tab under `src/components/settings/`.
4. Run `npm run test:fast` and `npm run check`.

### Modify Firestore schema or security rules
1. Update `firebase-blueprint.json`, `firestore.rules`, and `src/lib/studyValidation.ts` together so limits and field allowlists stay synchronized.
2. Run `npm run lint:rules`, `npm run check`, and `npm run test:emulator` (requires Java 21).

### Author or review a proof relationship

1. Inspect each endpoint with `npm run ai:inspect -- --show 1/thm-1.10`. Use the published `ContentId` (chapter/local ID) for all curriculum links. A bare ID such as `l2.9` can match several chapters. Legacy renderer names such as `euclid-tiling` still work in saved addresses.
2. Edit `relations` on the source item. For example, the Euclidean Algorithm uses `{ kind: 'requires', target: '1/lem-1.9' }`. The graph derives the reverse **Used by** link. Write `{ kind: 'motivates', target: '11/thm-11.4' }` on `3/we-3.17` to connect an example to a later idea. See [all six relationships](./ARCHITECTURE.md#curriculum-identity-and-relationships).
3. Keep the published chapter, ID, aliases and storage keys stable. Never recycle a retired ID or derive one by reversing a storage key. Keep formula and trigger `refs` in Chapter 12 separate from proof relationships.
4. Run `npm run ai:inspect -- --audit`, `npm run ai:compare -- --json` and `npm run check`. Inspect the affected exam routes and practice choices. Preserve both frozen release snapshots. Record reviewed decisions and their reasons in `tests/fixtures/phase1-relations.ts` and update the relevant tests for intentional curriculum changes.
