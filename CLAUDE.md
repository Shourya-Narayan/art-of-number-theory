# CLAUDE.md

Read `@AGENTS.md` first for fast inspection commands, hard invariants, and task recipes, and `@ARCHITECTURE.md` for the full feature-to-file index.

## Essential Agent Workflow

1. **Locate before reading**: Run `npm run ai:inspect -- --show <query>` or `npm run ai:inspect -- --chapter <1..12>` to get exact `file:start-end` line ranges instead of loading multi-thousand-line `src/data/chXX_*.ts` files into context.
2. **Edit safely**: Respect all invariants in `AGENTS.md` (zero Unicode em-dashes `\u2014`, zero banned promotional buzzwords, strict KaTeX, >= 75-char step notes in Ch. 1-11, plain Unicode step labels, mathematical notation rigor, chapter-monotonic `refs`, and keeping KaTeX CSS out of `src/components/MathText.tsx`).
3. **Verify before finishing**: Run `npm run test:fast` during rapid iteration and `npm run check` (strict unused-code `tsc` + hygiene + ESLint rules + doc/config integrity + full `npm test`) before reporting completion.
