import type { ProofItemData } from '../types';

export const CH07_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-7.0',
    chapter: 7,
    badge: 'Bridge 7.0',
    title: 'Floor & Fractional Part: Turning Step Functions Into Inequalities',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 7.1 & Thm 7.5',
    statement:
      'Every real number $x \\in \\mathbb{R}$ splits uniquely into its integer **floor** $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and its **fractional part** $f = \\{x\\} \\in [0, 1)$, so $x = n + f$. Almost every Olympiad floor problem cracks wide open the moment you replace the opaque bracket $\\lfloor x \\rfloor$ with its exact double inequality $n \\le x < n + 1$ (or $x - 1 < \\lfloor x \\rfloor \\le x$).',
    keyIdea:
      'Never stare at $\\lfloor x \\rfloor$ as a mysterious black box! Either **unwrap it** into the sandwich $x - 1 < \\lfloor x \\rfloor \\le x$, OR **substitute** $x = n + f$ ($n \\in \\mathbb{Z},\\, 0 \\le f < 1$) to separate the integer part from the tiny $[0, 1)$ decimal tail!',
    whyItWorks:
      'Floors break ordinary algebra because $\\lfloor x + y \\rfloor$ is NOT $\\lfloor x \\rfloor + \\lfloor y \\rfloor$; it can jump by $+1$ when the fractional parts carry past $1$ ($\\{x\\} + \\{y\\} \\ge 1$). Writing $x = n + f$ exposes that exact carry threshold instantly!',
    steps: [
      {
        label: '1. The Two Defining Sandwiches (Memorize Both!)',
        math: [
          '\\lfloor x \\rfloor = n \\iff n \\le x < n + 1 \\iff x - 1 < n \\le x, \\qquad x = \\lfloor x \\rfloor + \\{x\\} \\; (0 \\le \\{x\\} < 1)',
        ],
        note: 'Watch the strict vs. non-strict inequality signs! Notice also how negative numbers round DOWN (left on the number line): $\\lfloor -2.3 \\rfloor = -3$ and $\\{-2.3\\} = +0.7$, NOT $-2$ and $-0.3$!',
        isKeyManipulation: true,
        tag: 'b70-sand',
        chips: [{ text: '$\\lfloor -2.3 \\rfloor = -3,\\; \\{-2.3\\} = 0.7$', tone: 'blue', tag: 'b70-sand' }],
      },
      {
        label: '2. Carry Rule for Floor of a Sum',
        math: [
          '\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\begin{cases} 0 & \\text{if } \\{x\\} + \\{y\\} < 1, \\\\ 1 & \\text{if } \\{x\\} + \\{y\\} \\ge 1 \\end{cases}',
        ],
        note: 'Think of adding two prices like $\\$2.60 + \\$3.70$: the dollars add to $5$, and the cents ($0.60 + 0.70 = 1.30 \\ge 1$) produce one carry dollar, making $\\$6.30$! That carry is the ONLY reason $\\lfloor x + y \\rfloor$ ever differs from $\\lfloor x \\rfloor + \\lfloor y \\rfloor$.',
        isKeyManipulation: true,
        tag: 'b70-carry',
        chips: [{ text: 'Jump by $+1 \\iff \\{x\\} + \\{y\\} \\ge 1$', tone: 'gold', tag: 'b70-carry' }],
      },
      {
        label: '3. Reflection Identity ⌊x⌋ + ⌊−x⌋ (Why Gauss & Beatty Work)',
        math: [
          '\\lfloor x \\rfloor + \\lfloor -x \\rfloor = \\begin{cases} 0 & \\text{if } x \\in \\mathbb{Z}, \\\\ -1 & \\text{if } x \\notin \\mathbb{Z} \\end{cases}',
        ],
        note: 'For any non-integer $x = n + f$ ($0 < f < 1$), $-x = (-n - 1) + (1 - f)$ rounds down to $-n - 1$, so the two floors ALWAYS sum to $-1$! That single $-1$ powers Gauss’s lattice sum (Thm 7.7) and Beatty’s Theorem (Thm 7.10)!',
        tag: 'b70-refl',
        chips: [{ text: '$\\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1$ ($x \\notin \\mathbb{Z}$)', tone: 'violet', tag: 'b70-refl' }],
      },
      {
        label: '4. Integer-Shift Freedom & Multiples Counting',
        math: [
          '\\lfloor x + m \\rfloor = \\lfloor x \\rfloor + m \\; (\\forall m \\in \\mathbb{Z}), \\qquad \\#\\{k \\in \\{1, \\dots, N\\} : d \\mid k\\} = \\left\\lfloor \\frac{N}{d} \\right\\rfloor \\; (N \\in \\mathbb{Z}_{\\ge 0},\\; d \\in \\mathbb{Z}_{>0})',
        ],
        note: 'Any integer $m$ slides freely in and out of a floor, while $\\lfloor N/d \\rfloor$ counts exact multiples of $d$ up to $N$, connecting continuous real floors directly to discrete divisibility and lattice points!',
        tag: 'b70-shift',
        chips: [{ text: '$\\#\\{d \\mid k \\le N\\} = \\lfloor N/d \\rfloor$', tone: 'green', tag: 'b70-shift' }],
      },
    ],
    takeaway:
      'Unwrap floors using $x - 1 < \\lfloor x \\rfloor \\le x$, split equations via $x = n + f$ ($0 \\le f < 1$), and watch for the non-integer reflection identity $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1$.',
    pitfall:
      'Truncating negative numbers toward zero (writing $\\lfloor -3.1 \\rfloor = -3$ instead of $-4$) or dropping the strict $<$ sign in $x - 1 < \\lfloor x \\rfloor \\le x$.',
    relations: [
      { kind: 'motivates', target: '7/def-7.1' },
      { kind: 'motivates', target: '7/lem-7.3' },
      { kind: 'motivates', target: '7/thm-7.2' },
      { kind: 'motivates', target: '7/thm-7.7' },
    ],
  },
];
