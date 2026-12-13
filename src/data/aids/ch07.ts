import type { LearningAidEntry } from '../learningAids';

export const CH07_LEARNING_AIDS: Record<string, LearningAidEntry> = {
  // =========================================================================
  // CHAPTER 7: FLOOR, CEILING & FRACTIONAL PART
  // =========================================================================
  '7/bridge-7.0': {
    toyExample: {
      title: 'Watch the Carry Jump on ⌊x + y⌋',
      setup: 'Compare $x = 2.4, y = 3.3$ (no carry) with $x = 2.6, y = 3.7$ (carry!):',
      math: ['\\lfloor 2.4 + 3.3 \\rfloor = 5 = 2 + 3 + 0, \\qquad \\lfloor 2.6 + 3.7 \\rfloor = 6 = 2 + 3 + 1'],
      result: 'The extra $+1$ fires if and only if the decimal tails sum to at least $1$ ($0.6 + 0.7 = 1.3 \\ge 1$)!',
    },
    quickCheck: {
      question: 'What are $\\lfloor -3.2 \\rfloor$ and $\\{-3.2\\}$?',
      options: [
        '$-3$ and $0.2$',
        '$-4$ and $0.8$',
        '$-3$ and $-0.2$',
      ],
      answerIndex: 1,
      explanation: 'Floor ALWAYS rounds DOWN (left on the number line), so $\\lfloor -3.2 \\rfloor = -4$, and $\\{-3.2\\} = -3.2 - (-4) = 0.8 \\in [0, 1)$.',
    },
  },
  '7/def-7.1': {
    whyItWorks:
      'Separating $x = \\lfloor x \\rfloor + \\{x\\}$ splits any real number into a rigid integer grid coordinate and a bounded error term in $[0, 1)$ that can be squeezed by inequalities.',
    toyExample: {
      title: 'Solving ⌊x⌋ + 2{x} = 4.6 by Splitting x = n + f',
      setup: 'Set $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $f = \\{x\\} \\in [0, 1)$:',
      math: ['n + 2f = 4.6, \\quad 0 \\le 2f < 2 \\implies n \\in \\{3, 4\\} \\implies (3, 0.8) \\text{ or } (4, 0.3)'],
      result: 'Because $2f$ is trapped in $[0, 2)$, only two integer choices for $n$ survive, giving $x \\in \\{3.8, 4.3\\}$!',
    },
    quickCheck: {
      question: 'Which double inequality is equivalent to $\\lfloor x \\rfloor = n$?',
      options: [
        '$n < x \\le n + 1$',
        '$n \\le x < n + 1$',
        '$n - 1 \\le x < n$',
      ],
      answerIndex: 1,
      explanation: 'The floor $n$ is the largest integer $\\le x$, which means $n \\le x$ and the next integer $n + 1$ strictly exceeds $x$.',
    },
  },
  '7/thm-7.2': {
    whyItWorks:
      'Every floor identity in Theorem 7.2 comes from writing $x = n + f$ ($0 \\le f < 1$): integers slide out freely, reflection flips $f$ to $1 - f$ producing $-1$, superadditivity tracks the carry $\\lfloor \\{x\\} + \\{y\\} \\rfloor \\in \\{0, 1\\}$, and shifting by $\\tfrac{1}{2}$ rounds to the nearest integer!',
    toyExample: {
      title: 'Reflection Identity and Negative-Product Warning',
      setup: 'Test $\\lfloor x \\rfloor + \\lfloor -x \\rfloor$ on $x = 2.3$, and compare $\\lfloor xy \\rfloor$ with $\\lfloor x \\rfloor\\lfloor y \\rfloor$ on $x = y = -0.5$:',
      math: ['\\lfloor 2.3 \\rfloor + \\lfloor -2.3 \\rfloor = 2 + (-3) = -1, \\qquad \\lfloor (-0.5)(-0.5) \\rfloor = 0 < 1 = (-1)(-1)'],
      result: 'Non-integer reflection always gives $-1$, while the product inequality $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$ strictly requires $x, y \\ge 0$!',
    },
    quickCheck: {
      question: 'For a non-integer $x \\notin \\mathbb{Z}$, what is $\\lfloor x \\rfloor + \\lfloor -x \\rfloor$?',
      options: ['$0$', '$-1$', '$+1$'],
      answerIndex: 1,
      explanation: 'Write $x = n + f$ with $0 < f < 1$; then $-x = (-n - 1) + (1 - f)$, so $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = n + (-n - 1) = -1$.',
    },
  },
  '7/lem-7.3': {
    whyItWorks:
      'Every integer multiple $km$ sits below $\\lfloor x \\rfloor$ if and only if it sits below $x$ (Universal Equivalence), so dropping the fractional tail $\\{x\\} < 1$ never crosses a multiple of $m$ and nested floor division $\\lfloor \\lfloor x \\rfloor / m \\rfloor = \\lfloor x / m \\rfloor$ holds identically.',
    toyExample: {
      title: 'Verify Nested Floor Division on x = 23.9, m = 5',
      setup: 'Compare flooring once vs. flooring twice:',
      math: ['\\left\\lfloor \\frac{\\lfloor 23.9 \\rfloor}{5} \\right\\rfloor = \\left\\lfloor \\frac{23}{5} \\right\\rfloor = 4 = \\left\\lfloor \\frac{23.9}{5} \\right\\rfloor = \\lfloor 4.78 \\rfloor'],
      result: 'The fractional tail $0.9 < 1$ can never push $23$ up to $25$, so both expressions always match!',
    },
    quickCheck: {
      question: 'How many integers in $\\{14, 15, \\dots, 50\\}$ are divisible by $7$?',
      options: [
        '$\\lfloor 50/7 \\rfloor - \\lfloor 14/7 \\rfloor = 5$',
        '$\\lfloor 50/7 \\rfloor - \\lfloor 13/7 \\rfloor = 6$',
        '$\\lfloor (50 - 14)/7 \\rfloor = 5$',
      ],
      answerIndex: 1,
      explanation: 'By Lemma 7.3(2), multiples of $n$ in $\\{a, \\dots, b\\}$ are counted by $\\lfloor b/n \\rfloor - \\lfloor (a - 1)/n \\rfloor = \\lfloor 50/7 \\rfloor - \\lfloor 13/7 \\rfloor = 7 - 1 = 6$ (using $a - 1 = 13$ avoids dropping $a = 14$!).',
    },
  },
  '7/thm-7.5': {
    toyExample: {
      title: 'Test Hermite’s Identity for n = 3 and x = 2.4',
      setup: 'Check $\\lfloor x \\rfloor + \\lfloor x + 1/3 \\rfloor + \\lfloor x + 2/3 \\rfloor = \\lfloor 3x \\rfloor$:',
      math: ['\\lfloor 2.4 \\rfloor + \\lfloor 2.733\\dots \\rfloor + \\lfloor 3.066\\dots \\rfloor = 2 + 2 + 3 = 7 = \\lfloor 7.2 \\rfloor'],
      result: 'Only the last shifted term crosses an integer boundary, matching the exact carry inside $\\lfloor 3(2.4) \\rfloor = 7$!',
    },
    quickCheck: {
      question: 'By Hermite’s Identity, what does $\\lfloor x \\rfloor + \\left\\lfloor x + \\frac{1}{2} \\right\\rfloor$ ALWAYS equal?',
      options: [
        '$2\\lfloor x \\rfloor$',
        '$\\lfloor 2x \\rfloor$',
        '$\\lfloor 2x \\rfloor + 1$',
      ],
      answerIndex: 1,
      explanation: 'Setting $n = 2$ in Hermite’s Identity gives $\\lfloor x \\rfloor + \\lfloor x + 1/2 \\rfloor = \\lfloor 2x \\rfloor$ for every real $x$!',
    },
  },
  '7/thm-7.7': {
    toyExample: {
      title: 'Gauss Lattice Sum for Coprime (p, q) = (3, 5)',
      setup: 'Count lattice points below the diagonal $y = \\frac{5}{3}x$ for $x = 1, 2$:',
      math: ['\\left\\lfloor \\frac{5}{3} \\right\\rfloor + \\left\\lfloor \\frac{10}{3} \\right\\rfloor = 1 + 3 = 4 = \\frac{(3 - 1)(5 - 1)}{2}'],
      result: 'Zero lattice points sit ON the diagonal since $\\gcd(3, 5) = 1$, so the $(3 - 1) \\times (5 - 1) = 8$ points split $4$ below and $4$ above!',
    },
    quickCheck: {
      question: 'For coprime positive integers $p$ and $q$, what is $\\sum_{k=1}^{p-1} \\lfloor kq/p \\rfloor$?',
      options: [
        '$(p - 1)(q - 1)$',
        '$\\frac{(p - 1)(q - 1)}{2}$',
        '$\\frac{(p - 1)(q - 1)}{4}$',
      ],
      answerIndex: 1,
      explanation: 'The open rectangle $(0, p) \\times (0, q)$ has $(p - 1)(q - 1)$ interior lattice points, split evenly in half across the diagonal!',
    },
  },
  '7/thm-7.10': {
    toyExample: {
      title: 'Golden-Ratio Beatty Partition (φ and φ²)',
      setup: 'Since $\\frac{1}{\\phi} + \\frac{1}{\\phi^2} = 1$ with $\\phi \\approx 1.618$ and $\\phi^2 \\approx 2.618$:',
      math: ['B_\\phi = \\{1, 3, 4, 6, 8, 9, 11, \\dots\\}, \\qquad B_{\\phi^2} = \\{2, 5, 7, 10, 13, \\dots\\}'],
      result: 'Every positive integer $1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, \\dots$ lands in EXACTLY one sequence, with zero collisions and zero gaps!',
    },
    quickCheck: {
      question: 'Why must $\\alpha$ and $\\beta$ be IRRATIONAL in Beatty’s Theorem ($1/\\alpha + 1/\\beta = 1$)?',
      options: [
        'So that $\\lfloor k\\alpha \\rfloor$ is always positive',
        'So that $N/\\alpha$ and $N/\\beta$ are never integers, preventing collisions and gaps',
        'Because rational numbers cannot satisfy $1/\\alpha + 1/\\beta = 1$',
      ],
      answerIndex: 1,
      explanation: 'For rational $\\alpha = 2, \\beta = 2$, $B_2 = \\{2, 4, 6, \\dots\\}$ collides on EVERY even integer and skips every odd integer!',
    },
  },
  '7/thm-7.12': {
    toyExample: {
      title: 'Dirichlet Approximation of π with N = 7',
      setup: 'With denominator bound $N = 7$, Dirichlet promises $|q\\pi - p| < 1/7$:',
      math: ['q = 7, \\; p = 22: \\quad |7\\pi - 22| \\approx 0.00885 < \\frac{1}{7} \\implies \\left|\\pi - \\frac{22}{7}\\right| < \\frac{1}{49}'],
      result: 'That is why $22/7$ is shockingly accurate: Pigeonhole on fractional parts forces far better than $1/(2q)$ accuracy!',
    },
    quickCheck: {
      question: 'In Dirichlet’s Approximation Theorem, how many boxes partition $[0, 1)$ when testing multiples $0, \\alpha, 2\\alpha, \\dots, N\\alpha$?',
      options: ['$N$ boxes of width $1/N$', '$N + 1$ boxes', '$2N$ boxes'],
      answerIndex: 0,
      explanation: 'Placing $N + 1$ fractional parts into $N$ subintervals of length $1/N$ forces two into the same box, so their difference lands within $1/N$ of an integer!',
    },
  },
};
