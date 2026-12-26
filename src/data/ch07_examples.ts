import type { ProofItemData } from './types';

export const CH07_EXAMPLE_ITEMS: ProofItemData[] = [
  {
    id: 'we-7.12',
    chapter: 7,
    badge: 'WE 7.12',
    title: 'Sharpened Superadditivity',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton / Titu 1.63',
    page: 261,
    statement:
      'For all real numbers $x, y \\in \\mathbb{R}$, prove that $\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor \\ge \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor x + y \\rfloor$, and determine exactly when equality holds.',
    hint:
      'Use Theorem 7.2(1) to subtract $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$ from both sides so the inequality depends only on the fractional parts $u = \\{x\\}$ and $v = \\{y\\}$ in $[0, 1)$. Assume $u \\ge v$ and split at $u = \\frac{1}{2}$ and $u + v = 1$.',
    keyIdea:
      'Strip out the integer anchors $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$ using integer-shift invariance (Thm 7.2(1)) so only fractional parts $\\{x\\}, \\{y\\} \\in [0, 1)$ remain, then order $\\{x\\} \\ge \\{y\\}$.',
    steps: [
      {
        label: '1. Reduce to the unit square [0, 1)² via shift invariance',
        math: [
          '\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor = 2\\lfloor x \\rfloor + 2\\lfloor y \\rfloor + \\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor',
          '\\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor x + y \\rfloor = 2\\lfloor x \\rfloor + 2\\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor',
        ],
        note: 'Canceling $2\\lfloor x \\rfloor + 2\\lfloor y \\rfloor$ from both sides shrinks the inequality to $\\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor$.',
        isKeyManipulation: true,
        tag: 'strip-xy',
        chips: [{ text: '$\\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor$', tone: 'blue', tag: 'strip-xy' }],
      },
      {
        label: '2. Prove the inequality by symmetry {x} ≥ {y}',
        math: ['\\{x\\} \\ge \\{y\\} \\ge 0 \\implies \\lfloor 2\\{y\\} \\rfloor \\ge 0 \\text{ and } 2\\{x\\} \\ge \\{x\\} + \\{y\\} \\implies \\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor \\ge \\lfloor 2\\{x\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor'],
        note: 'By symmetry we may assume $\\{x\\} \\ge \\{y\\}$; monotonicity of the floor (Thm 7.2(3)) establishes the inequality in one line.',
        isKeyManipulation: true,
        tag: 'sym-ineq',
        chips: [{ text: '$\\lfloor 2\\{x\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor$', tone: 'green', tag: 'sym-ineq' }],
      },
      {
        label: '3. Classify exact equality on the four half-unit quadrants',
        math: [
          'u, v < \\tfrac{1}{2}:\\; 0 + 0 = 0 \\;(\\text{eq.}); \\qquad u, v \\ge \\tfrac{1}{2}:\\; 1 + 1 = 2 > 1 \\;(\\text{strict})',
          '\\min(u, v) < \\tfrac{1}{2} \\le \\max(u, v):\\; 1 = \\lfloor u + v \\rfloor \\iff u + v \\ge 1',
        ],
        note: 'Setting $u = \\{x\\}, v = \\{y\\}$, equality holds if and only if either $\\max(\\{x\\}, \\{y\\}) < \\tfrac{1}{2}$, or $\\min(\\{x\\}, \\{y\\}) < \\tfrac{1}{2} \\le \\max(\\{x\\}, \\{y\\})$ with $\\{x\\} + \\{y\\} \\ge 1$.',
        tag: 'eq-quad',
        chips: [{ text: 'Strict iff $u,v \\ge \\tfrac{1}{2}$ or mixed with $u+v<1$', tone: 'gold', tag: 'eq-quad' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Hermite n = 2 Identity Collapse (Zero Quadrant Casework)",
        summary: "Substitute $\\lfloor 2t \\rfloor = \\lfloor t \\rfloor + \\lfloor t + \\tfrac{1}{2} \\rfloor$ to cancel $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ and finish in one line via $u - 1 < \\lfloor u \\rfloor$.",
        steps: [
          {
            label: "1. Apply Hermite n = 2 to cancel ⌊x⌋ + ⌊y⌋",
            math: [
              "\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor = \\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\lfloor y \\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor",
              "\\text{Target reduces to: } \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor \\ge \\lfloor x + y \\rfloor"
            ],
            note: "Using Theorem 7.5 with $n = 2$ splits $\\lfloor 2x \\rfloor$ and $\\lfloor 2y \\rfloor$ so $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ cancels identically from both sides of the desired inequality.",
            tag: "we-7.12-alt-1",
            chips: [
              {
                text: "Cancel $\\lfloor x \\rfloor + \\lfloor y \\rfloor$",
                tone: "blue",
                tag: "we-7.12-alt-1"
              }
            ]
          },
          {
            label: "2. Bound both shifted floors strictly from below",
            math: [
              "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor > x - \\frac{1}{2}, \\qquad \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor > y - \\frac{1}{2}",
              "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor > (x + y) - 1 \\implies \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor \\ge \\lfloor x + y \\rfloor"
            ],
            note: "Because $\\lfloor u \\rfloor > u - 1$ holds strictly for every real $u$, adding the two strict bounds places the integer $\\lfloor x + \\frac{1}{2} \\rfloor + \\lfloor y + \\frac{1}{2} \\rfloor$ strictly above $x + y - 1$. The smallest integer strictly above $x + y - 1$ is $\\lfloor x + y \\rfloor$, proving the inequality with zero casework.",
            isKeyManipulation: true,
            tag: "we-7.12-alt-2",
            chips: [
              {
                text: "Integer $> x + y - 1 \\implies \\ge \\lfloor x + y \\rfloor$",
                tone: "gold",
                tag: "we-7.12-alt-2"
              }
            ]
          },
          {
            label: "3. Read off the exact equality condition from shifted fractional parts",
            math: [
              "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor = \\lfloor x + y \\rfloor \\iff \\left\\{x + \\frac{1}{2}\\right\\} + \\left\\{y + \\frac{1}{2}\\right\\} \\ge 1"
            ],
            note: "Rewriting each floor as $u - \\{u\\}$ shows that the gap $\\lfloor x + \\frac{1}{2} \\rfloor + \\lfloor y + \\frac{1}{2} \\rfloor - \\lfloor x + y \\rfloor$ equals $1 + \\{x + y\\} - \\{x + \\frac{1}{2}\\} - \\{y + \\frac{1}{2}\\}$, which vanishes if and only if $\\{x + \\frac{1}{2}\\} + \\{y + \\frac{1}{2}\\} \\ge 1$.",
            tag: "we-7.12-alt-3",
            chips: [
              {
                text: "Equality iff $\\{x+\\frac{1}{2}\\}+\\{y+\\frac{1}{2}\\} \\ge 1$",
                tone: "green",
                tag: "we-7.12-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Before analyzing any multi-variable floor inequality, factor out $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$ via shift invariance: the problem shrinks immediately to the unit square $[0, 1)^2$.',
    pitfall:
      'Claiming equality holds if and only if $\\{x\\}, \\{y\\} < \\tfrac{1}{2}$ misses the mixed region where $\\min(\\{x\\}, \\{y\\}) < \\tfrac{1}{2} \\le \\max(\\{x\\}, \\{y\\})$ and $\\{x\\} + \\{y\\} \\ge 1$; for instance, $x = 0.4, y = 0.7$ gives $0 + 1 = 0 + 0 + 1$.\n\nAlso avoid replacing $\\lfloor 2x \\rfloor$ with $2\\lfloor x \\rfloor$, which loses the $+1$ carry needed when $\\{x\\} + \\{y\\} \\ge 1$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.2' },
    ],
  },
  {
    id: 'we-7.13',
    chapter: 7,
    badge: 'WE 7.13',
    title: 'Truncated Hermite Sum',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 1.69 / AIME 1991',
    page: 262,
    statement:
      'Suppose $r$ is a real number satisfying $\\left\\lfloor r + \\frac{19}{100} \\right\\rfloor + \\left\\lfloor r + \\frac{20}{100} \\right\\rfloor + \\cdots + \\left\\lfloor r + \\frac{91}{100} \\right\\rfloor = 546$. Find $\\lfloor 100r \\rfloor$.',
    hint:
      'Count how many terms appear in the sum and notice that every term equals either $\\lfloor r \\rfloor$ or $\\lfloor r \\rfloor + 1$. Divide $546$ by the term count to determine $\\lfloor r \\rfloor$ and pinpoint the exact index where the floor jumps by $+1$.',
    keyIdea:
      'All $73$ summands take at most two consecutive integer values $\\lfloor r \\rfloor$ and $\\lfloor r \\rfloor + 1$; divide $546$ by $73$ to lock $\\lfloor r \\rfloor = 7$ and count the exact jump index where $\\lfloor r + k/100 \\rfloor$ switches from $7$ to $8$.',
    steps: [
      {
        label: '1. Count terms and pin down m = ⌊r⌋ by Euclidean division',
        math: [
          '\\#\\text{terms} = 91 - 19 + 1 = 73, \\qquad 73m \\le 546 \\le 73(m + 1)',
          '73 \\cdot 7 = 511 < 546 < 584 = 73 \\cdot 8 \\implies m = \\lfloor r \\rfloor = 7',
        ],
        note: 'Because $0 < \\frac{19}{100} \\le \\frac{k}{100} \\le \\frac{91}{100} < 1$, every term equals $m := \\lfloor r \\rfloor$ or $m + 1$, giving the a priori bound $73m \\le 546 \\le 73(m + 1)$. Since $73 \\cdot 7 = 511 < 546 < 584 = 73 \\cdot 8$, any $m \\le 6$ gives sum $\\le 511$ and any $m \\ge 8$ gives sum $\\ge 584$, uniquely forcing $m = 7$.',
        isKeyManipulation: true,
        tag: 'pin-m7',
        chips: [{ text: '$73 \\cdot 7 + 35 = 546 \\implies \\lfloor r \\rfloor = 7$', tone: 'blue', tag: 'pin-m7' }],
      },
      {
        label: '2. Locate the exact threshold jump index k',
        math: [
          '546 - 511 = 35 \\text{ terms equal } 8 \\implies 73 - 35 = 38 \\text{ terms equal } 7',
          '19 + 38 - 1 = 56 \\implies \\left\\lfloor r + \\frac{56}{100} \\right\\rfloor = 7 \\text{ and } \\left\\lfloor r + \\frac{57}{100} \\right\\rfloor = 8',
        ],
        note: 'Since the summands are nondecreasing, the first $38$ terms ($k = 19, \\dots, 56$) equal $7$ and the last $35$ terms ($k = 57, \\dots, 91$) equal $8$.',
        isKeyManipulation: true,
        tag: 'jump-56-57',
        chips: [{ text: 'Jump between $k = 56$ and $k = 57$', tone: 'green', tag: 'jump-56-57' }],
      },
      {
        label: '3. Convert jump inequalities directly into ⌊100r⌋ = 743',
        math: ['r + \\frac{56}{100} < 8 \\le r + \\frac{57}{100} \\implies 7.43 \\le r < 7.44 \\implies 743 \\le 100r < 744 \\implies \\lfloor 100r \\rfloor = 743'],
        note: 'Connection to Hermite’s Identity (Thm 7.5): this sum is a contiguous slice of $\\sum_{k=0}^{99} \\lfloor r + k/100 \\rfloor = \\lfloor 100r \\rfloor$, whose jump occurs at $k = 100 - \\lfloor 100\\{r\\} \\rfloor = 100 - 43 = 57$.',
        tag: 'ans-743',
        chips: [{ text: '$\\lfloor 100r \\rfloor = 743$', tone: 'gold', tag: 'ans-743' }],
      },
    ],
    takeaway:
      'A truncated sum of consecutive shifts $\\lfloor r + k/n \\rfloor$ takes only two values $\\lfloor r \\rfloor$ and $\\lfloor r \\rfloor + 1$; Euclidean division of the total by the number of terms immediately reveals both $\\lfloor r \\rfloor$ and the exact jump index $k$.',
    pitfall:
      'Watch both fencepost and strictness traps: there are $91 - 19 + 1 = 73$ terms rather than $72$, and the $38$-th term occurs at $k = 19 + 38 - 1 = 56$ rather than $57$.\n\nMoreover, the jump gives $r + 0.56 < 8 \\le r + 0.57$, so $7.43 \\le r < 7.44$. Swapping the strict and non-strict signs wrongly admits $r = 7.44$, where $\\lfloor 100r \\rfloor = 744$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.5' },
    ],
  },
  {
    id: 'we-7.14',
    chapter: 7,
    badge: 'WE 7.14',
    title: 'Dyadic Hermite Telescoping',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 1.70 / IMO 1968',
    page: 263,
    statement:
      'Let $x \\ge 0$ be a nonnegative real number. Prove that $\\sum_{k=0}^{\\infty} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\lfloor x \\rfloor$. What changes if $x < 0$?',
    hint:
      'Rewrite each term $\\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor$ as $\\left\\lfloor \\frac{x}{2^{k+1}} + \\frac{1}{2} \\right\\rfloor$ and apply Hermite’s Identity for $n = 2$ to telescope the partial sums. Check carefully what happens to $\\lfloor x / 2^{K+1} \\rfloor$ when $x < 0$.',
    keyIdea:
      'Rewrite each summand using the $n = 2$ specialization of Hermite’s Identity (Thm 7.5), $\\left\\lfloor y + \\frac{1}{2} \\right\\rfloor = \\lfloor 2y \\rfloor - \\lfloor y \\rfloor$, to telescope the partial sums to $\\lfloor x \\rfloor - \\lfloor x / 2^{K+1} \\rfloor$.',
    steps: [
      {
        label: '1. Apply Hermite n = 2 to isolate a telescoping difference',
        math: ['\\left\\lfloor y + \\frac{1}{2} \\right\\rfloor = \\lfloor 2y \\rfloor - \\lfloor y \\rfloor \\xrightarrow{\\;y = x / 2^{k+1}\\;} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^{k+1}} + \\frac{1}{2} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^k} \\right\\rfloor - \\left\\lfloor \\frac{x}{2^{k+1}} \\right\\rfloor'],
        note: 'Factoring $2^k / 2^{k+1} = 1/2$ inside the floor matches Hermite’s dyadic identity exactly for every $k \\ge 0$.',
        isKeyManipulation: true,
        tag: 'dyadic-split',
        chips: [{ text: '$\\lfloor \\frac{x+2^k}{2^{k+1}} \\rfloor = \\lfloor \\frac{x}{2^k} \\rfloor - \\lfloor \\frac{x}{2^{k+1}} \\rfloor$', tone: 'blue', tag: 'dyadic-split' }],
      },
      {
        label: '2. Collapse the K-th partial sum',
        math: ['\\sum_{k=0}^{K} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\lfloor x \\rfloor - \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor'],
        note: 'Consecutive terms cancel pairwise from $k = 0$ up to $k = K$, leaving only the first term $\\lfloor x \\rfloor$ and the tail $-\\lfloor x / 2^{K+1} \\rfloor$.',
        isKeyManipulation: true,
        tag: 'tele-partial',
        chips: [{ text: 'Partial sum $= \\lfloor x \\rfloor - \\lfloor x / 2^{K+1} \\rfloor$', tone: 'green', tag: 'tele-partial' }],
      },
      {
        label: '3. Evaluate the tail for x ≥ 0 vs. x < 0',
        math: [
          'x \\ge 0,\\; 2^{K+1} > x \\implies 0 \\le \\frac{x}{2^{K+1}} < 1 \\implies \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor = 0 \\implies \\text{sum} = \\lfloor x \\rfloor',
          'x < 0,\\; 2^K > |x| \\implies -1 < \\frac{x}{2^{K+1}} < 0 \\implies \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor = -1 \\implies \\text{sum} = \\lfloor x \\rfloor + 1',
        ],
        note: 'In both cases, for all $k > K$, $0 < \\frac{x + 2^k}{2^{k+1}} < 1$ so all later terms vanish; for $x < 0$, the negative tail floor $-1$ shifts the total to $\\lfloor x \\rfloor - (-1) = \\lfloor x \\rfloor + 1$.',
        tag: 'tail-sign',
        chips: [
          { text: '$x \\ge 0 \\implies \\lfloor x \\rfloor$', tone: 'gold', tag: 'tail-sign' },
          { text: '$x < 0 \\implies \\lfloor x \\rfloor + 1$', tone: 'red', tag: 'tail-sign' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt (x ≥ 0): 2-adic Valuation Partition of {1, 2, …, ⌊x⌋}",
        summary: "Recognize $\\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor$ as the exact count of integers in $\\{1, \\dots, N\\}$ with $v_2(m) = k$, so summing over all $k \\ge 0$ partitions $\\{1, \\dots, N\\}$.",
        steps: [
          {
            label: "1. Replace real x ≥ 0 by the integer N = ⌊x⌋",
            math: [
              "N := \\lfloor x \\rfloor \\ge 0 \\implies \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor \\qquad (\\forall\\, k \\ge 0)"
            ],
            note: "Because $2^k$ and $2^{k+1}$ are positive integers, replacing $x$ by $\\lfloor x \\rfloor = N$ leaves $\\lfloor (x + 2^k)/2^{k+1} \\rfloor$ unchanged by Theorem 7.2(4).",
            tag: "we-7.14-alt-1",
            chips: [
              {
                text: "Reduce $x \\to N = \\lfloor x \\rfloor$",
                tone: "blue",
                tag: "we-7.14-alt-1"
              }
            ]
          },
          {
            label: "2. Count integers m ∈ {1, …, N} with exact 2-adic valuation k",
            math: [
              "v_2(m) = k \\iff m = 2^k(2j - 1) \\le N \\iff 1 \\le j \\le \\frac{N + 2^k}{2^{k+1}}",
              "\\#\\{m \\in \\{1, \\dots, N\\} : v_2(m) = k\\} = \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor"
            ],
            note: "An integer $m \\in \\{1, \\dots, N\\}$ satisfies $v_2(m) = k$ if and only if $m = (2j - 1)2^k$ for a positive integer $j$ satisfying $2j - 1 \\le N/2^k$, equivalently $j \\le (N + 2^k)/2^{k+1}$.",
            isKeyManipulation: true,
            tag: "we-7.14-alt-2",
            chips: [
              {
                text: "Counts $v_2(m) = k$ in $[1, N]$",
                tone: "gold",
                tag: "we-7.14-alt-2"
              }
            ]
          },
          {
            label: "3. Sum over all disjoint valuation buckets k ≥ 0",
            math: [
              "\\sum_{k=0}^{\\infty} \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor = \\sum_{k=0}^{\\infty} \\#\\{1 \\le m \\le N : v_2(m) = k\\} = N = \\lfloor x \\rfloor"
            ],
            note: "Every positive integer $m \\in \\{1, \\dots, N\\}$ has a unique $2$-adic valuation $k = v_2(m) \\ge 0$, so summing the bucket sizes across all $k \\ge 0$ counts each element of $\\{1, \\dots, N\\}$ once and equals $N = \\lfloor x \\rfloor$.",
            tag: "we-7.14-alt-3",
            chips: [
              {
                text: "Partition sum $= \\lfloor x \\rfloor$",
                tone: "green",
                tag: "we-7.14-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whenever shifts by $2^k$ appear inside $\\lfloor (x + 2^k)/2^{k+1} \\rfloor$, split off $\\frac{1}{2}$ inside the floor and apply $\\lfloor y + \\frac{1}{2} \\rfloor = \\lfloor 2y \\rfloor - \\lfloor y \\rfloor$ to telescope, checking the sign of the tail $\\lfloor x / 2^{K+1} \\rfloor$ when $x < 0$.',
    pitfall:
      'Do not pass the limit inside the floor and assume $\\lim_{K \\to \\infty} \\lfloor x / 2^{K+1} \\rfloor = 0$ just because $x / 2^{K+1} \\to 0$.\n\nBecause the floor function is discontinuous at $0$, for $x < 0$ the tail freezes at $-1$ instead of $0$, shifting the sum to $\\lfloor x \\rfloor + 1$. At $x = -1$, every term is $0$, matching $\\lfloor -1 \\rfloor + 1 = 0$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.5' },
    ],
  },
  {
    id: 'we-7.15',
    chapter: 7,
    badge: 'WE 7.15',
    title: 'Lattice Simplex Counting via Gauss',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu Intro 48',
    page: 263,
    statement:
      'Let $a$ and $b$ be positive integers. Prove that the number of nonnegative integer triples $(x, y, z) \\in \\mathbb{Z}_{\\ge 0}^3$ satisfying $ax + by + z = ab$ is $\\frac{(a + 1)(b + 1) + \\gcd(a, b) + 1}{2}$.',
    hint:
      'Eliminate $z \\ge 0$ to turn the equation into the lattice inequality $ax + by \\le ab$ over $x, y \\ge 0$. Count the valid $y$ values for each $0 \\le x \\le b$ as a floor sum, then apply Theorem 7.7.',
    keyIdea:
      'Project triples $(x, y, z) \\in \\mathbb{Z}_{\\ge 0}^3$ onto lattice points $(x, y)$ satisfying $ax + by \\le ab$, sum $\\lfloor a - \\frac{a}{b}x \\rfloor + 1$ over $0 \\le x \\le b$, and invoke Gauss’s general identity (Thm 7.7).',
    steps: [
      {
        label: '1. Project onto 2D lattice triangle ax + by ≤ ab',
        math: ['z = ab - ax - by \\ge 0 \\iff 0 \\le x \\le b \\text{ and } 0 \\le y \\le a - \\frac{ax}{b}'],
        note: 'Each nonnegative pair $(x, y)$ with $ax + by \\le ab$ determines a unique nonnegative integer $z = ab - ax - by$.',
        tag: 'proj-tri',
        chips: [{ text: '$0 \\le y \\le a - \\frac{ax}{b}$', tone: 'blue', tag: 'proj-tri' }],
      },
      {
        label: '2. Slice vertically over x = 0, 1, …, b and re-index k = b − x',
        math: ['N = \\sum_{x=0}^b \\left(1 + \\left\\lfloor a - \\frac{ax}{b} \\right\\rfloor\\right) = (b + 1) + \\sum_{x=0}^b \\left\\lfloor \\frac{(b - x)a}{b} \\right\\rfloor = (b + 1) + a + \\sum_{k=1}^{b-1} \\left\\lfloor \\frac{ka}{b} \\right\\rfloor'],
        note: 'The boundary term $x = 0$ contributes $\\lfloor a \\rfloor = a$, and $x = b$ contributes $0$; the remaining $b - 1$ interior slices match Gauss’s sum with $p = a, q = b$.',
        isKeyManipulation: true,
        tag: 'slice-gauss',
        chips: [{ text: '$N = a + b + 1 + \\sum_{k=1}^{b-1} \\lfloor ka/b \\rfloor$', tone: 'green', tag: 'slice-gauss' }],
      },
      {
        label: '3. Apply Thm 7.7 with d = gcd(a, b) and simplify',
        math: ['N = a + b + 1 + \\frac{(a - 1)(b - 1) + d - 1}{2} = \\frac{2a + 2b + 2 + ab - a - b + d}{2} = \\frac{(a + 1)(b + 1) + \\gcd(a, b) + 1}{2}'],
        note: 'Combining the axis counts $(a + b + 1)$ with Gauss’s interior formula yields a symmetric closed form in $a$ and $b$, reflecting the $x \\leftrightarrow y$ symmetry of the triangle.',
        isKeyManipulation: true,
        tag: 'simplex-ans',
        chips: [{ text: '$N = \\frac{(a+1)(b+1) + \\gcd(a,b) + 1}{2}$', tone: 'gold', tag: 'simplex-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alternative Solution · Positive-Triple Decomposition via WE 1.26',
        summary: 'Start from strictly positive triples (x, y, z) ∈ ℤ>0³ counted by central involution in WE 1.26, then add the boundary faces z = 0, x = 0, and y = 0.',
        steps: [
          {
            label: '1. Strictly positive triples from WE 1.26',
            math: ['\\#\\bigl\\{(x, y, z) \\in \\mathbb{Z}_{>0}^3 : ax + by + z = ab\\bigr\\} = \\frac{(a - 1)(b - 1) - (d - 1)}{2}'],
            note: 'In Chapter 1 (WE 1.26), central involution $(x, y) \\mapsto (b - x, a - y)$ inside $(0, b) \\times (0, a)$ counted strictly interior points below the diagonal.',
            tag: 'alt-we126',
            chips: [{ text: 'Interior: $\\frac{(a-1)(b-1)-(d-1)}{2}$', tone: 'blue', tag: 'alt-we126' }],
          },
          {
            label: '2. Count the three boundary faces of the simplex',
            math: [
              'z = 0 \\; (1 \\le x \\le b-1,\\; 1 \\le y \\le a-1):\\; d - 1 \\text{ diagonal points}',
              'x = 0:\\; a + 1 \\text{ points}, \\qquad y = 0:\\; b + 1 \\text{ points}, \\qquad \\text{overlap } (0,0,ab):\\; -1',
            ],
            note: 'Adding the $d - 1$ open-diagonal points and the two axes (subtracting $1$ for the shared corner $(0, 0, ab)$) accounts for every boundary triple.',
            tag: 'alt-faces',
            chips: [{ text: 'Boundary: $(d-1) + (a+1) + (b+1) - 1$', tone: 'green', tag: 'alt-faces' }],
          },
          {
            label: '3. Sum interior and boundary counts',
            math: ['N = \\frac{(a - 1)(b - 1) - d + 1}{2} + (d - 1) + (a + 1) + (b + 1) - 1 = \\frac{(a + 1)(b + 1) + d + 1}{2}'],
            note: 'Adding the interior points, diagonal points, and both axis legs (minus the double-counted origin) reproduces Gauss’s algebraic formula directly.',
            tag: 'alt-total',
            chips: [{ text: '$N = \\frac{(a+1)(b+1)+d+1}{2}$', tone: 'gold', tag: 'alt-total' }],
          },
        ],
      },
    ],
    takeaway:
      'Counting lattice points in $ax + by \\le ab$ is equivalent to summing $\\lfloor ka/b \\rfloor$; Gauss’s Identity (Thm 7.7) evaluates the sum in one algebraic line.',
    pitfall:
      'Do not confuse nonnegative triples $\\mathbb{Z}_{\\ge 0}^3$ with strictly positive ones (WE 1.26): doing so drops the boundary faces $x = 0, y = 0, z = 0$, or omits the $+1$ for $y = 0$ in each slice $0 \\le y \\le \\lfloor a - ax/b \\rfloor$.\n\nAlso remember to include the $\\gcd(a, b)$ diagonal term whenever $a$ and $b$ share a common factor.',
    relations: [
      { kind: 'requires', target: '7/thm-7.7' },
    ],
  },
  {
    id: 'we-7.16',
    chapter: 7,
    badge: 'WE 7.16',
    title: 'Telescoping τ(N) and Tail Sum at 2N',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton 6.3 Q13',
    page: 264,
    statement:
      'For any positive integer $N \\in \\mathbb{Z}_{>0}$, establish both identities: (1) $\\tau(N) = \\sum_{k=1}^N \\left(\\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor\\right)$; (2) $N = \\sum_{n=1}^{2N} \\tau(n) - \\sum_{m=1}^N \\left\\lfloor \\frac{2N}{m} \\right\\rfloor$.',
    hint:
      'Start from Theorem 7.8: $\\sum_{n=1}^M \\tau(n) = \\sum_{k=1}^M \\lfloor M/k \\rfloor$. For (1), subtract the identity at $N - 1$ from the identity at $N$; for (2), evaluate at $M = 2N$ and notice what $\\lfloor 2N/m \\rfloor$ equals for $N < m \\le 2N$.',
    keyIdea:
      'Both identities follow directly from the Floor–Divisor Summation Bridge (Thm 7.8) applied to $\\sum_{n=1}^M \\tau(n) = \\sum_{k=1}^M \\lfloor M/k \\rfloor$: take discrete differences at $N$ and $N - 1$ for Part 1, and split the $2N$ sum at $m = N$ for Part 2.',
    steps: [
      {
        label: '1. Part (1): Difference Thm 7.8 at N and N − 1',
        math: ['\\tau(N) = \\sum_{n=1}^N \\tau(n) - \\sum_{n=1}^{N-1} \\tau(n) = \\sum_{k=1}^N \\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\sum_{k=1}^{N-1} \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor = \\sum_{k=1}^N \\left(\\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor\\right)'],
        note: 'The extra term at $k = N$ vanishes because $\\lfloor (N-1)/N \\rfloor = 0$. Equivalently, $\\lfloor N/k \\rfloor - \\lfloor (N-1)/k \\rfloor$ equals $1$ when $k \\mid N$ and $0$ otherwise (the divisor indicator $\\mathbf{1}_{k \\mid N}$, used again in L3.5).',
        isKeyManipulation: true,
        tag: 'tau-diff',
        chips: [{ text: '$\\lfloor N/k \\rfloor - \\lfloor (N-1)/k \\rfloor = \\mathbf{1}_{k \\mid N}$', tone: 'blue', tag: 'tau-diff' }],
      },
      {
        label: '2. Part (2): Apply Thm 7.8 at 2N and split at m = N',
        math: ['\\sum_{n=1}^{2N} \\tau(n) - \\sum_{m=1}^N \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = \\sum_{m=1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor - \\sum_{m=1}^N \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = \\sum_{m=N+1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor'],
        note: 'Rewriting $\\sum_{n=1}^{2N} \\tau(n)$ via Theorem 7.8 turns it into $\\sum_{m=1}^{2N} \\lfloor 2N/m \\rfloor$, so subtracting the first $N$ terms cancels the entire lower half immediately.',
        tag: 'split-2n',
        chips: [{ text: 'Tail range $N+1 \\le m \\le 2N$', tone: 'green', tag: 'split-2n' }],
      },
      {
        label: '3. Every tail floor collapses identically to 1',
        math: ['N + 1 \\le m \\le 2N \\implies 1 \\le \\frac{2N}{m} < 2 \\implies \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = 1 \\implies \\sum_{m=N+1}^{2N} 1 = 2N - N = N'],
        note: 'For every $m$ in the upper half $\\{N + 1, \\dots, 2N\\}$, the ratio $2N/m$ sits strictly in $[1, 2)$, so every single floor collapses to $1$, turning $N$ terms of $1$ into the exact answer $N$.',
        isKeyManipulation: true,
        tag: 'tail-ones',
        chips: [{ text: '$\\lfloor 2N/m \\rfloor = 1$ for $m > N$', tone: 'gold', tag: 'tail-ones' }],
      },
    ],
    takeaway:
      'When $\\lfloor M/k \\rfloor$ ranges over $k > M/2$, every floor collapses identically to $1$; the exact reason Dirichlet’s Hyperbola Method only needs terms up to $\\lfloor \\sqrt{n} \\rfloor$.',
    pitfall:
      'In Part (1), verify that $\\lfloor (N - 1)/N \\rfloor = 0$ before merging $\\sum_{k=1}^N$ and $\\sum_{k=1}^{N-1}$, since dropping $k = N$ would lose the divisor $N$ itself.\n\nIn Part (2), start the tail at $m = N + 1$ rather than $m = N$, because $m = N$ contributes $\\lfloor 2N/N \\rfloor = 2$, not $1$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.8' },
      { kind: 'appliesTo', target: '7/l3.5' },
      { kind: 'motivates', target: '7/thm-7.9' },
    ],
  },
  {
    id: 'we-7.17',
    chapter: 7,
    badge: 'WE 7.17',
    title: 'Closed Form for the Non-Square Sequence',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 1.67',
    page: 265,
    statement:
      'Let $\\{a_n\\}_{n=1}^\\infty = \\{2, 3, 5, 6, 7, 8, 10, \\dots\\}$ be the increasing sequence of all positive integers that are not perfect squares. Prove that for every positive integer $n \\in \\mathbb{Z}_{>0}$, $a_n = n + \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor$.',
    hint:
      'Let $m = \\lfloor \\sqrt{n} + \\frac{1}{2} \\rfloor$, translate that floor into the strict inequality $m - \\frac{1}{2} < \\sqrt{n} < m + \\frac{1}{2}$, and square it to show that $n + m$ sits strictly between $m^2$ and $(m + 1)^2$.',
    keyIdea:
      'Set $m = \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor$. Squaring the strict sandwich $m - \\frac{1}{2} < \\sqrt{n} < m + \\frac{1}{2}$ places $n + m$ strictly between $m^2$ and $(m+1)^2$, showing that $\\{1, \\dots, n + m\\}$ contains exactly $m$ squares and therefore $n$ non-squares.',
    steps: [
      {
        label: '1. Reduce to proving m² < n + m < (m + 1)²',
        math: ['m := \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor \\ge 1, \\qquad m^2 < n + m < (m + 1)^2 \\implies a_n = n + m'],
        note: 'If $m^2 < n + m < (m+1)^2$, then $n + m$ is not a square, and the squares in $\\{1, \\dots, n + m\\}$ are precisely $1^2, 2^2, \\dots, m^2$, leaving $(n+m) - m = n$ non-squares up to $n + m$, forcing $a_n = n + m$.',
        tag: 'reduce-sq',
        chips: [{ text: '$m^2 < n+m < (m+1)^2 \\implies a_n = n+m$', tone: 'blue', tag: 'reduce-sq' }],
      },
      {
        label: '2. Strict half-integer sandwich and squaring',
        math: ['m - \\frac{1}{2} < \\sqrt{n} < m + \\frac{1}{2} \\implies m^2 - m + \\frac{1}{4} < n < m^2 + m + \\frac{1}{4}'],
        note: 'By Def 7.1, $m - \\frac{1}{2} \\le \\sqrt{n} < m + \\frac{1}{2}$; equality on the left is impossible because $(k + \\frac{1}{2})^2 = k^2 + k + \\frac{1}{4} \\notin \\mathbb{Z}$. Since $m - \\frac{1}{2} \\ge \\frac{1}{2} > 0$, squaring preserves both strict inequalities.',
        isKeyManipulation: true,
        tag: 'sq-sandwich',
        chips: [{ text: '$m^2 - m + \\tfrac{1}{4} < n < m^2 + m + \\tfrac{1}{4}$', tone: 'green', tag: 'sq-sandwich' }],
      },
      {
        label: '3. Strip 1/4 for integers and add m across all sides',
        math: ['m^2 - m + 1 \\le n \\le m^2 + m \\implies m^2 < m^2 + 1 \\le n + m \\le m^2 + 2m < (m + 1)^2'],
        note: 'Because $n$ and $m^2 \\pm m$ are integers, stripping $\\frac{1}{4}$ sharpens the bounds to $m^2 - m + 1 \\le n \\le m^2 + m$. Adding $m$ traps $n + m$ strictly inside $(m^2, (m+1)^2)$, proving $a_n = n + \\lfloor \\sqrt{n} + \\frac{1}{2} \\rfloor$.',
        isKeyManipulation: true,
        tag: 'strip-quarter',
        chips: [{ text: '$a_n = n + \\lfloor \\sqrt{n} + \\tfrac{1}{2} \\rfloor$', tone: 'gold', tag: 'strip-quarter' }],
      },
    ],
    takeaway:
      'To locate the $n$-th term of $\\mathbb{Z}_{>0} \\setminus S$, find $m$ such that $\\{1, \\dots, n + m\\}$ contains $m$ elements of $S$ and $n + m \\notin S$; for squares, squaring $m - \\frac{1}{2} < \\sqrt{n} < m + \\frac{1}{2}$ avoids casework completely.',
    pitfall:
      'Guessing $a_n = n + \\lfloor \\sqrt{n} \\rfloor$ instead of $n + \\lfloor \\sqrt{n} + \\frac{1}{2} \\rfloor$ counts only squares up to $n$ rather than up to $n + m$, so it fails whenever a new square falls inside $(n, n + \\lfloor \\sqrt{n} \\rfloor]$.\n\nFor example, at $n = 3$, $3 + \\lfloor \\sqrt{3} \\rfloor = 4 = 2^2$ lands right on a square, whereas $a_3 = 5$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
      { kind: 'appliesTo', target: '7/l1.3' },
      { kind: 'appliesTo', target: '7/l2.1' },
      { kind: 'appliesTo', target: '7/l3.1' },
    ],
  },
  {
    id: 'we-7.18',
    chapter: 7,
    badge: 'WE 7.18',
    title: "Golden Beatty Partition: Wythoff's Complement Identity",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 266,
    statement:
      'Let $\\phi = \\frac{1 + \\sqrt{5}}{2}$ be the golden ratio, and define $a_n = \\lfloor n\\phi \\rfloor$ and $b_n = \\lfloor n\\phi^2 \\rfloor$ for $n \\in \\mathbb{Z}_{>0}$. Prove that $\\{a_n\\}$ and $\\{b_n\\}$ partition $\\mathbb{Z}_{>0}$, that $b_n = a_n + n$, and that $a_{a_n + 1} = b_n + 1$ for every $n \\ge 1$.',
    hint:
      'Divide $\\phi^2 = \\phi + 1$ by $\\phi^2$ to verify Beatty’s condition (Theorem 7.10) and deduce $b_n = a_n + n$. For $a_{a_n + 1}$, write $a_n = n\\phi - \\{n\\phi\\}$ inside $(a_n + 1)\\phi$ and bound the leftover fractional term.',
    keyIdea:
      'Use $\\phi^2 = \\phi + 1$ to obtain $\\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1$ (triggering Beatty’s Theorem) and $b_n = a_n + n$, then substitute $a_n = n\\phi - \\{n\\phi\\}$ inside $(a_n + 1)\\phi$ to trap it strictly between $b_n + 1$ and $b_n + 2$.',
    steps: [
      {
        label: '1. Trigger Beatty’s Theorem and prove bₙ = aₙ + n',
        math: [
          '\\phi^2 = \\phi + 1 \\implies \\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1 \\; (\\phi, \\phi^2 \\notin \\mathbb{Q}) \\implies \\{a_n\\} \\sqcup \\{b_n\\} = \\mathbb{Z}_{>0}',
          'b_n = \\lfloor n\\phi^2 \\rfloor = \\lfloor n(\\phi + 1) \\rfloor = \\lfloor n\\phi + n \\rfloor = \\lfloor n\\phi \\rfloor + n = a_n + n',
        ],
        note: 'Because $\\sqrt{5} \\notin \\mathbb{Q}$, both $\\phi$ and $\\phi^2 = \\phi + 1$ are irrational, so Thm 7.10 applies. Also notice that $\\{n\\phi^2\\} = \\{n\\phi + n\\} = \\{n\\phi\\}$, giving $n\\phi^2 = b_n + \\{n\\phi\\}$.',
        isKeyManipulation: true,
        tag: 'wythoff-b',
        chips: [{ text: '$b_n = a_n + n,\\; \\{n\\phi^2\\} = \\{n\\phi\\}$', tone: 'blue', tag: 'wythoff-b' }],
      },
      {
        label: '2. Expand (aₙ + 1)φ in terms of bₙ and {nφ}',
        math: ['(a_n + 1)\\phi = (n\\phi + 1 - \\{n\\phi\\})\\phi = n\\phi^2 + \\phi - \\phi\\{n\\phi\\} = b_n + \\phi - (\\phi - 1)\\{n\\phi\\}'],
        note: 'Replacing $n\\phi^2$ by $b_n + \\{n\\phi\\}$ combines $+\\{n\\phi\\} - \\phi\\{n\\phi\\} = -(\\phi - 1)\\{n\\phi\\}$.',
        isKeyManipulation: true,
        tag: 'expand-aan',
        chips: [{ text: '$(a_n+1)\\phi = b_n + \\phi - (\\phi - 1)\\{n\\phi\\}$', tone: 'green', tag: 'expand-aan' }],
      },
      {
        label: '3. Trap the residual strictly inside (1, 2)',
        math: ['\\phi - 1 = \\frac{1}{\\phi},\\; 0 < \\{n\\phi\\} < 1 \\implies 1 = \\phi - \\frac{1}{\\phi} < \\phi - (\\phi - 1)\\{n\\phi\\} < \\phi < 2 \\implies a_{a_n + 1} = \\lfloor (a_n + 1)\\phi \\rfloor = b_n + 1'],
        note: 'Since $n\\phi \\notin \\mathbb{Z}$ for $n \\ge 1$, both inequalities are strict, forcing $b_n + 1 < (a_n + 1)\\phi < b_n + 2$ and hence $a_{a_n + 1} = b_n + 1$.',
        isKeyManipulation: true,
        tag: 'trap-12',
        chips: [{ text: '$a_{a_n + 1} = b_n + 1$', tone: 'gold', tag: 'trap-12' }],
      },
    ],
    takeaway:
      'When manipulating nested Beatty terms like $a_{a_n + 1}$, replace $a_n$ with $n\\alpha - \\{n\\alpha\\}$ and use $0 < \\{n\\alpha\\} < 1$ to bound the remaining linear term strictly inside $(0, 1)$ or $(1, 2)$.',
    pitfall:
      'Replacing $a_n$ by the loose bound $n\\phi - 1 < a_n < n\\phi$ instead of $a_n = n\\phi - \\{n\\phi\\}$ widens $(a_n + 1)\\phi$ to $(n\\phi^2, n\\phi^2 + \\phi)$, losing the cancellation between $\\{n\\phi^2\\} = \\{n\\phi\\}$ and $-\\phi\\{n\\phi\\}$.\n\nWithout that cancellation the interval can span two integers. Also verify $n\\phi \\notin \\mathbb{Z}$ so that $0 < \\{n\\phi\\} < 1$ is strict.',
    relations: [
      { kind: 'requires', target: '7/thm-7.10' },
    ],
  },
  {
    id: 'we-7.19',
    chapter: 7,
    badge: 'WE 7.19',
    title: '2-adic Valuation of ⌊(3 + √5)ⁿ⌋ + 1',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Olympiad Classic',
    page: 266,
    statement:
      'Prove that for every positive integer $n \\in \\mathbb{Z}_{>0}$, $\\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor$ is odd, and in fact $2^n$ divides $\\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor + 1$.',
    hint:
      'Introduce the conjugate $\\beta = 3 - \\sqrt{5} \\in (0, 1)$ and set $S_n = \\alpha^n + \\beta^n$. Relate $\\lfloor \\alpha^n \\rfloor + 1$ directly to $S_n$ via Theorem 7.11, then prove $2^n \\mid S_n$ using the second-order recurrence for $S_n$.',
    keyIdea:
      'Pair $\\alpha = 3 + \\sqrt{5}$ with $\\beta = 3 - \\sqrt{5} \\in (0, 1)$ via Thm 7.11(1) to identify $\\lfloor \\alpha^n \\rfloor + 1 = S_n = \\alpha^n + \\beta^n$, then prove $2^n \\mid S_n$ by 2-step induction on the quadratic recurrence $S_{n+2} = 6S_{n+1} - 4S_n$.',
    steps: [
      {
        label: '1. Conjugate lock identifies ⌊(3 + √5)ⁿ⌋ + 1 = Sₙ',
        math: ['\\alpha = 3 + \\sqrt{5},\\; \\beta = 3 - \\sqrt{5} \\in (0, 1) \\xrightarrow{\\text{Thm 7.11(1)}} \\lfloor \\alpha^n \\rfloor = S_n - 1 \\iff \\lfloor \\alpha^n \\rfloor + 1 = S_n'],
        note: 'Because $2 < \\sqrt{5} < 3$, we have $0 < \\beta < 1$, so $0 < \\beta^n < 1$ for every $n \\ge 1$, locking $\\lfloor \\alpha^n \\rfloor + 1 = S_n = \\alpha^n + \\beta^n$.',
        isKeyManipulation: true,
        tag: 'conj-lock-5',
        chips: [{ text: '$\\lfloor (3+\\sqrt{5})^n \\rfloor + 1 = S_n$', tone: 'blue', tag: 'conj-lock-5' }],
      },
      {
        label: '2. Minimal polynomial gives recurrence Sₙ₊₂ = 6Sₙ₊₁ − 4Sₙ',
        math: ['\\alpha + \\beta = 6, \\quad \\alpha\\beta = 9 - 5 = 4 \\implies S_0 = 2,\\; S_1 = 6,\\; S_{n+2} = 6S_{n+1} - 4S_n \\; (n \\ge 0)'],
        note: 'Both $\\alpha$ and $\\beta$ satisfy $t^2 - 6t + 4 = 0$, so multiplying by $t^n$ and adding yields the linear recurrence directly.',
        tag: 'rec-6-4',
        chips: [{ text: '$S_{n+2} = 6S_{n+1} - 4S_n$', tone: 'green', tag: 'rec-6-4' }],
      },
      {
        label: '3. Strong induction proves 2ⁿ | Sₙ (and hence ⌊αⁿ⌋ is odd)',
        math: [
          '\\text{Base: } 2^0 \\mid 2 = S_0,\\; 2^1 \\mid 6 = S_1',
          'S_k = 2^k u,\\; S_{k+1} = 2^{k+1} v \\implies S_{k+2} = 6(2^{k+1} v) - 4(2^k u) = 2^{k+2}(3v - u) \\implies 2^{k+2} \\mid S_{k+2}',
        ],
        note: 'Since $2^n \\mid S_n$ for all $n \\ge 1$, $S_n$ is even so $\\lfloor (3+\\sqrt{5})^n \\rfloor = S_n - 1$ is odd, and $2^n \\mid (\\lfloor (3+\\sqrt{5})^n \\rfloor + 1)$.',
        isKeyManipulation: true,
        tag: 'ind-2n',
        chips: [{ text: '$2^n \\mid S_n \\implies \\lfloor \\alpha^n \\rfloor$ odd', tone: 'gold', tag: 'ind-2n' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Golden-Ratio Factoring 3 ± √5 = 2φ^±2 (No Recurrence Induction)",
        summary: "Factor out $2^n$ directly using $3 \\pm \\sqrt{5} = 2\\bigl(\\tfrac{1 \\pm \\sqrt{5}}{2}\\bigr)^2$, identifying $S_n = 2^n L_{2n}$ in two lines where $L_{2n} \\in \\mathbb{Z}$ is a Lucas number.",
        steps: [
          {
            label: "1. Rewrite 3 ± √5 as twice the square of the golden ratio conjugates",
            math: [
              "\\phi = \\frac{1 + \\sqrt{5}}{2},\\; \\bar{\\phi} = \\frac{1 - \\sqrt{5}}{2} \\implies \\phi^2 = \\frac{3 + \\sqrt{5}}{2},\\; \\bar{\\phi}^2 = \\frac{3 - \\sqrt{5}}{2}",
              "3 + \\sqrt{5} = 2\\phi^2, \\qquad 3 - \\sqrt{5} = 2\\bar{\\phi}^2"
            ],
            note: "Squaring $\\phi = (1 + \\sqrt{5})/2$ gives $(6 + 2\\sqrt{5})/4 = (3 + \\sqrt{5})/2$, immediately exposing a hidden factor of $2$ inside $3 + \\sqrt{5}$ and $3 - \\sqrt{5}$.",
            isKeyManipulation: true,
            tag: "we-7.19-alt-1",
            chips: [
              {
                text: "$3 \\pm \\sqrt{5} = 2\\phi^{\\pm 2}$",
                tone: "blue",
                tag: "we-7.19-alt-1"
              }
            ]
          },
          {
            label: "2. Pull 2ⁿ straight out of Sₙ = (3 + √5)ⁿ + (3 − √5)ⁿ",
            math: [
              "\\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor + 1 = (3 + \\sqrt{5})^n + (3 - \\sqrt{5})^n = 2^n \\bigl(\\phi^{2n} + \\bar{\\phi}^{2n}\\bigr)"
            ],
            note: "Because $0 < (3 - \\sqrt{5})^n < 1$ and $S_n \\in \\mathbb{Z}$, we have $\\lfloor (3 + \\sqrt{5})^n \\rfloor + 1 = S_n = 2^n(\\phi^{2n} + \\bar{\\phi}^{2n})$.",
            tag: "we-7.19-alt-2",
            chips: [
              {
                text: "$S_n = 2^n(\\phi^{2n} + \\bar{\\phi}^{2n})$",
                tone: "gold",
                tag: "we-7.19-alt-2"
              }
            ]
          },
          {
            label: "3. Verify φ^(2n) + φ̄^(2n) ∈ ℤ via Theorem 7.11",
            math: [
              "\\phi + \\bar{\\phi} = 1 \\in \\mathbb{Z},\\; \\phi\\bar{\\phi} = -1 \\in \\mathbb{Z} \\implies L_{2n} := \\phi^{2n} + \\bar{\\phi}^{2n} \\in \\mathbb{Z} \\implies 2^n \\mid S_n"
            ],
            note: "Since $\\phi$ and $\\bar{\\phi}$ are roots of the monic integer polynomial $t^2 - t - 1$, Newton’s sums (Theorem 7.11) guarantee $L_{2n} = \\phi^{2n} + \\bar{\\phi}^{2n} \\in \\mathbb{Z}$, proving $2^n \\mid S_n$ immediately.",
            tag: "we-7.19-alt-3",
            chips: [
              {
                text: "$S_n = 2^n L_{2n} \\implies 2^n \\mid S_n$",
                tone: "green",
                tag: "we-7.19-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'The conjugate $\\beta = 3 - \\sqrt{5}$ does two jobs at once: $0 < \\beta < 1$ converts $\\lfloor \\alpha^n \\rfloor + 1$ into $S_n$, while the minimal polynomial $t^2 - 6t + 4$ gives $S_{n+2} = 6S_{n+1} - 4S_n$, whose factor $4 = 2^2$ preserves $2^n \\mid S_n$ across the induction.',
    pitfall:
      'Always verify $0 < 3 - \\sqrt{5} < 1$ explicitly, because a negative conjugate or one above $1$ breaks $\\lfloor \\alpha^n \\rfloor + 1 = S_n$.\n\nAlso use two-step strong induction from $(k, k + 1)$ to $k + 2$ rather than a one-step induction: $S_{k+2} = 6S_{k+1} - 4S_k$ needs both $2^{k+1} \\mid S_{k+1}$ and $2^k \\mid S_k$ so that $2 \\cdot 2^{k+1}$ and $4 \\cdot 2^k$ both supply $2^{k+2}$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.11' },
    ],
  },
  {
    id: 'we-7.20',
    chapter: 7,
    badge: 'WE 7.20',
    title: 'Decoupling Coupled Floor–Fractional Systems',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 1.58 / Australia 1999',
    page: 267,
    statement:
      'Solve the following system of equations over $\\mathbb{R}$: $x + \\lfloor y \\rfloor + \\{z\\} = 200.0$, $\\{x\\} + y + \\lfloor z \\rfloor = 190.1$, $\\lfloor x \\rfloor + \\{y\\} + z = 178.8$.',
    hint:
      'Add all three equations together first and simplify using $t + \\lfloor t \\rfloor + \\{t\\} = 2t$ to obtain $x + y + z$. Subtract each original equation from that sum to isolate one integer floor plus one fractional part.',
    keyIdea:
      'Since each variable appears once as $t$, once as $\\lfloor t \\rfloor$, and once as $\\{t\\}$, summing all three equations uses $t + \\lfloor t \\rfloor + \\{t\\} = 2t$ to yield $x + y + z = 284.45$. Subtracting each equation from $x + y + z$ then isolates one integer floor plus one fractional part.',
    steps: [
      {
        label: '1. Sum all three equations using t + ⌊t⌋ + {t} = 2t',
        math: ['(x + \\lfloor x \\rfloor + \\{x\\}) + (y + \\lfloor y \\rfloor + \\{y\\}) + (z + \\lfloor z \\rfloor + \\{z\\}) = 2(x + y + z) = 200.0 + 190.1 + 178.8 = 568.9'],
        note: 'Because $t + \\lfloor t \\rfloor + \\{t\\} = 2t$ for every real number $t$, adding all three equations eliminates all floors and fractional parts at once, giving $x + y + z = 568.9 / 2 = 284.45$.',
        isKeyManipulation: true,
        tag: 'sum-sys',
        chips: [{ text: '$x + y + z = 284.45$', tone: 'blue', tag: 'sum-sys' }],
      },
      {
        label: '2. Subtract each equation from x + y + z to isolate n + f = c',
        math: [
          '\\{y\\} + \\lfloor z \\rfloor = 284.45 - 200.0 = 84.45',
          '\\lfloor x \\rfloor + \\{z\\} = 284.45 - 190.1 = 94.35, \\qquad \\{x\\} + \\lfloor y \\rfloor = 284.45 - 178.8 = 105.65',
        ],
        note: 'Using $t - \\lfloor t \\rfloor = \\{t\\}$ and $t - \\{t\\} = \\lfloor t \\rfloor$, each subtraction decouples cleanly into a single integer plus a single fractional part in $[0, 1)$.',
        isKeyManipulation: true,
        tag: 'sub-decouple',
        chips: [{ text: 'Integer $+$ fractional $=$ constant', tone: 'green', tag: 'sub-decouple' }],
      },
      {
        label: '3. Match integer and fractional parts to reassemble (x, y, z)',
        math: [
          '(\\lfloor z \\rfloor, \\{y\\}) = (84, 0.45), \\qquad (\\lfloor x \\rfloor, \\{z\\}) = (94, 0.35), \\qquad (\\lfloor y \\rfloor, \\{x\\}) = (105, 0.65)',
          '(x, y, z) = (94.65,\\; 105.45,\\; 84.35)',
        ],
        note: 'Reassembling $t = \\lfloor t \\rfloor + \\{t\\}$ produces the unique real solution $(94.65, 105.45, 84.35)$ (quick check: $94.65 + 105 + 0.35 = 200.0$).',
        tag: 'reassemble',
        chips: [{ text: '$(x, y, z) = (94.65, 105.45, 84.35)$', tone: 'gold', tag: 'reassemble' }],
      },
    ],
    takeaway:
      'Whenever a symmetric system mixes $x, \\lfloor y \\rfloor, \\{z\\}$ cyclically, sum all equations to find $x + y + z$, then subtract each equation individually to decouple into $\\text{integer} + \\text{fractional} = \\text{constant}$.',
    pitfall:
      'During reassembly, take care not to mix different variables’ integer and fractional parts, such as combining $\\lfloor z \\rfloor = 84$ with $\\{y\\} = 0.45$ instead of $\\{z\\} = 0.35$ from the next equation.\n\nOn similar systems with negative constants, remember that $n + f = -12.35$ forces $n = -13$ and $f = 0.65$, not $n = -12$ and $f = -0.35$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
];
