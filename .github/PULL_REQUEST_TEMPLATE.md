## Summary

<!-- Briefly describe what changed and why. -->

## Affected Items / Modules

- Item ID(s) (e.g. `#ch1/thm-1.10`, `carrom-billiard`) or files:

## Verification

- [ ] `npm run check` passes (strict `tsc`, prose hygiene, `eslint .`, doc checks, voice linter, full `npm test`)
- [ ] `npm run build` passes and keeps lazy KaTeX/Firebase chunk boundaries intact (if UI, styles, Vite config, or assets changed)
- [ ] `npm run verify:pwa -- /` passes (if PWA, routing, or `index.html` changed)
- [ ] `npm run test:emulator` passes (if `firestore.rules` or Firestore sync changed)
