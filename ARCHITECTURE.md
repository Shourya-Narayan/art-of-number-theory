# Codebase Architecture & AI Navigation Map

This document is the authoritative map of **The Art of Number Theory** so contributors and AI assistants can jump straight to the right file without scanning the entire repository. For concise agent rules, invariants, and task recipes, see [`AGENTS.md`](./AGENTS.md) or [`CLAUDE.md`](./CLAUDE.md).

---

## 1. Feature-to-File Lookup

| User-Facing Feature / Prompt Topic | Primary Files | Key Symbols / Notes |
| :--- | :--- | :--- |
| **App shell, cold-load skeletons & top-level composition** | `src/App.tsx`, `src/main.tsx`, `src/components/LoadingSkeleton.tsx` | `App`, `WhiteboardApp`, pre-mount `preloadInitialProof()`, theme-aware page/pane skeletons |
| **Proof navigation, deep links, history & idle prefetch** | `src/hooks/useProofNavigation.ts`, `src/engine/navHistory.ts` | `useProofNavigation`, `switchToItem`, `prefetchProof` |
| **Step playback, RAF timer, Practice Mode & speed** | `src/hooks/usePlaybackController.ts` | `usePlaybackController`, `dockSteps`, `jumpToStep`, `handleTogglePractice` |
| **Live Visual / Algebraic / Split switcher, resizable divider & Map popover** | `src/components/LiveModeToggle.tsx`, `src/components/SplitViewDivider.tsx`, `src/hooks/useSplitViewRatio.ts` | `LiveModeToggle`, `#liveModeToggle`, `#visualDepsPopover`, draggable `35%-65%` Split View (`nt-split-ratio-v1`) |
| **Top floating islands (Nav, on-demand Annotate Tools, Notes/Account, Display)** | `src/components/TopToolbar.tsx`, `src/components/toolbar/MobileToolbarSheets.tsx` | `TopToolbar`, `MobileToolbarSheets`, `#navIsland`, `#toolsIsland` (collapses to `Annotate` pill in reading-only mode), `#studioIsland`, `#controlsIsland`, Command Palette & `?` triggers |
| **Bottom Proof Story Dock (step pills, compact reading mode, collapse & mobile nav)** | `src/components/StoryDock.tsx`, `src/components/LazyMath.tsx` | `StoryDock`, `#storyDock`, GPU `scaleX` progress bar, lazy KaTeX chips, compact algebraic strip, desktop collapse & mobile collapsed Next/Prev item navigation |
| **Command Palette (`Ctrl/Cmd+K`) & Keyboard Shortcuts sheet (`?`)** | `src/components/CommandPaletteModal.tsx`, `src/components/KeyboardShortcutsModal.tsx`, `src/hooks/useWorkspaceShortcuts.ts` | Lazy-loaded fuzzy 550-item/chapter/action jump palette, full grouped keyboard reference sheet, global shortcuts & `Alt + Scroll` zoom |
| **Floating Zoom Island (`-` / `100%` / `+` + pan reset)** | `src/components/ZoomIsland.tsx`, `src/engine/zoomControl.ts` | `ZoomIsland`, `DEFAULT_ZOOM`, `stepZoomIn`, `stepZoomOut` |
| **Contextual Canvas Parameter Slider Island** | `src/components/SliderIsland.tsx` | `SliderIsland`, vertical/horizontal drag-rotatable slider |
| **Movable floating islands, edge-snap auto-rotate, right-click styling** | `src/hooks/useFloatingIsland.ts`, `src/components/IslandStylePopover.tsx`, `src/engine/personalization.ts` | `useFloatingIsland`, `FLOATING_ISLANDS`, `IslandStylePopover` (`#islandStylePopover`) |
| **Settings Modal (Appearance / Board / Reading / Account)** | `src/components/SettingsModal.tsx`, `src/components/settings/{AppearanceTab,BoardTab,ReadingTab,AccountTab}.tsx` | `#settingsModal`, surface themes, accents, island tones, grid styles, pen widths, reading/math scales, `Inter` default reading font, auth |
| **Personalization state, CSS variables & DOM theme sync** | `src/hooks/usePersonalization.ts`, `src/engine/personalization.ts` | `usePersonalization`, `PersonalizationSettings`, `data-theme`, `data-surface`, `data-accent`, `--reading-scale`, `--math-scale` |
| **Interactive HTML5 Canvas (geometry + scribble ink + pan/zoom)** | `src/components/WhiteboardCanvas.tsx`, `src/hooks/useScribbleInk.ts`, `src/hooks/useCanvasViewportGestures.ts`, `src/engine/roughEngine.ts`, `src/engine/canvasUi.ts`, `src/engine/touchGestures.ts` | `#geometryCanvas`, `#scribbleCanvas`, on-demand RAF, declarative `usesPointerHover`, `drawPillBar`, spacing-clamped `drawModularWheel`/`drawNumberLine`, `findHitRegion`, `roughEngine` |
| **Formal Algebraic Proof Whiteboard, Outline Rail & Practice Mode** | `src/components/AlgebraicWhiteboard.tsx`, `src/components/ProofOutlineRail.tsx`, `src/components/MathText.tsx`, `src/components/StructuredMathText.tsx`, `src/engine/statementLayout.ts`, `src/components/StatementDiagram.tsx` | `AlgebraicWhiteboard` (`780px` measure, step timeline spine, Split View step-to-canvas hover spotlighting), `ProofOutlineRail` (`On this proof` scroll spy), multi-paragraph `\n\n` structuring, cached KaTeX |
| **Inline theorem auto-linking & hover/tap preview popover** | `src/engine/theoremLinks.ts`, `src/context/TheoremLinkContext.tsx`, `src/components/TheoremPreviewPopover.tsx` | Single-pass alternation regex `tokenizeTheoremLinks` + O(1) lookup table, hover (desktop) & tap-preview/second-tap-jump (touch) `TheoremPreviewPopover` |
| **Dependency Map (Depends On / Used By mini-graph)** | `src/components/ProofDependencyGraph.tsx`, `src/components/proofNeighborhoodDisplay.ts`, `src/engine/proofGraph.ts`, `src/data/pyqMeta.ts` | `ProofDependencyGraph`, discovery relation display helpers, dense integer-indexed `buildProofGraph`, cached neighborhoods |
| **Unified learning & guided sessions** | `src/engine/learningSession.ts`, `src/engine/sessionLifecycle.ts`, `src/hooks/useGuidedSession.ts`, `src/components/StoryDock.tsx`, `src/components/AlgebraicWhiteboard.tsx`, `src/components/AtlasDrawer.tsx` | Unified Study/Practice phase (`deriveUnifiedSessionView`), navigation-confirmed multi-item queues (`isNavigating`, `needsResume`, `AbortSignal` cancellation), completion summaries |
| **Curriculum validation and release comparison** | `scripts/curriculumAudit.ts`, `scripts/curriculumValidation.ts`, `scripts/relationMigrationCompare.ts`, `tests/relationMigration.test.ts` | `auditTypedRelationGraph`, `CONCEPT_TAXONOMY` strict target checks, `npm run ai:compare`, [identity and authoring rules](#curriculum-identity-and-relationships) |
| **Workspace overlays, drawers, modals & toast chrome** | `src/components/WorkspaceOverlays.tsx`, `src/components/ChunkBoundary.tsx`, `src/hooks/useWorkspaceOverlays.ts` | Lazy `NotesDrawer`, `AtlasDrawer`, `SettingsModal`, `CommandPaletteModal`, `KeyboardShortcutsModal`, `IslandStylePopover`, retryable chunk boundaries, smart resize collapse preservation, snap preview & copy toast |
| **12-Chapter Atlas Drawer & full-text search** | `src/components/AtlasDrawer.tsx`, `src/engine/studyArcs.ts`, `src/data/contentIdentity.ts`, `src/data/catalogIndex.ts`, `src/data/atlasEntries.ts`, `src/data/atlasSearch.ts` | `AtlasDrawer`, Study Arcs / Book Order toggle, chapter study-track guidance, mastery meters, prerequisite-aware recommendations, centralized `ContentId` lookup, packed `atlasSearch`, hover prefetch |
| **Adaptive revision & exam planner** | `src/engine/revisionPlanner.ts`, `src/components/Chapter12CommandCenter.tsx`, `src/components/ch12/{SprintPlannerTab,PyqExplorerTab}.tsx` | Spaced-repetition decay, ISI/CMI exam-yield ranking, prerequisite-first budget blocks (`ScheduledRevisionItem`), deduplicated PYQ drill launcher |
| **Offline chapter downloads & reliable sync** | `src/lib/{offlineChapters,offlinePack,chunkRecovery,initialProofRecovery}.ts`, `src/hooks/useOfflineChapters.ts`, `src/components/OfflineIndicator.tsx`, `src/components/settings/OfflineChaptersCard.tsx`, `src/components/settings/AccountTab.tsx`, `src/hooks/{useLearningHistory,useProofProgress}.ts` | [Verified downloads and sync](#verified-downloads-and-sync) |
| **Concept & technique search** | `src/engine/conceptSearch.ts`, `src/components/AtlasDrawer.tsx`, `src/components/ch12/TriggersTab.tsx`, `scripts/curriculumAudit.ts` | Normalized Unicode/LaTeX symbol expansion, validated Olympiad technique taxonomy (`LTE`, `CRT`, `Vieta`), and relevance ranking |
| **Notes Drawer (Mastery, Bookmarks, Notes, Insights & Mistake Notebook)** | `src/components/NotesDrawer.tsx`, `src/components/ProgressNotesTab.tsx`, `src/components/StudyInsightsTab.tsx`, `src/engine/studyInsights.ts` | `#notesDrawer`, 14-day activity heatmap, auto-curated Mistake Notebook with guided drill launcher, 23-technique readiness radar, KaTeX Markdown study sheet export |
| **Local-first + Incognito + Firestore progress sync** | `src/hooks/useProofProgress.ts`, `src/lib/localStudyStore.ts`, `src/lib/studyStore.ts`, `src/lib/firestoreProgress.ts` | [Learner isolation](#learner-isolation), pending edits and confirmed Firestore snapshots |
| **Learning history, mastery & recommendations** | `src/engine/learningHistory.ts`, `src/engine/activeProofSession.ts`, `src/engine/mastery.ts`, `src/engine/learningPath.ts`, `src/lib/localLearningStore.ts`, `src/lib/firestoreLearningHistory.ts`, `src/hooks/useLearningHistory.ts`, `src/hooks/useActiveProofSession.ts` | Per-learner event log and archived summaries, mastery tiers, prerequisite readiness, study targets and lazy Firestore sync |
| **Google Auth, User Profile & Incognito mode** | `src/context/AuthContext.tsx`, `src/lib/firebaseAuth.ts`, `src/lib/firebase.ts`, `firestore.rules` | `AuthProvider`, `useAuth`, lazy Firestore init, `signInWithGoogle`, `enterIncognito`, `exitIncognito` |
| **Chapter 12 Exam Command Center & Mock Exam Hall** | `src/components/Chapter12CommandCenter.tsx`, `src/components/ch12/{FormulaSheetTab,TriggersTab,PyqExplorerTab,SprintPlannerTab,MockExamTab}.tsx`, `src/hooks/useMediaQuery.ts`, `src/engine/mockExam.ts`, `src/data/ch12_*.ts` | Formula sheets, trigger signals, 127 ISI/CMI PYQs (single-layout responsive `useMediaQuery` + `content-visibility: auto`), adaptive sprint planner, spoiler-locked timed ISI/CMI mock exam simulator with honest self-grading & weak-spot repair |
| **Math engine, visual models & deep-link routing** | `src/engine/mathUtils.ts`, `src/engine/math/{core,routing,numberTheory,bigMath}.ts`, `src/engine/math/models/ch01.ts`..`ch11.ts` | `parseHash`, `formatHash`, pure NT + BigInt primitives & per-chapter visual proof simulation models |
| **Live visual proof renderers (56 modules)** | `src/proofs/ch01/`..`ch11/`, `src/proofs/ch12.ts` | Lazy-loaded per chapter via `src/data/loadProof.ts` |
| **Per-chapter bridges & learning aids** | `src/data/bridges/ch01.ts`..`ch11.ts`, `src/data/aids/ch01.ts`..`ch11.ts` | Per-chapter lazy bundles (eliminates shared 150 KB cross-chapter chunks) |
| **Modular stylesheets & theme palettes** | `src/index.css`, `src/styles/{tokens,toolbar,dock,drawers,whiteboard,islands}.css` | Clean domain CSS partials imported in exact cascade order |
| **Express server, Brotli/Gzip compression & security headers** | `server.ts`, `server/middleware.ts` | Dev Vite middleware + production cached `br`/`gzip` static hosting + `/api/health` |
| **AI repo inspection, checks, prose voice, smoke & PWA verification** | `scripts/ai-inspect.mjs`, `scripts/curriculumAudit.ts`, `scripts/check-repo.mjs`, `scripts/proseVoiceCheck.ts`, `scripts/verify-pwa.mjs`, `src/proofs/renderSmoke.test.ts`, `tests/identityCompatibility.test.ts`, `vite.config.ts` | `npm run ai:inspect` (`--audit [--json]`), `npm run check` (`strict` tsc + hygiene + voice linter + ESLint + doc checks + all tests), baseline fixture `tests/fixtures/phase1-baseline.json`, headless 56-module canvas smoke suite, build-time compaction, `vite-plugin-pwa` |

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
│   ├── proseVoiceCheck.ts            # Editorial textbook prose-voice & notation linter (`npm run check:voice`)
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
│   │   └── TheoremLinkContext.tsx    # Inline theorem jump handler & hover/tap preview popover state
│   ├── hooks/
│   │   ├── useProofNavigation.ts     # Proof switching, deep links, history stack & idle neighbor prefetch
│   │   ├── usePlaybackController.ts  # Step playback, Algebraic RAF timer, Practice Mode & speed presets
│   │   ├── useFloatingIsland.ts      # Pointer drag, edge-snap rotation, long-press activate, right-click menu
│   │   ├── usePersonalization.ts     # Personalization state, CSS var syncing, island layout/style actions
│   │   ├── useSplitViewRatio.ts      # Persisted desktop Split View ratio (35%-65%, Incognito-safe)
│   │   ├── useMediaQuery.ts          # SSR-safe `useSyncExternalStore` breakpoint hook for single-layout Ch.12 views
│   │   ├── useProofProgress.ts       # Local-first, Incognito & Firestore progress/note hydration + merge
│   │   ├── useLearningHistory.ts     # Append-only learning history hydration, Incognito isolation & cloud sync
│   │   ├── useActiveProofSession.ts  # Visibility-aware dwell timer, bfcache handling, Practice & quick-check capture
│   │   ├── useGuidedSession.ts       # Confirmed-navigation multi-item guided session runner & queue orchestrator
│   │   ├── useOfflineChapters.ts     # Verified chapter download state, worker handshake & cross-tab sync
│   │   ├── useWorkspaceShortcuts.ts  # Global keyboard shortcuts (`Ctrl+K`, `?`, etc.) + Alt+Scroll zoom listener
│   │   ├── useWorkspaceOverlays.ts   # Drawers, modal tabs, search filters, smart resize collapse & transient toasts
│   │   ├── useCanvasViewportGestures.ts # Middle-mouse pan, pinch zoom, handle drags & nearest-circle region hit-tests
│   │   ├── useScribbleInk.ts         # Per-proof pen/highlighter strokes, smoothing, resize rescale & ink persistence
│   │   └── usePWAInstall.ts          # beforeinstallprompt listener & install trigger
│   ├── components/
│   │   ├── ch12/                     # Chapter 12 tabs: FormulaSheetTab, TriggersTab, PyqExplorerTab, SprintPlannerTab, MockExamTab
│   │   ├── settings/                 # SettingsModal tabs & cards: AppearanceTab, BoardTab, ReadingTab, AccountTab, OfflineChaptersCard
│   │   ├── toolbar/                  # MobileToolbarSheets extracted from TopToolbar
│   │   ├── WorkspaceOverlays.tsx     # Lazy drawers/modals shell, IslandStylePopover, snap ghost, OfflineIndicator & toast
│   │   ├── ChunkBoundary.tsx         # Retryable error boundary isolating lazy accessory chunks & reader panels
│   │   ├── LoadingSkeleton.tsx       # Theme-aware cold-load (`page`) & Suspense (`pane`) proof skeletons
│   │   ├── CommandPaletteModal.tsx   # Lazy `Ctrl/Cmd+K` fuzzy search across 550 items, chapters, recents & actions
│   │   ├── KeyboardShortcutsModal.tsx # Lazy `?` grouped workspace keyboard reference sheet
│   │   ├── LiveModeToggle.tsx        # Floating Visual/Algebraic/Split toggle + dependency map popover
│   │   ├── SplitViewDivider.tsx      # Draggable & keyboard-accessible desktop Split View divider (35%-65%)
│   │   ├── ProofOutlineRail.tsx      # Subtle right-margin `On this proof` section/step outline rail & progress meter
│   │   ├── TheoremPreviewPopover.tsx # Hover/tap theorem statement + Core Idea preview card with jump action
│   │   ├── LazyMath.tsx              # Browser-only lazy KaTeX + CSS wrapper for StoryDock chips & ReadingTab
│   │   ├── MathText.tsx              # Pure cached KaTeX inline/block renderer (Node-test safe)
│   │   ├── StructuredMathText.tsx    # Multi-paragraph (`\n\n`), multi-part list & MCQ statement renderer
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
│   │   ├── canvasUi.ts               # Shared `drawPillBar`, wheel, grid, plot axis, number-line & `findHitRegion` primitives
│   │   ├── roughEngine.ts            # Deterministic `mulberry32` zero-allocation hand-drawn canvas primitives
│   │   ├── statementLayout.ts        # Multi-paragraph (`\n\n`), sub-part (a)/(b)/(c) & MCQ statement parser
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

1. **Zero-Waterfall Initial Load & Skeletons**: `src/main.tsx` calls `preloadInitialProof()` before React mounts, kicking off the active chapter chunk + optional live canvas renderer + per-chapter learning aids in parallel with React boot while `LoadingSkeleton` renders a theme-matched cold-load shell (and Suspense fallback for lazy Algebraic / Chapter 12 panes). Visual-mode initial loads stay completely KaTeX-free (`TheoremPreviewPopover` is lazy-loaded inside `TheoremLinkContext.tsx`, verified by `scripts/verify-pwa.mjs`).
2. **Instant Navigation & Prefetching**: `useProofNavigation` prefetches neighboring items during browser idle time (`requestIdleCallback`), `AtlasDrawer` prefetches on item hover/focus, and `CommandPaletteModal` (`Ctrl/Cmd+K`) provides instant client-side fuzzy jumps over the in-memory `ALL_PROOF_ITEMS` catalog without waiting for `atlasSearch`.
3. **Dual Views, Resizable Split View & Editorial Reading UX**:
   - Every item with a matching renderer in `src/proofs/chXX.ts` (`isLiveItem`) supports **Visual**, **Algebraic**, and **Split** modes (`A` key). Items without a canvas renderer open directly in **Algebraic** mode (or **Chapter 12 Command Center** for reference dashboards).
   - Desktop Split View (`>= 980px`) mounts `SplitViewDivider`, letting readers drag or arrow-key the canvas width between `35%` and `65%` (`nt-split-ratio-v1`, double-click resets to `52%`), while hovering any tagged algebraic step card spotlights the matching region on the live canvas via `hoverTag`.
   - `AlgebraicWhiteboard` renders proofs in an editorial `780px` reading measure using `Inter` by default (`Caveat` headings, `Shantell Sans` canvases), splits `\n\n` multi-paragraph prose via `StructuredMathText`, renders `.math-scroll-box` overflow fades on wide equations, connects steps along a timeline spine, exposes a subtle right-margin `ProofOutlineRail` (`>= 1280px`), and opens `TheoremPreviewPopover` on hover (desktop) or first tap (touch) over inline theorem links.
4. **Focused Chrome & Whiteboard Interaction**:
   - In reading-only algebraic views, `TopToolbar` collapses drawing controls behind an on-demand **Annotate** pill and `StoryDock` condenses into a compact single-row footer; desktop users can collapse the dock to a corner pill, and mobile collapsed docks preserve direct Previous/Next proof controls.
   - `WhiteboardCanvas` renders `#geometryCanvas` (live proof) underneath `#scribbleCanvas` (user ink).
   - Middle-mouse drag pans `#geometryCanvas` in Visual/Split mode, or drag-scrolls `.algebraic-viewport` in Algebraic mode.
   - `Alt + Scroll` (or `Ctrl/Cmd + - / + / 0`) adjusts workspace zoom (`--content-zoom` CSS variable); clicking the `%` badge in `ZoomIsland` resets both zoom (`100%`) and pan (`{x: 0, y: 0}`).
5. **Notes and history** stay available while a profile loads or the device is offline. The application loads Firestore dynamically for signed-in users.

### Client storage & persistence keys

| `localStorage` Key | Owner / Scope | Module | Incognito Behavior |
| :--- | :--- | :--- | :--- |
| `nt-personalization-v1` | Device preference (themes, fonts, scales, island positions) | `src/engine/personalization.ts` | In-memory copy only; never writes to storage |
| `nt-split-ratio-v1` | Device preference (Split View ratio `0.35..0.65`) | `src/hooks/useSplitViewRatio.ts` | In-memory copy only; skips reads and writes |
| `art-of-nt:zoom` | Device preference (zoom scale `0.6..1.5`) | `src/engine/zoomControl.ts` | In-memory copy only; never writes to storage |
| `nt_has_auth_session_v1` | Auth startup hint (`'1'` when a Firebase session existed) | `src/context/AuthContext.tsx` | Read-only check; Incognito suppresses cloud restore |
| `aont:local-progress:v1` / `aont:local-progress:uid:v1:<uid>` | Guest / per-UID progress, bookmarks & notes (+ `aont:local-progress:guest-imports:v1` claim ledger) | `src/lib/localStudyStore.ts` | In-memory only; discarded on Incognito exit |
| `aont:learning-history:v2:guest` / `aont:learning-history:v2:uid:<uid>` | Guest / per-UID learning events (max 1,500) & rollups (migrates legacy `aont:learning-history:v1`) | `src/lib/localLearningStore.ts` | In-memory only; discarded on Incognito exit |
| `aont:proof-ink:v1` / `aont:proof-ink:v1:uid:<uid>` | Guest / per-UID whiteboard scribble strokes (LRU cap: 40 proofs) | `src/hooks/useScribbleInk.ts`, `src/lib/localStudyStore.ts` | In-memory only; never persisted |
| `aont:offline-chapters:v1` | Installed offline chapter manifest metadata (+ `aont:offline-chapters-changed` cross-tab ping) | `src/lib/offlineChapters.ts` | Device-wide PWA cache metadata |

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

## 4. Performance Architecture & Known Bottlenecks

This section documents what is already optimized in the runtime/build pipeline alongside measured bottlenecks discovered by auditing `dist/` artifacts and React/Canvas/KaTeX hot paths.

### 4.1 What Is Already Optimized

- **Pre-mount initial proof preload**: `src/main.tsx` starts `preloadInitialProof()` before `createRoot().render(...)`, overlapping the first chapter/renderer/aids network fetch with React hydration.
- **Strict lazy KaTeX & theorem-preview boundary**: `src/context/TheoremLinkContext.tsx` lazy-loads `src/components/TheoremPreviewPopover.tsx` behind `<Suspense fallback={null}>`, keeping `vendor-katex-*.js` (`259.03 kB`) and `vendor-katex-*.css` completely out of `dist/index.html` on Visual-mode first paint (guarded by `scripts/verify-pwa.mjs`).
- **Modern `.woff2`-only KaTeX fonts & lean PWA precache**: `stripLegacyKatexFonts()` in `scripts/offlinePackBuild.ts` (wired in `vite.config.ts`) removes legacy `.woff` and `.ttf` fallbacks from `katex.min.css` before asset emission, cutting emitted KaTeX fonts from 59 files (`1,047.8 kB`) to 19 `.woff2` files (`250.2 kB`) and trimming the offline shared pack by `~800 kB`. `public/favicon.ico` is a compact multi-size 16/32/48px ICO (`5.28 kB`), keeping the Workbox precache at `92.05 KiB` (guarded by `scripts/verify-pwa.mjs`).
- **Single-layout responsive Chapter 12 tables**: `src/components/ch12/{FormulaSheetTab,PyqExplorerTab,TriggersTab}.tsx` gate desktop tables vs. mobile cards through `src/hooks/useMediaQuery.ts` (avoiding 2x duplicate `<MathText>` DOM trees) and apply CSS `content-visibility: auto` (`.ch12-cv-card` / `.ch12-cv-row`) to skip off-screen card layout/paint (verified in `tests/proofMap.test.ts`).
- **Idle & hover prefetching**: `useProofNavigation` prefetches adjacent proofs via `requestIdleCallback`, and `AtlasDrawer` prefetches on hover/focus (`src/data/loadProof.ts` `prefetchProof`).
- **On-demand 2D Canvas RAF loop**: `WhiteboardCanvas` halts `requestAnimationFrame` at 0% CPU when idle or in Algebraic mode, and only repaints on pointer moves for the 4 modules declaring `usesPointerHover: true` (`frobenius-lanes`, `carrom-billiard`, `lucas-sierpinski`, `nt-roadmap-dag`). Canvas DPR is capped at `2`.
- **Compositor-only playback progress**: `StoryDock` updates the playhead progress bar imperatively via `progressBarRef.current.style.transform = scaleX(...)` with zero React re-renders per frame.
- **Build-time catalog compaction**: `scripts/compactCatalogModules.ts` packs `src/data/atlasEntries.ts`, `src/data/atlasSearch.ts`, and `src/data/pyqMeta.ts` into positional tuples at Vite build time.
- **Lazy Firebase SDK split**: `vendor-firebase-firestore` (`505.69 kB` raw / `152.70 kB` gzip) and `vendor-firebase-core` (`135.19 kB` raw / `38.19 kB` gzip) stay completely out of the eager boot payload; `AuthContext.tsx` only imports Firebase Auth when a prior session hint exists or the user signs in, and Firestore loads only after sign-in.
- **Compiled single-pass engines**: `src/engine/theoremLinks.ts` compiles all named theorem patterns into one combined regex + O(1) lookup table, `src/engine/proofGraph.ts` uses dense integer arrays with `Uint32Array` visit stamps, and `AtlasDrawer` / Chapter 12 search inputs wrap filtering in `useDeferredValue`.
- **Lazy overlay & route splitting**: `AlgebraicWhiteboard`, `Chapter12CommandCenter`, `AtlasDrawer`, `NotesDrawer`, `StudyInsightsTab`, `SettingsModal`, `CommandPaletteModal`, `KeyboardShortcutsModal`, and `TheoremPreviewPopover` are code-split via `lazy()` / `createRetryableLazy()`.

### 4.2 Measured Production Bundle & Asset Snapshot

Measured from the production `vite build` output (`dist/`):

| Artifact / Group | Raw Size | Gzip Size | Load Timing / Notes |
| :--- | ---: | ---: | :--- |
| **Total `dist/assets/` (113 files)** | **5,098.8 kB** | **1,714.0 kB** | 92 JS (`4,712.2 kB`), 2 CSS (`136.4 kB`), 19 `.woff2` KaTeX fonts (`250.2 kB`) |
| **Eager `index.html` boot (16 assets)** | **753.38 kB** | **212.56 kB** | KaTeX-free Visual-mode entry + `modulepreload` + eager CSS |
| `index-*.js` (app shell + hooks + chrome) | 268.49 kB | 78.08 kB | Eager |
| `vendor-react-*.js` | 213.10 kB | 65.83 kB | Eager |
| `index-*.css` | 109.80 kB | 18.42 kB | Eager |
| `atlasEntries-*.js` | 76.43 kB | 20.42 kB | Eager (550-item compact catalog metadata) |
| `vendor-katex-*.js` + `vendor-katex-*.css` | 285.6 kB | 85.0 kB | Lazy (Algebraic / Split / Ch.12 / Preview / LazyMath only) |
| `vendor-firebase-firestore-*.js` | 505.69 kB | 152.70 kB | Lazy (signed-in users only) |
| `vendor-firebase-core-*.js` | 135.19 kB | 38.19 kB | Lazy (session restore / sign-in only) |
| Per-chapter data chunks (`ch01`..`ch11`) | 121.70-224.01 kB | 37.00-69.30 kB | Lazy per chapter (`ch11` largest at `224.01 kB` raw / `69.30 kB` gz) |
| `atlasSearch-*.js` | 174.87 kB | 58.70 kB | Lazy (fetched when Atlas opens) |
| `Chapter12CommandCenter-*.js` | 130.48 kB | 34.41 kB | Lazy (Ch.12 dashboard) |
| `public/favicon.ico` (Workbox precache: `92.05 KiB`) | 5.28 kB | - | Multi-size 16/32/48px ICO (`public/favicon.svg` is `0.7 kB`) |
| Offline pack `shared` manifest (66 files) | 2,219.4 kB | - | `.woff2`-only KaTeX fonts (`250.2 kB`), shell, Ch.1 launch & lazy readers |

### 4.3 Known Bottlenecks & Optimization Backlog

#### Medium Priority

1. **Root `WhiteboardApp` Re-Renders on `hoverTag` Changes**
   - **Location**: `src/App.tsx`, `src/components/AlgebraicWhiteboard.tsx`, `src/components/StoryDock.tsx`, `src/components/WorkspaceOverlays.tsx`
   - **Root cause**: `hoverTag` state lives at the top of `WhiteboardApp`. Hovering over step cards in Split View or formula chips in `StoryDock` re-renders `WhiteboardApp` and reconciles `TopToolbar`, `ZoomIsland`, `SliderIsland`, and `WorkspaceOverlays` (which receives unmemoized inline closures such as `onCloseNotes={() => setNotesOpen(false)}` and `onSelectAtlasItem={(item) => ...}`).
   - **Fix**: Move `hoverTag` into a lightweight pub/sub store or ref-backed subscription consumed only by `WhiteboardCanvas`, `AlgebraicWhiteboard`, and `StoryDock`, and memoize `WorkspaceOverlays` callbacks in `App.tsx`.

2. **Repeated 550-Item `buildMasteryIndex()` Computation Across Sibling Views**
   - **Location**: `src/components/AlgebraicWhiteboard.tsx`, `src/components/AtlasDrawer.tsx`, `src/components/Chapter12CommandCenter.tsx`, `src/components/ProofDependencyGraph.tsx`, `src/components/ProgressNotesTab.tsx`, `src/engine/studyInsights.ts`, `src/hooks/useGuidedSession.ts`
   - **Root cause**: Each mounted consumer independently runs `buildMasteryIndex(ALL_PROOF_ITEMS, learningSummaries, progressMap)` over all 550 catalog items whenever `learningSummaries` or `progressMap` changes (e.g., logging a study visit, confidence rating, or bookmark).
   - **Fix**: Compute `masteryById` once in a memoized hook in `WhiteboardApp` (keyed by `learningSummaries` and `progressMap`) and pass the shared `ReadonlyMap` down to consumers.

3. **Per-Scroll-Frame Layout Reads & Width Animation in `OutlineRailSync` / `ProofOutlineRail`**
   - **Location**: `src/components/AlgebraicWhiteboard.tsx` (`OutlineRailSync`), `src/components/ProofOutlineRail.tsx`
   - **Root cause**: Inside each scroll animation frame, `syncFromScroll` calls `window.getComputedStyle(el).scrollPaddingTop` and `node.getBoundingClientRect()` on every section and step card, then triggers a React state update that animates `ProofOutlineRail`'s progress bar via `style={{ width: ... }}` (layout-invalidating instead of compositor-only).
   - **Fix**: Cache `scrollPaddingTop` on mount/resize, switch active-section tracking to an `IntersectionObserver` (or cached `offsetTop` boundaries updated on `ResizeObserver`), and animate the rail progress fill with GPU `transform: scaleX(...)` via a ref.

4. **Full-Array Scribble Canvas Redraw on Every `pointermove`**
   - **Location**: `src/hooks/useScribbleInk.ts` (`redrawScribbles`, `handleScribbleMove`)
   - **Root cause**: Every pointer move while drawing/highlighting clears the full 2x-DPR `#scribbleCanvas` and re-strokes every committed stroke plus the entire active stroke from point 0. On long sessions (up to `MAX_STROKES_PER_PROOF = 80`, `MAX_POINTS_PER_STROKE = 400`), pointer latency scales linearly with total accumulated points.
   - **Fix**: Keep committed strokes cached on `#scribbleCanvas` (or an offscreen backing canvas) and incrementally draw only the newest quadratic segment during `handleScribbleMove`, reserving full redraws for undo, clear, pan, theme, or resize events.

5. **Monolithic Per-Chapter Data & Search Chunks**
   - **Location**: `src/data/ch01.ts`..`ch11.ts`, `src/data/atlasSearch.ts`, `src/data/loadProof.ts`
   - **Root cause**: Each chapter barrel combines `theory`, `examples`, and `problems` into a single dynamic chunk (`122-224 kB` raw; `ch11` = `224.01 kB` / `69.30 kB` gz), so opening one theorem downloads all ~50 items in that chapter. Similarly, opening `AtlasDrawer` fetches the entire `174.87 kB` (`58.70 kB` gz) `atlasSearch` corpus before full-text queries run.
   - **Fix**: Route `loadChapterMap` to per-section chunks (`theory` vs `examples` vs `problems`) keyed by item `kind`, and consider splitting `atlasSearch` by chapter or loading it only when the user actually types into the Atlas search box.

#### Low Priority / Hygiene

6. **Synchronous Whole-Store `localStorage` Serialization on Event/Stroke Writes**
   - **Location**: `src/lib/localLearningStore.ts`, `src/lib/localStudyStore.ts`
   - **Root cause**: Appending a single learning event (envelope up to 1,500 events) or finishing a scribble stroke (up to 40 proofs x 80 strokes) synchronously calls `JSON.stringify` + `localStorage.setItem` on the main thread for the entire JSON blob.
   - **Fix**: Debounce/coalesce non-critical ink/time flushes with `requestIdleCallback` + `pagehide` flush, or migrate large ink/event logs to IndexedDB if payload sizes grow.

7. **FIFO Instead of True LRU Eviction in KaTeX & Preview Caches**
   - **Location**: `src/components/MathText.tsx` (`SEGMENTS_CACHE`, `KATEX_HTML_CACHE`), `src/components/TheoremPreviewPopover.tsx` (`RESOLVED_PREVIEW_CACHE`)
   - **Root cause**: Cache hits return without re-inserting the key, so eviction (`Map.keys().next().value`) is FIFO rather than LRU and can evict hot symbols (`p`, `n`, `\gcd(a,b)`) after long multi-chapter sessions.
   - **Fix**: Promote keys on cache hit (`cache.delete(key); cache.set(key, val)`) for O(1) true LRU eviction.

8. **Simultaneous `backdrop-filter` Layers & Unused `dependencies` in `package.json`**
   - **Location**: `src/styles/*.css`, `src/components/*.tsx`, `package.json`
   - **Root cause**: Up to 20 CSS/component rules apply `backdrop-filter: blur(...)` across floating islands and overlays over an active 2D canvas, increasing mobile GPU compositing bandwidth during drag/split interactions. Separately, `package.json` lists `motion` and `@google/genai` under `dependencies` with zero imports across `src/` and `server/`, plus dev/test tooling (`firebase-tools`, `eslint`, `@firebase/rules-unit-testing`) under `dependencies` instead of `devDependencies` (tree-shaken out of client `dist/`, but slows `npm ci` and bloats `node_modules`).
   - **Fix**: Restrict blur to active drawers/modals (or use opaque frosted surfaces on small mobile viewports / while dragging), and prune or move unused/dev packages in `package.json`.

---

## 5. Verification Commands

Run these after modifying code:

```bash
npm run ai:inspect -- --audit                              # Read-only identity, strict target & relationship audit (add --json)
npm run ai:inspect -- --files                              # Complete module & line-count architecture map
npm run ai:inspect -- --show <query>                       # Full item inspection + exact file:start-end line ranges
npm run ai:compare                                         # Compare all relationships and recommendations with the release
npm run test:fast                                          # Unit tests excluding the full syllabus sweep
npm run test:reliability                                   # Phase 8.5 isolation, sync, study-time, navigation & canvas regressions
npm run check:voice                                        # Editorial prose-voice & notation audit across Ch.1-12
npm run lint:rules                                         # ESLint security rules check on firestore.rules
npm run check                                              # Strict unused-code tsc + hygiene + ESLint + doc checks + voice linter + all tests
npm run test:emulator                                      # Firestore progress & learning-events emulator tests (requires Java 21)
npm run build                                              # Production Vite + PWA bundle
npm run verify:pwa -- /                                    # Verify manifest, icons & offline pack hashes
```
