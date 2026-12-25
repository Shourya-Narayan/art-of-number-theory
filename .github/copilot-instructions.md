# Copilot Instructions for The Art of Number Theory

Follow the operating rules in `AGENTS.md` and the architecture map in `ARCHITECTURE.md`.

## Fast Commands

- `npm run ai:inspect -- --summary`: Totals, chapter list, and all 56 live proof locations.
- `npm run ai:inspect -- --show <query>`: Inspect an item and get exact `file:start-end` ranges.
- `npm run ai:inspect -- --files`: Complete module map with line counts.
- Use `npm run ai:inspect -- --graph 1/thm-1.10` to inspect prerequisites, exam routes and discovery links.
- Run `npm run ai:inspect -- --audit` to validate the corpus and `npm run ai:compare` to review release differences.
- Run `npm run test:fast` to skip the full syllabus sweep.
- `npm run check`: Full verification gate (strict unused-code TypeScript, prose hygiene, ESLint security rules, doc/config integrity, voice linter, and full `npm test`).
- `npm run check:voice`: Audit Ch.1-12 textbook prose voice, aids & notation.
- `npm run build`: Production Vite + PWA bundle.

## Critical Constraints

- **Prose & KaTeX**: Never use Unicode em-dashes (`\u2014`) or promotional buzzwords listed in `AGENTS.md`. All math strings must pass `katex.renderToString(..., { throwOnError: true })`.
- Give Chapter 2-11 items 3-6 steps. Chapter 1-11 step notes need at least 75 characters. Use plain Unicode step labels and supply both `toyExample` and `quickCheck` for every Bridge in `src/data/aids/chXX.ts`.
- Preserve canonical IDs, renderer aliases and storage keys. Write proof `relations` with full targets such as `{ kind: 'requires', target: '1/lem-1.9' }`. Only `requires` forms the acyclic same-or-earlier-chapter graph. Author symmetric links once. Keep Chapter 12 navigation `refs` separate. See [the authoring rules](../ARCHITECTURE.md#curriculum-identity-and-relationships).
- **Notation rules**: Avoid `\mathbb{P}`, composite-base `v_k(...)`, `\square` / `□` in `src/data/`, bare `gcd(` (use `\gcd(`), and multi-modulus `\pmod{a,b}`.
- **Bundle, performance & UI boundaries**: Never import `katex/dist/katex.min.css` in `src/components/MathText.tsx` or `src/main.tsx`, and keep root-mounted KaTeX UI (such as `TheoremPreviewPopover` in `src/context/TheoremLinkContext.tsx`) behind `React.lazy` so `vendor-katex` stays out of the eager entry bundle. Avoid mounting duplicate desktop + mobile `<MathText>` trees at once (use responsive breakpoint gating). Keep `ProofModule.title` <= 38 chars and set `usesPointerHover: true` on any module reading `pointer` inside `render(...)`. Put new chapter math helpers in `src/engine/math/models/` and draw pill bars via `src/engine/canvasUi.ts`. `tsconfig.json` enforces `"strict": true`. See [Performance Architecture & Known Bottlenecks](../ARCHITECTURE.md#4-performance-architecture--known-bottlenecks).
- **Environment**: Set `DISABLE_HMR=true` (see `.env.example`) if running `npm run dev` during automated edits. Never weaken `firestore.rules` or rename `metadata.json`.
