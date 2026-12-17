# Codebase Architecture & AI Navigation Map

This document is the authoritative map of **The Art of Number Theory** so contributors and AI assistants can jump straight to the right file without scanning the entire repository. For concise agent rules, invariants, and task recipes, see [`AGENTS.md`](./AGENTS.md) or [`CLAUDE.md`](./CLAUDE.md).

---

## 1. Feature-to-File Lookup

| User-Facing Feature / Prompt Topic | Primary Files | Key Symbols / Notes |
| :--- | :--- | :--- |
| **App shell & top-level composition** | `src/App.tsx`, `src/main.tsx` | `App`, `WhiteboardApp`, pre-mount `preloadInitialProof()` |
| **Proof navigation, deep links, history & idle prefetch** | `src/hooks/useProofNavigation.ts`, `src/engine/navHistory.ts` | `useProofNavigation`, `switchToItem`, `prefetchProof` |
| **Step playback, RAF timer, Practice Mode & speed** | `src/hooks/usePlaybackController.ts` | `usePlaybackController`, `dockSteps`, `jumpToStep`, `handleTogglePractice` |
| **Live Visual / Algebraic / Split switcher & Map popover** | `src/components/LiveModeToggle.tsx` | `LiveModeToggle`, `#liveModeToggle`, `#visualDepsPopover` |
| **Top floating islands (Nav, Tools, Notes/Account, Display)** | `src/components/TopToolbar.tsx`, `src/components/toolbar/MobileToolbarSheets.tsx` | `TopToolbar`, `MobileToolbarSheets`, `#navIsland`, `#toolsIsland`, `#studioIsland`, `#controlsIsland` |
| **Bottom Proof Story Dock (step pills, play/pause, speed, formula chips)** | `src/components/StoryDock.tsx`, `src/components/LazyMath.tsx` | `StoryDock`, `#storyDock`, GPU `scaleX` progress bar, lazy KaTeX chips |
| **Floating Zoom Island (`-` / `100%` / `+` + pan reset)** | `src/components/ZoomIsland.tsx`, `src/engine/zoomControl.ts` | `ZoomIsland`, `DEFAULT_ZOOM`, `stepZoomIn`, `stepZoomOut` |
| **Contextual Canvas Parameter Slider Island** | `src/components/SliderIsland.tsx` | `SliderIsland`, vertical/horizontal drag-rotatable slider |
| **Movable floating islands, edge-snap auto-rotate, right-click styling** | `src/hooks/useFloatingIsland.ts`, `src/components/IslandStylePopover.tsx`, `src/engine/personalization.ts` | `useFloatingIsland`, `FLOATING_ISLANDS`, `IslandStylePopover` (`#islandStylePopover`) |
| **Settings Modal (Appearance / Board / Reading / Account)** | `src/components/SettingsModal.tsx`, `src/components/settings/{AppearanceTab,BoardTab,ReadingTab,AccountTab}.tsx` | `#settingsModal`, surface themes, accents, island tones, grid styles, pen widths, reading/math scales, fonts, auth |
| **Personalization state, CSS variables & DOM theme sync** | `src/hooks/usePersonalization.ts`, `src/engine/personalization.ts` | `usePersonalization`, `PersonalizationSettings`, `data-theme`, `data-surface`, `data-accent`, `--reading-scale`, `--math-scale` |
| **Keyboard shortcuts & `Alt + Scroll` zoom** | `src/hooks/useWorkspaceShortcuts.ts` | `useWorkspaceShortcuts` (`Space`, `Left/Right`, `Alt+Left/Right`, `[/]`, `A`, `P`/`H`, `/`, `1/2/3`, `S/+/-`, `G`, `D`, `C`, `R`, `Esc`) |
| **Interactive HTML5 Canvas (geometry + scribble ink + pan/zoom)** | `src/components/WhiteboardCanvas.tsx`, `src/hooks/useScribbleInk.ts`, `src/hooks/useCanvasViewportGestures.ts`, `src/engine/roughEngine.ts`, `src/engine/canvasUi.ts`, `src/engine/touchGestures.ts` | `#geometryCanvas`, `#scribbleCanvas`, on-demand RAF, declarative `usesPointerHover`, `drawPillBar`, spacing-clamped `drawModularWheel`/`drawNumberLine`, `findHitRegion`, `roughEngine` |
| **Formal Algebraic Proof Whiteboard & Practice Mode** | `src/components/AlgebraicWhiteboard.tsx`, `src/components/MathText.tsx`, `src/components/StatementDiagram.tsx` | `AlgebraicWhiteboard`, spoiler-free Practice Mode, Key Idea, worked examples, 10-second checks, cached KaTeX |
| **Inline theorem auto-linking** | `src/engine/theoremLinks.ts`, `src/context/TheoremLinkContext.tsx` | Single-pass alternation regex `tokenizeTheoremLinks` + O(1) lookup table |
| **Dependency Map (Depends On / Used By mini-graph)** | `src/components/ProofDependencyGraph.tsx`, `src/components/proofNeighborhoodDisplay.ts`, `src/engine/proofGraph.ts`, `src/data/pyqMeta.ts` | `ProofDependencyGraph`, discovery relation display helpers, dense integer-indexed `buildProofGraph`, cached neighborhoods |
| **Unified learning & guided sessions** | `src/engine/learningSession.ts`, `src/engine/sessionLifecycle.ts`, `src/hooks/useGuidedSession.ts`, `src/components/StoryDock.tsx`, `src/components/AlgebraicWhiteboard.tsx`, `src/components/AtlasDrawer.tsx` | Unified Study/Practice phase (`deriveUnifiedSessionView`), navigation-confirmed multi-item queues (`isNavigating`, `needsResume`, `AbortSignal` cancellation), completion summaries |
| **Curriculum validation and release comparison** | `scripts/curriculumAudit.ts`, `scripts/curriculumValidation.ts`, `scripts/relationMigrationCompare.ts`, `tests/relationMigration.test.ts` | `auditTypedRelationGraph`, `CONCEPT_TAXONOMY` strict target checks, `npm run ai:compare`, [identity and authoring rules](#curriculum-identity-and-relationships) |
| **Workspace overlays, drawers, settings & toast chrome** | `src/components/WorkspaceOverlays.tsx`, `src/components/ChunkBoundary.tsx`, `src/hooks/useWorkspaceOverlays.ts` | Lazy `NotesDrawer`, `AtlasDrawer`, `SettingsModal`, `IslandStylePopover`, retryable chunk boundaries, snap preview & copy toast |
| **12-Chapter Atlas Drawer & full-text search** | `src/components/AtlasDrawer.tsx`, `src/engine/studyArcs.ts`, `src/data/contentIdentity.ts`, `src/data/catalogIndex.ts`, `src/data/atlasEntries.ts`, `src/data/atlasSearch.ts` | `AtlasDrawer`, Study Arcs / Book Order toggle, chapter study-track guidance, mastery meters, prerequisite-aware recommendations, centralized `ContentId` lookup, packed `atlasSearch`, hover prefetch |
| **Adaptive revision & exam planner** | `src/engine/revisionPlanner.ts`, `src/components/Chapter12CommandCenter.tsx`, `src/components/ch12/{SprintPlannerTab,PyqExplorerTab}.tsx` | Spaced-repetition decay, ISI/CMI exam-yield ranking, prerequisite-first budget blocks (`ScheduledRevisionItem`), deduplicated PYQ drill launcher |
| **Offline chapter downloads & reliable sync** | `src/lib/{offlineChapters,offlinePack,chunkRecovery,initialProofRecovery}.ts`, `src/hooks/useOfflineChapters.ts`, `src/components/OfflineIndicator.tsx`, `src/components/settings/OfflineChaptersCard.tsx`, `src/components/settings/AccountTab.tsx`, `src/hooks/{useLearningHistory,useProofProgress}.ts` | [Verified downloads and sync](#verified-downloads-and-sync) |
| **Concept & technique search** | `src/engine/conceptSearch.ts`, `src/components/AtlasDrawer.tsx`, `src/components/ch12/TriggersTab.tsx`, `scripts/curriculumAudit.ts` | Normalized Unicode/LaTeX symbol expansion, validated Olympiad technique taxonomy (`LTE`, `CRT`, `Vieta`), and relevance ranking |
| **Notes Drawer (Mastery, Bookmarks, Notes, Insights & Mistake Notebook)** | `src/components/NotesDrawer.tsx`, `src/components/ProgressNotesTab.tsx`, `src/components/StudyInsightsTab.tsx`, `src/engine/studyInsights.ts` | `#notesDrawer`, 14-day activity heatmap, auto-curated Mistake Notebook with guided drill launcher, 23-technique readiness radar, KaTeX Markdown study sheet export |
| **Local-first + Incognito + Firestore progress sync** | `src/hooks/useProofProgress.ts`, `src/lib/localStudyStore.ts`, `src/lib/studyStore.ts`, `src/lib/firestoreProgress.ts` | [Learner isolation](#learner-isolation), pending edits and confirmed Firestore snapshots |
| **Learning history, mastery & recommendations** | `src/engine/learningHistory.ts`, `src/engine/activeProofSession.ts`, `src/engine/mastery.ts`, `src/engine/learningPath.ts`, `src/lib/localLearningStore.ts`, `src/lib/firestoreLearningHistory.ts`, `src/hooks/useLearningHistory.ts`, `src/hooks/useActiveProofSession.ts` | Per-learner event log and archived summaries, mastery tiers, prerequisite readiness, study targets and lazy Firestore sync |
| **Google Auth, User Profile & Incognito mode** | `src/context/AuthContext.tsx`, `src/lib/firebaseAuth.ts`, `src/lib/firebase.ts`, `firestore.rules` | `AuthProvider`, `useAuth`, lazy Firestore init, `signInWithGoogle`, `enterIncognito`, `exitIncognito` |
| **Chapter 12 Exam Command Center & Mock Exam Hall** | `src/components/Chapter12CommandCenter.tsx`, `src/components/ch12/{FormulaSheetTab,TriggersTab,PyqExplorerTab,SprintPlannerTab,MockExamTab}.tsx`, `src/engine/mockExam.ts`, `src/data/ch12_*.ts` | Formula sheets, trigger signals, 127 ISI/CMI PYQs, adaptive sprint planner, spoiler-locked timed ISI/CMI mock exam simulator with honest self-grading & weak-spot repair |
| **Math engine, visual models & deep-link routing** | `src/engine/mathUtils.ts`, `src/engine/math/{core,routing,numberTheory,bigMath}.ts`, `src/engine/math/models/ch01.ts`..`ch11.ts` | `parseHash`, `formatHash`, pure NT + BigInt primitives & per-chapter visual proof simulation models |
| **Live visual proof renderers (56 modules)** | `src/proofs/ch01/`..`ch11/`, `src/proofs/ch12.ts` | Lazy-loaded per chapter via `src/data/loadProof.ts` |
| **Per-chapter bridges & learning aids** | `src/data/bridges/ch01.ts`..`ch11.ts`, `src/data/aids/ch01.ts`..`ch11.ts` | Per-chapter lazy bundles (eliminates shared 150 KB cross-chapter chunks) |
| **Modular stylesheets & theme palettes** | `src/index.css`, `src/styles/{tokens,toolbar,dock,drawers,whiteboard,islands}.css` | Clean domain CSS partials imported in exact cascade order |
| **Express server, Brotli/Gzip compression & security headers** | `server.ts`, `server/middleware.ts` | Dev Vite middleware + production cached `br`/`gzip` static hosting + `/api/health` |
| **AI repo inspection, checks, smoke & PWA verification** | `scripts/ai-inspect.mjs`, `scripts/curriculumAudit.ts`, `scripts/check-repo.mjs`, `scripts/verify-pwa.mjs`, `src/proofs/renderSmoke.test.ts`, `tests/identityCompatibility.test.ts`, `vite.config.ts` | `npm run ai:inspect` (`--audit [--json]`), `npm run check` (`strict` tsc), baseline fixture `tests/fixtures/phase1-baseline.json`, headless 56-module canvas smoke suite, build-time compaction, `vite-plugin-pwa` |

---

## 2. Directory Structure

```text
├── AGENTS.md                         # Concise AI agent handbook (commands, invariants, task recipes)
├── CLAUDE.md                         # Claude Code root entry point importing AGENTS.md & ARCHITECTURE.md
├── ARCHITECTURE.md                   # This feature-to-file index & system data flow
├── .env.example                      # Optional server, HMR & base-path environment variables
├── .editorconfig                     # Cross-platform UTF-8, LF & 2-space indent defaults
├── .gitattributes                    # Enforces LF line endings across Windows/Linux sandboxes
├── eslint.config.js                  # ESLint flat config linting firestore.rules security invariants
├── .github/
│   ├── copilot-instructions.md       # GitHub Copilot repository instructions
│   ├── PULL_REQUEST_TEMPLATE.md      # Verification checklist for PRs
│   ├── ISSUE_TEMPLATE/               # Structured bug report & curriculum/proof request forms
│   └── workflows/deploy.yml          # CI checks + GitHub Pages build & deployment
├── server.ts                         # Express entry point (port 3000; Vite in dev, br/gzip cached dist/ in prod)
├── server/
│   ├── middleware.ts                 # Security headers, request IDs, IP rate-limiting & proxy resolution
│   └── backend.test.ts               # Server health & middleware tests
├── scripts/
│   ├── ai-inspect.mjs                # Zero-guesswork lookup CLI (`--summary`, `--audit`, `--files`, `--live`, `--chapter`, `--show`, `--graph`, `--json`)
│   ├── curriculumAudit.ts            # Read-only identity, strict target, relationship & compatibility fixture audit
│   ├── curriculumValidation.ts       # Build/test schema, discriminated mode, renderer & typed-relation validator
│   ├── relationMigrationCompare.ts   # Compare dependencies, discovery, exams and practice with the release
│   ├── offlinePackBuild.ts           # Walks Vite build chunks to generate offline asset & hash catalogs
│   ├── offlinePackWorker.js          # Service worker handler verifying & serving offline chapter packs
│   ├── compactCatalogModules.ts      # Vite compact catalog plugin & source parity checker
│   ├── check-repo.mjs                # Single verification gate (`npm run check`)
│   └── verify-pwa.mjs                # Verifies manifest, icons & service worker for `/` and `/art-of-number-theory/`
├── src/
│   ├── main.tsx                      # Kicks off preloadInitialProof() before React mount
│   ├── App.tsx                       # Thin workspace shell composing hooks & UI chrome
│   ├── index.css                     # Tailwind CSS v4 + ordered imports of `src/styles/*.css`
│   ├── styles/
│   │   ├── tokens.css                # Variables, surface/accent themes, scrollbars, grid textures, canvas base
│   │   ├── toolbar.css               # Floating islands, tool buttons, responsive TopToolbar, SliderIsland
│   │   ├── dock.css                  # StoryDock, ZoomIsland, progress bar, range sliders, step pills, chips
│   │   ├── drawers.css               # AtlasDrawer, toast, LiveModeToggle, visual dependency popover
│   │   ├── whiteboard.css            # KaTeX scaling, theorem links, AlgebraicWhiteboard, mobile bottom sheets
│   │   └── islands.css               # Sketch cards, drag states, per-island tones, vertical auto-rotate snap
│   ├── context/
│   │   ├── AuthContext.tsx           # Firebase Google Auth, user profile hydration & Incognito state
│   │   └── TheoremLinkContext.tsx    # Inline theorem jump handler context
│   ├── hooks/
│   │   ├── useProofNavigation.ts     # Proof switching, deep links, history stack & idle neighbor prefetch
│   │   ├── usePlaybackController.ts  # Step playback, Algebraic RAF timer, Practice Mode & speed presets
│   │   ├── useFloatingIsland.ts      # Pointer drag, edge-snap rotation, long-press activate, right-click menu
│   │   ├── usePersonalization.ts     # Personalization state, CSS var syncing, island layout/style actions
│   │   ├── useProofProgress.ts       # Local-first, Incognito & Firestore progress/note hydration + merge
│   │   ├── useLearningHistory.ts     # Append-only learning history hydration, Incognito isolation & cloud sync
│   │   ├── useActiveProofSession.ts  # Visibility-aware dwell timer, bfcache handling, Practice & quick-check capture
│   │   ├── useGuidedSession.ts       # Confirmed-navigation multi-item guided session runner & queue orchestrator
│   │   ├── useOfflineChapters.ts     # Verified chapter download state, worker handshake & cross-tab sync
│   │   ├── useWorkspaceShortcuts.ts  # Global keyboard shortcuts + Alt+Scroll zoom listener
│   │   ├── useWorkspaceOverlays.ts   # Drawers, modal tabs, search filters, resize collapse & transient toasts
│   │   ├── useCanvasViewportGestures.ts # Middle-mouse pan, pinch zoom, handle drags & nearest-circle region hit-tests
│   │   ├── useScribbleInk.ts         # Per-proof pen/highlighter strokes, smoothing, resize rescale & ink persistence
│   │   └── usePWAInstall.ts          # beforeinstallprompt listener & install trigger
│   ├── components/
│   │   ├── ch12/                     # Chapter 12 tabs: FormulaSheetTab, TriggersTab, PyqExplorerTab, SprintPlannerTab, MockExamTab
│   │   ├── settings/                 # SettingsModal tabs & cards: AppearanceTab, BoardTab, ReadingTab, AccountTab, OfflineChaptersCard
│   │   ├── toolbar/                  # MobileToolbarSheets extracted from TopToolbar
│   │   ├── WorkspaceOverlays.tsx     # Lazy drawers/modals shell, IslandStylePopover, snap ghost, OfflineIndicator & toast
│   │   ├── ChunkBoundary.tsx         # Retryable error boundary isolating lazy accessory chunks & reader panels
│   │   ├── LiveModeToggle.tsx        # Floating Visual/Algebraic/Split toggle + dependency map popover
│   │   ├── LazyMath.tsx              # Browser-only lazy KaTeX + CSS wrapper for StoryDock chips
│   │   ├── MathText.tsx              # Pure cached KaTeX inline/block renderer (Node-test safe)
│   │   ├── StructuredMathText.tsx    # Structured multi-part list & MCQ statement renderer
│   │   ├── Chapter12CommandCenter.tsx# Memoized Ch.12 tab shell
│   │   ├── SettingsModal.tsx         # Split-pane settings dialog shell + left sidebar
│   │   ├── TopToolbar.tsx            # Nav, Tools, Notes/Account, and Display floating islands
│   │   ├── StoryDock.tsx             # Bottom proof timeline, play/pause, speed slider & formula chips
│   │   ├── WhiteboardCanvas.tsx      # Dual-canvas geometry + scribble engine with on-demand RAF
│   │   ├── AlgebraicWhiteboard.tsx   # Formal KaTeX proof reader, Practice Mode, alt solutions & proof map
│   │   ├── AtlasDrawer.tsx           # 12-chapter searchable proof browser with hover prefetch
│   │   ├── NotesDrawer.tsx           # Right-side drawer switching between ProgressNotesTab & StudyInsightsTab
│   │   ├── ProgressNotesTab.tsx      # Mastery toggles, bookmarks & personal KaTeX note editor
│   │   ├── StudyInsightsTab.tsx      # 14-day activity heatmap, Mistake Notebook, 23-technique radar & .md study sheet export
│   │   ├── ProofDependencyGraph.tsx  # Prerequisites, uses, exam routes and optional connections
│   │   ├── proofNeighborhoodDisplay.ts # Plain-language discovery labels, PYQ display titles & map jump text
│   │   ├── IslandStylePopover.tsx    # Quick right-click opacity & tone menu for any floating island
│   │   ├── SliderIsland.tsx          # Live canvas parameter slider floating island
│   │   ├── ZoomIsland.tsx            # Bottom-left workspace zoom & pan-reset floating island
│   │   ├── StatementDiagram.tsx      # Inline SVG/canvas diagram previews inside problem statements
│   │   ├── OfflineIndicator.tsx      # Offline connectivity status banner
│   │   ├── PWAInstallButton.tsx      # Install prompt trigger button in toolbar & mobile sheet
│   │   └── ErrorBoundary.tsx         # Top-level crash boundary
│   ├── data/
│   │   ├── types.ts                  # Versioned contract, discriminated ProofItemData/ProofSummary & TypedRelation
│   │   ├── contentIdentity.ts        # Dependency-free ContentId normalization, exact lookup & alias policy
│   │   ├── atlasCodec.ts             # Shared compact tuple pack/unpack codec for atlas metadata
│   │   ├── catalogIndex.ts           # Lightweight index of all items & 12 chapter metadata records
│   │   ├── atlasEntries.ts           # Build-time compact tuple packed slim atlas metadata (see vite.config.ts)
│   │   ├── atlasSearch.ts            # Build-time transformed search corpus (see vite.config.ts)
│   │   ├── pyqMeta.ts                # Build-time compact tuple packed PYQ graph links (see vite.config.ts)
│   │   ├── chapterSources.ts         # Dynamic `import()` map for ch01..ch12 data modules
│   │   ├── loadProof.ts              # On-demand loader + preloadInitialProof() + prefetchProof()
│   │   ├── bridges/ch01.ts..ch11.ts  # Per-chapter Foundation Bridge lessons (+ barrel bridges.ts)
│   │   ├── aids/ch01.ts..ch11.ts     # Per-chapter worked examples & 10-second checks (+ barrel learningAids.ts)
│   │   ├── ch01..ch12*.ts            # Chapter theory, worked examples, problems & Ch12 exam tables
│   │   ├── contentIdentity.test.ts   # Identity, exact lookup, saved hashes and Atlas search tests
│   │   └── syllabus.test.ts          # 12-chapter inventory, strict KaTeX, deep-link & prose-hygiene tests
│   ├── proofs/
│   │   ├── ch01/ .. ch11/            # Per-chapter folders holding 55 focused canvas renderers
│   │   ├── ch01.ts .. ch12.ts        # 56 live interactive HTML5 Canvas proof renderers (lazy-loaded per chapter)
│   │   └── renderSmoke.test.ts       # Headless CanvasRenderingContext2D smoke check across all 56 modules
│   ├── engine/
│   │   ├── math/                     # Focused math modules (`core`, `routing`, `numberTheory`, `bigMath`, `models/ch01`..`ch11`)
│   │   ├── mathUtils.ts              # Backward-compatible barrel re-export for `engine/math/*`
│   │   ├── canvasUi.ts               # Shared `drawPillBar`, wheel, grid, plot axis, number-line & `hitTestRegion` primitives
│   │   ├── roughEngine.ts            # Deterministic `mulberry32` zero-allocation hand-drawn canvas primitives
│   │   ├── theoremLinks.ts           # Single-pass regex tokenizer + O(1) lookup table for theorem references
│   │   ├── proofGraph.ts             # Explicit proof relationships, cached neighborhoods and exam routes
│   │   │                             # `buildProofGraph`, `getProofNeighborhood`, `auditTypedRelationGraph`
│   │   ├── learningHistory.ts        # Append-only LearningEvent schema, sanitizer, rollup compaction, merge & reducer
│   │   ├── activeProofSession.ts     # Pure dwell, visibility, hint, quick-check & Practice attempt state machine
│   │   ├── mastery.ts                # Honest mastery evaluation, prerequisite readiness diagnostics & chapter summaries
│   │   ├── sessionLifecycle.ts       # Lightweight per-item phase view & guided queue transition primitives
│   │   ├── learningPath.ts           # Chapter learning-stage grouper, prerequisite-aware next-step & study target recommender
│   │   ├── studyArcs.ts              # Thematic interleaved Study Arcs (Ch. 1-11), Book Order fallback & study-track guidance
│   │   ├── learningSession.ts        # Unified study/practice phase model & guided session queue state machine
│   │   ├── revisionPlanner.ts        # Spaced-repetition decay, ISI/CMI exam-yield prioritizer & adaptive budget blocks
│   │   ├── conceptSearch.ts          # Concept/technique taxonomy, notation normalization & ranked catalog search
│   │   ├── mockExam.ts               # Deterministic timed ISI/CMI mock paper generator, self-grading & diagnostic report
│   │   ├── studyInsights.ts          # 14-day heatmap, streaks, Mistake Notebook, technique radar & Markdown study sheet export
│   │   ├── personalization.ts        # Personalization schema, defaults, clamping & localStorage persistence
│   │   ├── navHistory.ts             # Back/Forward/Trail visited-tab stack
│   │   ├── zoomControl.ts            # Zoom bounds, stepping & persistence
│   │   └── touchGestures.ts          # Two-finger pinch-zoom gesture tracker
│   ├── lib/
│   │   ├── chunkRecovery.ts          # Stale SW/HTML cache recovery & bounded auto-reload for lazy chunk updates
│   │   ├── initialProofRecovery.ts   # Cold-boot offline initial-proof fallback recovery & target resolution
│   │   ├── offlineChapters.ts        # Chapter download lifecycle and verified metadata
│   │   ├── offlinePack.ts            # Versioned cache and SHA-256 asset verification
│   │   ├── firebaseAuth.ts           # Lightweight Firebase App + Auth initializer (no Firestore in guest bundle)
│   │   ├── firebase.ts               # Lazy Firestore initializer (loaded only when signed in)
│   │   ├── localStudyStore.ts        # Local-first progress/notes persistence & local<->cloud merge planner
│   │   ├── localLearningStore.ts     # Guest and UID history, v1 migration and quota compaction
│   │   ├── studyStore.ts             # Owner-scoped Firestore progress read/write API
│   │   ├── firestoreProgress.ts      # Paginated Firestore queries & transactional upserts
│   │   ├── firestoreLearningHistory.ts # Lazy append-only `/users/{uid}/learningEvents` Firestore sync
│   │   └── studyValidation.ts        # Safe document keys & input sanitizers
│   └── types/
│       └── proof.ts                  # ProofModule, ProofRenderContext, ToolMode, InkColor, ThemeMode
├── tests/
│   ├── helpers/hookHarness.ts        # Node hook test harness mounting real React hooks without a browser
│   ├── fixtures/phase1-baseline.json # Deterministic release compatibility fixture (kept outside src/ bundle)
│   ├── fixtures/phase1-practice.json # Frozen release practice suggestions indexed by content ID
│   ├── fixtures/phase1-relations.ts  # Reviewed replacements, reasons and expected practice changes
│   ├── identityCompatibility.test.ts # Baseline identity, strict target, storage & negative audit regression tests
│   ├── curriculumSchema.test.ts      # Schema contract, typed relation, renderer, concept taxonomy & packed parity tests
│   ├── relationMigration.test.ts     # Public graph, order independence, exam routes and practice regression tests
│   ├── proofMap.test.ts              # Discovery-only map, Euclid exam route, Practice Mode spoiler & guided bar SSR tests
│   ├── learnerIsolation.test.ts      # Account switching, guest-claim import, queue/session & legacy storage isolation tests
│   ├── inkIsolation.test.ts          # Per-UID ink scoping, eviction caps & Incognito ink isolation tests
│   ├── privatePreferences.test.ts    # Incognito theme/zoom/settings isolation & restore tests
│   ├── authRecovery.test.ts          # Signed-out / offline auth profile recovery & sign-out trail clearing tests
│   ├── offlinePack.test.ts           # Offline pack SHA-256 verification, eviction & SW worker tests
│   ├── offlineStatus.test.ts         # Offline indicator & verified download readiness state tests
│   ├── progressSync.test.ts          # Multi-batch progress upload, retry backoff, server-only read & race tests
│   ├── historySync.test.ts           # Append-only learning history batch continuation, ACK & offline cache guard tests
│   ├── readerRecovery.test.ts        # Reader fallback recovery, ChunkBoundary retry & stale SW loop protection tests
│   ├── studyTime.test.ts             # Foreground dwell delta accounting, bfcache pause & first-try check tests
│   ├── guidedNavigation.test.ts      # Guided session confirmed-navigation, abort & manual-override Resume tests
│   ├── canvasInteraction.test.ts     # All-56-proof desktop & mobile hit-region overlap & spoke-click suite
│   ├── firestore-progress.emulator.test.ts
│   └── firestore-learning-events.emulator.test.ts
├── firestore.rules                   # Owner-isolated Firestore security rules
└── firestore.rules.test.ts           # Security rule & sanitizer invariant tests
```

---

## 3. Data & Interaction Flow

1. **Zero-Waterfall Initial Load**: `src/main.tsx` calls `preloadInitialProof()` before React mounts, kicking off the active chapter chunk + optional live canvas renderer + per-chapter learning aids in parallel with React boot. Visual-mode initial loads never download `vendor-katex` or `katex.min.css` until Algebraic/Split/Ch.12/Notes opens.
2. **Instant Navigation & Prefetching**: `useProofNavigation` prefetches neighboring items during browser idle time (`requestIdleCallback`), and `AtlasDrawer` prefetches on item hover/focus so switching proofs feels instantaneous.
3. **Dual Views**: Every item with a matching renderer in `src/proofs/chXX.ts` (`isLiveItem`) supports **Visual**, **Algebraic**, and **Split** modes (`A` key). Items without a canvas renderer open directly in **Algebraic** mode (or **Chapter 12 Command Center** for reference dashboards).
4. **Whiteboard Interaction**:
   - `WhiteboardCanvas` renders `#geometryCanvas` (live proof) underneath `#scribbleCanvas` (user ink).
   - Middle-mouse drag pans `#geometryCanvas` in Visual/Split mode, or drag-scrolls `.algebraic-viewport` in Algebraic mode.
   - `Alt + Scroll` adjusts workspace zoom (`--content-zoom` CSS variable); clicking the `%` badge in `ZoomIsland` resets both zoom (`100%`) and pan (`{x: 0, y: 0}`).
5. **Notes and history** stay available while a profile loads or the device is offline. The application loads Firestore dynamically for signed-in users.

### Learner isolation

`AuthProvider` supplies a stable `learnerKey` for guest, account and Incognito sessions. The authenticated UID determines local ownership immediately. Profile readiness only controls cloud access. A change of learner resets playback, attempts, practice hints, guided queues and summaries, pending navigation requests, note editors and destructive confirmations. The initial authentication check preserves the step in an incoming deep link.

| Data | Guest storage | Account storage |
| --- | --- | --- |
| Progress and notes | `aont:local-progress:v1` | `aont:local-progress:uid:v1:<uid>` |
| Learning events and summaries | `aont:learning-history:v2:guest` | `aont:learning-history:v2:uid:<uid>` |
| Whiteboard ink | `aont:proof-ink:v1` | `aont:proof-ink:v1:uid:<uid>` |

The storage modules partition legacy progress by owner and migrate the old `aont:learning-history:v1` envelope. Guest progress and events can transfer to the first account that signs in. Previously owned data stays with its original account. Ink has no cloud copy and legacy drawings have no owner, so they stay in the guest workspace. Each ink store keeps at most 40 proofs. Incognito study data lives in memory only.

The application separates learners at the UI and storage boundaries. Anyone with access to the browser profile can still inspect local storage. Use separate browser profiles when learners need device-level privacy. Run `npm run test:reliability` to exercise owner changes using synthetic data.

### Verified downloads and sync

The production build uses `scripts/offlinePackBuild.ts` to walk the emitted chunk graph. Shared files include the shell, Chapter 1 launch proof, Atlas, reader, styles and fonts. Each chapter adds its actual lessons, renderer, bridges, learning aids and transitive imports. Firebase and the source PDFs stay outside the packs. The generated worker loads `scripts/offlinePackWorker.js` with a catalog of paths and SHA-256 digests. A message to the controlling worker checks the deployment scope and current entry script before download.

`offlinePack.ts` scopes the pack cache to the deployment URL and build version. It checks file digests and browser content types, fetches missing or corrupt files directly and verifies the stored responses. Only a complete, tested chapter publishes the offline launch page. The worker retains one previous verified build for offline launches and exact asset requests from older tabs. The new build checks its own files before reporting readiness. Clearing downloads removes the pack caches for that deployment only.

`useOfflineChapters` starts with no trusted flags. Focus, storage and controller changes trigger new checks. A failed worker handshake hides readiness without erasing the stored chapter list. The PWA verifier runs the emitted worker callbacks, checks every file digest and simulates eviction, activation and interrupted upgrades under both public base paths.

Local edits and confirmed server snapshots stay separate. A cache-only Firestore page or a page containing pending writes cannot replace local data or acknowledge an upload. An owner change invalidates old sync work. Profile retries on reconnect allow the queues to resume even if the device was already offline at startup.

Progress drains in batches of up to 25 edits and learning history in batches of up to 40 events. Reconnect, tab visibility and manual requests share in-flight work for the current learner. The queues acknowledge only the submitted revision or event IDs. Partial failures leave entries pending. A stalled queue backs off for a bounded number of retries. A history permission error stops automatic history uploads until a manual retry and leaves notes available.

The device keeps up to 1,500 detailed learning events. Compaction keeps pending events first and folds older records into per-item summaries. A browser quota error can lower the detail limit. An unsynced event folded into a summary remains part of local totals, but cannot be uploaded individually. Server reads rebuild archived totals while preserving those local summaries.

### Study time and first attempts

`activeProofSession` keeps one visible clock per proof session. Each action subtracts seconds already reported from the rounded clock, capped at 7,200 seconds. Hiding a tab or leaving a proof flushes the rest of an engaged session as a positive `study_time` event. A short passive visit under 15 seconds produces no record. The back-forward cache pauses an attempt until the page returns. A duration record carries no action fields and cannot finish a guided item.

The 30-minute visit limit uses `lastStudyVisitAtMs` from actual visits. Ratings, retries and time records do not move it. Summary reduction and compaction keep the latest first answer and its timestamp separately from raw retries. Older rollups lack an exact visit timestamp and may include cumulative durations or retry results. The reader leaves missing visit timestamps unknown and does not award a correct check when the first-try success count is zero. There is no reliable way to reconstruct past session boundaries from those totals.

Publish the updated Firestore rules before releasing a client that uploads `study_time`. The event extends schema version 1. Older rules reject it and leave the queue pending. Run `npm run test:emulator` against the demo project when changing the event contract.

### Guided sessions, revision blocks, and mobile interactions

`useGuidedSession` serializes queue transitions with an `AbortController` and awaits `useProofNavigation` confirmation before advancing `activeIndex` or marking an item completed or skipped. Manual navigation cancels any pending guided load and switches the dock and reader bar to a `Resume` control (`needsResume`) without recording an outcome on the interrupted item.

`revisionPlanner.ts` pre-expands weak prerequisite repairs ahead of due items inside `buildAdaptiveRevisionPlan` before packing daily budget blocks (`ScheduledRevisionItem`). Launching a daily block or `PyqExplorerTab` drill deduplicates catalog `ContentId`s and starts the exact planned sequence without hidden re-expansion or a hardcoded 4-item cutoff.

On interactive canvases, `drawModularWheel`, `drawNumberLine`, and point-grid renderers clamp hit radii inside adjacent neighbor spacing, while `findHitRegion` resolves topmost non-circle boxes or nearest matching circle centers so narrow mobile viewports (`460x700` and `360x720`) select individual spokes and dots accurately (`tests/canvasInteraction.test.ts`). `scripts/curriculumAudit.ts` and `scripts/curriculumValidation.ts` also validate every `CONCEPT_TAXONOMY` entry in `src/engine/conceptSearch.ts` so every `starterId` resolves to an exact canonical item in its declared chapters.

### Curriculum identity and relationships

Every published item has a stable `ContentId`. For example, `1/thm-1.10` identifies the Euclidean Algorithm. Its public address is `#ch1/thm-1.10`, its legacy address is `#ch1/euclid-tiling`, and its progress and ink key is `ch1_thm-1_10`. Use `getContentId` internally, `parseHash` and `formatHash` at the URL boundary, and `toSafeItemKey` at the storage boundary. Keep all three representations stable. The original chapter is part of the published ID even if the display order changes.

The Atlas accepts canonical IDs, public hashes and legacy addresses. `resolveProofItem` supports navigation fallback. Authored links, learning aids, Chapter 12 jumps and exam targets use exact lookups. A missing or wrong-chapter target fails validation. Keep the Chapter 12 formula and trigger `refs` as navigation data.

In a chapter source, put each relationship on its source item using a fully qualified target. The graph computes incoming links. Author each symmetric pair once.

| Kind | Authored example | Meaning |
| --- | --- | --- |
| `requires` | `1/thm-1.10` to `1/lem-1.9` | A step in this proof needs the target. The target's **Used by** list includes this proof. |
| `appliesTo` | `1/thm-1.13` to `1/we-1.26` | The technique appears in an application suitable for practice. |
| `motivates` | `3/we-3.17` to `11/thm-11.4` | An earlier example explains why a later result is useful. |
| `generalizes` | `7/thm-7.8` to `7/thm-7.4` | The target is a special case of the source. |
| `alternativeOf` | `1/l3.4` and `2/we-2.23` | Each offers an alternative approach to the other. |
| `commonlyConfusedWith` | `1/lem-1.17` and `1/we-1.25` | Readers can compare the two to avoid a common mistake. |

Only `requires` contributes to prerequisites, **Used by**, and exam reach. It must be acyclic and target the same or an earlier chapter. Discovery links can cross forward or form loops. The map counts each question once, gives direct reach priority, and keeps all valid intermediates for indirect questions. The practice shortcut considers actual uses and outgoing `appliesTo` links. It prefers worked examples, then Level 1, then Level 2, with numerical ID ordering within each group. It falls back to chapter practice and avoids repeating the next item.

The version 1 contract in `src/data/types.ts` distinguishes live and algebraic proofs. Production builds validate the corpus and check the compact catalog against the source. The client reads packed summaries with `unpackAtlasEntries` and loads the chapter body, learning aids, search text and renderer on demand.

### Checking a curriculum change

Use `npm run ai:inspect -- --graph 1/thm-1.10` to inspect one neighborhood and `npm run ai:inspect -- --audit` to validate the current corpus. Use `npm run ai:compare -- --json` to trace changes against release `a93b6fe`. The report ties removed exam routes and changed practice suggestions to the original directed pair and the author's reason.

The release contains 995 inferred pairs. The reviewed graph retains 749 prerequisites and reclassifies 246 pairs. One existing prerequisite also has a separate warning about a common confusion. All direct exam links from definitions, lemmas and theorems remain. The 39 removed direct links came from examples, drills and related questions. The complete comparison runs in both test suites. Keep the original snapshots frozen and review any change to the recorded decisions. Reverting this graph needs no student data migration.

---

## 4. Verification Commands

Run these after modifying code:

```bash
npm run ai:inspect -- --audit                              # Read-only identity, strict target & relationship audit (add --json)
npm run ai:inspect -- --files                              # Complete module & line-count architecture map
npm run ai:inspect -- --show <query>                       # Full item inspection + exact file:start-end line ranges
npm run ai:compare                                         # Compare all relationships and recommendations with the release
npm run test:fast                                          # Unit tests excluding the full syllabus sweep
npm run test:reliability                                   # Phase 8.5 isolation, sync, study-time, navigation & canvas regressions
npm run lint:rules                                         # ESLint security rules check on firestore.rules
npm run check                                              # Strict unused-code tsc + hygiene + ESLint + doc checks + all tests
npm run test:emulator                                      # Firestore progress & learning-events emulator tests (requires Java 21)
npm run build                                              # Production Vite + PWA bundle
```
