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
| **Interactive HTML5 Canvas (geometry + scribble ink + pan/zoom)** | `src/components/WhiteboardCanvas.tsx`, `src/hooks/useScribbleInk.ts`, `src/hooks/useCanvasViewportGestures.ts`, `src/engine/roughEngine.ts`, `src/engine/canvasUi.ts`, `src/engine/touchGestures.ts` | `#geometryCanvas`, `#scribbleCanvas`, on-demand RAF, declarative `usesPointerHover`, `drawPillBar`, center-aware `hitTestRegion`, `roughEngine` |
| **Formal Algebraic Proof Whiteboard & Practice Mode** | `src/components/AlgebraicWhiteboard.tsx`, `src/components/MathText.tsx`, `src/components/StatementDiagram.tsx` | `AlgebraicWhiteboard`, spoiler-free Practice Mode, Key Idea, worked examples, 10-second checks, cached KaTeX |
| **Inline theorem auto-linking** | `src/engine/theoremLinks.ts`, `src/context/TheoremLinkContext.tsx` | Single-pass alternation regex `tokenizeTheoremLinks` + O(1) lookup table |
| **Dependency Map (Depends On / Used By mini-graph)** | `src/components/ProofDependencyGraph.tsx`, `src/components/proofNeighborhoodDisplay.ts`, `src/engine/proofGraph.ts`, `src/data/pyqMeta.ts` | `ProofDependencyGraph`, discovery relation display helpers, dense integer-indexed `buildProofGraph`, cached neighborhoods |
| **Curriculum validation and release comparison** | `scripts/curriculumValidation.ts`, `scripts/relationMigrationCompare.ts`, `tests/relationMigration.test.ts` | `auditTypedRelationGraph`, `npm run ai:compare`, [identity and authoring rules](#curriculum-identity-and-relationships) |
| **Workspace overlays, drawers, settings & toast chrome** | `src/components/WorkspaceOverlays.tsx`, `src/hooks/useWorkspaceOverlays.ts` | Lazy `NotesDrawer`, `AtlasDrawer`, `SettingsModal`, `IslandStylePopover`, snap preview & copy toast |
| **12-Chapter Atlas Drawer & full-text search** | `src/components/AtlasDrawer.tsx`, `src/data/contentIdentity.ts`, `src/data/catalogIndex.ts`, `src/data/atlasEntries.ts`, `src/data/atlasSearch.ts` | `AtlasDrawer`, centralized `ContentId` exact/legacy lookup, drawer-open/focus index prewarm, positional packed `atlasSearch`, cached `filterProofItems`, hover prefetch |
| **Notes Drawer (Mastery status, Bookmarks, Personal Notes)** | `src/components/NotesDrawer.tsx`, `src/components/ProgressNotesTab.tsx` | `#notesDrawer`, local-first + Firestore synced study notes |
| **Local-first + Incognito + Firestore progress sync** | `src/hooks/useProofProgress.ts`, `src/lib/localStudyStore.ts`, `src/lib/studyStore.ts`, `src/lib/firestoreProgress.ts` | `useProofProgress`, `computeProgressMergePlan`, paginated transactional Firestore writes |
| **Google Auth, User Profile & Incognito mode** | `src/context/AuthContext.tsx`, `src/lib/firebaseAuth.ts`, `src/lib/firebase.ts`, `firestore.rules` | `AuthProvider`, `useAuth`, lazy Firestore init, `signInWithGoogle`, `enterIncognito`, `exitIncognito` |
| **Chapter 12 Exam Command Center** | `src/components/Chapter12CommandCenter.tsx`, `src/components/ch12/{FormulaSheetTab,TriggersTab,PyqExplorerTab,SprintPlannerTab}.tsx`, `src/data/ch12_*.ts` | Formula sheets, trigger signals, 127 ISI/CMI PYQs, 4-week sprint planner |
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
│   │   ├── useWorkspaceShortcuts.ts  # Global keyboard shortcuts + Alt+Scroll zoom listener
│   │   ├── useWorkspaceOverlays.ts   # Drawers, modal tabs, search filters, resize collapse & transient toasts
│   │   ├── useCanvasViewportGestures.ts # Middle-mouse pan, pinch zoom, handle drags & circle/rect region hit-tests
│   │   ├── useScribbleInk.ts         # Per-proof pen/highlighter strokes, smoothing, resize rescale & ink persistence
│   │   └── usePWAInstall.ts          # beforeinstallprompt listener & install trigger
│   ├── components/
│   │   ├── ch12/                     # Chapter 12 tabs: FormulaSheetTab, TriggersTab, PyqExplorerTab, SprintPlannerTab
│   │   ├── settings/                 # SettingsModal tabs: AppearanceTab, BoardTab, ReadingTab, AccountTab
│   │   ├── toolbar/                  # MobileToolbarSheets extracted from TopToolbar
│   │   ├── WorkspaceOverlays.tsx     # Lazy drawers/modals shell, IslandStylePopover, snap ghost, OfflineIndicator & toast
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
│   │   ├── NotesDrawer.tsx           # Right-side drawer hosting ProgressNotesTab
│   │   ├── ProgressNotesTab.tsx      # Mastery toggles, bookmarks & personal KaTeX note editor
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
│   │   ├── canvasUi.ts               # Shared `drawPillBar` UI helper & `hitTestRegion` (rect + circle)
│   │   ├── roughEngine.ts            # Deterministic `mulberry32` zero-allocation hand-drawn canvas primitives
│   │   ├── theoremLinks.ts           # Single-pass regex tokenizer + O(1) lookup table for theorem references
│   │   ├── proofGraph.ts             # Explicit proof relationships, cached neighborhoods and exam routes
│   │   │                             # `buildProofGraph`, `getProofNeighborhood`, `auditTypedRelationGraph`
│   │   ├── learningPath.ts           # Chapter learning-stage grouper and next-step recommender
│   │   ├── personalization.ts        # Personalization schema, defaults, clamping & localStorage persistence
│   │   ├── navHistory.ts             # Back/Forward/Trail visited-tab stack
│   │   ├── zoomControl.ts            # Zoom bounds, stepping & persistence
│   │   └── touchGestures.ts          # Two-finger pinch-zoom gesture tracker
│   ├── lib/
│   │   ├── chunkRecovery.ts          # Stale SW/HTML cache recovery & bounded auto-reload for lazy chunk updates
│   │   ├── firebaseAuth.ts           # Lightweight Firebase App + Auth initializer (no Firestore in guest bundle)
│   │   ├── firebase.ts               # Lazy Firestore initializer (loaded only when signed in)
│   │   ├── localStudyStore.ts        # Local-first progress/notes persistence & local<->cloud merge planner
│   │   ├── studyStore.ts             # Owner-scoped Firestore progress read/write API
│   │   ├── firestoreProgress.ts      # Paginated Firestore queries & transactional upserts
│   │   └── studyValidation.ts        # Safe document keys & input sanitizers
│   └── types/
│       └── proof.ts                  # ProofModule, ProofRenderContext, ToolMode, InkColor, ThemeMode
├── tests/
│   ├── fixtures/phase1-baseline.json # Deterministic release compatibility fixture (kept outside src/ bundle)
│   ├── fixtures/phase1-practice.json # Frozen release practice suggestions indexed by content ID
│   ├── fixtures/phase1-relations.ts  # Reviewed replacements, reasons and expected practice changes
│   ├── identityCompatibility.test.ts # Baseline identity, strict target, storage & negative audit regression tests
│   ├── curriculumSchema.test.ts      # Schema contract, typed relation, renderer & real Vite packed parity tests
│   ├── relationMigration.test.ts     # Public graph, order independence, exam routes and practice regression tests
│   ├── proofMap.test.ts              # Discovery-only map, Euclid exam route & Practice Mode spoiler-gate tests
│   └── firestore-progress.emulator.test.ts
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
5. **Notes & Persistence**: `useProofProgress` saves immediately to `localStorage` for guests, isolates data strictly in memory during Incognito, and dynamically loads Firestore (`src/lib/firebase.ts`) to merge/sync owner-scoped documents when signed in via Google Auth.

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
npm run lint:rules                                         # ESLint security rules check on firestore.rules
npm run check                                              # Strict unused-code tsc + hygiene + ESLint + doc checks + all tests
npm run build                                              # Production Vite + PWA bundle
```
