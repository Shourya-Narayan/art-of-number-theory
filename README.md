# The Art of Number Theory

> Interactive hand-drawn visual proofs, step-by-step KaTeX derivations, and an ISI / CMI / Olympiad study workbench covering all 12 chapters of *The Art of Number Theory*.

![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![KaTeX](https://img.shields.io/badge/KaTeX-Math-1E293B?style=flat-square)
![Canvas](https://img.shields.io/badge/HTML5-Canvas-E34F26?style=flat-square&logo=html5&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Auth-DD2C00?style=flat-square&logo=firebase&logoColor=white)

> **For contributors & AI agents:** Start with [`AGENTS.md`](./AGENTS.md) (or [`CLAUDE.md`](./CLAUDE.md)) for fast inspection (`npm run ai:inspect`), hard invariants, and task recipes, and [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the complete feature-to-file index.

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

- **56 live interactive HTML5 Canvas proofs** rendered with a custom deterministic sketchy geometry engine (`mulberry32` seeded strokes, hachure fills, animated step transitions, draggable handles, and spotlight tags).
- **531 indexed theorems, lemmas, worked examples, 20 beginner Foundation Bridges, and ISI / CMI / Olympiad problems** across **Chapters 1–12**, each with full KaTeX statements, *Simplicity of Genius* Key Idea + Plain-English intuition strips, progressive algebraic steps, spoiler-free Practice Mode, and exam takeaways.
- **Visual · Algebraic · Split views**: switch between the live canvas proof, the formal KaTeX derivation, or both side by side without losing your place.
- **Proof map** shows which results a proof needs, where it is used and which exam questions it leads to. Optional examples, alternative approaches and common mix-ups appear separately. Practice Mode hides the map until you reveal the solution.
- **Whiteboard ink & navigation**: draw or highlight directly over diagrams and proofs in 4 colors, hold middle-mouse to pan the board, and use `Alt + Scroll` to zoom (click the `%` badge to reset to `100%`).
- **Movable floating islands & personalizations**: freely repositionable toolbars with edge-snapping vertical rotation, per-island opacity & color tones (via Settings or right-click menu), curated surface themes, accent palettes, drafting grid styles, reading/math scaling, and typography controls.
- **Notes drawer & local-first cloud sync**: bookmark theorems, track mastery status, and write personal KaTeX study notes with automatic local storage and optional Google Sign-In + Firestore cloud sync (or private Incognito mode).
- **Chapter 12 Exam Command Center**: 10 master formula sheets, 36 rapid exam-hall trigger signals, 127 searchable ISI & CMI PYQs, a 4-week sprint planner, and a clickable dependency roadmap.
- **Deep links & PWA**: shareable URLs (`#ch3/thm-3.8@3?view=algebraic`, `#ch11/vieta-jumping@2`, plus `view=split` and `solution=<n>`) and offline-capable PWA support.

---

## Chapters & live visual proofs

| Ch. | Topic | Live Canvas Modules |
| :-: | :--- | :--- |
| **1** | Euclidean Structure, GCD & Ideals | Euclidean Square Carving (`thm-1.10`), Linear Diophantine Lattice (`thm-1.12`), Two-Coin Frobenius Mirror (`thm-1.13`), Ideal Subgroups Ruler (`thm-1.15`), Lattice Triangle Counting (`we-1.26`), Carrom Board Billiard Unfolding (`l2.4`), Vector Reachability Cone (`l2.9`), Harmonic 2-adic Peak (`l3.4`) |
| **2** | Primes, FTA & Valuations | Euclid's Primorial Machine (`thm-2.9`), $p$-adic Bars & GCD/LCM (`thm-2.13`), Divisor Involution (`we-2.21`), Mod-30 Primorial Wheel Sieve (`l2.9`), Erdős's Primorial Bound (`l3.4`), IMO 1998 P3 Telescope (`l3.5`) |
| **3** | Base Systems, Digits & Repunits | Mod-13 Alternating Block Cycle (`thm-3.8`), Digit Sum & Carry Conservation (`thm-3.9`), Pandigital Zero-Carry Pairs (`we-3.22`), Power-of-2 Josephus Circle (`l2.13`), Squarefree `xyxyxy` Power Trap (`l2.15`), Balanced Ternary 27-Weight Scale (`l3.4`), USAMO 95 Base-$p$ AP-Free Builder (`l3.5`) |
| **4** | Congruences & CRT | CRT $5 \times 3$ Bijection Grid (`thm-4.7`), Equal Sets Residue Scaling (`lem-4.9`), Hensel Lifting Tree (`thm-4.16`), Invisible $n \times n$ CRT Block (`l3.3`) |
| **5** | Fermat, Euler, Wilson & Lucas | Korselt Carmichael Filter (`thm-5.3`), Wilson Inverse Pairing (`thm-5.4`), Lucas Pascal Parity (`thm-5.13`), Non-Coprime Euler Lasso (`lem-5.15`), Euler Power Tower (`we-5.18`) |
| **6** | Divisor Sums & Möbius Inversion | Coprime Divisor Tensor (`thm-6.9`), Totient Fraction Buckets (`thm-6.10`), Hasse Divisor Lattice & Möbius Inversion (`thm-6.15`) |
| **7** | Floors, Gauss Lattice & Beatty | Hermite Jump Anatomy (`thm-7.5`), Gauss Lattice Counting (`thm-7.7`), Dirichlet Hyperbola Method (`thm-7.9`), Beatty Sequence Partition (`thm-7.10`), Offset Floor Square Descent (`l2.1`) |
| **8** | $p$-adic Valuations & LTE | Ultrametric Unique Minimum (`lem-8.4`), Legendre Base-$p$ Formula (`thm-8.5`), Kummer Carry Counter (`thm-8.6`), LTE Valuation Tower (`thm-8.9`), Zsigmondy Primitive Prime Birth (`thm-8.11`) |
| **9** | Orders, Primitive Roots & Reciprocity | Primitive Root Cycle Wheel (`thm-9.8`), QR Mirror Symmetry (`thm-9.12`), Gauss's Lemma Sign-Flip (`lem-9.13`), Eisenstein Quadratic Reciprocity Grid (`thm-9.15`), Thue's Pigeonhole $4 \times 4$ Grid (`lem-9.17`) |
| **10** | Integer Polynomials & Algebraic Numbers | Poly Orbit Cycle $\le 2$ (`thm-10.5`), Newton Finite-Difference Table (`thm-10.11`), Eisenstein Criterion & Newton Hull (`thm-10.15`) |
| **11** | Nonlinear Diophantine Equations | Polynomial Square-Squeezing (`thm-11.4`), Fermat $n=4$ Infinite Descent (`thm-11.9`), IMO 1988 P6 Vieta Jumping (`thm-11.11`), Pell Hyperbola Power Ladder (`thm-11.15`) |
| **12** | Exam Command Center | Interactive 12-Chapter Dependency Roadmap DAG (`nt-roadmap-dag`) |

---

## Keyboard & mouse shortcuts

| Input | Action |
| :--- | :--- |
| `Space` | Play / Pause proof animation |
| `←` / `→` | Previous / Next step |
| `Alt+←` / `Alt+→` | Back / Forward through visited items |
| `[` / `]` | Previous / Next item in chapter |
| `A` | Cycle `Visual → Algebraic → Split` |
| `P` / `H` | Toggle spoiler-free Practice mode |
| `/` | Open Atlas & focus search |
| `1` / `2` / `3` | Drag / Highlighter / Pen tool |
| `S` / `-` / `+` | Cycle or nudge playback speed |
| `G` / `D` | Toggle grid / Dark mode |
| `C` | Copy shareable deep link |
| `R` | Reset proof & clear ink |
| `Esc` | Close open drawers & modals |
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

Paste an ID such as `1/thm-1.10` or a saved hash such as `#ch1/euclid-tiling@2?view=split` into Atlas search. Include the chapter to distinguish repeated IDs such as `1/l2.9` and `2/l2.9`. Saved links, notes and ink keep their existing keys.

When editing proof data, use fully qualified `relations` targets. For example, Euclid's proof has `{ kind: 'requires', target: '1/lem-1.9' }`. Only `requires` creates a prerequisite. See [the six relationship types and migration checks](./ARCHITECTURE.md#curriculum-identity-and-relationships).

### Scripts & verification

```bash
npm run ai:inspect -- --audit         # Read-only identity, strict target & relationship audit (supports --json)
npm run ai:inspect -- --show <query>  # Inspect any item, exact file:start-end lines, renderer & graph links
npm run ai:inspect -- --graph 1/thm-1.10  # Inspect Euclid's proof connections
npm run ai:compare                    # Review relationship changes from the published release
npm run test:fast                     # Unit tests excluding the full syllabus sweep
npm run check                         # Strict unused-code tsc + hygiene + ESLint rules + doc checks + full tests
npm run typecheck                     # Strict TypeScript check (--noUnusedLocals --noUnusedParameters)
npm run lint:rules                    # ESLint security rules check on firestore.rules
npm run build                         # Production Vite bundle -> dist/
NODE_ENV=production npm start         # Serve built dist/ assets + /api/health via server.ts
npm run lint                          # TypeScript typecheck (tsc --noEmit)
npm test                              # Unit, server, KaTeX, syllabus & Firestore rule-invariant tests
npm run test:emulator                 # Firestore progress pagination/concurrency tests (requires Java 21)
```

Verify PWA manifest, icons, and service worker scope for both root (`/`) and GitHub Pages (`/art-of-number-theory/`) deployments:

```bash
VITE_BASE_PATH=/ npm run build && node scripts/verify-pwa.mjs /
VITE_BASE_PATH=/art-of-number-theory/ npm run build && node scripts/verify-pwa.mjs /art-of-number-theory/
```

---

## Deployment notes

- **Proxies**: Set `TRUSTED_PROXY_CIDRS` to your reverse proxy CIDR(s)/IP(s) when deploying behind a load balancer.
- **Full-stack Node hosting**: Run `npm run build` and start with `NODE_ENV=production npm start`.
- **Firestore rules**: Deploy `firestore.rules` to your Firebase project whenever updating cloud progress/note schemas.
- **GitHub Pages**: Pull requests and pushes to `main` run typechecking, unit tests, Firestore emulator tests, and PWA verification for `/` and `/art-of-number-theory/`; pushes to `main` deploy to GitHub Pages via `.github/workflows/deploy.yml`.
