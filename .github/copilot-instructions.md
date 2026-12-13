# Copilot Instructions for The Art of Number Theory

Follow the operating rules in `AGENTS.md` and the architecture map in `ARCHITECTURE.md`.

## Fast Commands

- `npm run ai:inspect -- --summary`: Totals, chapter list, and all 56 live proof locations.
- `npm run ai:inspect -- --show <query>`: Inspect an item and get exact `file:start-end` ranges.
- `npm run ai:inspect -- --files`: Complete module map with line counts.
- `npm run test:fast`: Fast non-KaTeX unit tests (<1s).
- `npm run check`: Full verification gate (strict unused-code TypeScript, prose hygiene, ESLint security rules, doc/config integrity, and full `npm test`).
- `npm run build`: Production Vite + PWA bundle.

## Critical Constraints

- **Prose & KaTeX**: Never use Unicode em-dashes (`\u2014`) or promotional buzzwords listed in `AGENTS.md`. All math strings must pass `katex.renderToString(..., { throwOnError: true })`.
- **Curriculum invariants**: Ch. 2-11 items need 3-6 steps; Ch. 1-11 `step.note` must be >= 75 chars; `step.label` must be plain Unicode (no `$`, `\`, or `_` subscripts); `refs` must form a chapter-monotonic DAG (`ref.chapter <= item.chapter`); every `Bridge` needs `toyExample` and `quickCheck` in `src/data/aids/chXX.ts`.
- **Notation rules**: Avoid `\mathbb{P}`, composite-base `v_k(...)`, `\square` / `□` in `src/data/`, bare `gcd(` (use `\gcd(`), and multi-modulus `\pmod{a,b}`.
- **Bundle & UI boundaries**: Never import `katex/dist/katex.min.css` in `src/components/MathText.tsx` or `src/main.tsx`. Keep `ProofModule.title` <= 38 chars and set `usesPointerHover: true` on any module reading `pointer` inside `render(...)`. Put new chapter math helpers in `src/engine/math/models/` and draw pill bars via `src/engine/canvasUi.ts`. `tsconfig.json` enforces `"strict": true`.
- **Environment**: Set `DISABLE_HMR=true` (see `.env.example`) if running `npm run dev` during automated edits. Never weaken `firestore.rules` or rename `metadata.json`.
