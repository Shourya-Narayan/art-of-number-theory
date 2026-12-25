# CLAUDE.md

Read `@AGENTS.md` first for fast inspection commands, hard invariants, and task recipes, and `@ARCHITECTURE.md` for the full feature-to-file index, persistence map, and performance bottleneck audit.

## Essential Agent Workflow

1. **Locate before reading**: Run `npm run ai:inspect -- --show <query>` or `npm run ai:inspect -- --chapter <1..12>` to get exact `file:start-end` line ranges instead of loading multi-thousand-line `src/data/chXX_*.ts` files into context.
2. Follow the proof, KaTeX, bundle-boundary, and UI constraints in `AGENTS.md` and [Performance Architecture & Known Bottlenecks](./ARCHITECTURE.md#4-performance-architecture--known-bottlenecks). Preserve published `ContentId` values, aliases and storage keys. Use `relations` with fully qualified targets, such as `{ kind: 'requires', target: '1/lem-1.9' }` on `1/thm-1.10`. Only `requires` constrains order. The graph generates inverse links.
3. Run `npm run ai:inspect -- --audit` and `npm run ai:compare` after changing relationships, and `npm run check:voice` after editing curriculum prose. Follow the authoring guide in `ARCHITECTURE.md` and preserve both release snapshots.
4. Run `npm run test:fast` (or `npm run test:reliability` for integration suites) during iteration and `npm run check` before reporting completion.
