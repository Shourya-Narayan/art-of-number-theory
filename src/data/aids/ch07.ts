import type { LearningAidEntry } from '../learningAids';

export const CH07_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 7: FLOOR, CEILING & FRACTIONAL PART
  // =========================================================================
  '7/bridge-7.0': {
    toyExample: {
      title: 'How the Carry Appears in ⌊x + y⌋',
      setup: 'Compare $x = 2.4, y = 3.3$ (no carry) with $x = 2.6, y = 3.7$ (carry of $1$):',
      math: ['\\lfloor 2.4 + 3.3 \\rfloor = 5 = 2 + 3 + 0, \\qquad \\lfloor 2.6 + 3.7 \\rfloor = 6 = 2 + 3 + 1'],
      result: 'The extra $+1$ appears if and only if the fractional parts sum to at least $1$ ($0.6 + 0.7 = 1.3 \\ge 1$).',
    },
    quickCheck: {
      question: 'What are $\\lfloor -3.2 \\rfloor$ and $\\{-3.2\\}$?',
      options: [
        '$-3$ and $0.2$',
        '$-4$ and $0.8$',
        '$-3$ and $-0.2$',
      ],
      answerIndex: 1,
      explanation: 'The floor function always rounds down (leftward on the number line), so $\\lfloor -3.2 \\rfloor = -4$ and $\\{-3.2\\} = -3.2 - (-4) = 0.8 \\in [0, 1)$.',
    },
  },
  '7/bridge-7.1': {
    toyExample: {
      title: 'Counting Pairs xy ≤ 16 in 4 Divisions Instead of 16',
      setup: 'Set $s = \\lfloor\\sqrt{16}\\rfloor = 4$, sum the first $4$ columns $\\lfloor 16/k \\rfloor$, double, and subtract $4^2$:',
      math: [
        '\\sum_{k=1}^{4} \\left\\lfloor \\frac{16}{k} \\right\\rfloor = 16 + 8 + 5 + 4 = 33',
        '\\sum_{n=1}^{16} \\tau(n) = \\sum_{k=1}^{16} \\left\\lfloor \\frac{16}{k} \\right\\rfloor = 2(33) - 4^2 = 66 - 16 = 50',
      ],
      result: 'Four divisions recover the exact lattice count $50$ under the hyperbola $xy \\le 16$.',
    },
    quickCheck: {
      question: 'When reflecting the hyperbola region $xy \\le N$ across $y = x$ at $s = \\lfloor\\sqrt{N}\\rfloor$, why must we subtract $s^2$ from $2\\sum_{k=1}^{s} \\lfloor N/k \\rfloor$?',
      options: [
        'Because the $s \\times s$ corner square $\\{1, \\dots, s\\}^2$ lies in both wings $x \\le s$ and $y \\le s$ and was counted twice',
        'Because $s^2$ points sit strictly above the hyperbola $xy = N$',
        'Because the diagonal $y = x$ contains $s^2$ lattice points',
      ],
      answerIndex: 0,
      explanation: 'Every point $(x, y)$ with $1 \\le x, y \\le s$ satisfies $xy \\le s^2 \\le N$, so all $s^2$ points of the corner square appear in both the vertical strip $x \\le s$ and the horizontal strip $y \\le s$ and must be subtracted once.',
    },
  },
  '7/def-7.1': {
    whyItWorks:
      'Writing $x = \\lfloor x \\rfloor + \\{x\\}$ separates any real number into an integer part and a bounded residual in $[0, 1)$ that can be constrained by inequalities.',
    toyExample: {
      title: 'Solving ⌊x⌋ + 2{x} = 4.6 by Splitting x = n + f',
      setup: 'Set $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $f = \\{x\\} \\in [0, 1)$:',
      math: ['n + 2f = 4.6, \\quad 0 \\le 2f < 2 \\implies n \\in \\{3, 4\\} \\implies (3, 0.8) \\text{ or } (4, 0.3)'],
      result: 'Because $2f \\in [0, 2)$, only two integers $n$ are possible, yielding $x \\in \\{3.8, 4.3\\}$.',
    },
    quickCheck: {
      question: 'Which double inequality is equivalent to $\\lfloor x \\rfloor = n$?',
      options: [
        '$n < x \\le n + 1$',
        '$n \\le x < n + 1$',
        '$n - 1 \\le x < n$',
      ],
      answerIndex: 1,
      explanation: 'The floor $n$ is the largest integer $\\le x$, meaning $n \\le x$ while $n + 1$ strictly exceeds $x$.',
    },
  },
  '7/thm-7.2': {
    whyItWorks:
      'Every floor identity in Theorem 7.2 follows from writing $x = n + f$ ($0 \\le f < 1$): integers shift outside, negation maps $f$ to $1 - f$ and introduces $-1$, superadditivity records the carry $\\lfloor \\{x\\} + \\{y\\} \\rfloor \\in \\{0, 1\\}$, and shifting by $\\tfrac{1}{2}$ gives nearest-integer rounding.',
    toyExample: {
      title: 'Reflection Identity and Negative-Product Counterexample',
      setup: 'Evaluate $\\lfloor x \\rfloor + \\lfloor -x \\rfloor$ at $x = 2.3$, and compare $\\lfloor xy \\rfloor$ with $\\lfloor x \\rfloor\\lfloor y \\rfloor$ at $x = y = -0.5$:',
      math: ['\\lfloor 2.3 \\rfloor + \\lfloor -2.3 \\rfloor = 2 + (-3) = -1, \\qquad \\lfloor (-0.5)(-0.5) \\rfloor = 0 < 1 = (-1)(-1)'],
      result: 'Reflection gives $-1$ for non-integers, whereas $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$ requires $x, y \\ge 0$.',
    },
    quickCheck: {
      question: 'For a non-integer $x \\notin \\mathbb{Z}$, what is $\\lfloor x \\rfloor + \\lfloor -x \\rfloor$?',
      options: ['$0$', '$-1$', '$+1$'],
      answerIndex: 1,
      explanation: 'Write $x = n + f$ with $0 < f < 1$. Then $-x = (-n - 1) + (1 - f)$, so $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = n + (-n - 1) = -1$.',
    },
  },
  '7/lem-7.3': {
    whyItWorks:
      'An integer multiple $km$ lies at or below $\\lfloor x \\rfloor$ if and only if it lies at or below $x$, so discarding $\\{x\\} < 1$ never crosses a multiple of $m$ and $\\lfloor \\lfloor x \\rfloor / m \\rfloor = \\lfloor x / m \\rfloor$ holds for all real $x$ and positive integers $m$.',
    toyExample: {
      title: 'Checking Nested Floor Division on x = 23.9, m = 5',
      setup: 'Compare flooring once with flooring twice:',
      math: ['\\left\\lfloor \\frac{\\lfloor 23.9 \\rfloor}{5} \\right\\rfloor = \\left\\lfloor \\frac{23}{5} \\right\\rfloor = 4 = \\left\\lfloor \\frac{23.9}{5} \\right\\rfloor = \\lfloor 4.78 \\rfloor'],
      result: 'The fractional part $0.9 < 1$ cannot bridge the gap from $23$ to $25$, so both expressions give $4$.',
    },
    quickCheck: {
      question: 'How many integers in $\\{14, 15, \\dots, 50\\}$ are divisible by $7$?',
      options: [
        '$\\lfloor 50/7 \\rfloor - \\lfloor 14/7 \\rfloor = 5$',
        '$\\lfloor 50/7 \\rfloor - \\lfloor 13/7 \\rfloor = 6$',
        '$\\lfloor (50 - 14)/7 \\rfloor = 5$',
      ],
      answerIndex: 1,
      explanation: 'By Lemma 7.3(2), multiples of $n$ in $\\{a, \\dots, b\\}$ are counted by $\\lfloor b/n \\rfloor - \\lfloor (a - 1)/n \\rfloor = \\lfloor 50/7 \\rfloor - \\lfloor 13/7 \\rfloor = 7 - 1 = 6$ (using $a - 1 = 13$ keeps $a = 14$ included).',
    },
  },
  '7/thm-7.5': {
    whyItWorks:
      'Pulling out $\\lfloor x \\rfloor$ reduces the identity to $u = \\{x\\} \\in [0, 1)$. As $k/n$ steps across the $n$ intervals of $[0, 1)$, exactly the top $j = \\lfloor nu \\rfloor$ shifts cross $1$ to contribute $1$ while the other $n - j$ stay in $[0, 1)$, so their sum equals $j = \\lfloor nu \\rfloor$.',
    toyExample: {
      title: 'Checking Hermite’s Identity for n = 3 and x = 2.4',
      setup: 'Verify $\\lfloor x \\rfloor + \\lfloor x + 1/3 \\rfloor + \\lfloor x + 2/3 \\rfloor = \\lfloor 3x \\rfloor$:',
      math: ['\\lfloor 2.4 \\rfloor + \\lfloor 2.733\\dots \\rfloor + \\lfloor 3.066\\dots \\rfloor = 2 + 2 + 3 = 7 = \\lfloor 7.2 \\rfloor'],
      result: 'Only the last shifted term crosses an integer boundary, matching the carry inside $\\lfloor 3(2.4) \\rfloor = 7$.',
    },
    quickCheck: {
      question: 'By Hermite’s Identity, what does $\\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor$ equal for every real $x$?',
      options: [
        '$2\\lfloor x \\rfloor$',
        '$\\lfloor 2x \\rfloor$',
        '$\\lfloor 2x \\rfloor + 1$',
      ],
      answerIndex: 1,
      explanation: 'Setting $n = 2$ in Hermite’s Identity gives $\\lfloor x \\rfloor + \\lfloor x + 1/2 \\rfloor = \\lfloor 2x \\rfloor$ for every real $x$.',
    },
  },
  '7/thm-7.7': {
    toyExample: {
      title: 'Gauss Lattice Sum for Coprime (p, q) = (5, 3)',
      setup: 'Count lattice points below the diagonal $y = \\frac{5}{3}x$ for $k = 1, 2$ ($p = 5, q = 3$):',
      math: ['\\left\\lfloor \\frac{5}{3} \\right\\rfloor + \\left\\lfloor \\frac{10}{3} \\right\\rfloor = 1 + 3 = 4 = \\frac{(5 - 1)(3 - 1)}{2}'],
      result: 'No interior lattice points lie on the diagonal because $\\gcd(5, 3) = 1$, so the $(5 - 1)(3 - 1) = 8$ points in $(0, 3) \\times (0, 5)$ split evenly into $4$ below and $4$ above.',
    },
    quickCheck: {
      question: 'For coprime positive integers $p$ and $q$, what is $\\sum_{k=1}^{q-1} \\lfloor kp/q \\rfloor$?',
      options: [
        '$(p - 1)(q - 1)$',
        '$\\frac{(p - 1)(q - 1)}{2}$',
        '$\\frac{(p - 1)(q - 1)}{4}$',
      ],
      answerIndex: 1,
      explanation: 'When $\\gcd(p, q) = 1$, no interior lattice points lie on the diagonal $y = (p/q)x$, so the $(p - 1)(q - 1)$ interior lattice points of $(0, q) \\times (0, p)$ split evenly across the diagonal.',
    },
  },
  '7/thm-7.10': {
    toyExample: {
      title: 'Golden-Ratio Beatty Partition (φ and φ²)',
      setup: 'Since $\\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1$ with $\\phi \\approx 1.618$ and $\\phi^2 \\approx 2.618$:',
      math: ['B_\\phi = \\{1, 3, 4, 6, 8, 9, 11, \\dots\\}, \\qquad B_{\\phi^2} = \\{2, 5, 7, 10, 13, \\dots\\}'],
      result: 'Every positive integer appears in exactly one of the two sequences, with no overlaps and no gaps.',
    },
    quickCheck: {
      question: 'Why must $\\alpha$ and $\\beta$ be irrational in Beatty’s Theorem ($1/\\alpha + 1/\\beta = 1$)?',
      options: [
        'So that $\\lfloor k\\alpha \\rfloor$ is always positive',
        'So that $(N + 1)/\\alpha$ and $(N + 1)/\\beta$ are never integers, preventing gaps and collisions',
        'Because rational numbers cannot satisfy $1/\\alpha + 1/\\beta = 1$',
      ],
      answerIndex: 1,
      explanation: 'When $\\alpha, \\beta \\in \\mathbb{Q}$ hit a common integer multiple $M = m\\alpha = r\\beta$, the strict count drops at $M - 1$ (creating a gap) and $M$ lands in both sequences (creating a collision): for $\\alpha = 2, \\beta = 2$, $B_2 = \\{2, 4, 6, \\dots\\}$ repeats every even integer twice and skips every odd integer.',
    },
  },
  '7/thm-7.12': {
    toyExample: {
      title: 'Dirichlet Approximation of π with N = 7',
      setup: 'With denominator bound $N = 7$, Dirichlet’s theorem guarantees $|q\\pi - p| < 1/7$:',
      math: ['q = 7, \\; p = 22: \\quad |7\\pi - 22| \\approx 0.00885 < \\frac{1}{7} \\implies \\left|\\pi - \\frac{22}{7}\\right| < \\frac{1}{49}'],
      result: 'Pigeonhole on fractional parts forces approximation error below $1/(qN)$, explaining why $22/7$ is so close to $\\pi$.',
    },
    quickCheck: {
      question: 'In Dirichlet’s Approximation Theorem, how many subintervals partition $[0, 1)$ when testing multiples $0, \\alpha, 2\\alpha, \\dots, N\\alpha$?',
      options: ['$N$ subintervals of width $1/N$', '$N + 1$ subintervals', '$2N$ subintervals'],
      answerIndex: 0,
      explanation: 'Placing $N + 1$ fractional parts into $N$ subintervals of length $1/N$ puts two into the same interval, so their difference lies within $1/N$ of an integer.',
    },
  },
  '7/thm-7.4': {
    whyItWorks:
      'To count factors of $p$ in $n!$, sum the number of multiples of $p, p^2, p^3, \\dots$ in $\\{1, \\dots, n\\}$. Nesting collapse $m_k = \\lfloor m_{k-1}/p \\rfloor$ lets you divide the previous quotient by $p$ at each step instead of computing high powers of $p$.',
    toyExample: {
      title: 'Computing v₃(100!) by Iterated Nesting Collapse',
      setup: 'Divide repeatedly by $3$ and take floors until reaching $0$:',
      math: [
        '\\lfloor 100/3 \\rfloor = 33 \\xrightarrow{/3} 11 \\xrightarrow{/3} 3 \\xrightarrow{/3} 1 \\xrightarrow{/3} 0',
        'v_3(100!) = 33 + 11 + 3 + 1 = 48',
      ],
      result: 'Four short integer divisions determine the exact exponent of $3$ dividing $100!$.',
    },
    quickCheck: {
      question: 'What is the highest power of $5$ dividing $125!$ ($v_5(125!)$)?',
      options: ['$25$', '$30$', '$31$'],
      answerIndex: 2,
      explanation: '$\\lfloor 125/5 \\rfloor + \\lfloor 25/5 \\rfloor + \\lfloor 5/5 \\rfloor = 25 + 5 + 1 = 31$.',
    },
  },
  '7/lem-7.6': {
    whyItWorks:
      'Reflecting $u = x/p$ to $1 - u$ turns $\\lfloor u \\rfloor + \\lfloor 1 - u \\rfloor$ into $0$ when $u \\notin \\mathbb{Z}$ (the fractional parts sum to $1$) and into $1$ when $u \\in \\mathbb{Z}$. Scaling by $p$ pairs opposite columns in Gauss’s rectangle.',
    toyExample: {
      title: 'Checking a Symmetry Pair on p = 5, q = 7',
      setup: 'Pair column $k = 2$ with its complementary column $7 - 2 = 5$:',
      math: ['\\left\\lfloor \\frac{2 \\cdot 5}{7} \\right\\rfloor + \\left\\lfloor \\frac{5 \\cdot 5}{7} \\right\\rfloor = \\left\\lfloor \\frac{10}{7} \\right\\rfloor + \\left\\lfloor \\frac{25}{7} \\right\\rfloor = 1 + 3 = 4 = p - 1'],
      result: 'Because $7 \\nmid 10$, the pair sums to $p - 1 = 4$, whereas whenever $q \\mid kp$ the sum equals $p$.',
    },
    quickCheck: {
      question: 'When $q \\nmid kp$, what does $\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor$ equal?',
      options: ['$p$', '$p - 1$', '$q - 1$'],
      answerIndex: 1,
      explanation: 'Since $kp/q$ is not an integer, the two fractional parts sum to $1$, making the sum of floors equal to $\\frac{kp + (q-k)p}{q} - 1 = p - 1$.',
    },
  },
  '7/thm-7.8': {
    whyItWorks:
      'Instead of looping over each integer $k \\le n$ and finding its divisors $d \\mid k$, swap the order of summation: fix $d$ first and count its multiples $k = md \\le n$, of which there are $\\lfloor n/d \\rfloor$.',
    toyExample: {
      title: 'Summing τ(1) + τ(2) + ⋯ + τ(6) by Swapping Sums',
      setup: 'Instead of summing divisors per integer ($1+2+2+3+2+4$), sum $\\lfloor 6/d \\rfloor$ per divisor $d$:',
      math: ['\\sum_{d=1}^6 \\left\\lfloor \\frac{6}{d} \\right\\rfloor = 6 + 3 + 2 + 1 + 1 + 1 = 14 = \\sum_{k=1}^6 \\tau(k)'],
      result: 'Counting multiples $\\lfloor n/d \\rfloor$ converts divisor sums directly into floor sums.',
    },
    quickCheck: {
      question: 'What does $\\sum_{k=1}^{10} \\tau(k)$ equal using Theorem 7.8?',
      options: [
        '$\\sum_{d=1}^{10} \\lfloor 10/d \\rfloor = 10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27$',
        '$10 \\cdot \\tau(10) = 40$',
        '$20$',
      ],
      answerIndex: 0,
      explanation: 'Swapping the double sum $\\sum_{k=1}^n \\sum_{d \\mid k} 1 = \\sum_{d=1}^n \\lfloor n/d \\rfloor$ and adding the ten floors gives $27$.',
    },
  },
  '7/thm-7.9': {
    toyExample: {
      title: 'Counting Pairs dq ≤ 12 via Wing Reflection (s = 3)',
      setup: 'With $s = \\lfloor \\sqrt{12} \\rfloor = 3$, double one wing $\\sum_{d=1}^3 \\lfloor 12/d \\rfloor$ and subtract $s^2$:',
      math: ['\\sum_{k=1}^{12} \\tau(k) = 2(12 + 6 + 4) - 3^2 = 2(22) - 9 = 44 - 9 = 35'],
      result: 'Only $3$ terms are evaluated instead of $12$, and the formula immediately shows $\\sum_{k=1}^{12} \\tau(k) \\equiv 3 \\equiv 1 \\pmod{2}$.',
    },
    quickCheck: {
      question: 'Modulo $2$, what is $\\sum_{k=1}^{50} \\tau(k) \\bmod 2$ using Dirichlet’s parity corollary?',
      options: ['$0$', '$1$ (since $\\lfloor \\sqrt{50} \\rfloor = 7$ is odd)', '$2$'],
      answerIndex: 1,
      explanation: 'By Dirichlet’s identity, $\\sum_{k=1}^n \\tau(k) = 2W - s^2 \\equiv s^2 \\equiv s \\pmod{2}$, and $s = \\lfloor \\sqrt{50} \\rfloor = 7$ is odd.',
    },
  },
  '7/thm-7.11': {
    whyItWorks:
      'Pairing $\\alpha = a + \\sqrt{b}$ with $\\beta = a - \\sqrt{b}$ cancels all odd powers of $\\sqrt{b}$ in $S_n = \\alpha^n + \\beta^n \\in 2\\mathbb{Z}$. Whenever $|\\beta| < 1$, $\\beta^n \\in (-1, 1)$, pinning $\\alpha^n = S_n - \\beta^n$ right next to the even integer $S_n$ so its floor and fractional part follow immediately.',
    toyExample: {
      title: 'Evaluating ⌊(2 + √3)³⌋ and Tracking the Fractional Part',
      setup: 'Here $\\alpha = 2 + \\sqrt{3}$ and $0 < \\beta = 2 - \\sqrt{3} \\approx 0.268 < 1$, so $S_n = \\alpha^n + \\beta^n$ satisfies $S_0 = 2, S_1 = 4, S_{n+2} = 4S_{n+1} - S_n$:',
      math: [
        'S_2 = 4(4) - 2 = 14, \\qquad S_3 = 4(14) - 4 = 52',
        '\\lfloor (2 + \\sqrt{3})^3 \\rfloor = S_3 - 1 = 51, \\qquad \\{(2 + \\sqrt{3})^3\\} = 1 - (2 - \\sqrt{3})^3 \\approx 0.9808',
      ],
      result: 'Without expanding radicals, the recurrence for $S_n$ and $0 < \\beta^n < 1$ give $\\lfloor (2 + \\sqrt{3})^3 \\rfloor = 51$ and show that $\\{(2 + \\sqrt{3})^n\\} \\to 1$.',
    },
    quickCheck: {
      question: 'For $\\alpha = 3 + \\sqrt{5}$ ($\\beta = 3 - \\sqrt{5} \\in (0, 1)$) and any integer $n \\ge 1$, what is $\\lfloor \\alpha^n \\rfloor$ in terms of $S_n = \\alpha^n + \\beta^n$?',
      options: ['$S_n$', '$S_n - 1$', '$S_n + 1$'],
      answerIndex: 1,
      explanation: 'Because $0 < \\beta^n < 1$, subtracting $\\beta^n$ places $\\alpha^n = S_n - \\beta^n$ in $(S_n - 1, S_n)$, so its floor is always $S_n - 1$.',
    },
  },
  '7/l2.1': {
    whyItWorks:
      'Every non-square $n$ lies in either the lower half $[k^2 + 1, k^2 + k]$ or the upper half $[k^2 + k + 1, (k+1)^2 - 1]$ between consecutive squares. From upper offset $t$, one step moves to $(k+1)^2 + (t - 1)$ in the next lower half, and the next step lands in the next upper half with offset reduced to $t - 1$.',
    toyExample: {
      title: 'Tracking Offset t from n = 15 (k = 3, t = 3) to 36',
      setup: 'Start at $15 = 3^2 + 3 + 3$ (upper half, $k = 3, t = 3$), adding $\\lfloor \\sqrt{n} \\rfloor$ at each step:',
      math: [
        '15 \\xrightarrow{+3} 18\\; (4^2 + 2) \\xrightarrow{+4} 22\\; (4^2 + 4 + 2,\\; t=2)',
        '22 \\xrightarrow{+4} 26\\; (5^2 + 1) \\xrightarrow{+5} 31\\; (5^2 + 5 + 1,\\; t=1) \\xrightarrow{+5} 36 = 6^2',
      ],
      result: 'Every two steps decreases $t$ by $1$, reaching a perfect square in $2t - 1 = 5$ steps.',
    },
    quickCheck: {
      question: 'Starting from $n = 22 = 4^2 + 4 + 2$ (upper half with $t = 2$), how many applications of $f(n) = n + \\lfloor \\sqrt{n} \\rfloor$ hit a perfect square?',
      options: ['$2$ steps', '$2t - 1 = 3$ steps ($22 \\to 26 \\to 31 \\to 36$)', '$5$ steps'],
      answerIndex: 1,
      explanation: 'From upper offset $t$, the orbit hits a square in $2t - 1 = 2(2) - 1 = 3$ steps: $22 + 4 = 26$, $26 + 5 = 31$, $31 + 5 = 36 = 6^2$.',
    },
  },
  '7/we-7.12': {
    toyExample: {
      title: 'Testing Equality vs. Strict Inequality on the Unit Square',
      setup: 'After stripping $\\lfloor x \\rfloor$ and $\\lfloor y \\rfloor$, test two fractional pairs in $[0, 1)^2$:',
      math: [
        '\\{x\\} = 0.7,\\; \\{y\\} = 0.4:\\; \\lfloor 1.4 \\rfloor + \\lfloor 0.8 \\rfloor = 1 = 0 + 0 + \\lfloor 1.1 \\rfloor \\;(\\text{equality})',
        '\\{x\\} = 0.6,\\; \\{y\\} = 0.7:\\; \\lfloor 1.2 \\rfloor + \\lfloor 1.4 \\rfloor = 2 > 1 = 0 + 0 + \\lfloor 1.3 \\rfloor \\;(\\text{strict})',
      ],
      result: 'Both halves $\\ge 1/2$ always yield strict inequality $2 > 1$, whereas $\\max(\\{x\\}, \\{y\\}) < 1/2$ or one half $\\ge 1/2$ with $\\{x\\} + \\{y\\} \\ge 1$ achieves equality.',
    },
    quickCheck: {
      question: 'For which fractional-part pair $(\\{x\\}, \\{y\\})$ does $\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor x + y \\rfloor$ fail to hold with equality?',
      options: [
        '$(\\{x\\}, \\{y\\}) = (0.3, 0.4)$',
        '$(\\{x\\}, \\{y\\}) = (0.8, 0.3)$',
        '$(\\{x\\}, \\{y\\}) = (0.6, 0.6)$',
      ],
      answerIndex: 2,
      explanation: 'At $(0.6, 0.6)$, $\\lfloor 2x \\rfloor + \\lfloor 2y \\rfloor = 1 + 1 = 2$ whereas $\\lfloor x + y \\rfloor = \\lfloor 1.2 \\rfloor = 1$, leaving a strict gap of $1$.',
    },
  },
  '7/we-7.13': {
    toyExample: {
      title: 'Pinning the Exact Jump Index by Dividing 546 by 73',
      setup: 'There are $91 - 19 + 1 = 73$ shifted terms, each equal to $m$ or $m + 1$:',
      math: [
        '546 = 7 \\cdot 73 + 35 \\implies 38 \\text{ terms equal } 7,\\; 35 \\text{ terms equal } 8',
        '\\text{Jump between } k = 56 \\text{ and } k = 57:\\; r + \\frac{56}{100} < 8 \\le r + \\frac{57}{100} \\implies 7.43 \\le r < 7.44',
      ],
      result: 'The jump inequality brackets $100r$ strictly inside $[743, 744)$, locking $\\lfloor 100r \\rfloor = 743$.',
    },
    quickCheck: {
      question: 'Suppose $\\sum_{k=0}^{9} \\left\\lfloor r + \\frac{k}{10} \\right\\rfloor = 34$. What is $\\lfloor 10r \\rfloor$?',
      options: ['$34$', '$30$', '$36$'],
      answerIndex: 0,
      explanation: 'By Hermite’s Identity (Thm 7.5), the complete sum $\\sum_{k=0}^{9} \\lfloor r + k/10 \\rfloor$ equals $\\lfloor 10r \\rfloor$ identically, giving $34$ directly with no truncation.',
    },
  },
  '7/we-7.14': {
    toyExample: {
      title: 'Dyadic Telescoping at x = 5 vs. Negative Tail at x = −1',
      setup: 'Sum $\\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor$ explicitly for $x = 5$ and contrast with $x = -1$:',
      math: [
        'x = 5:\\; \\left\\lfloor \\frac{6}{2} \\right\\rfloor + \\left\\lfloor \\frac{7}{4} \\right\\rfloor + \\left\\lfloor \\frac{9}{8} \\right\\rfloor + 0 + \\cdots = 3 + 1 + 1 = 5 = \\lfloor 5 \\rfloor',
        'x = -1:\\; \\left\\lfloor \\frac{0}{2} \\right\\rfloor + \\left\\lfloor \\frac{1}{4} \\right\\rfloor + \\left\\lfloor \\frac{3}{8} \\right\\rfloor + \\cdots = 0 \\neq -1 = \\lfloor -1 \\rfloor',
      ],
      result: 'For $x < 0$, the telescoping tail $\\lfloor x / 2^{K+1} \\rfloor$ stabilizes at $-1$ rather than $0$, shifting the infinite sum to $\\lfloor x \\rfloor + 1$.',
    },
    quickCheck: {
      question: 'For a strictly negative real number $x = -3.2$, what is the exact value of $\\sum_{k=0}^{\\infty} \\left\\lfloor \\frac{x + 2^k}{2^{k+1}} \\right\\rfloor$?',
      options: ['$\\lfloor -3.2 \\rfloor = -4$', '$\\lfloor -3.2 \\rfloor + 1 = -3$', '$0$'],
      answerIndex: 1,
      explanation: 'The partial sum telescopes to $\\lfloor x \\rfloor - \\lfloor x / 2^{K+1} \\rfloor$. Because $x < 0$, once $2^{K+1} > |x|$ we have $-1 < x / 2^{K+1} < 0$, so the tail equals $-1$ and the sum equals $\\lfloor x \\rfloor - (-1) = -3$.',
    },
  },
  '7/we-7.15': {
    toyExample: {
      title: 'Reconciling Nonnegative vs. Positive Lattice Triples on 4x + 6y + z = 24',
      setup: 'For $(a, b) = (4, 6)$ ($\\gcd(4, 6) = 2$), compare Gauss’s nonnegative count against the $7$ positive triples from WE 1.26:',
      math: [
        '\\frac{(4 + 1)(6 + 1) + 2 + 1}{2} = \\frac{38}{2} = 19 \\text{ nonnegative triples}',
        '7 \\text{ interior} + 5 \\;(x=0) + 6 \\;(y=0,\\; x\\ge 1) + 1 \\;\\text{diagonal }(3, 2, 0) = 19',
      ],
      result: 'Including the boundary rays $x = 0$, $y = 0$, and $z = 0$ adds $12$ boundary solutions cleanly to the $7$ strictly positive triples.',
    },
    quickCheck: {
      question: 'How many nonnegative integer triples $(x, y, z)$ satisfy $3x + 5y + z = 15$?',
      options: ['$13$', '$12$', '$4$'],
      answerIndex: 0,
      explanation: 'With $a = 3, b = 5$ and $\\gcd(3, 5) = 1$, the formula gives $\\frac{(3 + 1)(5 + 1) + 1 + 1}{2} = \\frac{26}{2} = 13$.',
    },
  },
  '7/we-7.16': {
    toyExample: {
      title: 'Discrete Divisor Indicator at N = 6',
      setup: 'Evaluate $\\lfloor 6/k \\rfloor - \\lfloor 5/k \\rfloor$ for every $k = 1, 2, 3, 4, 5, 6$:',
      math: [
        '(6 - 5) + (3 - 2) + (2 - 1) + (1 - 1) + (1 - 1) + (1 - 0) = 1 + 1 + 1 + 0 + 0 + 1 = 4 = \\tau(6)',
      ],
      result: 'Each term equals $1$ when $k \\mid N$ and $0$ otherwise, turning the sum directly into $\\tau(N)$.',
    },
    quickCheck: {
      question: 'In part (2), why does $\\sum_{m = N + 1}^{2N} \\left\\lfloor \\frac{2N}{m} \\right\\rfloor$ collapse immediately to $N$?',
      options: [
        'For every $m \\in \\{N + 1, \\dots, 2N\\}$, we have $1 \\le \\frac{2N}{m} < 2$, so every single floor equals $1$ across all $N$ indices',
        'Because $2N$ is always even',
        'Because half the terms equal $2$ and half equal $0$',
      ],
      answerIndex: 0,
      explanation: 'Once $m$ crosses $N$, the ratio $2N/m$ sits strictly below $2$ and at least $1$, making every one of the $N$ tail floors identically equal to $1$.',
    },
  },
  '7/we-7.17': {
    toyExample: {
      title: 'Watching aₙ = n + ⌊√n + 1/2⌋ Jump Cleanly Over Perfect Squares',
      setup: 'Test the formula right across the jump from $n = 6$ to $n = 7$ (straddling the square $9 = 3^2$):',
      math: [
        'n = 6:\\; a_6 = 6 + \\lfloor \\sqrt{6} + 0.5 \\rfloor = 6 + \\lfloor 2.949\\dots \\rfloor = 8 \\quad (\\text{skips } 1, 4)',
        'n = 7:\\; a_7 = 7 + \\lfloor \\sqrt{7} + 0.5 \\rfloor = 7 + \\lfloor 3.145\\dots \\rfloor = 10 \\quad (\\text{skips } 1, 4, 9)',
      ],
      result: 'Because $\\sqrt{6} < 2.5 < \\sqrt{7}$, the half-integer shift increments $m$ from $2$ to $3$ at the exact step needed to leap over $9$.',
    },
    quickCheck: {
      question: 'What is the $100$-th positive non-square integer according to $a_n = n + \\left\\lfloor \\sqrt{n} + \\frac{1}{2} \\right\\rfloor$?',
      options: ['$109$', '$110$', '$111$'],
      answerIndex: 1,
      explanation: 'At $n = 100$, $\\sqrt{100} = 10$, so $\\lfloor 10 + 0.5 \\rfloor = 10$ and $a_{100} = 100 + 10 = 110$ (skipping the $10$ squares $1^2, \\dots, 10^2$ below $110$).',
    },
  },
  '7/we-7.18': {
    toyExample: {
      title: 'Checking Wythoff Complement Pairs for n = 1, 2, 3, 4',
      setup: 'Compute $a_n = \\lfloor n\\phi \\rfloor$, $b_n = \\lfloor n\\phi^2 \\rfloor = a_n + n$, and $a_{a_n + 1}$ with $\\phi \\approx 1.61803$:',
      math: [
        'n = 1:\\; a_1 = 1,\\; b_1 = 2,\\; a_{a_1 + 1} = a_2 = 3 = b_1 + 1',
        'n = 2:\\; a_2 = 3,\\; b_2 = 5,\\; a_{a_2 + 1} = a_4 = \\lfloor 4\\phi \\rfloor = 6 = b_2 + 1',
      ],
      result: 'The lists $\\{1, 3, 4, 6, 8, \\dots\\}$ and $\\{2, 5, 7, 10, \\dots\\}$ partition $\\mathbb{Z}_{>0}$ cleanly with $b_n - a_n = n$.',
    },
    quickCheck: {
      question: 'Which property of the golden ratio $\\phi = \\frac{1 + \\sqrt{5}}{2}$ triggers both Beatty’s partition condition and the shift identity $b_n = a_n + n$?',
      options: [
        '$\\phi^2 = \\phi + 1$, which gives $\\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1$ and $\\lfloor n\\phi^2 \\rfloor = \\lfloor n\\phi + n \\rfloor = \\lfloor n\\phi \\rfloor + n$',
        '$\\phi^2 = 2\\phi$',
        '$\\phi$ is rational',
      ],
      answerIndex: 0,
      explanation: 'Dividing $\\phi^2 = \\phi + 1$ by $\\phi^2$ yields $1/\\phi + 1/\\phi^2 = 1$ for Beatty’s Theorem, while multiplying by $n$ pulls the integer $+n$ straight out of the floor.',
    },
  },
  '7/we-7.19': {
    toyExample: {
      title: 'Verifying 2ⁿ | (⌊(3 + √5)ⁿ⌋ + 1) for n = 1, 2, 3',
      setup: 'Track $S_n = (3 + \\sqrt{5})^n + (3 - \\sqrt{5})^n$ using $S_{n+2} = 6S_{n+1} - 4S_n$:',
      math: [
        'S_1 = 6 = \\lfloor 5.236\\dots \\rfloor + 1 \\;(2^1 \\mid 6), \\qquad S_2 = 28 = \\lfloor 27.416\\dots \\rfloor + 1 \\;(2^2 \\mid 28)',
        'S_3 = 6(28) - 4(6) = 144 = 2^4 \\cdot 9 \\;(2^3 \\mid 144)',
      ],
      result: 'Since $0 < (3 - \\sqrt{5})^n < 1$, rounding $(3 + \\sqrt{5})^n$ up hits the exact integer $S_n$, and the recurrence $6S_{n+1} - 4S_n$ adds at least one factor of $2$ at every step.',
    },
    quickCheck: {
      question: 'In $S_{n+2} = 6S_{n+1} - 4S_n$, why does the coefficient $4 = 2^2$ on $S_n$ matter for proving $2^n \\mid S_n$ by strong induction?',
      options: [
        'Because $S_n$ is only assumed divisible by $2^n$, so multiplying by $4 = 2^2$ lifts $4S_n$ to divisibility by $2^{n+2}$',
        'Because $4$ is a perfect square',
        'Because $6S_{n+1}$ is divisible by $3$',
      ],
      answerIndex: 0,
      explanation: 'In the inductive step to $n + 2$, $6S_{n+1}$ gains one factor of $2$ ($2 \\cdot 2^{n+1} = 2^{n+2}$) while $4S_n$ needs two factors of $2$ ($2^2 \\cdot 2^n = 2^{n+2}$).',
    },
  },
  '7/we-7.20': {
    toyExample: {
      title: 'Decoupling a Smaller Cyclic Floor-Fractional System',
      setup: 'Solve $x + \\lfloor y \\rfloor + \\{z\\} = 5.2$, $\\{x\\} + y + \\lfloor z \\rfloor = 4.6$, $\\lfloor x \\rfloor + \\{y\\} + z = 5.0$:',
      math: [
        '2(x + y + z) = 14.8 \\implies x + y + z = 7.4',
        '\\text{Subtract eq. 1: } \\{y\\} + \\lfloor z \\rfloor = 2.2 \\implies \\lfloor z \\rfloor = 2,\\; \\{y\\} = 0.2',
        '\\text{Similarly } \\lfloor x \\rfloor = 2,\\; \\{z\\} = 0.8,\\; \\lfloor y \\rfloor = 2,\\; \\{x\\} = 0.4 \\implies (x, y, z) = (2.4, 2.2, 2.8)',
      ],
      result: 'Subtracting each equation from $x + y + z$ isolates one integer floor plus one fractional part in $[0, 1)$, reading off both pieces uniquely.',
    },
    quickCheck: {
      question: 'When subtracting the first equation $x + \\lfloor y \\rfloor + \\{z\\} = c_1$ from $x + y + z = S$, what identity lets you read off $\\lfloor z \\rfloor$ and $\\{y\\}$ immediately from $\\{y\\} + \\lfloor z \\rfloor = S - c_1$?',
      options: [
        '$\\lfloor z \\rfloor \\in \\mathbb{Z}$ and $0 \\le \\{y\\} < 1$, so $\\lfloor z \\rfloor = \\lfloor S - c_1 \\rfloor$ and $\\{y\\} = \\{S - c_1\\}$ uniquely',
        '$\\lfloor z \\rfloor = \\{y\\}$',
        '$S - c_1$ must always be an integer',
      ],
      answerIndex: 0,
      explanation: 'Every real number splits uniquely into an integer part plus a fractional part in $[0, 1)$, so $\\lfloor z \\rfloor + \\{y\\} = r$ locks both variables at once.',
    },
  },
};
