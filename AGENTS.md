# AGENTS.md

Concise operating manual for AI coding agents working on **The Art of Number Theory** (React 19 + Vite 8 + TypeScript + HTML5 Canvas + KaTeX + Express + Firebase).

For the full feature-to-file index and data flow, also see [`ARCHITECTURE.md`](./ARCHITECTURE.md).

---

## 1. Fast Commands (Use These First)

```bash
# Find exact file + line number for any theorem, problem, bridge, learning aid, or live proof
npm run ai:inspect -- --summary
npm run ai:inspect -- --files
npm run ai:inspect -- carrom
npm run ai:inspect -- thm-9.15
npm run ai:inspect -- ch1/l2.4

# Ultra-fast unit tests (<500ms: math, routing, graph, personalization, server, rules)
npm run test:fast

# Full verification gate (strict unused-code tsc + prose hygiene + all unit/KaTeX tests)
npm run check

# Production bundle (Vite + PWA + build-time compact atlas & pyqMeta transforms)
npm run build
```

Prefer `npm run ai:inspect -- <query>` or `npm run ai:inspect -- --files` before running broad `grep` scans across `src/`.

---

## 2. Hard Invariants (Never Break These)

1. **Zero em-dashes and clean math prose**: Never write the Unicode em-dash character (`\u2014`) or banned promotional buzzwords (`effortless`, `effortlessly`, `superpower`, `crush`, `devastating`, `seamless`, `seamlessly`) in `src/`, `index.html`, `README.md`, `ARCHITECTURE.md`, or `AGENTS.md`. Use commas, colons, parentheses, or short sentences instead.
2. **Strict KaTeX & step depth**: Every `ProofItemData` field (`statement`, `keyIdea`, `whyItWorks`, `takeaway`, `pitfall`, `steps[].note`, `steps[].math[]`) must parse cleanly with `katex.renderToString(..., { throwOnError: true })` and contain zero stray unescaped `$`. For Chapters 1 to 11, every step `note` must be at least **75 characters** and explain *why* the move works ("simplicity of genius"). Step `label` strings must be plain Unicode text (no `$` or raw LaTeX backslashes).
3. **Lazy KaTeX boundary (no CSS in `MathText.tsx`)**: `src/data/syllabus.test.ts` imports `MathText.tsx` directly under Node/tsx, and Visual-mode initial loads intentionally avoid bundling KaTeX. Never put `import 'katex/dist/katex.min.css'` inside `MathText.tsx` or `main.tsx`; keep KaTeX CSS inside browser-only lazy shells (`LazyMath.tsx`, `AlgebraicWhiteboard.tsx`, `Chapter12CommandCenter.tsx`, `NotesDrawer.tsx`).
4. **Deterministic zero-allocation canvas strokes**: Every hand-drawn shape in `src/proofs/` must draw through `src/engine/roughEngine.ts` seeded with `mulberry32`, so redraws never jitter and stay allocation-free in hot draw paths.
5. **On-demand canvas rendering**: `WhiteboardCanvas` only runs `requestAnimationFrame` while playing, actively dragging, or hovering a proof listed in `POINTER_HOVER_PROOFS` (`src/components/WhiteboardCanvas.tsx`). If you add hover highlights to a new live proof, register its `liveModuleId` in `POINTER_HOVER_PROOFS`.
6. **GPU-only hot-path animations**: Progress bar ticks in `StoryDock` use CSS `transform: scaleX(...)` via `progressBarRef` rather than React state updates per frame.
7. **Lazy Firebase SDK split**: Keep `src/lib/firebaseAuth.ts` (Auth only, eager-safe) separate from `src/lib/firebase.ts` (Firestore, dynamically imported only after sign-in) so guest first-paint bundles stay small.
8. **Keep floating island ID `'studio'`**: Do not rename `'studio'` in `src/engine/personalization.ts` (`#studioIsland`), or existing users' saved `localStorage` island coordinates will reset.
9. **Security & metadata**: Never weaken `firestore.rules`, never hardcode secrets, never rename `metadata.json`, and run `npm run check` before finishing.

---

## 3. Focused Module Map

