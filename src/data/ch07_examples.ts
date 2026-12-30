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
      'Use Theorem 7.2(1) to subtract $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$ from both sides so the inequality depends only on the fractional parts $\\{x\\}$ and $\\{y\\}$ in $[0, 1)$. Assume $\\{x\\} \\ge \\{y\\}$ and split at $\\{x\\} = \\frac{1}{2}$ and $\\{x\\} + \\{y\\} = 1$.',
    keyIdea:
      'Strip out the integer anchors $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$ using integer-shift invariance (Thm 7.2(1)) so only fractional parts $\\{x\\}, \\{y\\} \\in [0, 1)$ remain, then order $\\{x\\} \\ge \\{y\\}$.',
    steps: [
      {
        label: '1. Reduce to the unit square [0, 1)² via shift invariance',
        whyMove:
          'Floor inequalities in $x$ and $y$ carry redundant integer shifts; pulling $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$ out of every floor collapses the entire problem onto the unit square $[0, 1)^2$.',
        lines: [
          {
            math: 'x = \\lfloor x \\rfloor + \\{x\\}, \\quad y = \\lfloor y \\rfloor + \\{y\\} \\qquad (\\{x\\}, \\{y\\} \\in [0, 1))',
            reason: 'Decompose $x$ and $y$ into their integer and fractional parts via Def 7.1.',
          },
          {
            math: '\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor = 2\\lfloor x \\rfloor + 2\\lfloor y \\rfloor + \\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor',
            reason: 'Pull the integers $2\\lfloor x \\rfloor$ and $2\\lfloor y \\rfloor$ outside the floors by integer-shift invariance (Thm 7.2(1)).',
          },
          {
            math: '\\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor x + y \\rfloor = 2\\lfloor x \\rfloor + 2\\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor',
            reason: 'Extract $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ from $\\lfloor x + y \\rfloor$ by Thm 7.2(1) to match the same integer prefix.',
          },
          {
            math: '\\text{Target reduces to: } \\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor',
            reason: 'Canceling $2\\lfloor x \\rfloor + 2\\lfloor y \\rfloor$ from both sides removes all integer dependence.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Because the reduced inequality is symmetric in $\\{x\\}$ and $\\{y\\}$, ordering $\\{x\\} \\ge \\{y\\}$ lets the single term $\\lfloor 2\\{x\\} \\rfloor$ dominate $\\lfloor \\{x\\} + \\{y\\} \\rfloor$ without any case splits.',
        lines: [
          {
            math: '\\text{WLOG } \\{x\\} \\ge \\{y\\} \\ge 0 \\implies 2\\{x\\} \\ge \\{x\\} + \\{y\\} \\quad \\text{and} \\quad 2\\{y\\} \\ge 0',
            reason: 'Symmetry in $(x, y)$ allows us to assume $\\{x\\} \\ge \\{y\\}$.',
          },
          {
            math: '\\lfloor 2\\{x\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor \\quad \\text{and} \\quad \\lfloor 2\\{y\\} \\rfloor \\ge 0',
            reason: 'Apply monotonicity of the floor function (Thm 7.2(3)) to both inequalities.',
          },
          {
            math: '\\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor \\ge \\lfloor 2\\{x\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor',
            reason: 'Adding the nonnegative integer $\\lfloor 2\\{y\\} \\rfloor$ establishes the target inequality across $[0, 1)^2$.',
            highlight: true,
          },
        ],
        math: ['\\{x\\} \\ge \\{y\\} \\ge 0 \\implies \\lfloor 2\\{y\\} \\rfloor \\ge 0 \\text{ and } 2\\{x\\} \\ge \\{x\\} + \\{y\\} \\implies \\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor \\ge \\lfloor 2\\{x\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor'],
        note: 'By symmetry we may assume $\\{x\\} \\ge \\{y\\}$; monotonicity of the floor (Thm 7.2(3)) establishes the inequality in one line.',
        isKeyManipulation: true,
        tag: 'sym-ineq',
        chips: [{ text: '$\\lfloor 2\\{x\\} \\rfloor \\ge \\lfloor \\{x\\} + \\{y\\} \\rfloor$', tone: 'green', tag: 'sym-ineq' }],
      },
      {
        label: '3. Classify exact equality on the four half-unit quadrants',
        whyMove:
          'On $[0, 1)^2$, the terms $\\lfloor 2\\{x\\} \\rfloor$ and $\\lfloor 2\\{y\\} \\rfloor$ jump only across $1/2$ while $\\lfloor \\{x\\} + \\{y\\} \\rfloor$ jumps only across the diagonal $\\{x\\} + \\{y\\} = 1$, partitioning the square cleanly.',
        lines: [
          {
            math: '\\{x\\}, \\{y\\} \\in \\left[0, \\tfrac{1}{2}\\right) \\implies \\lfloor 2\\{x\\} \\rfloor = \\lfloor 2\\{y\\} \\rfloor = 0,\\; \\{x\\} + \\{y\\} < 1 \\implies 0 + 0 = 0 \\; (\\text{equality})',
            reason: 'When both fractional parts stay below $1/2$, both sides equal $0$.',
          },
          {
            math: '\\{x\\}, \\{y\\} \\in \\left[\\tfrac{1}{2}, 1\\right) \\implies \\lfloor 2\\{x\\} \\rfloor = \\lfloor 2\\{y\\} \\rfloor = 1,\\; \\{x\\} + \\{y\\} < 2 \\implies 1 + 1 = 2 > 1 = \\lfloor \\{x\\} + \\{y\\} \\rfloor \\; (\\text{strict})',
            reason: 'When both fractional parts are at least $1/2$, the LHS reaches $2$ while the RHS is capped at $1$.',
          },
          {
            math: '\\min(\\{x\\}, \\{y\\}) < \\tfrac{1}{2} \\le \\max(\\{x\\}, \\{y\\}) \\implies \\lfloor 2\\{x\\} \\rfloor + \\lfloor 2\\{y\\} \\rfloor = 1 = \\lfloor \\{x\\} + \\{y\\} \\rfloor \\iff \\{x\\} + \\{y\\} \\ge 1',
            reason: 'In the mixed quadrants the LHS equals $1$, so equality holds iff the sum $\\{x\\} + \\{y\\}$ crosses $1$.',
            highlight: true,
          },
        ],
        math: [
          '\\{x\\}, \\{y\\} < \\tfrac{1}{2}:\\; 0 + 0 = 0 \\;(\\text{eq.}); \\qquad \\{x\\}, \\{y\\} \\ge \\tfrac{1}{2}:\\; 1 + 1 = 2 > 1 \\;(\\text{strict})',
          '\\min(\\{x\\}, \\{y\\}) < \\tfrac{1}{2} \\le \\max(\\{x\\}, \\{y\\}):\\; 1 = \\lfloor \\{x\\} + \\{y\\} \\rfloor \\iff \\{x\\} + \\{y\\} \\ge 1',
        ],
        note: 'Equality holds if and only if either $\\max(\\{x\\}, \\{y\\}) < \\tfrac{1}{2}$, or $\\min(\\{x\\}, \\{y\\}) < \\tfrac{1}{2} \\le \\max(\\{x\\}, \\{y\\})$ with $\\{x\\} + \\{y\\} \\ge 1$.',
        tag: 'eq-quad',
        chips: [{ text: 'Strict iff $\\{x\\},\\{y\\} \\ge \\tfrac{1}{2}$ or mixed with $\\{x\\}+\\{y\\}<1$', tone: 'gold', tag: 'eq-quad' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Hermite n = 2 Identity Collapse (Zero Quadrant Casework)",
        summary: "Substitute $\\lfloor 2x \\rfloor = \\lfloor x \\rfloor + \\lfloor x + \\tfrac{1}{2} \\rfloor$ (and likewise for $y$) to cancel $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ and finish in one line via the strict lower floor bound.",
        steps: [
          {
            label: "1. Apply Hermite n = 2 to cancel ⌊x⌋ + ⌊y⌋",
            whyMove:
              "Expanding $\\lfloor 2x \\rfloor$ and $\\lfloor 2y \\rfloor$ via Hermite’s $n = 2$ identity exposes an explicit copy of $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ on the left that cancels directly against the right.",
            lines: [
              {
                math: "\\lfloor 2x \\rfloor = \\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor, \\qquad \\lfloor 2y \\rfloor = \\lfloor y \\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor",
                reason: "Apply Hermite’s Identity (Thm 7.5) with $n = 2$ to both terms on the left-hand side."
              },
              {
                math: "\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor \\ge \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor x + y \\rfloor \\iff \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor \\ge \\lfloor x + y \\rfloor",
                reason: "Subtract $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ from both sides to isolate the shifted-floor inequality.",
                highlight: true
              }
            ],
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
            whyMove:
              "Each shifted floor exceeds its argument minus $1$; summing the two strict bounds places an integer strictly above $(x + y) - 1$, where the smallest possible integer is $\\lfloor x + y \\rfloor$.",
            lines: [
              {
                math: "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor > \\left(x + \\frac{1}{2}\\right) - 1 = x - \\frac{1}{2}, \\qquad \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor > y - \\frac{1}{2}",
                reason: "Every real number exceeds its floor by less than $1$, giving the strict lower bound $\\lfloor x + \\frac{1}{2} \\rfloor > x - \\frac{1}{2}$ (Def 7.1)."
              },
              {
                math: "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor > (x + y) - 1",
                reason: "Adding the two strict inequalities clears the $\\pm 1/2$ constants cleanly."
              },
              {
                math: "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor \\in \\mathbb{Z} \\implies \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor \\ge \\lfloor x + y \\rfloor",
                reason: "The least integer strictly greater than $x + y - 1$ is $\\lfloor x + y \\rfloor$ by Def 7.1.",
                highlight: true
              }
            ],
            math: [
              "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor > x - \\frac{1}{2}, \\qquad \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor > y - \\frac{1}{2}",
              "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor > (x + y) - 1 \\implies \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor \\ge \\lfloor x + y \\rfloor"
            ],
            note: "Because every floor strictly exceeds its argument minus $1$, adding the two strict bounds places the integer $\\lfloor x + \\frac{1}{2} \\rfloor + \\lfloor y + \\frac{1}{2} \\rfloor$ strictly above $x + y - 1$. The smallest integer strictly above $x + y - 1$ is $\\lfloor x + y \\rfloor$, proving the inequality with zero casework.",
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
            whyMove:
              "Rewrite each floor as argument minus fractional part so the equality condition condenses into one inequality on shifted fractional parts.",
            lines: [
              {
                math: "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor - \\lfloor x + y \\rfloor = 1 + \\{x + y\\} - \\left\\{x + \\frac{1}{2}\\right\\} - \\left\\{y + \\frac{1}{2}\\right\\}",
                reason: "Replace each floor by argument minus fractional part; the linear parts simplify to $(x + \\frac{1}{2}) + (y + \\frac{1}{2}) - (x + y) = 1$."
              },
              {
                math: "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor = \\lfloor x + y \\rfloor \\iff \\left\\{x + \\frac{1}{2}\\right\\} + \\left\\{y + \\frac{1}{2}\\right\\} = 1 + \\{x + y\\} \\iff \\left\\{x + \\frac{1}{2}\\right\\} + \\left\\{y + \\frac{1}{2}\\right\\} \\ge 1",
                reason: "Since $\\{x + \\frac{1}{2}\\} + \\{y + \\frac{1}{2}\\} \\in [0, 2)$ equals either $\\{x + y\\}$ or $1 + \\{x + y\\}$, the difference vanishes iff the sum is at least $1$.",
                highlight: true
              }
            ],
            math: [
              "\\left\\lfloor x + \\frac{1}{2} \\right\\rfloor + \\left\\lfloor y + \\frac{1}{2} \\right\\rfloor = \\lfloor x + y \\rfloor \\iff \\left\\{x + \\frac{1}{2}\\right\\} + \\left\\{y + \\frac{1}{2}\\right\\} \\ge 1"
            ],
            note: "Rewriting each floor as argument minus fractional part shows that the difference $\\lfloor x + \\frac{1}{2} \\rfloor + \\lfloor y + \\frac{1}{2} \\rfloor - \\lfloor x + y \\rfloor$ equals $1 + \\{x + y\\} - \\{x + \\frac{1}{2}\\} - \\{y + \\frac{1}{2}\\}$, which vanishes if and only if $\\{x + \\frac{1}{2}\\} + \\{y + \\frac{1}{2}\\} \\ge 1$.",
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
        whyMove:
          'Because every shift $k/100$ ($19 \\le k \\le 91$) lies strictly between $0$ and $1$, each summand equals either $m = \\lfloor r \\rfloor$ or $m + 1$, so dividing $546$ by the term count locks $m$ uniquely.',
        lines: [
          {
            math: '\\#\\text{terms} = 91 - 19 + 1 = 73, \\qquad 0 < \\frac{19}{100} \\le \\frac{k}{100} \\le \\frac{91}{100} < 1',
            reason: 'Count the inclusive index range $19 \\le k \\le 91$ carefully and confirm every shift sits in $(0, 1)$.',
          },
          {
            math: 'm := \\lfloor r \\rfloor \\implies \\left\\lfloor r + \\frac{k}{100} \\right\\rfloor \\in \\{m,\\; m + 1\\} \\implies 73m \\le 546 \\le 73(m + 1)',
            reason: 'By Thm 7.2(4), adding a number in $(0, 1)$ either leaves $\\lfloor r \\rfloor$ unchanged or raises it by $1$.',
          },
          {
            math: '73 \\cdot 7 = 511 < 546 < 584 = 73 \\cdot 8 \\implies m = \\lfloor r \\rfloor = 7',
            reason: 'Since $546$ sits strictly between $73 \\cdot 7$ and $73 \\cdot 8$, only $m = 7$ satisfies the bounds.',
            highlight: true,
          },
        ],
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
        whyMove:
          'The summands are non-decreasing in $k$ and take only the values $7$ and $8$, so the remainder $546 - 73 \\cdot 7$ counts the exact number of $8$s at the tail and pinpoints the unique jump index.',
        lines: [
          {
            math: '\\#\\bigl\\{k : \\lfloor r + k/100 \\rfloor = 8\\bigr\\} = 546 - 73 \\cdot 7 = 546 - 511 = 35',
            reason: 'Each term equal to $8$ contributes $+1$ above the baseline sum $73 \\cdot 7 = 511$.',
          },
          {
            math: '\\#\\bigl\\{k : \\lfloor r + k/100 \\rfloor = 7\\bigr\\} = 73 - 35 = 38 \\implies \\text{last } 7 \\text{ occurs at } k = 19 + 38 - 1 = 56',
            reason: 'Monotonicity (Thm 7.2(3)) places all $38$ copies of $7$ first, spanning $k = 19, \\dots, 56$.',
          },
          {
            math: '\\left\\lfloor r + \\frac{56}{100} \\right\\rfloor = 7 \\quad \\text{and} \\quad \\left\\lfloor r + \\frac{57}{100} \\right\\rfloor = 8',
            reason: 'The floor jumps from $7$ to $8$ strictly between $k = 56$ and $k = 57$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Translate the two adjacent floor equations at $k = 56$ and $k = 57$ back into inequalities on $r$, then multiply by $100$ to read off $\\lfloor 100r \\rfloor$ in one step.',
        lines: [
          {
            math: 'r + \\frac{56}{100} < 8 \\le r + \\frac{57}{100}',
            reason: 'By Def 7.1, $\\lfloor r + 0.56 \\rfloor = 7$ forces $r + 0.56 < 8$, while $\\lfloor r + 0.57 \\rfloor = 8$ forces $r + 0.57 \\ge 8$.',
          },
          {
            math: '8 - \\frac{57}{100} \\le r < 8 - \\frac{56}{100} \\iff 7.43 \\le r < 7.44',
            reason: 'Isolate $r$ inside a single hundredth-wide half-open interval, preserving strictness on the right.',
          },
          {
            math: '743 \\le 100r < 744 \\implies \\lfloor 100r \\rfloor = 743',
            reason: 'Scaling by $100$ traps $100r$ inside $[743, 744)$, fixing $\\lfloor 100r \\rfloor = 743$ (matching Hermite’s jump at $k = 100 - 43 = 57$).',
            highlight: true,
          },
        ],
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
        whyMove:
          'Splitting $\\frac{x + 2^k}{2^{k+1}}$ into $\\frac{x}{2^{k+1}} + \\frac{1}{2}$ exposes the $+1/2$ signature of Hermite’s $n = 2$ identity, turning every summand into a telescoping difference.',
        lines: [
          {
            math: '\\frac{x + 2^k}{2^{k+1}} = \\frac{x}{2^{k+1}} + \\frac{1}{2}',
            reason: 'Divide each numerator term by $2^{k+1}$ to separate the constant shift $1/2$.',
          },
          {
            math: '\\left\\lfloor \\frac{x}{2^{k+1}} \\right\\rfloor + \\left\\lfloor \\frac{x}{2^{k+1}} + \\frac{1}{2} \\right\\rfloor = \\left\\lfloor 2 \\cdot \\frac{x}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^k} \\right\\rfloor',
            reason: 'Apply Hermite’s Identity (Thm 7.5) with $n = 2$ directly to $x / 2^{k+1}$.',
          },
          {
            math: '\\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^k} \\right\\rfloor - \\left\\lfloor \\frac{x}{2^{k+1}} \\right\\rfloor',
            reason: 'Rearranging turns every term $k \\ge 0$ into a consecutive dyadic difference.',
            highlight: true,
          },
        ],
        math: ['\\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^{k+1}} + \\frac{1}{2} \\right\\rfloor = \\left\\lfloor \\frac{x}{2^k} \\right\\rfloor - \\left\\lfloor \\frac{x}{2^{k+1}} \\right\\rfloor'],
        note: 'Factoring $2^k / 2^{k+1} = 1/2$ inside the floor matches Hermite’s dyadic identity exactly for every $k \\ge 0$.',
        isKeyManipulation: true,
        tag: 'dyadic-split',
        chips: [{ text: '$\\lfloor \\frac{x+2^k}{2^{k+1}} \\rfloor = \\lfloor \\frac{x}{2^k} \\rfloor - \\lfloor \\frac{x}{2^{k+1}} \\rfloor$', tone: 'blue', tag: 'dyadic-split' }],
      },
      {
        label: '2. Collapse the K-th partial sum',
        whyMove:
          'Sum up to a finite cutoff $K$ before taking the limit so pairwise cancellation leaves an explicit tail term $-\\lfloor x / 2^{K+1} \\rfloor$ whose sign we can evaluate cleanly.',
        lines: [
          {
            math: '\\sum_{k=0}^{K} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\sum_{k=0}^{K} \\left(\\left\\lfloor \\frac{x}{2^k} \\right\\rfloor - \\left\\lfloor \\frac{x}{2^{k+1}} \\right\\rfloor\\right)',
            reason: 'Substitute the telescoping identity from Step 1 into the $K$-th partial sum.',
          },
          {
            math: '\\sum_{k=0}^{K} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\lfloor x \\rfloor - \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor',
            reason: 'All intermediate terms $\\lfloor x/2^1 \\rfloor, \\dots, \\lfloor x/2^K \\rfloor$ cancel pairwise, leaving only the start and tail.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=0}^{K} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\lfloor x \\rfloor - \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor'],
        note: 'Consecutive terms cancel pairwise from $k = 0$ up to $k = K$, leaving only the first term $\\lfloor x \\rfloor$ and the tail $-\\lfloor x / 2^{K+1} \\rfloor$.',
        isKeyManipulation: true,
        tag: 'tele-partial',
        chips: [{ text: 'Partial sum $= \\lfloor x \\rfloor - \\lfloor x / 2^{K+1} \\rfloor$', tone: 'green', tag: 'tele-partial' }],
      },
      {
        label: '3. Evaluate the tail for x ≥ 0 vs. x < 0',
        whyMove:
          'Because the floor function jumps discontinuously at $0$, test the tail $\\lfloor x / 2^{K+1} \\rfloor$ separately for $x \\ge 0$ (approaching $0$ from above) and $x < 0$ (approaching $0$ from below).',
        lines: [
          {
            math: 'x \\ge 0,\\; 2^{K+1} > x \\implies 0 \\le \\frac{x}{2^{K+1}} < 1 \\implies \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor = 0 \\implies \\sum_{k=0}^{\\infty} = \\lfloor x \\rfloor',
            reason: 'Once $2^{K+1} > x \\ge 0$, the tail floor stabilizes at $0$ and all later terms vanish.',
            highlight: true,
          },
          {
            math: 'x < 0,\\; 2^K > |x| \\implies -1 < \\frac{x}{2^{K+1}} < 0 \\implies \\left\\lfloor \\frac{x}{2^{K+1}} \\right\\rfloor = -1',
            reason: 'For negative $x$, $x / 2^{K+1}$ approaches $0$ from the left, so its floor freezes at $-1$ rather than $0$.',
          },
          {
            math: 'x < 0 \\implies \\sum_{k=0}^{\\infty} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\lfloor x \\rfloor - (-1) = \\lfloor x \\rfloor + 1',
            reason: 'Subtracting the frozen negative tail $-1$ shifts the infinite sum up to $\\lfloor x \\rfloor + 1$.',
            highlight: true,
          },
        ],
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
            whyMove:
              "To interpret each summand combinatorially over $\\{1, \\dots, N\\}$, first strip the fractional part of $x$ using nesting collapse so the real argument $x \\ge 0$ becomes the integer $N = \\lfloor x \\rfloor$.",
            lines: [
              {
                math: "N := \\lfloor x \\rfloor \\ge 0 \\implies \\lfloor x + 2^k \\rfloor = N + 2^k",
                reason: "Integer-shift invariance (Thm 7.2(1)) pulls the integer $2^k$ outside the floor."
              },
              {
                math: "\\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{\\lfloor x + 2^k \\rfloor}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor \\qquad (\\forall\\, k \\ge 0)",
                reason: "Nesting collapse (Lem 7.3(1)) with positive integer denominator $2^{k+1}$ replaces $x$ by $N = \\lfloor x \\rfloor$.",
                highlight: true
              }
            ],
            math: [
              "N := \\lfloor x \\rfloor \\ge 0 \\implies \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor = \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor \\qquad (\\forall\\, k \\ge 0)"
            ],
            note: "Because $2^k$ and $2^{k+1}$ are positive integers, replacing $x$ by $\\lfloor x \\rfloor = N$ leaves $\\lfloor (x + 2^k)/2^{k+1} \\rfloor$ unchanged by Theorem 7.2(1) and Lemma 7.3(1).",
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
            whyMove:
              "Recognize $(N + 2^k)/2^{k+1}$ as the upper bound on $j$ in $2^k(2j - 1) \\le N$, matching the exact count of integers in $\\{1, \\dots, N\\}$ with $2$-adic valuation $k$.",
            lines: [
              {
                math: "v_2(m) = k \\iff m = 2^k(2j - 1) \\quad \\text{for a unique } j \\in \\mathbb{Z}_{>0}",
                reason: "Factoring out all $k$ powers of $2$ leaves an odd positive cofactor $2j - 1$."
              },
              {
                math: "2^k(2j - 1) \\le N \\iff 2j - 1 \\le \\frac{N}{2^k} \\iff 1 \\le j \\le \\frac{N + 2^k}{2^{k+1}}",
                reason: "Divide by $2^k$, add $1$, and divide by $2$ to isolate the integer parameter $j$."
              },
              {
                math: "\\#\\bigl\\{m \\in \\{1, \\dots, N\\} : v_2(m) = k\\bigr\\} = \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor",
                reason: "By Lem 7.3(2), the count of positive integers $j$ up to $(N + 2^k)/2^{k+1}$ equals its floor.",
                highlight: true
              }
            ],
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
            whyMove:
              "Every positive integer in $\\{1, \\dots, N\\}$ has a unique $2$-adic valuation $k \\ge 0$, so summing the disjoint bucket sizes recovers $N = \\lfloor x \\rfloor$ directly.",
            lines: [
              {
                math: "\\{1, \\dots, N\\} = \\bigsqcup_{k=0}^{\\infty} \\bigl\\{m \\in \\{1, \\dots, N\\} : v_2(m) = k\\bigr\\}",
                reason: "The $2$-adic valuation buckets partition $\\{1, \\dots, N\\}$ disjointly (becoming empty once $2^k > N$)."
              },
              {
                math: "\\sum_{k=0}^{\\infty} \\left\\lfloor \\frac{N + 2^k}{2^{k+1}} \\right\\rfloor = \\sum_{k=0}^{\\infty} \\#\\{1 \\le m \\le N : v_2(m) = k\\} = N = \\lfloor x \\rfloor",
                reason: "Summing cardinalities across a disjoint partition of $\\{1, \\dots, N\\}$ yields $N = \\lfloor x \\rfloor$.",
                highlight: true
              }
            ],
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
        whyMove:
          'Because $z$ enters with coefficient $1$, eliminating $z = ab - ax - by \\ge 0$ projects the 3D simplex bijectively onto a 2D right lattice triangle.',
        lines: [
          {
            math: 'z = ab - ax - by \\ge 0 \\iff ax + by \\le ab \\qquad (x, y \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Every nonnegative pair $(x, y)$ with $ax + by \\le ab$ fixes $z \\in \\mathbb{Z}_{\\ge 0}$ uniquely.',
          },
          {
            math: '0 \\le x \\le b \\quad \\text{and} \\quad 0 \\le y \\le a - \\frac{ax}{b} = \\frac{(b - x)a}{b}',
            reason: 'Solving $by \\le ab - ax$ for $y$ expresses the vertical slice height at each column $x$.',
            highlight: true,
          },
        ],
        math: ['z = ab - ax - by \\ge 0 \\iff 0 \\le x \\le b \\text{ and } 0 \\le y \\le a - \\frac{ax}{b}'],
        note: 'Each nonnegative pair $(x, y)$ with $ax + by \\le ab$ determines a unique nonnegative integer $z = ab - ax - by$.',
        tag: 'proj-tri',
        chips: [{ text: '$0 \\le y \\le a - \\frac{ax}{b}$', tone: 'blue', tag: 'proj-tri' }],
      },
      {
        label: '2. Slice vertically over x = 0, 1, …, b and reverse the index',
        whyMove:
          'Count each vertical column $x = 0, \\dots, b$ as a floor, peel off the two boundary columns $x = 0$ and $x = b$, and reverse the index $x \\mapsto b - x$ so the interior slices match Gauss’s standard sum.',
        lines: [
          {
            math: '\\#\\text{triples} = \\sum_{x=0}^{b} \\left(1 + \\left\\lfloor \\frac{(b - x)a}{b} \\right\\rfloor\\right) = (b + 1) + \\sum_{k=0}^{b} \\left\\lfloor \\frac{ka}{b} \\right\\rfloor',
            reason: 'Column $x$ has $1 + \\lfloor (b - x)a/b \\rfloor$ points (including $y = 0$); re-indexing $k = b - x$ reverses the sum.',
          },
          {
            math: 'k = 0 \\mapsto \\left\\lfloor 0 \\right\\rfloor = 0, \\qquad k = b \\mapsto \\left\\lfloor a \\right\\rfloor = a',
            reason: 'Separate the two endpoint columns $k = 0$ and $k = b$ to expose the open range $1 \\le k \\le b - 1$.',
          },
          {
            math: '\\#\\text{triples} = a + b + 1 + \\sum_{k=1}^{b-1} \\left\\lfloor \\frac{ka}{b} \\right\\rfloor',
            reason: 'The interior sum matches Gauss’s Lattice-Point Identity (Thm 7.7) applied to $(a, b)$.',
            highlight: true,
          },
        ],
        math: ['\\#\\text{triples} = \\sum_{x=0}^b \\left(1 + \\left\\lfloor a - \\frac{ax}{b} \\right\\rfloor\\right) = (b + 1) + \\sum_{x=0}^b \\left\\lfloor \\frac{(b - x)a}{b} \\right\\rfloor = a + b + 1 + \\sum_{k=1}^{b-1} \\left\\lfloor \\frac{ka}{b} \\right\\rfloor'],
        note: 'The boundary term $x = 0$ contributes $\\lfloor a \\rfloor = a$, and $x = b$ contributes $0$; the remaining $b - 1$ interior slices match Gauss’s sum on $(a, b)$.',
        isKeyManipulation: true,
        tag: 'slice-gauss',
        chips: [{ text: '$a + b + 1 + \\sum_{k=1}^{b-1} \\lfloor ka/b \\rfloor$', tone: 'green', tag: 'slice-gauss' }],
      },
      {
        label: '3. Apply Thm 7.7 and simplify',
        whyMove:
          'Evaluate the interior floor sum in one line with the general Gauss formula (keeping the $\\gcd(a, b)$ diagonal term) and combine everything over denominator $2$.',
        lines: [
          {
            math: '\\sum_{k=1}^{b-1} \\left\\lfloor \\frac{ka}{b} \\right\\rfloor = \\frac{(a - 1)(b - 1) + \\gcd(a, b) - 1}{2}',
            reason: 'Apply the general Gauss Lattice-Point Identity (Thm 7.7), which includes interior diagonal hits.',
          },
          {
            math: '\\#\\text{triples} = \\frac{2a + 2b + 2 + (ab - a - b + 1) + \\gcd(a, b) - 1}{2} = \\frac{ab + a + b + 1 + \\gcd(a, b) + 1}{2}',
            reason: 'Place $a + b + 1$ over denominator $2$ and expand $(a - 1)(b - 1)$ cleanly.',
          },
          {
            math: '\\#\\text{triples} = \\frac{(a + 1)(b + 1) + \\gcd(a, b) + 1}{2}',
            reason: 'Factor $ab + a + b + 1 = (a + 1)(b + 1)$ to produce the symmetric closed form.',
            highlight: true,
          },
        ],
        math: ['\\#\\text{triples} = a + b + 1 + \\frac{(a - 1)(b - 1) + \\gcd(a, b) - 1}{2} = \\frac{2a + 2b + 2 + ab - a - b + \\gcd(a, b)}{2} = \\frac{(a + 1)(b + 1) + \\gcd(a, b) + 1}{2}'],
        note: 'Combining the axis counts $(a + b + 1)$ with Gauss’s interior formula yields a symmetric closed form in $a$ and $b$, reflecting the $x \\leftrightarrow y$ symmetry of the triangle.',
        isKeyManipulation: true,
        tag: 'simplex-ans',
        chips: [{ text: '$\\frac{(a+1)(b+1) + \\gcd(a,b) + 1}{2}$', tone: 'gold', tag: 'simplex-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alternative Solution · Positive-Triple Decomposition via WE 1.26',
        summary: 'Start from strictly positive triples (x, y, z) ∈ ℤ>0³ counted by central involution in WE 1.26, then add the boundary faces z = 0, x = 0, and y = 0.',
        steps: [
          {
            label: '1. Strictly positive triples from WE 1.26',
            whyMove:
              'Reuse the strictly positive simplex count from Chapter 1 (WE 1.26) as the bulk interior count, leaving only the boundary faces where at least one coordinate vanishes.',
            lines: [
              {
                math: 'ax + by + z = ab \\; (x, y, z \\in \\mathbb{Z}_{>0}) \\iff (x, y) \\in (0, b) \\times (0, a) \\text{ with } ax + by < ab',
                reason: 'Strict positivity $z > 0$ confines $(x, y)$ to the strictly lower open triangle inside $(0, b) \\times (0, a)$.',
              },
              {
                math: 'N_{\\text{int}} = \\frac{(a - 1)(b - 1) - (d - 1)}{2} \\qquad (d := \\gcd(a, b))',
                reason: 'Central involution $(x, y) \\mapsto (b - x, a - y)$ in WE 1.26 halves the off-diagonal interior lattice points.',
                highlight: true,
              },
            ],
            math: ['\\#\\bigl\\{(x, y, z) \\in \\mathbb{Z}_{>0}^3 : ax + by + z = ab\\bigr\\} = \\frac{(a - 1)(b - 1) - (d - 1)}{2}'],
            note: 'In Chapter 1 (WE 1.26), central involution $(x, y) \\mapsto (b - x, a - y)$ inside $(0, b) \\times (0, a)$ counted strictly interior points below the diagonal.',
            tag: 'alt-we126',
            chips: [{ text: 'Interior: $\\frac{(a-1)(b-1)-(d-1)}{2}$', tone: 'blue', tag: 'alt-we126' }],
          },
          {
            label: '2. Count the three boundary faces of the simplex',
            whyMove:
              'Partition the remaining boundary triples cleanly into the open diagonal ($z = 0$ with $x, y > 0$) and the two coordinate legs ($x = 0$ and $y = 0$), adjusting once for the shared origin.',
            lines: [
              {
                math: 'z = 0,\\; x, y > 0 \\iff ax + by = ab \\; (1 \\le x \\le b - 1) \\implies d - 1 \\text{ solutions}',
                reason: 'With $d = \\gcd(a, b)$, the open diagonal $ax + by = ab$ hits the $d - 1$ interior points $x = kb/d$ ($k = 1, \\dots, d - 1$).',
              },
              {
                math: 'x = 0:\\; by + z = ab \\implies 0 \\le y \\le a \\; (a + 1 \\text{ pts}); \\qquad y = 0:\\; ax + z = ab \\implies 0 \\le x \\le b \\; (b + 1 \\text{ pts})',
                reason: 'On $x = 0$, every $y \\in \\{0, \\dots, a\\}$ fixes $z = ab - by$; symmetrically $y = 0$ yields $b + 1$ triples.',
              },
              {
                math: 'N_{\\text{bdy}} = (d - 1) + (a + 1) + (b + 1) - 1 = a + b + d',
                reason: 'Subtract $1$ because the corner $(0, 0, ab)$ lies on both $x = 0$ and $y = 0$, while $z = 0$ kept $x, y > 0$.',
                highlight: true,
              },
            ],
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
            whyMove:
              'Add the disjoint interior count and boundary count over denominator $2$ to verify exact agreement with the Gauss-sum method.',
            lines: [
              {
                math: 'N = N_{\\text{int}} + N_{\\text{bdy}} = \\frac{(a - 1)(b - 1) - (d - 1)}{2} + (a + b + d)',
                reason: 'Combine the strictly positive triples from Step 1 with the boundary triples from Step 2.',
              },
              {
                math: 'N = \\frac{ab - a - b + 1 - d + 1 + 2a + 2b + 2d}{2} = \\frac{(a + 1)(b + 1) + d + 1}{2}',
                reason: 'Simplifying the numerator recovers the exact closed form with $d = \\gcd(a, b)$.',
                highlight: true,
              },
            ],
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
        whyMove:
          'To express a single value $\\tau(N)$ as a floor sum, isolate it as the discrete difference between the cumulative divisor sums up to $N$ and $N - 1$, then invoke Theorem 7.8 on both.',
        lines: [
          {
            math: '\\tau(N) = \\sum_{n=1}^{N} \\tau(n) - \\sum_{n=1}^{N-1} \\tau(n) = \\sum_{k=1}^{N} \\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\sum_{k=1}^{N-1} \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor',
            reason: 'Apply the Floor–Divisor Summation Bridge (Thm 7.8) for $\\tau$ to both prefix sums.',
          },
          {
            math: '\\left\\lfloor \\frac{N - 1}{N} \\right\\rfloor = 0 \\implies \\sum_{k=1}^{N-1} \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor = \\sum_{k=1}^{N} \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor',
            reason: 'Appending the vanishing $k = N$ term aligns both sums onto the same index range $1 \\le k \\le N$.',
          },
          {
            math: '\\tau(N) = \\sum_{k=1}^{N} \\left(\\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor\\right)',
            reason: 'Merging termwise proves Part (1) and exhibits the divisor indicator $\\mathbf{1}_{k \\mid N} = \\lfloor N/k \\rfloor - \\lfloor (N - 1)/k \\rfloor$.',
            highlight: true,
          },
        ],
        math: ['\\tau(N) = \\sum_{n=1}^N \\tau(n) - \\sum_{n=1}^{N-1} \\tau(n) = \\sum_{k=1}^N \\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\sum_{k=1}^{N-1} \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor = \\sum_{k=1}^N \\left(\\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\left\\lfloor \\frac{N - 1}{k} \\right\\rfloor\\right)'],
        note: 'The extra term at $k = N$ vanishes because $\\lfloor (N-1)/N \\rfloor = 0$. Equivalently, $\\lfloor N/k \\rfloor - \\lfloor (N-1)/k \\rfloor$ equals $1$ when $k \\mid N$ and $0$ otherwise (the divisor indicator $\\mathbf{1}_{k \\mid N}$, used again in L3.5).',
        isKeyManipulation: true,
        tag: 'tau-diff',
        chips: [{ text: '$\\lfloor N/k \\rfloor - \\lfloor (N-1)/k \\rfloor = \\mathbf{1}_{k \\mid N}$', tone: 'blue', tag: 'tau-diff' }],
      },
      {
        label: '2. Part (2): Apply Thm 7.8 at 2N and split at m = N',
        whyMove:
          'Convert $\\sum_{n=1}^{2N} \\tau(n)$ into a matching floor sum via Theorem 7.8 so the subtracted prefix $\\sum_{m=1}^{N} \\lfloor 2N/m \\rfloor$ cancels the entire lower half at once.',
        lines: [
          {
            math: '\\sum_{n=1}^{2N} \\tau(n) = \\sum_{m=1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor',
            reason: 'Apply Theorem 7.8 for $\\tau$ up to $2N$.',
          },
          {
            math: '\\sum_{n=1}^{2N} \\tau(n) - \\sum_{m=1}^{N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = \\sum_{m=N+1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor',
            reason: 'Subtracting the $m = 1, \\dots, N$ terms leaves only the upper tail $N + 1 \\le m \\le 2N$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{n=1}^{2N} \\tau(n) - \\sum_{m=1}^N \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = \\sum_{m=1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor - \\sum_{m=1}^N \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = \\sum_{m=N+1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor'],
        note: 'Rewriting $\\sum_{n=1}^{2N} \\tau(n)$ via Theorem 7.8 turns it into $\\sum_{m=1}^{2N} \\lfloor 2N/m \\rfloor$, so subtracting the first $N$ terms cancels the entire lower half immediately.',
        tag: 'split-2n',
        chips: [{ text: 'Tail range $N+1 \\le m \\le 2N$', tone: 'green', tag: 'split-2n' }],
      },
      {
        label: '3. Every tail floor collapses identically to 1',
        whyMove:
          'Once $m$ crosses the midpoint $N$, the ratio $2N/m$ is trapped inside $[1, 2)$, so every floor in the tail equals $1$ and the sum reduces to counting indices.',
        lines: [
          {
            math: 'N < m \\le 2N \\implies 1 \\le \\frac{2N}{m} < 2',
            reason: 'Dividing $2N$ by any integer strictly above $N$ and at most $2N$ stays inside $[1, 2)$.',
          },
          {
            math: '\\left\\lfloor \\frac{2N}{m} \\right\\rfloor = 1 \\qquad (\\forall\\, m \\in \\{N + 1, \\dots, 2N\\})',
            reason: 'Every real number in $[1, 2)$ has floor $1$ by Def 7.1.',
          },
          {
            math: '\\sum_{m=N+1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = \\sum_{m=N+1}^{2N} 1 = 2N - (N + 1) + 1 = N',
            reason: 'Summing $N$ copies of $1$ across the upper half $\\{N + 1, \\dots, 2N\\}$ establishes Part (2) cleanly.',
            highlight: true,
          },
        ],
        math: ['N + 1 \\le m \\le 2N \\implies 1 \\le \\frac{2N}{m} < 2 \\implies \\left\\lfloor \\frac{2N}{m} \\right\\rfloor = 1 \\implies \\sum_{m=N+1}^{2N} 1 = 2N - N = N'],
        note: 'For every $m$ in the upper half $\\{N + 1, \\dots, 2N\\}$, the ratio $2N/m$ lies in $[1, 2)$, so every single floor collapses to $1$, turning $N$ terms of $1$ into the exact answer $N$.',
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
        whyMove:
          'Set $m = \\lfloor \\sqrt{n} + \\frac{1}{2} \\rfloor$; to prove $n + m$ is the $n$-th non-square without messy casework on $\\sqrt{n}$, translate that claim into the clean square-bracket condition $m^2 < n + m < (m + 1)^2$.',
        lines: [
          {
            math: 'm := \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor \\ge \\left\\lfloor 1 + \\frac{1}{2} \\right\\rfloor = 1',
            reason: 'Because $n \\ge 1$, the offset $m$ is a positive integer.',
          },
          {
            math: 'm^2 < n + m < (m + 1)^2 \\implies n + m \\text{ is non-square, and } \\#\\{\\text{squares } \\le n + m\\} = m',
            reason: 'The squares in $\\{1, \\dots, n + m\\}$ are $1^2, 2^2, \\dots, m^2$, leaving $(n + m) - m = n$ non-squares up to $n + m$.',
          },
          {
            math: 'm^2 < n + m < (m + 1)^2 \\implies a_n = n + m',
            reason: 'Since $n + m$ is itself a non-square and is the $n$-th one in $\\{1, \\dots, n + m\\}$, proving this bracket finishes the problem.',
            highlight: true,
          },
        ],
        math: ['m := \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor \\ge 1, \\qquad m^2 < n + m < (m + 1)^2 \\implies a_n = n + m'],
        note: 'If $m^2 < n + m < (m+1)^2$, then $n + m$ is not a square, and the squares in $\\{1, \\dots, n + m\\}$ are precisely $1^2, 2^2, \\dots, m^2$, leaving $(n+m) - m = n$ non-squares up to $n + m$, forcing $a_n = n + m$.',
        tag: 'reduce-sq',
        chips: [{ text: '$m^2 < n+m < (m+1)^2 \\implies a_n = n+m$', tone: 'blue', tag: 'reduce-sq' }],
      },
      {
        label: '2. Strict half-integer sandwich and squaring',
        whyMove:
          'Unpack $m = \\lfloor \\sqrt{n} + \\frac{1}{2} \\rfloor$ into a double inequality around $\\sqrt{n}$, sharpen the left bound to strict by ruling out half-integer squares, and square all three positive sides.',
        lines: [
          {
            math: 'm \\le \\sqrt{n} + \\frac{1}{2} < m + 1 \\iff m - \\frac{1}{2} \\le \\sqrt{n} < m + \\frac{1}{2}',
            reason: 'Apply the defining floor sandwich (Def 7.1) and subtract $1/2$ across.',
          },
          {
            math: '\\left(m - \\frac{1}{2}\\right)^2 = m^2 - m + \\frac{1}{4} \\notin \\mathbb{Z} \\implies m - \\frac{1}{2} < \\sqrt{n} < m + \\frac{1}{2}',
            reason: 'Because $n \\in \\mathbb{Z}$, $\\sqrt{n}$ cannot equal a half-integer, making the left bound strict.',
          },
          {
            math: 'm - \\frac{1}{2} \\ge \\frac{1}{2} > 0 \\implies m^2 - m + \\frac{1}{4} < n < m^2 + m + \\frac{1}{4}',
            reason: 'Squaring three strictly positive quantities preserves both strict inequalities.',
            highlight: true,
          },
        ],
        math: ['m - \\frac{1}{2} < \\sqrt{n} < m + \\frac{1}{2} \\implies m^2 - m + \\frac{1}{4} < n < m^2 + m + \\frac{1}{4}'],
        note: 'By Def 7.1, $m - \\frac{1}{2} \\le \\sqrt{n} < m + \\frac{1}{2}$; equality on the left is impossible because $(m - \\frac{1}{2})^2 = m^2 - m + \\frac{1}{4} \\notin \\mathbb{Z}$. Since $m - \\frac{1}{2} \\ge \\frac{1}{2} > 0$, squaring preserves both strict inequalities.',
        isKeyManipulation: true,
        tag: 'sq-sandwich',
        chips: [{ text: '$m^2 - m + \\tfrac{1}{4} < n < m^2 + m + \\tfrac{1}{4}$', tone: 'green', tag: 'sq-sandwich' }],
      },
      {
        label: '3. Strip 1/4 for integers and add m across all sides',
        whyMove:
          'Because $n$ and $m^2 \\pm m$ are integers, drop the $\\frac{1}{4}$ fractions into tight integer bounds and add $m$ across to recover the target bracket from Step 1.',
        lines: [
          {
            math: 'n,\\; m^2 - m,\\; m^2 + m \\in \\mathbb{Z} \\implies m^2 - m + 1 \\le n \\le m^2 + m',
            reason: 'Since $m^2 \\pm m$ are integers, the least integer above $m^2 - m + \\frac{1}{4}$ is $m^2 - m + 1$ and the greatest integer below $m^2 + m + \\frac{1}{4}$ is $m^2 + m$.',
          },
          {
            math: 'm^2 + 1 \\le n + m \\le m^2 + 2m',
            reason: 'Add $m$ to all three parts of the integer inequality.',
          },
          {
            math: 'm^2 < m^2 + 1 \\le n + m \\le m^2 + 2m < (m + 1)^2 \\implies a_n = n + \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor',
            reason: 'By Step 1, trapping $n + m$ strictly between $m^2$ and $(m + 1)^2$ completes the proof.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Start from the golden ratio’s defining quadratic $\\phi^2 = \\phi + 1$: dividing by $\\phi^2$ yields Beatty’s reciprocal condition, while multiplying by $n$ links $b_n$ and $\\{n\\phi^2\\}$ directly to $a_n$ and $\\{n\\phi\\}$.',
        lines: [
          {
            math: '\\phi^2 = \\phi + 1 \\xrightarrow{\\div\\, \\phi^2} \\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1, \\qquad \\phi, \\phi^2 \\notin \\mathbb{Q}',
            reason: 'Since $\\sqrt{5} \\notin \\mathbb{Q}$, both $\\phi$ and $\\phi^2 = \\phi + 1$ are positive irrationals whose reciprocals sum to $1$.',
          },
          {
            math: '\\{a_n\\}_{n \\ge 1} \\sqcup \\{b_n\\}_{n \\ge 1} = \\mathbb{Z}_{>0}',
            reason: 'Beatty’s Theorem (Thm 7.10) guarantees that $\\{a_n\\}$ and $\\{b_n\\}$ partition $\\mathbb{Z}_{>0}$.',
          },
          {
            math: 'b_n = \\lfloor n\\phi^2 \\rfloor = \\lfloor n\\phi + n \\rfloor = \\lfloor n\\phi \\rfloor + n = a_n + n, \\qquad \\{n\\phi^2\\} = \\{n\\phi\\}',
            reason: 'Integer-shift invariance (Thm 7.2(1)) pulls out $n$, giving both $b_n = a_n + n$ and $n\\phi^2 = b_n + \\{n\\phi\\}$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Avoid replacing $a_n$ with a loose inequality $n\\phi - 1 < a_n < n\\phi$; substitute the exact split $a_n = n\\phi - \\{n\\phi\\}$ so $+\\{n\\phi\\}$ from $n\\phi^2$ combines cleanly with $-\\phi\\{n\\phi\\}$.',
        lines: [
          {
            math: 'a_n = \\lfloor n\\phi \\rfloor = n\\phi - \\{n\\phi\\} \\implies (a_n + 1)\\phi = (n\\phi + 1 - \\{n\\phi\\})\\phi',
            reason: 'Write the inner floor $a_n$ explicitly via Def 7.1 before multiplying through by $\\phi$.',
          },
          {
            math: '(a_n + 1)\\phi = n\\phi^2 + \\phi - \\phi\\{n\\phi\\} = \\bigl(b_n + \\{n\\phi\\}\\bigr) + \\phi - \\phi\\{n\\phi\\}',
            reason: 'Substitute $n\\phi^2 = b_n + \\{n\\phi^2\\} = b_n + \\{n\\phi\\}$ from Step 1.',
          },
          {
            math: '(a_n + 1)\\phi = b_n + \\phi - (\\phi - 1)\\{n\\phi\\}',
            reason: 'Collect the two fractional-part terms into a single coefficient $-(\\phi - 1) = -1/\\phi$.',
            highlight: true,
          },
        ],
        math: ['(a_n + 1)\\phi = (n\\phi + 1 - \\{n\\phi\\})\\phi = n\\phi^2 + \\phi - \\phi\\{n\\phi\\} = b_n + \\phi - (\\phi - 1)\\{n\\phi\\}'],
        note: 'Replacing $n\\phi^2$ by $b_n + \\{n\\phi\\}$ combines $+\\{n\\phi\\} - \\phi\\{n\\phi\\} = -(\\phi - 1)\\{n\\phi\\}$.',
        isKeyManipulation: true,
        tag: 'expand-aan',
        chips: [{ text: '$(a_n+1)\\phi = b_n + \\phi - (\\phi - 1)\\{n\\phi\\}$', tone: 'green', tag: 'expand-aan' }],
      },
      {
        label: '3. Trap the residual strictly inside (1, 2)',
        whyMove:
          'Because $n\\phi$ is irrational for $n \\ge 1$, the strict bounds $0 < \\{n\\phi\\} < 1$ squeeze the residual $\\phi - (\\phi - 1)\\{n\\phi\\}$ strictly inside $(1, 2)$, fixing its floor at $1$.',
        lines: [
          {
            math: 'n \\ge 1,\\; \\phi \\notin \\mathbb{Q} \\implies 0 < \\{n\\phi\\} < 1, \\qquad \\phi - 1 = \\frac{1}{\\phi} > 0',
            reason: 'Irrationality prevents $\\{n\\phi\\}$ from hitting $0$, and $\\phi^2 - \\phi = 1$ gives $\\phi - 1 = 1/\\phi$.',
          },
          {
            math: '1 = \\phi - (\\phi - 1) < \\phi - (\\phi - 1)\\{n\\phi\\} < \\phi < 2',
            reason: 'Evaluating at the strict endpoints $\\{n\\phi\\} = 1$ and $0$ (with $\\phi = (1 + \\sqrt{5})/2 < 2$) traps the residual strictly inside $(1, 2)$.',
          },
          {
            math: 'b_n + 1 < (a_n + 1)\\phi < b_n + 2 \\implies a_{a_n + 1} = \\lfloor (a_n + 1)\\phi \\rfloor = b_n + 1',
            reason: 'Because $n\\phi \\notin \\mathbb{Z}$ makes both inequalities strict and $b_n + 1 \\in \\mathbb{Z}$, Def 7.1 pins $a_{a_n + 1} = \\lfloor (a_n + 1)\\phi \\rfloor = b_n + 1$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Eliminate the floor first by pairing $\\alpha = 3 + \\sqrt{5}$ with its conjugate $\\beta = 3 - \\sqrt{5}$: checking $0 < \\beta < 1$ converts $\\lfloor \\alpha^n \\rfloor + 1$ into the pure integer power sum $S_n = \\alpha^n + \\beta^n$.',
        lines: [
          {
            math: '\\alpha := 3 + \\sqrt{5}, \\qquad \\beta := 3 - \\sqrt{5}; \\qquad 2 < \\sqrt{5} < 3 \\implies 0 < \\beta < 1',
            reason: 'Because $2 < \\sqrt{5} < 3$, the conjugate satisfies $0 < \\beta < 1$, so $0 < \\beta^n < 1$ for every $n \\ge 1$.',
          },
          {
            math: 'S_n := \\alpha^n + \\beta^n \\in 2\\mathbb{Z} \\qquad (\\forall\\, n \\ge 0)',
            reason: 'By Thm 7.11, pairing $\\alpha^n$ with $\\beta^n$ cancels all odd powers of $\\sqrt{5}$, leaving an even integer.',
          },
          {
            math: 'S_n - 1 < \\alpha^n = S_n - \\beta^n < S_n \\implies \\lfloor \\alpha^n \\rfloor = S_n - 1 \\iff \\lfloor \\alpha^n \\rfloor + 1 = S_n',
            reason: 'Thm 7.11(1) locks $\\lfloor \\alpha^n \\rfloor + 1$ identically equal to $S_n = \\alpha^n + \\beta^n$.',
            highlight: true,
          },
        ],
        math: ['\\alpha = 3 + \\sqrt{5},\\; \\beta = 3 - \\sqrt{5} \\in (0, 1) \\xrightarrow{\\text{Thm 7.11(1)}} \\lfloor \\alpha^n \\rfloor = S_n - 1 \\iff \\lfloor \\alpha^n \\rfloor + 1 = S_n'],
        note: 'Because $2 < \\sqrt{5} < 3$, we have $0 < \\beta < 1$, so $0 < \\beta^n < 1$ for every $n \\ge 1$, locking $\\lfloor \\alpha^n \\rfloor + 1 = S_n = \\alpha^n + \\beta^n$.',
        isKeyManipulation: true,
        tag: 'conj-lock-5',
        chips: [{ text: '$\\lfloor (3+\\sqrt{5})^n \\rfloor + 1 = S_n$', tone: 'blue', tag: 'conj-lock-5' }],
      },
      {
        label: '2. Minimal polynomial gives recurrence Sₙ₊₂ = 6Sₙ₊₁ − 4Sₙ',
        whyMove:
          'Form the quadratic minimal polynomial of $\\alpha$ and $\\beta$ from Vieta’s relations $\\alpha + \\beta = 6$ and $\\alpha\\beta = 4$ to obtain an order-$2$ integer recurrence for $S_n$ whose coefficients supply powers of $2$.',
        lines: [
          {
            math: '\\alpha + \\beta = 6, \\qquad \\alpha\\beta = 9 - 5 = 4 \\implies t^2 - 6t + 4 = 0 \\text{ has roots } \\alpha, \\beta',
            reason: 'By Vieta’s formulas, both $\\alpha$ and $\\beta$ satisfy $t^2 = 6t - 4$.',
          },
          {
            math: '\\alpha^{n+2} = 6\\alpha^{n+1} - 4\\alpha^n, \\qquad \\beta^{n+2} = 6\\beta^{n+1} - 4\\beta^n',
            reason: 'Multiply $t^2 = 6t - 4$ by $\\alpha^n$ and $\\beta^n$ respectively.',
          },
          {
            math: 'S_0 = 2, \\quad S_1 = 6, \\quad S_{n+2} = 6S_{n+1} - 4S_n \\qquad (n \\ge 0)',
            reason: 'Adding the two equations yields the recurrence with coefficients $6 = 2 \\cdot 3$ and $4 = 2^2$.',
            highlight: true,
          },
        ],
        math: ['\\alpha + \\beta = 6, \\quad \\alpha\\beta = 9 - 5 = 4 \\implies S_0 = 2,\\; S_1 = 6,\\; S_{n+2} = 6S_{n+1} - 4S_n \\; (n \\ge 0)'],
        note: 'Both $\\alpha$ and $\\beta$ satisfy $t^2 - 6t + 4 = 0$, so multiplying by $t^n$ and adding yields the linear recurrence directly.',
        tag: 'rec-6-4',
        chips: [{ text: '$S_{n+2} = 6S_{n+1} - 4S_n$', tone: 'green', tag: 'rec-6-4' }],
      },
      {
        label: '3. Strong induction proves 2ⁿ | Sₙ (and hence ⌊αⁿ⌋ is odd)',
        whyMove:
          'Because the recurrence coefficients $6$ and $4$ supply factors of $2$ and $2^2$, two-step strong induction carries $2^n \\mid S_n$ cleanly from $(k, k + 1)$ to $k + 2$.',
        lines: [
          {
            math: '\\text{Base cases: } S_0 = 2 = 2^0 \\cdot 2 \\; (2^0 \\mid S_0), \\qquad S_1 = 6 = 2^1 \\cdot 3 \\; (2^1 \\mid S_1)',
            reason: 'Verify both $n = 0$ and $n = 1$ to anchor the order-$2$ recurrence.',
          },
          {
            math: '2^k \\mid S_k,\\; 2^{k+1} \\mid S_{k+1} \\implies 2^{k+2} \\mid 6S_{k+1} \\;\\land\\; 2^{k+2} \\mid 4S_k \\implies 2^{k+2} \\mid (6S_{k+1} - 4S_k) = S_{k+2}',
            reason: 'Since $2 \\mid 6$ and $4 = 2^2$, both terms $6S_{k+1}$ and $4S_k$ are divisible by $2^{k+2}$.',
          },
          {
            math: '2^n \\mid S_n = \\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor + 1 \\quad (\\forall\\, n \\ge 1) \\implies \\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor \\text{ is odd}',
            reason: 'For every $n \\ge 1$, $2^n \\mid S_n$ forces $S_n$ to be even, making $S_n - 1 = \\lfloor (3 + \\sqrt{5})^n \\rfloor$ odd.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Base: } 2^0 \\mid 2 = S_0,\\; 2^1 \\mid 6 = S_1',
          '2^k \\mid S_k,\\; 2^{k+1} \\mid S_{k+1} \\implies 2^{k+2} \\mid (6S_{k+1} - 4S_k) = S_{k+2}',
        ],
        note: 'Since $2^n \\mid S_n$ for all $n \\ge 1$, $S_n$ is even so $\\lfloor (3+\\sqrt{5})^n \\rfloor = S_n - 1$ is odd, and $2^n \\mid (\\lfloor (3+\\sqrt{5})^n \\rfloor + 1)$.',
        isKeyManipulation: true,
        tag: 'ind-2n',
        chips: [{ text: '$2^n \\mid S_n \\implies \\lfloor \\alpha^n \\rfloor$ odd', tone: 'gold', tag: 'ind-2n' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Golden-Ratio Factoring 3 + √5 = 2φ², 3 − √5 = 2φ⁻² (No Recurrence Induction)",
        summary: "Factor out $2^n$ directly using $3 \\pm \\sqrt{5} = 2\\bigl(\\tfrac{1 \\pm \\sqrt{5}}{2}\\bigr)^2$, identifying $S_n = 2^n L_{2n}$ in two lines where $L_{2n} \\in \\mathbb{Z}$ is a Lucas number.",
        steps: [
          {
            label: "1. Rewrite 3 ± √5 as twice the square of the golden ratio conjugates",
            whyMove:
              "Expose the hidden factor of $2$ inside $3 \\pm \\sqrt{5}$ by dividing by $2$ and recognizing $(3 \\pm \\sqrt{5})/2$ as the squares of the golden ratio conjugates $\\phi$ and $\\bar{\\phi}$.",
            lines: [
              {
                math: "\\phi := \\frac{1 + \\sqrt{5}}{2}, \\quad \\bar{\\phi} := \\frac{1 - \\sqrt{5}}{2} \\implies \\phi^2 = \\frac{6 + 2\\sqrt{5}}{4} = \\frac{3 + \\sqrt{5}}{2}, \\quad \\bar{\\phi}^2 = \\frac{3 - \\sqrt{5}}{2}",
                reason: "Squaring $\\phi$ and $\\bar{\\phi}$ simplifies directly to $(3 \\pm \\sqrt{5})/2$."
              },
              {
                math: "3 + \\sqrt{5} = 2\\phi^2, \\qquad 3 - \\sqrt{5} = 2\\bar{\\phi}^2",
                reason: "Multiplying by $2$ factors out an explicit $2$ from both conjugates.",
                highlight: true
              }
            ],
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
            whyMove:
              "Combine the conjugate lock with the factored forms $2\\phi^2$ and $2\\bar{\\phi}^2$ so $2^n$ pulls straight out of $S_n$ in a single algebraic line.",
            lines: [
              {
                math: "0 < (3 - \\sqrt{5})^n < 1 \\;\\land\\; S_n \\in \\mathbb{Z} \\implies \\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor + 1 = (3 + \\sqrt{5})^n + (3 - \\sqrt{5})^n",
                reason: "Apply Thm 7.11(1) to identify $\\lfloor (3 + \\sqrt{5})^n \\rfloor + 1$ with $S_n$."
              },
              {
                math: "S_n = (2\\phi^2)^n + (2\\bar{\\phi}^2)^n = 2^n \\bigl(\\phi^{2n} + \\bar{\\phi}^{2n}\\bigr)",
                reason: "Factor $2^n$ out of both terms, reducing $2^n \\mid S_n$ to checking that $\\phi^{2n} + \\bar{\\phi}^{2n}$ is an integer.",
                highlight: true
              }
            ],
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
            label: "3. Verify φ²ⁿ + φ̄²ⁿ ∈ ℤ via Theorem 7.11",
            whyMove:
              "Confirm integrality of the cofactor $L_{2n} = \\phi^{2n} + \\bar{\\phi}^{2n}$ via the monic integer polynomial $t^2 - t - 1$, avoiding any induction on powers of $2$.",
            lines: [
              {
                math: "\\phi + \\bar{\\phi} = 1 \\in \\mathbb{Z}, \\qquad \\phi\\bar{\\phi} = -1 \\in \\mathbb{Z} \\implies L_0 = 2,\\; L_1 = 1,\\; L_{m+2} = L_{m+1} + L_m",
                reason: "Because $\\phi, \\bar{\\phi}$ solve $t^2 - t - 1 = 0$, the recurrence $L_{m+2} = L_{m+1} + L_m$ from $L_0 = 2, L_1 = 1$ keeps every $L_m = \\phi^m + \\bar{\\phi}^m$ an integer by induction (matching Thm 7.11’s general recurrence remark)."
              },
              {
                math: "S_n = 2^n L_{2n} \\quad (L_{2n} \\in \\mathbb{Z}) \\implies 2^n \\mid S_n = \\left\\lfloor (3 + \\sqrt{5})^n \\right\\rfloor + 1",
                reason: "Integrality of $L_{2n}$ gives $2^n \\mid S_n$; for $n \\ge 1$, $2 \\mid 2^n \\mid S_n$ makes $S_n$ even, so $\\lfloor (3 + \\sqrt{5})^n \\rfloor = S_n - 1$ is odd.",
                highlight: true
              }
            ],
            math: [
              "L_m := \\phi^m + \\bar{\\phi}^m; \\qquad \\phi + \\bar{\\phi} = 1,\\; \\phi\\bar{\\phi} = -1 \\implies L_{2n} \\in \\mathbb{Z} \\implies 2^n \\mid S_n"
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
        whyMove:
          'Notice the cyclic symmetry: each variable appears once as $t$, once as $\\lfloor t \\rfloor$, and once as $\\{t\\}$. Adding all three equations applies $t + \\lfloor t \\rfloor + \\{t\\} = 2t$ to eliminate every floor and fractional part at once.',
        lines: [
          {
            math: 't + \\lfloor t \\rfloor + \\{t\\} = t + t = 2t \\qquad (\\forall\\, t \\in \\mathbb{R})',
            reason: 'By Def 7.1, $\\lfloor t \\rfloor + \\{t\\} = t$, so summing all three appearances of a variable doubles it.',
          },
          {
            math: '2(x + y + z) = 200.0 + 190.1 + 178.8 = 568.9',
            reason: 'Add the left-hand sides and right-hand sides of all three given equations.',
          },
          {
            math: 'x + y + z = \\frac{568.9}{2} = 284.45',
            reason: 'Dividing by $2$ pins down the exact sum $x + y + z$ with zero casework.',
            highlight: true,
          },
        ],
        math: ['(x + \\lfloor x \\rfloor + \\{x\\}) + (y + \\lfloor y \\rfloor + \\{y\\}) + (z + \\lfloor z \\rfloor + \\{z\\}) = 2(x + y + z) = 200.0 + 190.1 + 178.8 = 568.9'],
        note: 'Because $t + \\lfloor t \\rfloor + \\{t\\} = 2t$ for every real number $t$, adding all three equations eliminates all floors and fractional parts at once, giving $x + y + z = 568.9 / 2 = 284.45$.',
        isKeyManipulation: true,
        tag: 'sum-sys',
        chips: [{ text: '$x + y + z = 284.45$', tone: 'blue', tag: 'sum-sys' }],
      },
      {
        label: '2. Subtract each equation from x + y + z to decouple floors and fractional parts',
        whyMove:
          'Subtract each original equation from $x + y + z = 284.45$: using $t - \\lfloor t \\rfloor = \\{t\\}$ and $t - \\{t\\} = \\lfloor t \\rfloor$ turns every equation into a clean sum of one integer and one fractional part.',
        lines: [
          {
            math: '(x + y + z) - (x + \\lfloor y \\rfloor + \\{z\\}) = \\{y\\} + \\lfloor z \\rfloor = 284.45 - 200.0 = 84.45',
            reason: 'The $x$ terms cancel, $y - \\lfloor y \\rfloor = \\{y\\}$, and $z - \\{z\\} = \\lfloor z \\rfloor$.',
          },
          {
            math: '(x + y + z) - (\\{x\\} + y + \\lfloor z \\rfloor) = \\lfloor x \\rfloor + \\{z\\} = 284.45 - 190.1 = 94.35',
            reason: 'Subtracting the second equation isolates the integer $\\lfloor x \\rfloor$ plus the fractional part $\\{z\\}$.',
          },
          {
            math: '(x + y + z) - (\\lfloor x \\rfloor + \\{y\\} + z) = \\{x\\} + \\lfloor y \\rfloor = 284.45 - 178.8 = 105.65',
            reason: 'Subtracting the third equation isolates $\\{x\\} + \\lfloor y \\rfloor$, completing the decoupling.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Because every decoupled equation sets an integer floor plus a fractional part in $[0, 1)$ equal to a known decimal, uniqueness in Def 7.1 reads off all six pieces, which then recombine as $t = \\lfloor t \\rfloor + \\{t\\}$.',
        lines: [
          {
            math: '(\\lfloor z \\rfloor, \\{y\\}) = (84, 0.45), \\quad (\\lfloor x \\rfloor, \\{z\\}) = (94, 0.35), \\quad (\\lfloor y \\rfloor, \\{x\\}) = (105, 0.65)',
            reason: 'Read off integer and fractional parts of $84.45$, $94.35$, and $105.65$ by uniqueness in Def 7.1.',
          },
          {
            math: 'x = 94 + 0.65 = 94.65, \\qquad y = 105 + 0.45 = 105.45, \\qquad z = 84 + 0.35 = 84.35',
            reason: 'Pair each variable’s own floor with its own fractional part via $t = \\lfloor t \\rfloor + \\{t\\}$.',
          },
          {
            math: '(x, y, z) = (94.65,\\; 105.45,\\; 84.35) \\qquad (94.65 + 105 + 0.35 = 200.0)',
            reason: 'Direct substitution confirms all three equations, establishing the unique real solution.',
            highlight: true,
          },
        ],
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
