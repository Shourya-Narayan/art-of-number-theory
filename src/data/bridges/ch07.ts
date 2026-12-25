import type { ProofItemData } from '../types';

export const CH07_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-7.0',
    chapter: 7,
    badge: 'Bridge 7.0',
    title: 'Floor and Fractional Part: Rewriting Step Functions as Inequalities',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 7.1 & Thm 7.5',
    statement:
      'Every real number $x \\in \\mathbb{R}$ splits uniquely into its integer **floor** $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and its **fractional part** $f = \\{x\\} \\in [0, 1)$, so $x = n + f$. Most Olympiad floor problems become routine algebra once $\\lfloor x \\rfloor$ is rewritten via $n \\le x < n + 1$ (or $x - 1 < \\lfloor x \\rfloor \\le x$).',
    keyIdea:
      'Do not leave $\\lfloor x \\rfloor$ as an opaque bracket: either replace it by the bounding inequality $x - 1 < \\lfloor x \\rfloor \\le x$, or substitute $x = n + f$ with $n \\in \\mathbb{Z}$ and $0 \\le f < 1$ to track the integer and fractional parts separately.',
    whyItWorks:
      'Floor fails to be additive because $\\lfloor x + y \\rfloor$ jumps by $+1$ whenever the fractional parts carry past $1$, i.e., $\\{x\\} + \\{y\\} \\ge 1$. Writing $x = n + f$ makes that carry threshold explicit.',
    steps: [
      {
        label: '1. The two defining inequalities',
        math: [
          '\\lfloor x \\rfloor = n \\iff n \\le x < n + 1 \\iff x - 1 < n \\le x \\; (n \\in \\mathbb{Z}), \\qquad x = \\lfloor x \\rfloor + \\{x\\} \\; (0 \\le \\{x\\} < 1)',
        ],
        note: 'Pay attention to which inequality is strict and which is non-strict. Also note that negative numbers round down (left on the number line): $\\lfloor -2.3 \\rfloor = -3$ and $\\{-2.3\\} = 0.7$, not $-2$ and $-0.3$.',
        isKeyManipulation: true,
        tag: 'b70-sand',
        chips: [{ text: '$\\lfloor -2.3 \\rfloor = -3,\\; \\{-2.3\\} = 0.7$', tone: 'blue', tag: 'b70-sand' }],
      },
      {
        label: '2. Carry rule for the floor of a sum',
        math: [
          '\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\begin{cases} 0 & \\text{if } \\{x\\} + \\{y\\} < 1, \\\\ 1 & \\text{if } \\{x\\} + \\{y\\} \\ge 1 \\end{cases}',
        ],
        note: 'Writing $x = m + \\{x\\}$ and $y = n + \\{y\\}$ gives $x + y = (m + n) + (\\{x\\} + \\{y\\})$. Since $0 \\le \\{x\\} + \\{y\\} < 2$, the integer part of $\\{x\\} + \\{y\\}$ is either $0$ or $1$, depending on whether the two fractional parts sum to at least $1$.',
        isKeyManipulation: true,
        tag: 'b70-carry',
        chips: [{ text: 'Jump by $+1 \\iff \\{x\\} + \\{y\\} \\ge 1$', tone: 'gold', tag: 'b70-carry' }],
      },
      {
        label: '3. Reflection identity ⌊x⌋ + ⌊−x⌋',
        math: [
          '\\lfloor x \\rfloor + \\lfloor -x \\rfloor = \\begin{cases} 0 & \\text{if } x \\in \\mathbb{Z}, \\\\ -1 & \\text{if } x \\notin \\mathbb{Z} \\end{cases}',
        ],
        note: 'For any non-integer $x = n + f$ with $0 < f < 1$, we have $-x = (-n - 1) + (1 - f)$ with $0 < 1 - f < 1$, so $\\lfloor -x \\rfloor = -n - 1$ and the two floors sum to $-1$. This identity drives both Gauss’s lattice sum (Thm 7.7) and Beatty’s Theorem (Thm 7.10).',
        tag: 'b70-refl',
        chips: [{ text: '$\\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1$ ($x \\notin \\mathbb{Z}$)', tone: 'violet', tag: 'b70-refl' }],
      },
      {
        label: '4. Integer shifts and counting multiples',
        math: [
          '\\lfloor x + m \\rfloor = \\lfloor x \\rfloor + m \\; (\\forall m \\in \\mathbb{Z}), \\qquad \\#\\{k \\in \\{1, \\dots, N\\} : d \\mid k\\} = \\left\\lfloor \\frac{N}{d} \\right\\rfloor \\; (N \\in \\mathbb{Z}_{\\ge 0},\\; d \\in \\mathbb{Z}_{>0})',
        ],
        note: 'Any integer $m$ moves freely in and out of a floor, while $\\lfloor N/d \\rfloor$ counts the multiples of $d$ in $\\{1, \\dots, N\\}$, linking real-valued floor sums directly to divisibility and lattice-point counting.',
        tag: 'b70-shift',
        chips: [{ text: '$\\#\\{d \\mid k \\le N\\} = \\lfloor N/d \\rfloor$', tone: 'green', tag: 'b70-shift' }],
      },
    ],
    takeaway:
      'Replace floors by $x - 1 < \\lfloor x \\rfloor \\le x$ or $x = n + f$ ($0 \\le f < 1$), and watch for the non-integer reflection identity $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1$.',
    pitfall:
      'Truncating negative numbers toward zero (writing $\\lfloor -3.1 \\rfloor = -3$ instead of $-4$) or weakening the strict inequality $<$ in $x - 1 < \\lfloor x \\rfloor \\le x$ (writing $\\lfloor x \\rfloor \\le k \\iff x \\le k + 1$ instead of $x < k + 1$ wrongly admits $x = k + 1$, where $\\lfloor x \\rfloor = k + 1$).',
    relations: [
      { kind: 'motivates', target: '7/def-7.1' },
      { kind: 'motivates', target: '7/lem-7.3' },
      { kind: 'motivates', target: '7/thm-7.2' },
      { kind: 'motivates', target: '7/thm-7.7' },
    ],
  },
  {
    id: 'bridge-7.1',
    chapter: 7,
    badge: 'Bridge 7.1',
    title: 'Lattice Points Under Curves and Hyperbola Splitting',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 7.7, Thm 7.8 & Thm 7.9',
    statement:
      'Floor sums such as $\\sum_{k=1}^{N} \\lfloor N/k \\rfloor$ and $\\sum_{k=1}^{q-1} \\lfloor kp/q \\rfloor$ count integer lattice points $(k, y) \\in \\mathbb{Z}_{>0}^2$ lying on or below a curve $y = f(x)$. For the hyperbola $xy \\le N$, counting by columns versus level curves $xy = n$ proves $\\sum_{k=1}^N \\lfloor N/k \\rfloor = \\sum_{n=1}^N \\tau(n)$, and reflecting across $y = x$ reduces the $N$-term sum to $2\\sum_{k=1}^{\\lfloor\\sqrt{N}\\rfloor} \\lfloor N/k \\rfloor - \\lfloor\\sqrt{N}\\rfloor^2$.',
    keyIdea:
      'Interpret the floor sum as lattice points in the first quadrant: vertical columns give $\\sum_{k=1}^N \\lfloor N/k \\rfloor$, level curves $xy = n$ give $\\sum_{n=1}^N \\tau(n)$, and reflecting across $y = x$ at $s = \\lfloor\\sqrt{N}\\rfloor$ covers the region with two congruent strips overlapping on the $s \\times s$ square.',
    whyItWorks:
      'A pair $(x, y) \\in \\mathbb{Z}_{>0}^2$ with $xy \\le N$ cannot satisfy both $x > \\sqrt{N}$ and $y > \\sqrt{N}$. Therefore the two strips $x \\le \\lfloor\\sqrt{N}\\rfloor$ and $y \\le \\lfloor\\sqrt{N}\\rfloor$ cover every lattice point under the hyperbola.\n\nBy reflection symmetry $(x, y) \\leftrightarrow (y, x)$, both strips have the same size, and their overlap is the square $\\{1, \\dots, \\lfloor\\sqrt{N}\\rfloor\\}^2$.',
    steps: [
      {
        label: '1. Interpret each floor term as a vertical column',
        math: [
          'H_N := \\bigl\\{(x, y) \\in \\mathbb{Z}_{>0}^2 : xy \\le N\\bigr\\}, \\qquad \\#\\{y \\in \\mathbb{Z}_{>0} : y \\le N/k\\} = \\left\\lfloor \\frac{N}{k} \\right\\rfloor',
        ],
        note: 'Plot the curve $y = N/x$ in the first quadrant. On each vertical line $x = k$ ($1 \\le k \\le N$), the positive integers $y$ satisfying $ky \\le N$ are $1, 2, \\dots, \\lfloor N/k \\rfloor$, so summing by columns gives $|H_N| = \\sum_{k=1}^N \\lfloor N/k \\rfloor$.',
        tag: 'b71-cols',
        chips: [{ text: 'Column $k$ has $\\lfloor N/k \\rfloor$ points', tone: 'blue', tag: 'b71-cols' }],
      },
      {
        label: '2. Slice Hₙ along hyperbolas xy = n to obtain ∑ τ(n)',
        math: [
          'H_N = \\bigsqcup_{n=1}^{N} \\bigl\\{(x, y) \\in \\mathbb{Z}_{>0}^2 : xy = n\\bigr\\} \\implies \\sum_{k=1}^{N} \\left\\lfloor \\frac{N}{k} \\right\\rfloor = |H_N| = \\sum_{n=1}^{N} \\tau(n)',
        ],
        note: 'Regroup the same set $H_N$ by the product $n = xy \\in \\{1, \\dots, N\\}$. On each curve $xy = n$, choosing a positive divisor $x \\mid n$ determines $y = n/x$ uniquely, giving $\\tau(n)$ points. Equating the two counts yields $\\sum_{k=1}^N \\lfloor N/k \\rfloor = \\sum_{n=1}^N \\tau(n)$ (Thm 7.8).',
        isKeyManipulation: true,
        tag: 'b71-slice',
        chips: [{ text: '$\\sum_{k=1}^N \\lfloor N/k \\rfloor = \\sum_{n=1}^N \\tau(n)$', tone: 'green', tag: 'b71-slice' }],
      },
      {
        label: '3. Split across y = x at s = ⌊√N⌋ into two strips and a square',
        math: [
          's := \\lfloor \\sqrt{N} \\rfloor, \\qquad W_x := \\{(x, y) \\in H_N : x \\le s\\}, \\qquad W_y := \\{(x, y) \\in H_N : y \\le s\\}',
          '(x, y) \\leftrightarrow (y, x) \\implies |W_x| = |W_y| = \\sum_{k=1}^{s} \\left\\lfloor \\frac{N}{k} \\right\\rfloor, \\qquad W_x \\cap W_y = \\{1, \\dots, s\\}^2',
        ],
        note: 'Since $(s + 1)^2 > N$, no point $(x, y) \\in H_N$ can satisfy both $x > s$ and $y > s$, so $H_N = W_x \\cup W_y$. Reflection $(x, y) \\mapsto (y, x)$ shows $|W_x| = |W_y|$, while every point of $\\{1, \\dots, s\\}^2$ satisfies $xy \\le s^2 \\le N$, giving $W_x \\cap W_y = \\{1, \\dots, s\\}^2$.',
        isKeyManipulation: true,
        tag: 'b71-wings',
        chips: [
          { text: 'Symmetric strips $|W_x| = |W_y|$', tone: 'gold', tag: 'b71-wings' },
          { text: 'Overlap square $= s^2$', tone: 'violet', tag: 'b71-wings' },
        ],
      },
      {
        label: '4. Reduce O(N) terms to O(√N) via Inclusion-Exclusion',
        math: [
          '\\sum_{n=1}^{N} \\tau(n) = |W_x| + |W_y| - |W_x \\cap W_y| = 2\\sum_{k=1}^{\\lfloor\\sqrt{N}\\rfloor} \\left\\lfloor \\frac{N}{k} \\right\\rfloor - \\lfloor \\sqrt{N} \\rfloor^2',
        ],
        note: 'Subtracting the double-counted $s \\times s$ square compresses $N$ terms down to $\\lfloor\\sqrt{N}\\rfloor$ terms; for $N = 10000$, that means $100$ terms instead of $10000$.\n\nThe same geometric double-counting underlies Gauss’s triangle sum in Thm 7.7, the Floor–Divisor Bridge in Thm 7.8, and Dirichlet’s Hyperbola Method in Thm 7.9.',
        tag: 'b71-sqrt',
        chips: [{ text: '$O(N) \\longrightarrow O(\\sqrt{N})$', tone: 'green', tag: 'b71-sqrt' }],
      },
    ],
    takeaway:
      'Viewing floor sums such as $\\sum \\lfloor N/k \\rfloor$ or $\\sum \\lfloor kp/q \\rfloor$ as lattice points under a curve makes double-counting by columns, level sets, and reflection symmetries straightforward.',
    pitfall:
      'Forgetting to subtract the double-counted $\\lfloor\\sqrt{N}\\rfloor^2$ square when reflecting across $y = x$ inflates every count by $s^2$.\n\nTaking $s = \\lceil\\sqrt{N}\\rceil$ instead of $\\lfloor\\sqrt{N}\\rfloor$ introduces the opposite error: for non-square $N$, the $s \\times s$ square contains points with $xy > N$ outside $H_N$, so subtracting $s^2$ over-subtracts and undercounts $|H_N|$.',
    relations: [
      { kind: 'motivates', target: '7/thm-7.7' },
      { kind: 'motivates', target: '7/thm-7.8' },
      { kind: 'motivates', target: '7/thm-7.9' },
    ],
  },
];
