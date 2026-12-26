# The Art of Number Theory

> Interactive hand-drawn visual proofs, step-by-step KaTeX derivations, and an ISI / CMI / Olympiad study workbench covering all 12 chapters of *The Art of Number Theory*.

![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![KaTeX](https://img.shields.io/badge/KaTeX-Math-1E293B?style=flat-square)
![Canvas](https://img.shields.io/badge/HTML5-Canvas-E34F26?style=flat-square&logo=html5&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Auth-DD2C00?style=flat-square&logo=firebase&logoColor=white)

> **For contributors:** See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the complete feature-to-file index, storage map, fast inspection (`npm run ai:inspect`), and performance bottleneck audit.

---

## Why this exists

Number theory textbooks are full of static diagrams you have to mentally animate: Euclidean square carvings, billiard reflections on a Carrom board, Pell hyperbola ladders, Eisenstein lattice counts, and Vieta jumping descents.

This project turns the whole 12-chapter arc into a live, tactile whiteboard you can scrub, drag, scribble on with a stylus or mouse, and cross-examine alongside formal KaTeX proofs and past ISI / CMI exam questions.

```
┌──────────────────────────────────────────────────────────────────────────┐
│  [Ch. 1] < Thm 1.10 >  │  ✋ 🖍 ✒️  ● ● ● ●  ↺ ⌫  │  📝 Notes  Sign in ⚙ │
├──────────────────────────────────────────────────────────────────────────┤
│  [Visual | Algebraic | Split]                      [Width a ──●── 56,21] │
│                                                                          │
│       a = 56                              ┌────────────────────────┐     │
│   ┌───────────────┐                       │ EUCLID INVARIANT       │     │
│ b │   56 × 21     ● (drag me)             │ 56 = 2·21 + 14         │     │
│   └───────────────┘                       │ d = gcd(56, 21) = 7    │     │
│                                           └────────────────────────┘     │
├──────────────────────────────────────────────────────────────────────────┤
│  Thm 1.10  The Euclidean Algorithm             0.5× ──●──  < ▶ Play > ↻  │
│  [1 · Rectangle a×b] [2 · Carve b×b] [3 · Remainders] [4 · Exact d×d]    │
│  [a = 56]  [b = 21]  [d | a, d | b ⇔ d | r]                              │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## What's inside

- **63 live interactive HTML5 Canvas proofs** rendered with a custom deterministic sketchy geometry engine (`mulberry32` seeded strokes, hachure fills, animated step transitions, draggable handles, and spotlight tags).
- **550 indexed theorems, lemmas, worked examples, 22 beginner Foundation Bridges, 310 learning aids (100% Theory/Bridge + Worked Example coverage), and ISI / CMI / Olympiad problems** across **Chapters 1-12**, each with full KaTeX statements, spoiler-free Practice Hints, Core Idea and intuition notes, progressive multi-paragraph algebraic steps, contrasting second methods across worked examples, and takeaways.
- **Editorial reading experience**: calm textbook typography (`Inter` default body font at a `780px` reading measure, `Caveat` headings, `Shantell Sans` canvases), connected proof-step timeline, horizontal overflow scroll fades on wide equations, hover/tap inline theorem preview cards (`TheoremPreviewPopover`), and a subtle right-margin **On this proof** outline rail (`ProofOutlineRail`).
- **Visual · Algebraic · Resizable Split views**: switch between the live canvas proof, the formal KaTeX derivation, or a draggable desktop Split View (`35%-65%` saved ratio) with bidirectional step-to-canvas hover spotlighting.
- **Command Palette (`Ctrl/Cmd + K`) & Keyboard Shortcuts sheet (`?`)**: instant fuzzy jump to any of the 550 items, chapters, recent history, or workspace actions, plus a full keyboard reference sheet.
- **Proof map** shows which results a proof needs, where it is used and which exam questions it leads to. Optional examples, alternative approaches and common mix-ups appear separately. Practice Mode hides the map until you reveal the solution.
- **Focused chrome, whiteboard ink & mobile ergonomics**: reading-only algebraic views collapse the drawing strip behind an on-demand **Annotate** pill and shrink the bottom Story Dock into a compact single-row strip (with desktop collapse and mobile Next/Prev item controls). Draw or highlight directly over diagrams and proofs in 4 colors, hold middle-mouse to pan, and use `Alt + Scroll` to zoom.
- **Movable floating islands & personalizations**: freely repositionable toolbars with edge-snapping vertical rotation, per-island opacity & color tones (via Settings or right-click menu), curated surface themes, accent palettes, drafting grid styles, reading/math scaling, typography controls, and theme-aware cold-load skeletons.
- **Notes drawer, mastery engine, study insights & local-first cloud sync**: bookmark theorems, track honest mastery tiers (`Unseen`, `Studying`, `Practiced`, `Mastered`, `Review`), inspect your 14-day activity heatmap, 23-technique mastery radar, and auto-curated Mistake Notebook with one-click guided drills and KaTeX-ready Markdown study sheet export, run unified multi-item guided study/practice sessions (`Smart Session`, `Chapter Drill`, `Review Queue`), write personal KaTeX study notes, and sync activity logs locally or via optional Google Sign-In + Firestore with private Incognito mode.
- **Chapter 12 Exam Command Center & Mock Exam Hall**: 11 master formula cards (71 formula rows), 42 rapid exam-hall trigger signals, 127 searchable ISI & CMI PYQs, an adaptive forgetting-curve & exam-priority revision planner, a spoiler-locked timed ISI/CMI Mock Exam Simulator with honest self-grading and weak-spot repair sessions, a 4-week sprint planner, and a clickable dependency roadmap.
- **Concept & technique search, deep links & offline PWA**: search by theorem name, mathematical symbol, or Olympiad technique (LTE, CRT, Bézout, Vieta jumping, Quadratic Reciprocity), share deep links (`#ch3/thm-3.8@3?view=algebraic`, `#ch11/vieta-jumping@2`, plus `view=split` and `solution=<n>`), download chapters 1-12 for offline study, and auto-sync queued offline changes on reconnect.

---

## Chapters & live visual proofs

| Ch. | Topic | Live Canvas Modules |
| :-: | :--- | :--- |
| **1** | Euclidean Structure, GCD & Ideals | Euclidean Square Carving (`thm-1.10`), Linear Diophantine Lattice (`thm-1.12`), Two-Coin Frobenius Mirror (`thm-1.13`), Ideal Subgroups Ruler (`thm-1.15`), Lattice Triangle Counting (`we-1.26`), Carrom Board Billiard Unfolding (`l2.4`), Vector Reachability Cone (`l2.9`), Harmonic 2-adic Peak (`l3.4`) |
| **2** | Primes, FTA & Valuations | Euclid's Primorial Machine (`thm-2.9`), $p$-adic Bars & GCD/LCM (`thm-2.13`), Divisor Involution (`we-2.21`), Mod-30 Primorial Wheel Sieve (`l2.9`), Erdős's Primorial Bound (`l3.4`), IMO 1998 P3 Telescope (`l3.5`) |
| **3** | Base Systems, Digits & Repunits | Mod-13 Alternating Block Cycle (`thm-3.8`), Digit Sum & Carry Conservation (`thm-3.9`), Pandigital Zero-Carry Pairs (`we-3.22`), Power-of-2 Josephus Circle (`l2.13`), Squarefree `xyxyxy` Power Trap (`l2.15`), Balanced Ternary 27-Weight Scale (`l3.4`), USAMO 95 Base-$p$ AP-Free Builder (`l3.5`) |
| **4** | Congruences & CRT | Linear Congruence Wheel (`thm-4.5`), CRT $5 \times 3$ Bijection Grid (`thm-4.7`), Equal Sets Residue Scaling (`lem-4.9`), Hensel Lifting Tree (`thm-4.16`), Invisible $n \times n$ CRT Block (`l3.3`) |
| **5** | Fermat, Euler, Wilson & Lucas | Korselt Carmichael Filter (`thm-5.3`), Wilson Inverse Pairing (`thm-5.4`), Lucas Pascal Parity (`thm-5.13`), Non-Coprime Euler Lasso (`lem-5.15`), Euler Power Tower (`we-5.18`) |
| **6** | Divisor Sums & Möbius Inversion | Euclid–Euler Even Perfect Scale (`thm-6.5`), Coprime Divisor Tensor (`thm-6.9`), Totient Fraction Buckets (`thm-6.10`), Dirichlet Convolution Lattice (`thm-6.12`), Hasse Divisor Lattice & Möbius Inversion (`thm-6.15`) |
| **7** | Floors, Gauss Lattice & Beatty | Hermite Jump Anatomy (`thm-7.5`), Gauss Lattice Counting (`thm-7.7`), Dirichlet Hyperbola Method (`thm-7.9`), Beatty Sequence Partition (`thm-7.10`), Offset Floor Square Descent (`l2.1`) |
| **8** | $p$-adic Valuations & LTE | Ultrametric Unique Minimum (`lem-8.4`), Legendre Base-$p$ Formula (`thm-8.5`), Kummer Carry Counter (`thm-8.6`), LTE Valuation Tower (`thm-8.9`), Zsigmondy Primitive Prime Birth (`thm-8.11`) |
| **9** | Orders, Primitive Roots & Reciprocity | Primitive Root Cycle Wheel (`thm-9.8`), QR Mirror Symmetry (`thm-9.12`), Gauss's Lemma Sign-Flip (`lem-9.13`), Eisenstein Quadratic Reciprocity Grid (`thm-9.15`), Thue's Pigeonhole $4 \times 4$ Grid (`lem-9.17`) |
| **10** | Integer Polynomials & Algebraic Numbers | Poly Orbit Cycle $\le 2$ (`thm-10.5`), Lagrange Basis & Uniqueness (`thm-10.10`), Newton Finite-Difference Table (`thm-10.11`), Eisenstein Criterion & Newton Hull (`thm-10.15`), Polynomial Bézout & Resultant C (`thm-10.23`), Kronecker Unit-Disk Conjugates (`thm-10.25`) |
| **11** | Nonlinear Diophantine Equations | Polynomial Square-Squeezing (`thm-11.4`), Fermat $n=4$ Infinite Descent (`thm-11.9`), IMO 1988 P6 Vieta Jumping (`thm-11.11`), Pell Hyperbola Power Ladder (`thm-11.15`), Farey Unimodular Mediant Fan (`thm-11.20`) |
| **12** | Exam Command Center | Interactive 12-Chapter Dependency Roadmap DAG (`nt-roadmap-dag`) |

---

## Keyboard & mouse shortcuts

| Input | Action |
| :--- | :--- |
| `Ctrl/Cmd + K` | Open Command Palette (jump to proofs, chapters, recent items, or quick actions) |
| `?` | Toggle Keyboard Shortcuts reference sheet |
| `/` | Open Chapter Atlas & focus search |
| `[` / `]` | Previous / Next item in chapter |
| `{` / `}` | Previous / Next chapter |
| `Alt + ←` / `Alt + →` | Back / Forward through visited items |
| `Space` | Play / Pause proof animation |
| `←` / `→` | Previous / Next step |
| `A` | Cycle `Visual -> Algebraic -> Split` |
| `P` / `H` | Toggle spoiler-free Practice Mode |
| `1` / `2` / `3` | Drag / Highlighter / Pen tool |
| `Ctrl/Cmd + Z` | Undo last whiteboard scribble |
| `S` / `-` / `+` | Cycle or nudge playback speed |
| `G` / `D` | Toggle grid / Dark mode |
| `C` | Copy shareable deep link |
| `R` | Reset proof & clear ink |
| `Ctrl/Cmd + -` / `+` / `0` | Zoom out / Zoom in / Reset zoom |
| `Esc` | Close active popover, modal, or drawer |
| `Middle-Mouse Drag` | Pan Visual canvas / drag-scroll Algebraic board |
| `Alt + Scroll` | Zoom board in / out (click `%` badge to reset) |

---

## Quick start

```bash
# 1. Install dependencies (Node 22+ or Bun 1.4+)
npm ci

# 2. Optional environment configuration
cp .env.example .env

# 3. Start the dev server (Express + Vite frontend on http://localhost:3000)
npm run dev
```

### Finding and linking proofs

Paste an ID such as `1/thm-1.10` or a saved hash such as `#ch1/euclid-tiling@2?view=split` into Atlas search. Include the chapter to distinguish repeated IDs such as `1/l2.9` and `2/l2.9`. Saved links, notes and ink keep their existing proof identifiers.

When editing proof data, use fully qualified `relations` targets. For example, Euclid's proof has `{ kind: 'requires', target: '1/lem-1.9' }`. Only `requires` creates a prerequisite. See [the six relationship types and migration checks](./ARCHITECTURE.md#curriculum-identity-and-relationships).

### Studying on a shared device

Guest work stays in this browser until you sign in. Signing in imports guest notes and learning events into that account. Each signed-in learner has separate notes, progress, ink and history. Signing out hides that account's data and keeps its pending edits for the next sign-in. Whiteboard ink stays on the device. Older drawings with no recorded owner remain in the guest workspace.

Use **Go Incognito** for a temporary session. Its notes, attempts and drawings live in memory. Leaving Incognito discards them. Switching learners also resets the current attempt and guided queue. A cancelled Google sign-in leaves Incognito active.

Browser storage is shared by anyone with access to the same browser profile. For private work on a shared computer, use a separate browser profile or Incognito. Clearing site data removes local drafts and downloads.

### Studying offline

In a production build on HTTPS or localhost, choose **Save offline** in the Atlas or open **Settings > Account** to download multiple chapters. On a first visit, allow the service worker to activate and reload if prompted. A chapter is ready once the app verifies its reader, styles, fonts, diagrams and lesson files. Keep the page open while downloads finish. You can close Settings, stop after a chapter or retry only the chapters that failed.

After an update, download chapters for the new version when you are online. If a browser evicts files, the app rechecks the remaining downloads and can repair missing files. Clearing offline chapters leaves your notes and history alone.

Guests can work locally. Signed-in learners can edit notes while their profile is loading or offline. If the browser cannot restore your sign-in offline, check which account is shown before making edits. Guest work can transfer to the next account that signs in. Reconnect to resume sync or retry from **Settings > Account**. If the browser blocks storage, copy any unsaved note before you leave.

### Study time and first attempts

Study time counts foreground seconds once per proof session, up to two hours. Switching tabs pauses the clock. A visit normally counts after 15 seconds, or sooner if you reach the last step. Returning to the same proof within 30 minutes adds study time without adding another visit.

Quick checks keep the first answer for review and mastery. You can retry a question and see the result in your history. A correct retry leaves the first miss visible until a new first attempt. Previously saved time totals may include overlapping time from older versions.

### Guided sessions & revision blocks

Guided study queues wait for each proof to finish loading before marking the previous item done or stepping forward. If you jump elsewhere mid-session, the dock offers **Resume** so you can return to the queued item without skipping or completing it early. Daily blocks in Chapter 12's adaptive Sprint Planner already budget prerequisite repairs ahead of overdue proofs and launch the exact scheduled sequence, while PYQ drills deduplicate repeated catalog targets before starting. Concept and technique chips in the Atlas are schema-checked against the 550-item catalog so every starter proof resolves cleanly on both desktop and mobile viewports.

### Scripts & verification

```bash
npm run ai:inspect -- --audit         # Read-only identity, strict target & relationship audit (supports --json)
npm run ai:inspect -- --show <query>  # Inspect any item, exact file:start-end lines, renderer & graph links
npm run ai:inspect -- --graph 1/thm-1.10  # Inspect Euclid's proof connections
npm run ai:compare                    # Review relationship changes from the published release
npm run test:fast                     # Unit tests excluding the full syllabus sweep
npm run test:reliability              # Learner isolation, sync, study-time, guided nav & canvas interaction regressions
npm run check                         # Strict unused-code tsc + hygiene + ESLint rules + doc checks + voice linter + full tests
npm run check:voice                   # Editorial prose-voice & notation audit across Ch.1-12 (add -- --chapter N)
npm run typecheck                     # Strict TypeScript check (--noUnusedLocals --noUnusedParameters)
npm run lint:rules                    # ESLint security rules check on firestore.rules
npm run build                         # Production Vite bundle -> dist/
NODE_ENV=production npm start         # Serve built dist/ assets + /api/health via server.ts
npm run lint                          # TypeScript typecheck (tsc --noEmit)
npm test                              # Unit, server, KaTeX, syllabus & Firestore rule-invariant tests
npm run test:emulator                 # Firestore progress & learning-events emulator tests (requires Java 21)
```

Verify the PWA manifest, icons, worker routes and chapter file hashes for both root (`/`) and GitHub Pages (`/art-of-number-theory/`) deployments.

```bash
VITE_BASE_PATH=/ npm run build && node scripts/verify-pwa.mjs /
VITE_BASE_PATH=/art-of-number-theory/ npm run build && node scripts/verify-pwa.mjs /art-of-number-theory/
```

---

## Deployment notes

- **Proxies**: Set `TRUSTED_PROXY_CIDRS` to your reverse proxy CIDR(s)/IP(s) when deploying behind a load balancer.
- **Full-stack Node hosting**: Run `npm run build` and start with `NODE_ENV=production npm start`.
- **Firestore rules**: Deploy `firestore.rules` to your Firebase project whenever updating cloud progress/note schemas.
- **GitHub Pages**: Pull requests and pushes to `main` run the full `check` gate (strict unused-code TypeScript, prose hygiene, Firestore rules ESLint, doc checks, voice linter, and unit/syllabus tests), curriculum audits (`ai:inspect -- --audit` and `ai:compare`), Firestore emulator tests, and PWA verification for `/` and `/art-of-number-theory/`; pushes to `main` deploy to GitHub Pages via `.github/workflows/deploy.yml`.
- **Performance & known bottlenecks**: Measured production bundle sizes, initial boot breakdown, offline-pack footprint, and prioritized runtime optimization notes are tracked in [Performance Architecture & Known Bottlenecks](./ARCHITECTURE.md#4-performance-architecture--known-bottlenecks).