### Workspace Shell & Hooks (`src/App.tsx`, `src/hooks/`)
- `src/App.tsx`: Thin workspace orchestrator composing hooks and top-level chrome
- `src/hooks/useProofNavigation.ts`: Deep-link routing, history stack, chapter stepping, and idle neighbor prefetching
- `src/hooks/usePlaybackController.ts`: Step playback, Algebraic RAF timer, Practice Mode, and speed presets
- `src/hooks/usePersonalization.ts`, `useFloatingIsland.ts`, `useProofProgress.ts`, `useWorkspaceShortcuts.ts`, `usePWAInstall.ts`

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
- `src/engine/math/numberTheory.ts`: pure primitives (`gcd`, `lcm`, `mod`, `modInverse`, `extendedGcd`, `vp`, `mobius`, `eulerPhi`, `carmichaelLambda`, `jacobiSymbol`, `computeContinuedFractionSqrt`, etc.)
- `src/engine/math/visualModelsCh1to6.ts` & `visualModelsCh7to11.ts`: simulation models for live canvases
- `src/engine/theoremLinks.ts`: Single-pass compiled regex tokenizer + O(1) lookup map for inline theorem links
- `src/engine/proofGraph.ts`: Dense integer-indexed dependency graph with cached neighborhoods (reads slim `pyqMeta`)

### Curriculum Data (`src/data/`)
- `src/data/types.ts`: `ProofItemData`, `ProofSummary`, `AlgebraicStep`, `LiveViewMode`
- `src/data/bridges/ch01.ts` .. `ch11.ts` (barrel `src/data/bridges.ts`): Per-chapter Foundation Bridges
- `src/data/aids/ch01.ts` .. `ch11.ts` (barrel `src/data/learningAids.ts`): Per-chapter worked examples and 10-second checks
- `src/data/chXX_{theory,examples,problems}.ts` + barrel `src/data/chXX.ts`
- `src/data/ch12_{formulas,triggers,pyqs,sprint}.ts` + barrel `src/data/ch12.ts`
- `src/data/catalogIndex.ts`, `atlasEntries.ts`, `atlasSearch.ts`, `pyqMeta.ts` (compact build-time packed), `loadProof.ts` (supports `preloadInitialProof` & `prefetchProof`)

### UI Components (`src/components/`)
- `src/components/TopToolbar.tsx` + `src/components/toolbar/MobileToolbarSheets.tsx`
- `src/components/LiveModeToggle.tsx`: Floating Visual / Algebraic / Split switcher + dependency map popover
- `src/components/LazyMath.tsx` + `src/components/MathText.tsx`: Lazy KaTeX loader + cached renderer
- `src/components/Chapter12CommandCenter.tsx` + `src/components/ch12/{FormulaSheetTab,TriggersTab,PyqExplorerTab,SprintPlannerTab}.tsx`
- `src/components/SettingsModal.tsx` + `src/components/settings/{AppearanceTab,BoardTab,ReadingTab,AccountTab}.tsx`
- `src/components/WhiteboardCanvas.tsx`, `AlgebraicWhiteboard.tsx`, `StoryDock.tsx`, `AtlasDrawer.tsx`, `NotesDrawer.tsx`, `ProofDependencyGraph.tsx`

---

## 4. Common Task Recipes

### Edit an existing theorem, bridge, learning aid, or problem
1. Run `npm run ai:inspect -- <id-or-keyword>` to get the exact `data:`, `aid:`, and `renderer:` file and line numbers.
2. Edit only that item. Keep step notes `>= 75` chars, KaTeX valid, and free of em-dashes.
3. Run `npm run check`.

### Add or upgrade a Live Visual Proof
1. Put pure math computation helpers in `src/engine/math/visualModelsCh1to6.ts` or `visualModelsCh7to11.ts` (exported via `src/engine/mathUtils.ts`) and add unit tests in `src/engine/mathUtils.test.ts`.
2. Implement the `ProofModule` renderer in `src/proofs/chXX/` or `src/proofs/chXX.ts` using `roughEngine.ts` helpers.
3. Link the curriculum item in `src/data/chXX_*.ts` with `mode: 'live'` and `liveModuleId: '<module-id>'`.
4. If the proof uses pointer hover highlights, add `<module-id>` to `POINTER_HOVER_PROOFS` in `src/components/WhiteboardCanvas.tsx`.
5. Update counts/assertions in `src/data/syllabus.test.ts` if total live proof count changes, then run `npm run check`.

### Add a new workspace setting
1. Add the field, default, and clamp/sanitizer in `src/engine/personalization.ts` and test it in `src/engine/personalization.test.ts`.
2. Sync any CSS variable or `data-*` attribute in `src/hooks/usePersonalization.ts` and style it in the relevant partial under `src/styles/`.
3. Add the UI control in the appropriate tab under `src/components/settings/`.
4. Run `npm run test:fast` and `npm run check`.
