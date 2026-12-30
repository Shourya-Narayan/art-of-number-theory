import type { ProofItemData } from './types';

export const CH03_PROBLEM_ITEMS: ProofItemData[] = [
  {
    id: 'l2.1',
    chapter: 3,
    badge: 'L2.1',
    title: 'Unique Finite Factorial-Base Expansion of Rationals',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2021, Q3',
    isPyq: true,
    priority: 'essential',
    page: 121,
    statement:
      'Prove that every positive rational number can be expressed uniquely as a finite sum of the form $a_1 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\dots + \\frac{a_n}{n!}$, where $a_n$ are integers such that $0 \\le a_n \\le n - 1$ for all $n > 1$.',
    hint:
      'Extract digits greedily by setting $a_k = \\lfloor k r_{k-1} \\rfloor$ and $r_k = k r_{k-1} - a_k$, and track $d! \\cdot r_d$ for a denominator $d$ of $q$ to prove termination. For uniqueness, telescope the maximum possible tail beyond index $j$.',
    keyIdea:
      'Just as base-$b$ digits come from repeatedly multiplying remainders by $b$ and taking the floor, here the weights are $1/k!$. Multiplying by $k$ at stage $k$ gives $a_k = \\lfloor k r_{k-1} \\rfloor$, and choosing $d$ with $d q \\in \\mathbb{Z}$ clears the denominator by step $d$.\n\nFor uniqueness (Theorem 3.14), the telescoping identity $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$ bounds every tail strictly below $1/(j - 1)!$.',
    steps: [
      {
        label: '1. Canonical form convention and bounded fractional tail',
        whyMove:
          'First bound the maximal fractional tail by telescoping $\\frac{k - 1}{k!}$: proving the tail stays strictly below $1$ forces $a_1 = \\lfloor q \\rfloor$ and clarifies why banning trailing zeros makes $n$ unique.',
        lines: [
          {
            math: '0 \\le \\sum_{k=2}^{n} \\frac{a_k}{k!} \\le \\sum_{k=2}^{n} \\frac{k - 1}{k!} = \\sum_{k=2}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = 1 - \\frac{1}{n!} < 1',
            reason: 'Bound $a_k \\le k - 1$ and telescope $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$ (Thm 3.14).',
          },
          {
            math: 'a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}, \\qquad n = 1 \\; (q \\in \\mathbb{Z}_{>0}) \\;\\text{ or }\\; a_n \\neq 0 \\; (q \\notin \\mathbb{Z}_{>0})',
            reason: 'Since the tail lies in $[0, 1)$, $a_1$ is the integer part of $q$, and banning trailing zeros fixes $n$.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le \\sum_{k=2}^{n} \\frac{a_k}{k!} \\le \\sum_{k=2}^{n} \\left(\\frac{1}{(k-1)!} - \\frac{1}{k!}\\right) = 1 - \\frac{1}{n!} < 1',
        ],
        note: 'Because the fractional tail lies strictly in $[0, 1)$, any positive rational $q$ forces $a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}$. Disallowing trailing zeros ($n = 1$ if $q \\in \\mathbb{Z}_{>0}$, and $a_n \\neq 0$ otherwise) fixes the terminal index $n$ unambiguously.',
        tag: 'ugb21-conv',
        chips: [{ text: 'Tail $< 1 - 1/n! < 1$', tone: 'blue', tag: 'ugb21-conv' }],
      },
      {
        label: '2. Existence via greedy multiplication and denominator clearing',
        whyMove:
          'Peel off each coefficient $a_k$ greedily by multiplying the current remainder by $k$ and taking the floor; choosing $d \\ge 2$ with $d q \\in \\mathbb{Z}$ and multiplying by $d!$ forces the $d$-th remainder to be an integer in $[0, 1)$, hence $0$.',
        lines: [
          {
            math: 'q \\in \\mathbb{Z}_{>0} \\implies n = 1,\\; a_1 = q; \\qquad q \\notin \\mathbb{Z},\\; d q \\in \\mathbb{Z} \\; (d \\ge 2) \\implies a_1 = \\lfloor q \\rfloor,\\; r_1 = q - a_1 \\in (0, 1)',
            reason: 'Handle integer $q$ directly and pick a positive denominator $d \\ge 2$ with $d q \\in \\mathbb{Z}$ when $q \\notin \\mathbb{Z}$.',
          },
          {
            math: 'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k - 1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1) \\quad (2 \\le k \\le d)',
            reason: 'Since $0 \\le k r_{k-1} < k$, each extracted digit satisfies $0 \\le a_k \\le k - 1$ with remainder $r_k \\in [0, 1)$.',
          },
          {
            math: 'q = a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!} + \\frac{r_d}{d!}',
            reason: 'Iterate $r_{k-1} = (a_k + r_k)/k$ from $k = 2$ up to $k = d$.',
          },
          {
            math: 'r_d = d! q - d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
            reason: 'Both $d! q = (d - 1)! (d q)$ and every $d!/k!$ ($k \\le d$) are integers, forcing $r_d = 0$ and finite termination.',
            highlight: true,
          },
        ],
        math: [
          'q \\notin \\mathbb{Z},\\; d q \\in \\mathbb{Z} \\; (d \\ge 2), \\qquad a_1 = \\lfloor q \\rfloor,\\; r_1 = q - a_1 \\in (0, 1)',
          'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k-1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1)',
          'q = a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!} + \\frac{r_d}{d!} \\implies r_d = d! q - d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
        ],
        note: 'Multiplying through by $d!$ turns $d! q = (d - 1)! (d q)$ into an integer while every term $d!/k!$ ($k \\le d$) is also integral. Hence $r_d \\in \\mathbb{Z} \\cap [0, 1)$, forcing $r_d = 0$ and guaranteeing finite termination at or before $k = d$.',
        isKeyManipulation: true,
        tag: 'ugb21-ex',
        chips: [{ text: '$r_d \\in \\mathbb{Z} \\cap [0, 1) \\Rightarrow r_d = 0$', tone: 'gold', tag: 'ugb21-ex' }],
      },
      {
        label: '3. Uniqueness via telescoping tail bound and floor extraction',
        whyMove:
          'Pad two expansions $(a_k)$ and $(c_k)$ to a common length $n$ and cancel matched prefixes: multiplying the remaining equality by $j!$ traps both tails strictly inside $[0, 1)$ via the telescoping bound, so taking floors locks $a_j = c_j$.',
        lines: [
          {
            math: '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{n!} < \\frac{1}{(j - 1)!}',
            reason: 'Bound any fractional tail starting at $j \\ge 2$ strictly below $1/(j - 1)!$.',
          },
          {
            math: 'a_j + j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!}, \\qquad 0 \\le j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!},\\; j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!} < 1',
            reason: 'After canceling equal terms up to $j - 1$ and multiplying by $j!$, both scaled tails lie in $[0, 1)$ (with empty sum $0$ if $j = n$).',
          },
          {
            math: '\\text{Take floors of both sides} \\implies a_j = c_j \\quad (\\forall\\, 1 \\le j \\le n)',
            reason: 'Induction matches every coefficient, and banning trailing zeros forces equal terminal lengths.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\left(\\frac{1}{(k-1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j-1)!} - \\frac{1}{n!} < \\frac{1}{(j-1)!}',
          'a_j + j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!} \\implies a_j = c_j',
        ],
        note: 'Pad two expansions $(a_k)$ and $(c_k)$ with trailing zeros to a common length $n$; taking floors at $j = 2$ gives $a_1 = \\lfloor q \\rfloor = c_1$. Inductively canceling matched prefixes and multiplying by $j!$ confines both tails to $[0, 1)$, so taking floors forces $a_j = c_j$ for every $j$.',
        isKeyManipulation: true,
        tag: 'ugb21-uniq',
        chips: [{ text: '$j! \\sum_{k=j+1}^n \\frac{a_k}{k!} \\in [0, 1)$', tone: 'green', tag: 'ugb21-uniq' }],
      },
    ],
    takeaway:
      'Greedy extraction $a_k = \\lfloor k r_{k-1} \\rfloor$ terminates because $d! q \\in \\mathbb{Z}$ forces $r_d = 0$, and uniqueness follows by multiplying the remaining tail by $j!$ and applying $\\sum_{k=j+1}^n \\frac{k - 1}{k!} < \\frac{1}{j!}$.',
    pitfall:
      'State the no-trailing-zeros rule ($n = 1$ for $q \\in \\mathbb{Z}_{>0}$, and $a_n \\neq 0$ otherwise) explicitly, and note that $a_1 = \\lfloor q \\rfloor$ has no upper bound unlike $0 \\le a_k \\le k - 1$ for $k \\ge 2$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.14' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 3,
    badge: 'L2.2',
    title: 'Powers of n All Having an Odd Number of Digits',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2023, Q1',
    isPyq: true,
    priority: 'essential',
    page: 122,
    statement:
      'Determine all integers $n > 1$ such that every power of $n$ has an odd number of digits.',
    hint:
      'Use Theorem 3.3(a) to translate "odd number of digits" into parity of $\\lfloor k \\log_{10} n \\rfloor$. Separate exact powers of $10$ from non-powers, where $\\frac{1}{2}\\log_{10} n$ is irrational and its fractional parts can land in $(1/2, 1)$.',
    keyIdea:
      'Testing small bases suggests that powers of $100$ work while bases like $2$ or $3$ quickly hit an even digit count.\n\nTranslating the digit count via Theorem 3.3(a) requires $\\lfloor k \\log_{10} n \\rfloor$ to be even for all $k \\ge 1$. This splits cleanly between powers of $10$ and non-powers of $10$, where $\\beta = \\frac{1}{2} \\log_{10} n$ is irrational.',
    steps: [
      {
        label: '1. Translate odd digit count into parity of the floor',
        whyMove:
          'Convert the word condition "odd number of digits" into an arithmetic formula via Theorem 3.3(a), then settle the exact-power-of-$10$ case immediately so only non-powers of $10$ remain.',
        lines: [
          {
            math: '\\alpha := \\log_{10} n > 0, \\qquad D_{10}(n^k) = \\lfloor k \\alpha \\rfloor + 1 \\text{ odd} \\iff \\lfloor k \\alpha \\rfloor \\text{ even } (\\forall\\, k \\ge 1)',
            reason: 'Apply the base-$10$ digit-count formula $D_{10}(n^k) = \\lfloor \\log_{10}(n^k) \\rfloor + 1$ (Thm 3.3(a)).',
          },
          {
            math: '\\text{Case 1: } n = 10^m \\; (m \\ge 1) \\implies D_{10}(n^k) = mk + 1 \\;\\xrightarrow{k = 1}\\; 2 \\mid m \\iff n = 100^r \\; (r \\in \\mathbb{Z}_{>0})',
            reason: 'At $k = 1$, $m + 1$ must be odd, so $m = 2r$ is even; conversely, $n = 100^r$ gives $2rk + 1$, odd for all $k \\ge 0$.',
            highlight: true,
          },
        ],
        math: [
          '\\alpha := \\log_{10} n > 0, \\qquad D_{10}(n^k) := \\lfloor k \\alpha \\rfloor + 1 \\;(\\text{decimal digits of } n^k) \\text{ odd} \\iff \\lfloor k \\alpha \\rfloor \\text{ even } (\\forall k \\ge 1)',
        ],
        note: 'In Case 1 ($n = 10^m, m \\ge 1$), the digit count is $D_{10}(n^k) = mk + 1$. Setting $k = 1$ forces $m = 2r$ to be even ($r \\in \\mathbb{Z}_{>0}$), and conversely $n = 100^r$ gives $D_{10}(n^k) = 2rk + 1$, which is odd for all $k \\ge 0$.',
        tag: 'ugb23-c1',
        chips: [{ text: '$n = 100^r$ works', tone: 'blue', tag: 'ugb23-c1' }],
      },
      {
        label: '2. Case 2: irrationality of (1/2) log₁₀ n',
        whyMove:
          'Halve $\\alpha$ to $\\beta = \\alpha/2$ so the parity of $\\lfloor 2k\\beta \\rfloor$ reads off directly from whether $\\{k\\beta\\}$ lies below or above $1/2$. First prove $\\beta$ is irrational via unique prime factorization.',
        lines: [
          {
            math: '\\log_{10} n = \\frac{p}{q} \\; (p, q \\in \\mathbb{Z}_{>0}) \\implies n^q = 10^p = 2^p 5^p \\xrightarrow{\\text{Thm 2.7}} n = 10^{p/q} \\; (p/q \\in \\mathbb{Z}_{>0})',
            reason: 'By unique prime factorization (Theorem 2.7 / Theorem 2.16(2)), $n$ uses only primes $2$ and $5$, both with exponent $p/q$, so $n$ is a power of $10$.',
          },
          {
            math: 'n \\neq 10^m \\implies \\beta = \\frac{\\alpha}{2} \\notin \\mathbb{Q} \\implies \\{k\\beta\\} \\in (0, 1) \\text{ and } \\{\\beta\\} \\neq \\frac{1}{2} \\quad (\\forall\\, k \\ge 1)',
            reason: 'With $\\beta = \\alpha / 2$, irrationality of $\\alpha$ makes $\\beta$ irrational, so no positive integer multiple $k\\beta$ is an integer or half-integer.',
          },
          {
            math: '\\lfloor k\\alpha \\rfloor = \\lfloor 2k\\beta \\rfloor = 2\\lfloor k\\beta \\rfloor + \\lfloor 2\\{k\\beta\\} \\rfloor \\text{ odd} \\iff \\{k\\beta\\} \\in (1/2, 1)',
            reason: 'Decompose $k\\beta = \\lfloor k\\beta \\rfloor + \\{k\\beta\\}$; if $\\{\\beta\\} \\in (1/2, 1)$, then $k = 1$ already produces an even digit count.',
            highlight: true,
          },
        ],
        math: [
          '\\log_{10} n = \\frac{p}{q} \\implies n^q = 10^p = 2^p 5^p \\implies n = 10^{p/q} \\; (p/q \\in \\mathbb{Z}_{>0})',
          '\\beta := \\frac{\\alpha}{2} \\notin \\mathbb{Q} \\implies \\{k\\beta\\} \\in (0, 1) \\;\\text{ and }\\; \\{\\beta\\} \\neq \\frac{1}{2} \\quad (\\forall k \\ge 1)',
          '\\lfloor k \\alpha \\rfloor = \\lfloor 2k \\beta \\rfloor = 2 \\lfloor k \\beta \\rfloor + \\lfloor 2\\{k \\beta\\} \\rfloor',
        ],
        note: 'When $n$ is not a power of $10$, Theorem 2.16(2) implies $\\beta = \\frac{1}{2} \\log_{10} n \\notin \\mathbb{Q}$, so $\\{\\beta\\} \\neq 1/2$ and $\\{k\\beta\\} \\in (0, 1)$. Thus $\\lfloor k \\alpha \\rfloor$ is odd (making $D_{10}(n^k)$ even) whenever $\\{k\\beta\\} \\in (1/2, 1)$; if $\\{\\beta\\} \\in (1/2, 1)$, then $k = 1$ already fails.',
        isKeyManipulation: true,
        tag: 'ugb23-irr',
        chips: [{ text: '$\\{k\\beta\\} \\in (1/2, 1) \\Rightarrow \\lfloor k\\alpha \\rfloor$ odd', tone: 'gold', tag: 'ugb23-irr' }],
      },
      {
        label: '3. Elementary multiple landing in (1/2, 1)',
        whyMove:
          'When $\\delta = \\{\\beta\\} \\in (0, 1/2)$, you do not need heavy density theorems: stepping by $\\delta < 1/2$ cannot jump clean over the interval $(1/2, 1)$ of width $1/2$, so choose the very first multiple exceeding $1/2$.',
        lines: [
          {
            math: '\\delta := \\{\\beta\\} \\in (0, 1/2), \\qquad k := \\left\\lfloor \\frac{1}{2\\delta} \\right\\rfloor + 1 \\in \\mathbb{Z}_{>0}',
            reason: 'Define $k$ as the smallest positive integer with $k\\delta > 1/2$.',
          },
          {
            math: '\\frac{1}{2\\delta} < k \\le \\frac{1}{2\\delta} + 1 \\implies \\frac{1}{2} < k\\delta \\le \\frac{1}{2} + \\delta < 1',
            reason: 'Multiply the floor bounds by $\\delta > 0$ and use $\\delta < 1/2$ to keep $k\\delta$ strictly below $1$.',
          },
          {
            math: 'k\\beta = k\\lfloor \\beta \\rfloor + k\\delta \\implies \\{k\\beta\\} = k\\delta \\in (1/2, 1) \\implies D_{10}(n^k) \\text{ even} \\implies n = 100^r',
            reason: 'Every non-power of $10$ fails at this $k$, leaving positive powers of $100$ ($n = 100^r$, $r \\in \\mathbb{Z}_{>0}$) as all solutions.',
            highlight: true,
          },
        ],
        math: [
          '\\delta := \\{\\beta\\} \\in (0, 1/2), \\qquad k := \\left\\lfloor \\frac{1}{2\\delta} \\right\\rfloor + 1 \\in \\mathbb{Z}_{>0}',
          '\\frac{1}{2\\delta} < k \\le \\frac{1}{2\\delta} + 1 \\implies \\frac{1}{2} < k\\delta \\le \\frac{1}{2} + \\delta < 1',
          'k\\beta = k\\lfloor \\beta \\rfloor + k\\delta \\implies \\{k\\beta\\} = k\\delta \\in (1/2, 1) \\implies D_{10}(n^k) \\text{ is even}',
        ],
        note: 'Since $k\\lfloor \\beta \\rfloor \\in \\mathbb{Z}$ and $k\\delta \\in (1/2, 1) \\subset (0, 1)$, we have $\\{k\\beta\\} = k\\delta \\in (1/2, 1)$, making $D_{10}(n^k)$ even. Hence every non-power of $10$ fails, leaving only $n = 100^r$ ($r \\in \\mathbb{Z}_{>0}$).',
        isKeyManipulation: true,
        tag: 'ugb23-step',
        chips: [{ text: '$k = \\lfloor 1/(2\\delta) \\rfloor + 1$', tone: 'green', tag: 'ugb23-step' }],
      },
    ],
    takeaway:
      'Hitting $(1/2, 1)$ with multiples of an irrational $\\beta$ does not require Kronecker\'s density theorem: whenever $\\delta = \\{\\beta\\} \\in (0, 1/2)$, the integer $k = \\lfloor 1/(2\\delta) \\rfloor + 1$ places $k\\delta$ directly inside $(1/2, 1/2 + \\delta) \\subset (1/2, 1)$.',
    pitfall:
      'Skipping the Case 1 parity check lets odd powers of $10$ slip through: $n = 10$ and $n = 10^3$ have rational $\\log_{10} n$, yet fail immediately at $k = 1$ because $D_{10}(10) = 2$ and $D_{10}(10^3) = 4$ are even.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
      { kind: 'requires', target: '3/thm-3.3' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 3,
    badge: 'L2.3',
    title: 'Digit Product Bound g(n) ≤ n and Quadratic Equation',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2017, Q5',
    isPyq: true,
    priority: 'essential',
    page: 123,
    statement:
      'Let $g : \\mathbb{N} \\to \\mathbb{N}$ with $g(n)$ being the product of the digits of $n$. (a) Prove that $g(n) \\le n$ for all $n \\in \\mathbb{N}$. (b) Find all $n \\in \\mathbb{N}$, for which $n^2 - 12n + 36 = g(n)$.',
    hint:
      'In (a), replace every digit after the leading digit $d_k$ by $9$ and compare $d_k \\cdot 9^k$ with $d_k \\cdot 10^k$. In (b), complete the square $(n - 6)^2 = g(n)$ and use part (a) to trap $n$ in a tiny interval.',
    keyIdea:
      'Part (a) compares a product of digits against a base-$10$ expansion, so replacing every non-leading digit by $9 < 10$ bounds $g(n) \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le n$.\n\nIn part (b), rewriting $n^2 - 12n + 36 = (n - 6)^2$ pairs with that upper bound to give $(n - 6)^2 \\le n$, restricting $n$ to the single-digit interval $[4, 9]$ where $g(n) = n$.',
    steps: [
      {
        label: '1. Part (a): digit-product bound g(n) ≤ n',
        whyMove:
          'Keep the leading digit $d_k$ intact and cap each of the $k$ lower digits by $9 < 10$: that turns $g(n)$ into $d_k \\cdot 9^k$, which sits directly below the leading base-$10$ term $d_k \\cdot 10^k \\le n$.',
        lines: [
          {
            math: 'n = \\overline{d_k d_{k-1} \\dots d_0} = \\sum_{i=0}^{k} d_i 10^i \\qquad (d_k \\ge 1,\\; 0 \\le d_i \\le 9)',
            reason: 'Write $n \\ge 1$ in decimal via Thm 3.1 (if $0 \\in \\mathbb{N}$, check $g(0) = 0 \\le 0$ directly).',
          },
          {
            math: 'g(n) = d_k \\prod_{i=0}^{k-1} d_i \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le \\sum_{i=0}^{k} d_i 10^i = n',
            reason: 'Cap each non-leading digit by $9$, use $9^k \\le 10^k$, and drop nonnegative lower terms.',
            highlight: true,
          },
        ],
        math: [
          'n = \\overline{d_k d_{k-1} \\dots d_0} \\quad (d_k \\ge 1,\\; 0 \\le d_i \\le 9)',
          'g(n) = d_k \\prod_{i=0}^{k-1} d_i \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le \\sum_{i=0}^{k} d_i 10^i = n',
        ],
        note: 'If $0 \\in \\mathbb{N}$, then $g(0) = 0 \\le 0$ as well. Equality holds if and only if $k = 0$, meaning $1 \\le n \\le 9$, while the strict inequality $g(n) < n$ holds for every $n \\ge 10$ and whenever any digit is $0$.',
        tag: 'ugb17-a',
        chips: [{ text: '$g(n) \\le d_k \\cdot 9^k \\le n$', tone: 'blue', tag: 'ugb17-a' }],
      },
      {
        label: '2. Part (b): restrict the domain via (n − 6)² ≤ n',
        whyMove:
          'Recognize $n^2 - 12n + 36 = (n - 6)^2$ and plug in the bound $g(n) \\le n$ from part (a) to collapse an infinite search down to six integers.',
        lines: [
          {
            math: '(n - 6)^2 = n^2 - 12n + 36 = g(n) \\le n',
            reason: 'Combine the given quadratic equation with $g(n) \\le n$ from part (a).',
          },
          {
            math: 'n^2 - 13n + 36 \\le 0 \\iff (n - 4)(n - 9) \\le 0 \\iff 4 \\le n \\le 9',
            reason: 'Factor the quadratic inequality to confine every candidate to single-digit integers in $[4, 9]$.',
            highlight: true,
          },
        ],
        math: [
          '(n - 6)^2 = g(n) \\le n \\implies n^2 - 13n + 36 \\le 0 \\implies (n - 4)(n - 9) \\le 0',
          '4 \\le n \\le 9',
        ],
        note: 'Combining the equation $(n - 6)^2 = g(n)$ with part (a) yields $(n - 4)(n - 9) \\le 0$, confining every candidate solution to the single-digit set $\\{4, 5, 6, 7, 8, 9\\}$.',
        isKeyManipulation: true,
        tag: 'ugb17-b',
        chips: [{ text: '$4 \\le n \\le 9$', tone: 'gold', tag: 'ugb17-b' }],
      },
      {
        label: '3. Solve on the single-digit range where g(n) = n',
        lines: [
          {
            math: 'n \\in \\{4, 5, 6, 7, 8, 9\\} \\implies g(n) = n \\implies (n - 6)^2 = n \\iff (n - 4)(n - 9) = 0',
            reason: 'Every $n \\in [4, 9]$ is a single digit, so $g(n) = n$ turns the inequality back into an exact quadratic.',
          },
          {
            math: 'g(4) = 4 = (4 - 6)^2, \\qquad g(9) = 9 = (9 - 6)^2 \\implies n \\in \\{4, 9\\}',
            reason: 'Both roots $4$ and $9$ lie in $[4, 9]$ and satisfy the original equation.',
            highlight: true,
          },
        ],
        math: [
          'n \\in \\{4, 5, 6, 7, 8, 9\\} \\implies g(n) = n \\implies (n - 6)^2 = n \\iff (n - 4)(n - 9) = 0',
          'g(4) = 4 = (4 - 6)^2, \\qquad g(9) = 9 = (9 - 6)^2 \\implies n \\in \\{4, 9\\}',
        ],
        note: 'For every single-digit integer $n \\in [4, 9]$, the digit product simplifies to $g(n) = n$, turning the problem into the quadratic $(n - 4)(n - 9) = 0$. Both roots $n = 4$ and $n = 9$ lie in $[4, 9]$ and check directly.',
        tag: 'ugb17-ans',
        chips: [{ text: '$n \\in \\{4, 9\\}$', tone: 'green', tag: 'ugb17-ans' }],
      },
    ],
    takeaway:
      'Whenever a polynomial in $n$ equals $g(n)$ (or $S(n)$), applying $g(n) \\le d_k \\cdot 9^k \\le n$ reduces the search to a small finite interval before any casework.',
    pitfall:
      'Do not stop at the inequality $4 \\le n \\le 9$: you must still solve $(n - 6)^2 = g(n) = n$ on that range, which leaves only the endpoints $n = 4$ and $n = 9$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 3,
    badge: 'L2.4',
    title: 'Divisibility of 3ⁿ-Digit Repunits (3aₙ₋₁ ∣ aₙ)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q7 / 2015 Sample UGB, Q4',
    isPyq: true,
    priority: 'essential',
    page: 123,
    statement:
      'Let $a_n = 1 \\dots 1$ with $3^n$ digits. Prove that $a_n$ is divisible by $3 a_{n-1}$.',
    hint:
      'Express $a_n$ as a sum of three shifted copies of $a_{n-1}$, letting $x = 10^{3^{n-1}}$. Factor out $a_{n-1}$ and check the remaining three-term quotient modulo $3$.',
    keyIdea:
      'Notice that $a_n$ consists of three identical blocks of $a_{n-1}$ written side by side. Translating that block structure via $x = 10^{3^{n-1}}$ turns $a_n / a_{n-1}$ into the cube-difference quotient $(x^3 - 1)/(x - 1) = x^2 + x + 1$, whose residue modulo $3$ is $1 + 1 + 1 \\equiv 0$.',
    steps: [
      {
        label: '1. Rewrite the 3ⁿ-digit repunit via block substitution',
        whyMove:
          'Hide the nested tower of exponents $10^{3^n}$ under one variable $x := 10^{3^{n-1}}$ so $a_n$ and $a_{n-1}$ become a simple cube-versus-linear pair.',
        lines: [
          {
            math: 'a_n = R_{3^n} = \\frac{10^{3^n} - 1}{9} \\qquad (n \\ge 1,\\; a_0 = 1)',
            reason: 'Express the $3^n$-digit repunit in closed geometric form (Def 3.10).',
          },
          {
            math: 'x := 10^{3^{n-1}} \\implies x^3 = 10^{3^n}, \\qquad a_{n-1} = \\frac{x - 1}{9}, \\qquad a_n = \\frac{x^3 - 1}{9}',
            reason: 'The substitution turns $a_n / a_{n-1}$ into $(x^3 - 1)/(x - 1)$.',
            highlight: true,
          },
        ],
        math: [
          'a_n = R_{3^n} = \\frac{10^{3^n} - 1}{9} \\quad (a_0 = 1), \\qquad x := 10^{3^{n-1}}',
        ],
        note: 'Setting $x = 10^{3^{n-1}}$ suppresses the nested exponents cleanly: we have $x^3 = 10^{3^n}$, so $a_{n-1} = (x - 1)/9$ and $a_n = (x^3 - 1)/9$.',
        tag: 'r3n-sub',
        chips: [{ text: '$x := 10^{3^{n-1}}$', tone: 'blue', tag: 'r3n-sub' }],
      },
      {
        label: '2. Factor the difference of cubes x³ − 1',
        whyMove: 'Factor $x^3 - 1$ as $(x - 1)(x^2 + x + 1)$ to separate $a_{n-1}$ from its positive integer cofactor $Q_n$.',
        lines: [
          {
            math: 'x^3 - 1 = (x - 1)(x^2 + x + 1)',
            reason: 'Apply the difference-of-cubes identity (Theorem 2.15(2)).',
          },
          {
            math: 'a_n = \\frac{x - 1}{9}(x^2 + x + 1) = a_{n-1}\\, Q_n, \\qquad Q_n := 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\in \\mathbb{Z}_{>0}',
            reason: 'Factor out $a_{n-1}$ explicitly; it remains only to verify $3 \\mid Q_n$.',
            highlight: true,
          },
        ],
        math: [
          'a_n = \\frac{x^3 - 1}{9} = \\frac{x - 1}{9}(x^2 + x + 1) = a_{n-1}\\left(10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1\\right)',
        ],
        note: 'Factoring $x^3 - 1 = (x - 1)(x^2 + x + 1)$ writes $a_n$ as $a_{n-1}$ times the positive integer $Q_n = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1$, so it remains only to verify $3 \\mid Q_n$.',
        tag: 'r3n-fac',
        chips: [{ text: '$a_n = a_{n-1}(x^2 + x + 1)$', tone: 'green', tag: 'r3n-fac' }],
      },
      {
        label: '3. Show 3 ∣ (x² + x + 1) modulo 3',
        whyMove:
          'Reduce $Q_n = x^2 + x + 1$ modulo $3$: since $10 \\equiv 1 \\pmod{3}$ (equivalently $Q_n$ has three $1$-digits and all other digits $0$), its residue modulo $3$ is $1 + 1 + 1 = 3 \\equiv 0$.',
        lines: [
          {
            math: '10 \\equiv 1 \\pmod{3} \\implies Q_n = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\equiv 1 + 1 + 1 = 3 \\equiv 0 \\pmod{3}',
            reason: 'By Thm 3.8(a), $Q_n$ has decimal digit sum $S(Q_n) = 3$, so $3 \\mid Q_n$.',
          },
          {
            math: 'Q_n = 3k \\; (k \\in \\mathbb{Z}_{>0}) \\implies a_n = 3k\\, a_{n-1} \\implies 3 a_{n-1} \\mid a_n',
            reason: 'Writing $Q_n = 3k$ displays the integer quotient $k$ proving $3 a_{n-1} \\mid a_n$.',
            highlight: true,
          },
        ],
        math: [
          '10 \\equiv 1 \\pmod 3 \\implies 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\equiv 1 + 1 + 1 = 3 \\equiv 0 \\pmod 3',
          '10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 = 3k \\implies a_n = 3k \\, a_{n-1} \\implies 3 a_{n-1} \\mid a_n',
        ],
        note: 'Since $10 \\equiv 1 \\pmod 3$, each power of $10$ reduces to $1$ modulo $3$, giving $Q_n \\equiv 1 + 1 + 1 \\equiv 0 \\pmod 3$ (equivalently, $Q_n$ has three $1$s and all other digits $0$, so $S(Q_n) = 3$). Writing $Q_n = 3k$ gives $a_n = 3k\\,a_{n-1}$.',
        isKeyManipulation: true,
        tag: 'r3n-mod3',
        chips: [{ text: '$S(Q_n) = 1 + 1 + 1 = 3$', tone: 'gold', tag: 'r3n-mod3' }],
      },
    ],
    takeaway:
      'Viewing $a_n$ as three copies of $a_{n-1}$ gives $a_n / a_{n-1} = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1$, whose digit sum is $3$; inducting yields $3^n \\mid R_{3^n}$, matching Theorem 3.12(b).',
    pitfall:
      'Do not mistake the quotient $a_n / a_{n-1}$ for $111$: it is $10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1$ (which equals $111$ only at $n = 1$), and its digit sum $3$ shows $3 \\mid Q_n$ while $9 \\nmid Q_n$.',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'requires', target: '3/thm-3.12' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 3,
    badge: 'L2.5',
    title: 'Casting Out Nines Directly from Euclidean Division',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q18',
    isPyq: true,
    page: 124,
    statement:
      'For any positive integer $n$, let $f(n)$ be the remainder obtained on dividing $n$ by $9$. For example, $f(263) = 2$. (a) Let $n$ be a three-digit number and $m$ be the sum of its digits. Show that $f(m) = f(n)$. (b) Show that $f(n_1 n_2) = f(f(n_1) \\cdot f(n_2))$ where $n_1, n_2$ are any two positive three-digit integers.',
    hint:
      'Without using congruence shorthand, write each integer as $9q + f(n)$ via Theorem 1.3. In (a), expand $100 d_2 + 10 d_1 + d_0 = 9(11 d_2 + d_1) + m$, and in (b), expand $(9q_1 + f(n_1))(9q_2 + f(n_2))$.',
    keyIdea:
      'Because the problem defines $f(n)$ directly via Euclidean division without assuming congruence arithmetic, write $n = 9q + f(n)$ from Theorem 1.3 (with $f(0) = 0$ when $9 \\mid n_1 n_2$). In both parts, separating out a multiple of $9$ leaves two expressions with the same remainder in $\\{0, \\dots, 8\\}$.',
    steps: [
      {
        label: '1. Division-algorithm definition of f(n)',
        whyMove:
          'Ground the proof directly in Theorem 1.3 (existence and uniqueness of quotient and remainder) so neither part assumes congruence arithmetic or Theorem 3.8 ahead of time.',
        lines: [
          {
            math: 'n = 9q + f(n), \\qquad q \\in \\mathbb{Z}_{\\ge 0}, \\quad f(n) \\in \\{0, 1, \\dots, 8\\} \\quad (\\text{with } f(0) = 0)',
            reason: 'Theorem 1.3 fixes the remainder $f(n)$ uniquely in $\\{0, \\dots, 8\\}$; $f(0) = 0$ covers $9 \\mid n_1 n_2$.',
          },
          {
            math: 'n = 9q\' + f(n\') \\; (q\' \\in \\mathbb{Z}_{\\ge 0}) \\implies f(n) = f(n\')',
            reason: 'Because $0 \\le f(n\') \\le 8$, uniqueness in Thm 1.3 lets us read off $f(n)$ whenever $n$ equals a multiple of $9$ plus $f(n\')$.',
            highlight: true,
          },
        ],
        math: [
          'n = 9q + f(n), \\qquad q \\in \\mathbb{Z}_{\\ge 0}, \\quad f(n) \\in \\{0, 1, \\dots, 8\\}',
        ],
        note: 'By Theorem 1.3, every nonnegative integer $n$ has a unique quotient $q$ and remainder $f(n) \\in \\{0, 1, \\dots, 8\\}$ upon division by $9$ (extending $f(0) = 0$ so products divisible by $9$ remain well defined).',
        tag: 'c9-def',
        chips: [{ text: '$0 \\le f(n) < 9$ unique', tone: 'blue', tag: 'c9-def' }],
      },
      {
        label: '2. Part (a): separate 9(11d₂ + d₁) from three-digit n',
        whyMove:
          'Split $100 = 99 + 1$ and $10 = 9 + 1$ to pull a clean multiple of $9$ out of $n = \\overline{d_2 d_1 d_0}$, leaving the digit sum $m = d_2 + d_1 + d_0$ whose own division by $9$ gives the remainder of $n$.',
        lines: [
          {
            math: 'n = 100 d_2 + 10 d_1 + d_0 = (99 d_2 + 9 d_1) + (d_2 + d_1 + d_0) = 9(11 d_2 + d_1) + m',
            reason: 'Isolate the multiple $9(11 d_2 + d_1)$ from the digit sum $m = d_2 + d_1 + d_0$.',
          },
          {
            math: 'm = 9q_m + f(m) \\implies n = 9(11 d_2 + d_1 + q_m) + f(m) \\xrightarrow{\\text{Thm 1.3}} f(n) = f(m)',
            reason: 'Because $0 \\le f(m) \\le 8$, uniqueness of the Euclidean remainder (Theorem 1.3) forces $f(n) = f(m)$.',
            highlight: true,
          },
        ],
        math: [
          'n = 100 d_2 + 10 d_1 + d_0 = (99 d_2 + 9 d_1) + (d_2 + d_1 + d_0) = 9(11 d_2 + d_1) + m',
          'm = 9q_m + f(m) \\implies n = 9(11 d_2 + d_1 + q_m) + f(m) \\implies f(n) = f(m)',
        ],
        note: 'Writing $100 d_2 + 10 d_1 + d_0 = 9(11 d_2 + d_1) + m$ and substituting $m = 9q_m + f(m)$ expresses $n$ as a multiple of $9$ plus $f(m) \\in \\{0, \\dots, 8\\}$. Uniqueness of the remainder in Theorem 1.3 forces $f(n) = f(m)$.',
        isKeyManipulation: true,
        tag: 'c9-a',
        chips: [{ text: '$n = 9(11 d_2 + d_1 + q_m) + f(m)$', tone: 'gold', tag: 'c9-a' }],
      },
      {
        label: '3. Part (b): expand the product n₁ n₂ modulo 9',
        whyMove: 'Expand $(9q_1 + f(n_1))(9q_2 + f(n_2))$ to separate out every multiple of $9$ and match the remaining Euclidean remainders by Theorem 1.3.',
        lines: [
          {
            math: 'n_1 n_2 = (9q_1 + f(n_1))(9q_2 + f(n_2)) = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1)\\bigr) + f(n_1) f(n_2)',
            reason: 'Every cross-term involving $q_1$ or $q_2$ carries a factor of $9$, leaving only $f(n_1) f(n_2)$.',
          },
          {
            math: 'f(n_1) f(n_2) = 9q_3 + f\\bigl(f(n_1) f(n_2)\\bigr) \\implies n_1 n_2 = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1) + q_3\\bigr) + f\\bigl(f(n_1) f(n_2)\\bigr)',
            reason: 'Since $0 \\le f(f(n_1) f(n_2)) \\le 8$, uniqueness of the remainder (Theorem 1.3) proves $f(n_1 n_2) = f(f(n_1) \\cdot f(n_2))$.',
            highlight: true,
          },
        ],
        math: [
          'n_1 n_2 = (9q_1 + f(n_1))(9q_2 + f(n_2)) = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1)\\bigr) + f(n_1) f(n_2)',
          'f(n_1) f(n_2) = 9q_3 + f\\bigl(f(n_1) f(n_2)\\bigr) \\implies f(n_1 n_2) = f\\bigl(f(n_1) \\cdot f(n_2)\\bigr)',
        ],
        note: 'Expanding $(9q_1 + f(n_1))(9q_2 + f(n_2))$ shows that $n_1 n_2$ and $f(n_1) f(n_2)$ differ by a multiple of $9$. Substituting $f(n_1) f(n_2) = 9q_3 + f(f(n_1) f(n_2))$ and applying uniqueness of the remainder in Theorem 1.3 gives $f(n_1 n_2) = f(f(n_1) \\cdot f(n_2))$.',
        tag: 'c9-b',
        chips: [{ text: '$9 \\mid (n_1 n_2 - f(n_1) f(n_2))$', tone: 'green', tag: 'c9-b' }],
      },
    ],
    takeaway:
      'Both parts establish casting out nines directly from Theorem 1.3: two integers differ by a multiple of $9$ if and only if they leave the same remainder in $\\{0, \\dots, 8\\}$.',
    pitfall:
      'Because $f(n)$ is the remainder upon division by $9$, multiples of $9$ satisfy $f(n) = 0$ (not $9$), with $f(0) = 0$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 3,
    badge: 'L2.6',
    title: 'Four-Digit Reversal Multiplication (4 · abcd = dcba)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q39',
    isPyq: true,
    priority: 'essential',
    page: 125,
    statement:
      'Find a four digit number $M$ such that the number $N = 4 \\times M$ has the following properties: (a) $N$ is also a four digit number. (b) $N$ has the same digits as in $M$ but in the reverse order.',
    hint:
      'Bound the leading digit $a$ first using $4M < 10000$ and the fact that $4M$ is even. Once $a$ pins down the units digit $d$ via $4d \\equiv a \\pmod{10}$, expand the middle two digits.',
    keyIdea:
      'Expanding $4 \\cdot \\overline{abcd} = \\overline{dcba}$ right away gives one equation in four digits. Instead, work from the outside in: the $4$-digit cap $4M < 10000$ and evenness of $4M$ determine $a = 2$ and $d = 8$ first, collapsing the remaining relation to $13b + 1 = 2c$.',
    steps: [
      {
        label: '1. Determine the leading digit a = 2',
        whyMove:
          'Attack the outermost digits before expanding all four: staying inside $4$ digits caps $M < 2500$, while evenness of $N = 4M$ restricts its units digit $a$, fixing $a = 2$ right away.',
        lines: [
          {
            math: 'M = \\overline{abcd},\\; N = \\overline{dcba} \\qquad (a, d \\in \\{1, \\dots, 9\\},\\; b, c \\in \\{0, \\dots, 9\\})',
            reason: 'Both $M$ and $N$ are $4$-digit integers, so neither leading digit $a$ nor $d$ can be $0$ (Def 3.2).',
          },
          {
            math: '4M = N < 10000 \\implies M < 2500 \\implies a \\in \\{1, 2\\}',
            reason: 'Keeping $N = 4M$ under $10000$ forces $M < 2500$, narrowing the leading digit to $1$ or $2$.',
          },
          {
            math: '2 \\mid 4M = N \\implies 2 \\mid a \\implies a = 2',
            reason: 'Because $4M$ is a multiple of $2$, the last digit $a$ of $N$ is even, selecting $a = 2$ from $\\{1, 2\\}$.',
            highlight: true,
          },
        ],
        math: [
          'M = \\overline{abcd},\\; N = \\overline{dcba} \\quad (a, d \\in \\{1, \\dots, 9\\},\\; b, c \\in \\{0, \\dots, 9\\})',
          '4M = N < 10000 \\implies M < 2500 \\implies a \\in \\{1, 2\\}',
          '2 \\mid N \\implies 2 \\mid a \\implies a = 2',
        ],
        note: 'If $a \\ge 3$, then $4M \\ge 12000$ has five digits, so $a \\in \\{1, 2\\}$. Because $N = 4M$ is even, its units digit $a$ must also be even, forcing $a = 2$.',
        tag: 'rev4-a',
        chips: [{ text: '$a = 2$', tone: 'blue', tag: 'rev4-a' }],
      },
      {
        label: '2. Determine the units digit d = 8',
        lines: [
          {
            math: 'a = 2 \\implies M \\ge 2000 \\implies N = 4M \\ge 8000 \\implies d \\in \\{8, 9\\}',
            reason: 'The leading digit $d$ of $N = 4M$ is at least $8$.',
          },
          {
            math: '4d \\equiv a = 2 \\pmod{10}:\\quad 4 \\cdot 8 = 32 \\equiv 2,\\; 4 \\cdot 9 = 36 \\equiv 6 \\pmod{10} \\implies d = 8',
            reason: 'Matching units digits of $4M$ and $N$ eliminates $d = 9$ and forces $d = 8$.',
            highlight: true,
          },
        ],
        math: [
          'M \\ge 2000 \\implies N = 4M \\ge 8000 \\implies d \\in \\{8, 9\\}',
          '4d \\equiv a = 2 \\pmod{10}: \\quad 4 \\cdot 8 = 32 \\equiv 2,\\; 4 \\cdot 9 = 36 \\equiv 6 \\implies d = 8',
        ],
        note: 'Since $M \\ge 2000$, we have $N = 4M \\ge 8000$, which restricts the leading digit of $N$ to $d \\in \\{8, 9\\}$. Comparing units digits gives $4d \\equiv a = 2 \\pmod{10}$, eliminating $d = 9$ and forcing $d = 8$.',
        tag: 'rev4-d',
        chips: [{ text: '$d = 8$', tone: 'violet', tag: 'rev4-d' }],
      },
      {
        label: '3. Simplify 4M = N to 13b + 1 = 2c and solve',
        whyMove:
          'Now plug $a = 2$ and $d = 8$ into the full base-$10$ expansion so the $8000$ terms cancel and the middle two digits collapse to a tiny linear equation bounded by $c \\le 9$.',
        lines: [
          {
            math: '4(2000 + 100b + 10c + 8) = 8000 + 100c + 10b + 2 \\iff 390b + 30 = 60c \\iff 13b + 1 = 2c',
            reason: 'Cancel $8000$, collect $b$ and $c$, and divide through by $30$.',
          },
          {
            math: 'c \\le 9 \\implies 13b + 1 = 2c \\le 18 \\implies b \\in \\{0, 1\\}, \\qquad 2 \\mid (13b + 1) \\implies b = 1,\\; c = 7',
            reason: 'Bounding $2c \\le 18$ leaves $b \\in \\{0, 1\\}$, and evenness of $13b + 1$ forces $b = 1$, hence $c = 7$.',
          },
          {
            math: '4 \\times 2178 = 8712 \\implies M = 2178',
            reason: 'Direct verification confirms $M = 2178$ is the unique four-digit solution.',
            highlight: true,
          },
        ],
        math: [
          '4(2000 + 100b + 10c + 8) = 8000 + 100c + 10b + 2 \\iff 390b + 30 = 60c \\iff 13b + 1 = 2c',
          'c \\le 9 \\implies 13b + 1 \\le 18 \\implies b \\in \\{0, 1\\}; \\quad 2 \\mid (13b + 1) \\implies b = 1,\\; c = 7',
          '4 \\times 2178 = 8712 \\implies M = 2178',
        ],
        note: 'Substituting $a = 2$ and $d = 8$ simplifies $4M = N$ to $13b + 1 = 2c$. Since $2c \\le 18$, we get $b \\in \\{0, 1\\}$, and parity forces $b$ to be odd, leaving $b = 1$, $c = 7$, and the unique solution $M = 2178$.',
        isKeyManipulation: true,
        tag: 'rev4-bc',
        chips: [{ text: '$13b + 1 = 2c \\Rightarrow M = 2178$', tone: 'gold', tag: 'rev4-bc' }],
      },
    ],
    takeaway:
      'In digit-reversal multiplication problems ($k \\cdot \\overline{abcd} = \\overline{dcba}$), constrain the outer digits first using the no-overflow bound $ka < 10$ and the units-digit congruence $kd \\equiv a \\pmod{10}$ before expanding.',
    pitfall:
      'Do not drop the $4$-digit condition $a \\neq 0$: allowing $a = 0$ would leave $a \\in \\{0, 2\\}$ when testing parity of $4M$, whereas $1 \\le a \\le 2$ with $2 \\mid a$ immediately forces $a = 2$.',
    relations: [
      { kind: 'requires', target: '3/def-3.2' },
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 3,
    badge: 'L2.7',
    title: '50-Digit Repunit with One Unknown Digit Divisible by 13',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2026 Grp A, Q18 / 2016 Sample UGA, Q52',
    isPyq: true,
    priority: 'essential',
    page: 125,
    statement:
      'Let $N$ be a $50$ digit number. All the digits except the $26$th one from the right are $1$. If $N$ is divisible by $13$, then the unknown digit is: (A) $1$ (B) $3$ (C) $7$ (D) $9$.',
    hint:
      'Write $N = R_{50} + (d - 1)10^{25}$ and use $10^3 \\equiv -1 \\pmod{13}$ (so $10^6 \\equiv 1 \\pmod{13}$). Reduce both $R_{50}$ and $10^{25}$ modulo $13$ to get a linear congruence for $d$.',
    keyIdea:
      'A long string of $1$s tested modulo $13$ points straight to $1001 = 7 \\cdot 11 \\cdot 13$ (so $10^3 \\equiv -1 \\pmod{13}$). Grouping the $50$ digits into $3$-digit blocks from the right cancels paired $111$ blocks in one step and reduces $N \\equiv 0 \\pmod{13}$ to a single congruence in $d$.',
    steps: [
      {
        label: '1. Partition the 50 digits into 17 three-digit blocks',
        whyMove:
          'Because $13 \\mid 1001 = 10^3 + 1$, partition $N$ from right to left into $3$-digit blocks $B_0, B_1, \\dots, B_{16}$ so nearly every block equals $111$ and cancels in alternating pairs.',
        lines: [
          {
            math: '\\text{26th digit from the right sits at } 10^{25} \\qquad (25 = 3 \\cdot 8 + 1 \\implies \\text{middle digit of } B_8)',
            reason: 'Carefully convert $1$-based position $26$ from the right to $0$-based exponent $25$.',
          },
          {
            math: 'B_0, \\dots, B_7 = 111 \\; (10^0\\text{–}10^{23}), \\qquad B_8 = \\overline{1d1} = 101 + 10d \\; (10^{24}\\text{–}10^{26})',
            reason: 'The first eight blocks are $111$, and block $B_8$ holds the unknown digit $d$ in its tens slot.',
          },
          {
            math: 'B_9, \\dots, B_{15} = 111 \\; (10^{27}\\text{–}10^{47}), \\qquad B_{16} = 11 \\; (10^{48}, 10^{49})',
            reason: 'Seven more full blocks of $111$ precede the two-digit top block $B_{16} = 11$.',
            highlight: true,
          },
        ],
        math: [
          'B_0, \\dots, B_7 = 111 \\; (10^0\\text{–}10^{23}), \\qquad B_8 = \\overline{1d1} = 101 + 10d \\; (10^{24}\\text{–}10^{26})',
          'B_9, \\dots, B_{15} = 111 \\; (10^{27}\\text{–}10^{47}), \\qquad B_{16} = 11 \\; (10^{48}, 10^{49})',
        ],
        note: 'Counting from $10^0$ on the right, the $26$th digit sits at place value $10^{25}$, which is the middle digit of block $B_8 = \\overline{1d1} = 101 + 10d$. The remaining blocks are all $111$ except the leftmost two-digit block $B_{16} = 11$.',
        tag: 'u13-blk',
        chips: [{ text: '$B_8 = 101 + 10d$', tone: 'blue', tag: 'u13-blk' }],
      },
      {
        label: '2. Cancel paired 111 blocks via alternating sum modulo 13',
        whyMove:
          'Apply the alternating $3$-digit block rule of Theorem 3.8(c): identical adjacent $111$ blocks wipe each other out in pairs, collapsing the $50$-digit integer to three terms.',
        lines: [
          {
            math: '(B_0 - B_1) + \\dots + (B_6 - B_7) = 0, \\qquad -B_9 + (B_{10} - B_{11}) + (B_{12} - B_{13}) + (B_{14} - B_{15}) = -111',
            reason: 'Eight lower blocks cancel in four pairs, while seven upper blocks leave one unpaired $-111$.',
          },
          {
            math: 'N \\equiv \\sum_{j=0}^{16} (-1)^j B_j = 0 + (101 + 10d) - 111 + 11 = 10d + 1 \\pmod{13}',
            reason: 'By Thm 3.8(c) ($13 \\mid 1001$), the entire $50$-digit integer reduces to $10d + 1 \\pmod{13}$.',
            highlight: true,
          },
        ],
        math: [
          '(B_0 - B_1) + \\dots + (B_6 - B_7) = 0, \\qquad -B_9 + B_{10} - \\dots - B_{15} = -111',
          'N \\equiv \\sum_{j=0}^{16} (-1)^j B_j = (101 + 10d) - 111 + 11 = 10d + 1 \\pmod{13}',
        ],
        note: 'By Theorem 3.8(c) with $1001 = 7 \\cdot 11 \\cdot 13$, the alternating block sum gives $N \\pmod{13}$. Blocks $B_0, \\dots, B_7$ cancel in four pairs, while $-B_9 + \\dots - B_{15}$ leaves $-111$, reducing the entire $50$-digit integer to $10d + 1 \\pmod{13}$.',
        isKeyManipulation: true,
        tag: 'u13-alt',
        chips: [{ text: '$N \\equiv 10d + 1 \\pmod{13}$', tone: 'gold', tag: 'u13-alt' }],
      },
      {
        label: '3. Solve 10d + 1 ≡ 0 (mod 13)',
        whyMove: 'Reduce $10 \\equiv -3 \\pmod{13}$ and invert $3$ modulo $13$ to determine the unique digit $d$.',
        lines: [
          {
            math: '10d + 1 \\equiv -3d + 1 \\equiv 0 \\pmod{13} \\iff 3d \\equiv 1 \\equiv 27 \\pmod{13} \\iff d \\equiv 9 \\pmod{13}',
            reason: 'Replace $10 \\equiv -3 \\pmod{13}$ and divide by $\\gcd(3, 13) = 1$ using $27 = 2 \\cdot 13 + 1$.',
          },
          {
            math: '0 \\le d \\le 9 \\implies d = 9 \\quad (10 \\cdot 9 + 1 = 91 = 7 \\cdot 13,\\text{ Option D})',
            reason: 'Only $d = 9$ lies in the decimal digit range $\\{0, \\dots, 9\\}$.',
            highlight: true,
          },
        ],
        math: [
          '10d + 1 \\equiv -3d + 1 \\equiv 0 \\pmod{13} \\iff 3d \\equiv 1 \\equiv 27 \\pmod{13} \\iff d \\equiv 9 \\pmod{13}',
          '0 \\le d \\le 9 \\implies d = 9 \\quad \\text{(Option D)}',
        ],
        note: 'Since $10 \\equiv -3 \\pmod{13}$, the congruence $10d + 1 \\equiv 0 \\pmod{13}$ becomes $3d \\equiv 1 \\equiv 27 \\pmod{13}$, giving $d \\equiv 9 \\pmod{13}$. Thus $d = 9$, which is Option (D).',
        tag: 'u13-ans',
        chips: [{ text: '$d = 9$ · Option (D)', tone: 'green', tag: 'u13-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Period-6 Shortcut via R₅₀ = 100 R₄₈ + 11',
        summary: 'Write $N = R_{50} + (d - 1) \\cdot 10^{25}$ and reduce both $50$ and $25$ modulo the period $\\operatorname{ord}_{13}(10) = 6$.',
        steps: [
          {
            label: '1. Reduce R₅₀ and 10²⁵ modulo period 6',
            whyMove:
              'Separate the single altered digit from the repunit $R_{50}$ so only one power of $10$ remains, then reduce both exponents modulo the period $\\operatorname{ord}_{13}(10) = 6$.',
            lines: [
              {
                math: 'N = R_{50} + (d - 1) \\cdot 10^{25}',
                reason: 'Start from $50$ ones and add $(d - 1)$ at place value $10^{25}$.',
              },
              {
                math: '13 \\mid 1001 \\mid R_6 \\xrightarrow{\\text{Lem 3.11(a)}} 13 \\mid R_{48} \\implies R_{50} = 100 R_{48} + 11 \\equiv 11 \\pmod{13}',
                reason: 'Because $6 \\mid 48$, stripping the leading $48$ ones leaves only the trailing $11$.',
              },
              {
                math: '10^6 \\equiv 1 \\pmod{13},\\; 25 = 6 \\cdot 4 + 1 \\implies 10^{25} = (10^6)^4 \\cdot 10 \\equiv 10 \\pmod{13}',
                reason: 'Period $6$ collapses $10^{25}$ immediately to $10^1 = 10 \\pmod{13}$.',
                highlight: true,
              },
            ],
            math: [
              'N = R_{50} + (d - 1) \\cdot 10^{25}',
              '13 \\mid R_6 \\mid R_{48} \\implies R_{50} = 100 R_{48} + 11 \\equiv 11 \\pmod{13}',
              '25 = 6 \\cdot 4 + 1 \\implies 10^{25} \\equiv 10^1 = 10 \\pmod{13}',
            ],
            note: 'Because $13 \\mid 1001 \\mid R_6$ and $6 \\mid 48$, Lemma 3.11(a) gives $13 \\mid R_{48}$, so $R_{50} \\equiv 11 \\pmod{13}$. Likewise $10^6 \\equiv 1 \\pmod{13}$ reduces $10^{25}$ to $10^1 = 10 \\pmod{13}$.',
            isKeyManipulation: true,
            tag: 'u13-alt-red',
            chips: [{ text: '$R_{50} \\equiv 11,\\; 10^{25} \\equiv 10 \\pmod{13}$', tone: 'gold', tag: 'u13-alt-red' }],
          },
          {
            label: '2. Solve the resulting congruence in d',
            lines: [
              {
                math: '0 \\equiv N \\equiv 11 + 10(d - 1) = 10d + 1 \\pmod{13}',
                reason: 'Substitute both reduced residues from Step 1.',
              },
              {
                math: '10 \\cdot 9 + 1 = 91 = 7 \\cdot 13 \\implies d = 9 \\quad \\text{(Option D)}',
                reason: 'Unique digit solution in $\\{0, \\dots, 9\\}$ since $\\gcd(10, 13) = 1$.',
                highlight: true,
              },
            ],
            math: [
              '0 \\equiv N \\equiv 11 + 10(d - 1) = 10d + 1 \\pmod{13} \\implies d = 9',
            ],
            note: 'Substituting both residues yields $10d + 1 \\equiv 0 \\pmod{13}$, and noting $10 \\cdot 9 + 1 = 91 = 7 \\cdot 13$ pins down the unique digit $d = 9$, Option (D), without indexing blocks.',
            tag: 'u13-alt-fin',
            chips: [{ text: '$11 + 10(d-1) \\equiv 0 \\Rightarrow d = 9$', tone: 'green', tag: 'u13-alt-fin' }],
          },
        ],
      },
    ],
    takeaway:
      'For an all-$1$s integer with one altered digit $d$ at position $k$ from the right ($10^{k-1}$), writing $N = R_n + (d - 1) 10^{k-1}$ and reducing $n$ and $k - 1$ modulo $\\operatorname{ord}_p(10)$ (which equals $6$ for $p \\in \\{7, 13\\}$) avoids block-indexing errors.',
    pitfall:
      'Watch the $1$-based index trap: the $26$th digit from the right has place value $10^{25}$, rather than $10^{26}$ or $10^{24}$.\n\nMisindexing to $10^{24}$, which is the $26$th digit from the left, leads to $d = 3$ in Option B, while misindexing to $10^{26}$ leads to $d = 7$ in Option C.',
    relations: [
      { kind: 'requires', target: '3/lem-3.11' },
      { kind: 'requires', target: '3/thm-3.5' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 3,
    badge: 'L2.8',
    title: 'Permutations of 234578 Divisible by 55',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2023, Q8',
    isPyq: true,
    priority: 'essential',
    page: 126,
    statement:
      'How many numbers formed by rearranging the digits of $234578$ are divisible by $55$? (A) $0$ (B) $12$ (C) $36$ (D) $72$.',
    hint:
      'Split $55 = 5 \\cdot 11$ so the units digit is forced immediately. Then let $E$ and $O$ be the even- and odd-position digit sums, use $E + O = 29$ together with bounds on $E - O$ to find the only possible pair $(E, O)$.',
    keyIdea:
      'Factor $55 = 5 \\cdot 11$. Divisibility by $5$ fixes $d_0 = 5$ since $0$ is not among the digits; for divisibility by $11$, rather than testing subsets by trial, bound $E - O$ and match its parity with $E + O = 29$ to determine $(E, O) = (20, 9)$ uniquely.',
    steps: [
      {
        label: '1. Fix units digit d₀ = 5 modulo 5',
        whyMove:
          'Split $55 = 5 \\cdot 11$ into coprime tests and apply the $5$-test first because it inspects only the units place and locks $d_0 = 5$ immediately.',
        lines: [
          {
            math: 'N := \\overline{d_5 d_4 d_3 d_2 d_1 d_0}, \\qquad 55 = 5 \\cdot 11 \\; (\\gcd(5, 11) = 1) \\implies 5 \\mid N \\text{ and } 11 \\mid N',
            reason: 'Factor $55$ into coprime moduli via Theorem 1.8(c).',
          },
          {
            math: '5 \\mid N \\iff d_0 \\in \\{0, 5\\}, \\qquad 0 \\notin \\{2, 3, 4, 5, 7, 8\\} \\implies d_0 = 5',
            reason: 'Only $5$ is available among the given digits, fixing $d_0 = 5$ uniquely (Theorem 3.8(f)).',
            highlight: true,
          },
        ],
        math: [
          'N := \\overline{d_5 d_4 d_3 d_2 d_1 d_0}, \\qquad 55 = 5 \\cdot 11 \\; (\\gcd(5, 11) = 1) \\implies 5 \\mid N \\text{ and } 11 \\mid N',
          '0 \\notin \\{2, 3, 4, 5, 7, 8\\} \\implies d_0 = 5',
        ],
        note: 'Since $5$ and $11$ are coprime, $55 \\mid N$ splits into $5 \\mid N$ and $11 \\mid N$. Because $0$ does not appear in $\\{2, 3, 4, 5, 7, 8\\}$, divisibility by $5$ uniquely fixes the units digit $d_0 = 5$.',
        tag: 'u23-5',
        chips: [{ text: '$d_0 = 5$', tone: 'blue', tag: 'u23-5' }],
      },
      {
        label: '2. Bound E − O and filter by parity modulo 11',
        whyMove:
          'Combining the fixed digit total $E + O = 29$ with the min/max range of $E - O$ and parity ($E - O \\equiv E + O \\pmod{2}$) pinpoints $(E, O)$ directly for the $11$-divisibility test.',
        lines: [
          {
            math: 'E := d_0 + d_2 + d_4, \\quad O := d_1 + d_3 + d_5, \\qquad E + O = 2 + 3 + 4 + 5 + 7 + 8 = 29 \\text{ (odd)}',
            reason: 'Separate even-index and odd-index digit sums; $11 \\mid N \\iff 11 \\mid (E - O)$ (Thm 3.8(b)).',
          },
          {
            math: '10 = 5 + 2 + 3 \\le E \\le 5 + 7 + 8 = 20, \\qquad 9 = 2 + 3 + 4 \\le O \\le 4 + 7 + 8 = 19 \\implies -9 \\le E - O \\le 11',
            reason: 'With $d_0 = 5$ fixed in $E$, sum the two smallest and two largest remaining digits for $E$ (and three for $O$).',
          },
          {
            math: '11 \\mid (E - O),\\; E - O \\equiv 29 \\equiv 1 \\pmod{2},\\; E - O \\in [-9, 11] \\implies E - O = 11 \\implies E = 20,\\; O = 9',
            reason: 'Parity rules out $E - O = 0$, leaving $E - O = 11$ as the sole multiple of $11$ in $[-9, 11]$.',
            highlight: true,
          },
        ],
        math: [
          'E = d_0 + d_2 + d_4, \\quad O = d_1 + d_3 + d_5, \\qquad E + O = 2 + 3 + 4 + 5 + 7 + 8 = 29 \\text{ (odd)}',
          '10 = 5 + 2 + 3 \\le E \\le 5 + 7 + 8 = 20, \\qquad 9 = 2 + 3 + 4 \\le O \\le 4 + 7 + 8 = 19',
          '-9 \\le E - O \\le 11,\\; 11 \\mid (E - O),\\; E - O \\text{ odd} \\implies E - O = 11 \\implies E = 20,\\; O = 9',
        ],
        note: 'Since $E - O \\equiv E + O = 29 \\equiv 1 \\pmod 2$ is odd and lies in $[-9, 11]$, the unique odd multiple of $11$ in this range is $E - O = 11$. Solving $E + O = 29$ and $E - O = 11$ yields $(E, O) = (20, 9)$.',
        isKeyManipulation: true,
        tag: 'u23-11',
        chips: [{ text: '$E = 20,\\; O = 9$', tone: 'gold', tag: 'u23-11' }],
      },
      {
        label: '3. Count valid arrangements of both position sets',
        whyMove: 'With $d_0 = 5$ and $E = 20$ locked, identify the unique digit pair for $\\{d_2, d_4\\}$ and multiply the independent permutations of the even- and odd-indexed slots.',
        lines: [
          {
            math: 'd_0 = 5,\\; E = 20 \\implies d_2 + d_4 = 15 \\implies \\{d_2, d_4\\} = \\{7, 8\\} \\; (2! = 2 \\text{ ways})',
            reason: 'The only pair among $\\{2, 3, 4, 7, 8\\}$ summing to $15$ is $\\{7, 8\\}$.',
          },
          {
            math: '\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\} \\; (3! = 6 \\text{ ways}) \\implies 2! \\cdot 3! = 12 \\quad \\text{(Option B)}',
            reason: 'Every digit is nonzero so no leading-zero exclusion is needed; multiplying gives $12$ numbers.',
            highlight: true,
          },
        ],
        math: [
          'd_0 = 5 \\implies d_2 + d_4 = 15 \\implies \\{d_2, d_4\\} = \\{7, 8\\} \\; (2! = 2)',
          '\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\} \\; (3! = 6) \\implies 2 \\cdot 6 = 12 \\quad \\text{(Option B)}',
        ],
        note: 'With $d_0 = 5$, we need $d_2 + d_4 = 15$, which uniquely forces $\\{d_2, d_4\\} = \\{7, 8\\}$ and $\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\}$. Permuting each group independently gives $2! \\cdot 3! = 12$ valid numbers, Option (B).',
        tag: 'u23-cnt',
        chips: [{ text: '$2! \\cdot 3! = 12$ · Option (B)', tone: 'green', tag: 'u23-cnt' }],
      },
    ],
    takeaway:
      'When counting digit permutations divisible by $11$, pair $E + O = S(N)$ with the range bound on $E - O$ and the parity condition $E - O \\equiv E + O \\pmod 2$ to isolate the exact target values of $E$ and $O$.',
    pitfall:
      'Testing $E - O = 0$ is wasted work once you notice $E + O = 29$ is odd: $E - O$ must share the same parity as $E + O$, ruling out $0$ and leaving $E - O = 11$ as the sole multiple of $11$ in $[-9, 11]$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 3,
    badge: 'L2.9',
    title: 'First Nonzero Binary Fractional Bit of 21.1875',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q2',
    isPyq: true,
    priority: 'essential',
    page: 127,
    statement:
      'Any positive real number $x$ can be expanded as $x = a_n \\cdot 2^n + a_{n-1} \\cdot 2^{n-1} + \\dots + a_1 \\cdot 2^1 + a_0 \\cdot 2^0 + a_{-1} \\cdot 2^{-1} + a_{-2} \\cdot 2^{-2} + \\dots$, for some $n \\ge 0$, where each $a_i \\in \\{0, 1\\}$. In the above-described expansion of $21.1875$, the smallest positive integer $k$ such that $a_{-k} \\neq 0$ is: (A) $3$ (B) $2$ (C) $1$ (D) $4$.',
    hint:
      'Ignore the integer part $21$ and convert $0.1875$ into a reduced fraction $p/q$. Compare that fraction against powers of $2^{-1}$ (and check that any dual binary tail agrees up to the first nonzero bit).',
    keyIdea:
      'The integer part $21$ affects only $a_0, \\dots, a_n$, so focus directly on the fractional part $0.1875 = 3/16$. Rewriting $3/16 = 2^{-3} + 2^{-4}$ gives the terminating binary tail immediately, and because $3/16$ is dyadic we also check that its dual non-terminating expansion agrees on the first three fractional bits.',
    steps: [
      {
        label: '1. Convert integer and fractional parts into base 2',
        whyMove:
          'Separate the integer part $21$ from the fractional part $0.1875$: reducing $0.1875$ to a fraction with a power-of-$2$ denominator exposes the exact negative powers of $2$ at a glance.',
        lines: [
          {
            math: '21 = 16 + 4 + 1 = 2^4 + 2^2 + 2^0 = (10101)_2',
            reason: 'Convert the integer part into base $2$; it affects only indices $i \\ge 0$ (Def 3.4).',
          },
          {
            math: '0.1875 = \\frac{1875}{10000} = \\frac{3}{16} = \\frac{2 + 1}{16} = 2^{-3} + 2^{-4} \\implies 21.1875 = (10101.0011)_2',
            reason: 'Dividing numerator and denominator by $625$ reveals the terminating binary tail $.0011_2$.',
            highlight: true,
          },
        ],
        math: [
          '21 = 16 + 4 + 1 = 2^4 + 2^2 + 2^0 = (10101)_2',
          '0.1875 = \\frac{1875}{10000} = \\frac{3}{16} = \\frac{2 + 1}{16} = 2^{-3} + 2^{-4}',
        ],
        note: 'Converting $21$ and $0.1875 = 3/16 = 2^{-3} + 2^{-4}$ gives the terminating binary expansion $(10101.0011)_2$, with fractional bits $a_{-1} = 0$, $a_{-2} = 0$, $a_{-3} = 1$, and $a_{-4} = 1$.',
        tag: 'u22-bin',
        chips: [{ text: '$0.1875 = 2^{-3} + 2^{-4}$', tone: 'blue', tag: 'u22-bin' }],
      },
      {
        label: '2. Check the dual non-terminating 2-adic representation',
        whyMove:
          'Because $3/16$ is a dyadic rational, Theorem 3.5(b) allows a second expansion ending in repeated $1$s; verify that this alternate expansion does not change the index of the first nonzero fractional bit.',
        lines: [
          {
            math: '2^{-4} = \\sum_{j=5}^{\\infty} 2^{-j} \\implies (10101.0011)_2 = (10101.0010\\overline{1})_2',
            reason: 'By Thm 3.5(b), replacing the last nonzero bit $a_{-4} = 1$ by $0\\overline{1}$ yields the sole dual expansion.',
          },
          {
            math: '2^{-3} < \\frac{3}{16} < 2^{-2} \\implies (a_{-1}, a_{-2}, a_{-3}) = (0, 0, 1) \\text{ in both expansions}',
            reason: 'Because $3/16$ is strictly above $2^{-3}$ and strictly below $2^{-2}$, the first nonzero bit stays at $k = 3$.',
            highlight: true,
          },
        ],
        math: [
          '(10101.0011)_2 = (10101.0010\\overline{1})_2, \\qquad 2^{-3} < \\frac{3}{16} < 2^{-2}',
        ],
        note: 'By Theorem 3.5(b), the only other valid binary expansion of $21.1875$ replaces $2^{-4}$ by $\\sum_{j=5}^{\\infty} 2^{-j}$, which leaves $(a_{-1}, a_{-2}, a_{-3}) = (0, 0, 1)$ unchanged.',
        isKeyManipulation: true,
        tag: 'u22-dual',
        chips: [{ text: 'Both expansions have $k = 3$', tone: 'gold', tag: 'u22-dual' }],
      },
      {
        label: '3. Conclude minimal index k = 3',
        lines: [
          {
            math: 'a_{-1} = a_{-2} = 0, \\quad a_{-3} = 1 \\implies k = 3 \\quad \\text{(Option A)}',
            reason: 'In both valid binary expansions of $21.1875$, the least positive index with $a_{-k} \\neq 0$ is $3$.',
            highlight: true,
          },
        ],
        math: [
          'a_{-1} = a_{-2} = 0, \\quad a_{-3} = 1 \\implies k = 3 \\quad \\text{(Option A)}',
        ],
        note: 'In both valid binary expansions of $21.1875$, the first two fractional bits are $0$ and the third is $1$, so the smallest positive integer $k$ with $a_{-k} \\neq 0$ is $k = 3$, Option (A).',
        tag: 'u22-ans',
        chips: [{ text: '$k = 3$ · Option (A)', tone: 'green', tag: 'u22-ans' }],
      },
    ],
    takeaway:
      'To locate the first nonzero binary bit of $\\{x\\} \\in (0, 1)$, bracket $\\{x\\}$ between consecutive powers of $2$: here $2^{-3} < 3/16 < 2^{-2}$ gives $k = 3$ directly.',
    pitfall:
      'Because $21.1875$ is a dyadic rational, always verify that the dual infinite-tail expansion $(10101.0010\\overline{1})_2$ does not alter the requested index (if $\\{x\\}$ were an exact power $2^{-m}$, the two expansions would differ at $a_{-m}$).',
    relations: [
      { kind: 'requires', target: '3/def-3.4' },
      { kind: 'requires', target: '3/thm-3.5' },
    ],
  },
  {
    id: 'l2.10',
    chapter: 3,
    badge: 'L2.10',
    title: '6-Digit Palindromes Divisible by 495',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q6',
    isPyq: true,
    priority: 'essential',
    page: 127,
    statement:
      'A number is called a palindrome if it reads the same backward or forward. For example, $112211$ is a palindrome. How many $6$-digit palindromes are divisible by $495$? (A) $10$ (B) $11$ (C) $30$ (D) $45$.',
    hint:
      'Factor $495 = 5 \\cdot 9 \\cdot 11$ and check which condition holds automatically for every $6$-digit palindrome $\\overline{abccba}$. Use divisibility by $5$ to fix $a$, then count pairs $(b, c)$ satisfying the $9$-test.',
    keyIdea:
      'Factor the composite divisor $495 = 5 \\cdot 9 \\cdot 11$ into pairwise coprime tests. Every $6$-digit palindrome $\\overline{abccba}$ has alternating digit sum $0$ and is already divisible by $11$ (Problem L1.2(b)); divisibility by $5$ together with $a \\neq 0$ fixes $a = 5$, leaving only a modulo-$9$ count on pairs $(b, c)$.',
    steps: [
      {
        label: '1. Factor 495 = 5 · 9 · 11 and note 11 divides every 6-digit palindrome',
        whyMove:
          'Factor $495$ into pairwise coprime prime powers $5 \\cdot 9 \\cdot 11$ so each divisor tests a distinct feature of $\\overline{abccba}$; divisibility by $11$ drops out for free.',
        lines: [
          {
            math: 'N = \\overline{abccba} \\; (1 \\le a \\le 9,\\; 0 \\le b, c \\le 9), \\qquad 495 = 5 \\cdot 9 \\cdot 11 \\; (\\text{pairwise coprime})',
            reason: 'By Theorem 1.8(c), $495 \\mid N$ is equivalent to $5 \\mid N$, $9 \\mid N$, and $11 \\mid N$.',
          },
          {
            math: 'S_{\\text{alt}}(N) = a - b + c - c + b - a = 0 \\xrightarrow{\\text{Thm 3.8(b)}} 11 \\mid N \\; (\\text{for all } a, b, c)',
            reason: 'By Theorem 3.8(b), every even-length decimal palindrome is divisible by $11$ automatically (Problem L1.2(b)).',
            highlight: true,
          },
        ],
        math: [
          'N = \\overline{abccba} \\quad (1 \\le a \\le 9,\\; 0 \\le b, c \\le 9), \\qquad 495 = 5 \\cdot 9 \\cdot 11',
          'S_{\\text{alt}}(N) = a - b + c - c + b - a = 0 \\implies 11 \\mid N \\; (\\text{automatic})',
        ],
        note: 'Because $5, 9,$ and $11$ are pairwise coprime, $495 \\mid N$ splits into divisibility by $5, 9,$ and $11$. For any $6$-digit palindrome $\\overline{abccba}$, mirrored digits cancel in $S_{\\text{alt}}(N) = 0$, so $11 \\mid N$ holds automatically.',
        tag: 'u18-11',
        chips: [{ text: '$11 \\mid \\overline{abccba}$ automatically', tone: 'blue', tag: 'u18-11' }],
      },
      {
        label: '2. Fix outer digit a = 5 via modulo 5 and the leading-digit rule',
        lines: [
          {
            math: '5 \\mid N \\iff a \\in \\{0, 5\\}',
            reason: 'The units digit of $\\overline{abccba}$ is $a$ (Thm 3.8(f)).',
          },
          {
            math: 'N \\text{ has } 6 \\text{ digits} \\implies a \\neq 0 \\implies a = 5',
            reason: 'Because $a$ is also the leading digit (Def 3.2), $a = 0$ is forbidden and $a = 5$ is fixed.',
            highlight: true,
          },
        ],
        math: [
          '5 \\mid N \\implies a \\in \\{0, 5\\}, \\qquad a \\neq 0 \\implies a = 5',
        ],
        note: 'Divisibility by $5$ requires the units digit $a$ to lie in $\\{0, 5\\}$. Because $a$ is also the leading digit of a $6$-digit integer, $a \\neq 0$, which fixes $a = 5$ uniquely.',
        tag: 'u18-5',
        chips: [{ text: '$a = 5$', tone: 'violet', tag: 'u18-5' }],
      },
      {
        label: '3. Count valid pairs (b, c) modulo 9',
        whyMove:
          'Substitute $a = 5$ into the digit sum $S(N) = 2(a + b + c)$ and cancel the factor $2$ using $\\gcd(2, 9) = 1$, reducing the problem to counting digit pairs $(b, c)$ with two possible sums.',
        lines: [
          {
            math: '9 \\mid S(N) = 2(5 + b + c) \\xrightarrow{\\gcd(2, 9) = 1} 9 \\mid (5 + b + c)',
            reason: 'Apply Theorem 3.8(a) and cancel $2$ via Euclid\'s Lemma (Theorem 1.8(d)).',
          },
          {
            math: '0 \\le b + c \\le 18 \\implies 5 \\le 5 + b + c \\le 23 \\implies 5 + b + c \\in \\{9, 18\\} \\iff b + c \\in \\{4, 13\\}',
            reason: 'Only $9$ and $18$ are multiples of $9$ inside $[5, 23]$.',
          },
          {
            math: 'b + c = 4:\\; b \\in \\{0, 1, 2, 3, 4\\} \\; (5); \\qquad b + c = 13:\\; b \\in \\{4, 5, 6, 7, 8, 9\\} \\; (6) \\implies 5 + 6 = 11 \\; (\\text{Option B})',
            reason: 'Each valid $b$ uniquely determines $c \\in [0, 9]$, giving $11$ palindromes in total.',
            highlight: true,
          },
        ],
        math: [
          '9 \\mid S(N) = 2(a + b + c) = 2(5 + b + c) \\iff 9 \\mid (5 + b + c)',
          '5 \\le 5 + b + c \\le 23 \\implies 5 + b + c \\in \\{9, 18\\} \\iff b + c \\in \\{4, 13\\}',
          'b + c = 4:\\; b \\in \\{0, 1, 2, 3, 4\\} \\; (5\\text{ pairs}), \\qquad b + c = 13:\\; b \\in \\{4, 5, 6, 7, 8, 9\\} \\; (6\\text{ pairs})',
          '5 + 6 = 11 \\text{ palindromes} \\quad \\text{(Option B)}',
        ],
        note: 'Since $\\gcd(2, 9) = 1$, Theorem 1.8(d) reduces $9 \\mid 2(5 + b + c)$ to $9 \\mid (5 + b + c)$, so $b + c \\in \\{4, 13\\}$. Counting digit pairs gives $5 + 6 = 11$ valid palindromes, Option (B).',
        isKeyManipulation: true,
        tag: 'u18-9',
        chips: [{ text: '$b + c \\in \\{4, 13\\} \\Rightarrow 5 + 6 = 11$', tone: 'gold', tag: 'u18-9' }],
      },
    ],
    takeaway:
      'Factoring $495 = 5 \\cdot 9 \\cdot 11$ decomposes the palindrome count cleanly: $11$ holds for every even-length palindrome, $5$ fixes $a = 5$ via $a \\neq 0$, and $9$ leaves $b + c \\in \\{4, 13\\}$.',
    pitfall:
      'Remember that $a$ is both the leading and trailing digit, so $5 \\mid N$ cannot take $a = 0$; also $b + c = 13$ restricts $b$ to $\\{4, \\dots, 9\\}$ ($6$ pairs, since $c = 13 - b \\le 9$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.11',
    chapter: 3,
    badge: 'L2.11',
    title: 'Asymptotic Product Limit of Base-6 and Base-4 Digit Counts',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q18',
    isPyq: true,
    priority: 'essential',
    page: 128,
    statement:
      'Let $p(n)$ be the number of digits of $8^n$ in base $6$, and $q(n)$ be the number of digits of $6^n$ in base $4$. Find $\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2}$. (A) $1$ (B) $\\frac{3}{4}$ (C) $\\frac{3}{2}$ (D) $2$.',
    hint:
      'Factor the limit into $(p(n)/n) \\cdot (q(n)/n)$ and evaluate each factor separately using Theorem 3.3(b). Combine the two logarithms via the change-of-base identity.',
    keyIdea:
      'Both $p(n) = D_6(8^n)$ and $q(n) = D_4(6^n)$ grow linearly in $n$, so rewrite $\\frac{p(n) q(n)}{n^2}$ as the product $\\frac{p(n)}{n} \\cdot \\frac{q(n)}{n}$. Theorem 3.3(b) evaluates the two limits to $\\log_6 8$ and $\\log_4 6$, whose product simplifies directly by change of base.',
    steps: [
      {
        label: '1. Express p(n) and q(n) using Theorem 3.3(a)',
        whyMove:
          'Convert both digit counts into explicit floor-logarithm formulas via Theorem 3.3(a), and split $p(n)q(n)/n^2$ into $(p(n)/n)(q(n)/n)$ so each factor has a clean finite limit.',
        lines: [
          {
            math: 'p(n) = D_6(8^n) = \\lfloor n \\log_6 8 \\rfloor + 1, \\qquad q(n) = D_4(6^n) = \\lfloor n \\log_4 6 \\rfloor + 1',
            reason: 'Apply Theorem 3.3(a) directly to $8^n$ in base $6$ and $6^n$ in base $4$.',
          },
          {
            math: '\\frac{p(n) q(n)}{n^2} = \\frac{p(n)}{n} \\cdot \\frac{q(n)}{n}',
            reason: 'Isolating each linear growth factor prepares for Theorem 3.3(b) and the product limit law.',
            highlight: true,
          },
        ],
        math: [
          'p(n) = D_6(8^n) = \\lfloor n \\log_6 8 \\rfloor + 1, \\qquad q(n) = D_4(6^n) = \\lfloor n \\log_4 6 \\rfloor + 1',
        ],
        note: 'Applying Theorem 3.3(a) to $8^n$ in base $6$ and $6^n$ in base $4$ writes both digit counts as linear multiples of $n$ up to a bounded floor error in $(0, 1]$.',
        tag: 'u18l-def',
        chips: [{ text: '$p(n) = \\lfloor n\\log_6 8 \\rfloor + 1$', tone: 'blue', tag: 'u18l-def' }],
      },
      {
        label: '2. Take individual limits via Theorem 3.3(b)',
        whyMove: 'Bound each floor ratio within $1/n$ of its logarithm so the Squeeze Theorem (Theorem 3.3(b)) evaluates both limits.',
        lines: [
          {
            math: '\\log_6 8 < \\frac{p(n)}{n} \\le \\log_6 8 + \\frac{1}{n}, \\qquad \\log_4 6 < \\frac{q(n)}{n} \\le \\log_4 6 + \\frac{1}{n}',
            reason: 'The standard unit-width floor bounds trap each rounding error inside $(0, 1/n]$.',
          },
          {
            math: '\\lim_{n \\to \\infty} \\frac{p(n)}{n} = \\log_6 8, \\qquad \\lim_{n \\to \\infty} \\frac{q(n)}{n} = \\log_4 6',
            reason: 'The Squeeze Theorem (Theorem 3.3(b)) evaluates both individual limits.',
            highlight: true,
          },
        ],
        math: [
          '\\lim_{n \\to \\infty} \\frac{p(n)}{n} = \\log_6 8, \\qquad \\lim_{n \\to \\infty} \\frac{q(n)}{n} = \\log_4 6',
        ],
        note: 'Dividing by $n$ sends the bounded rounding term to $0$ as $n \\to \\infty$, so Theorem 3.3(b) gives $p(n)/n \\to \\log_6 8$ and $q(n)/n \\to \\log_4 6$.',
        tag: 'u18l-sep',
        chips: [{ text: '$p(n)/n \\to \\log_6 8,\\; q(n)/n \\to \\log_4 6$', tone: 'violet', tag: 'u18l-sep' }],
      },
      {
        label: '3. Evaluate the product via change of base',
        whyMove:
          'Notice that $6$ sits as the base of $\\log_6 8$ and the argument of $\\log_4 6$: switching both logarithms to $\\ln$ cancels $\\ln 6$ cleanly and leaves only powers of $2$.',
        lines: [
          {
            math: '\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2} = (\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 6} \\cdot \\frac{\\ln 6}{\\ln 4}',
            reason: 'Apply the product law for finite limits and convert both logarithms to natural logarithms.',
          },
          {
            math: '= \\frac{\\ln(2^3)}{\\ln(2^2)} = \\frac{3 \\ln 2}{2 \\ln 2} = \\frac{3}{2} \\quad \\text{(Option C)}',
            reason: 'Cancel $\\ln 6$ and then $\\ln 2 > 0$ to obtain the exact rational limit $3/2$.',
            highlight: true,
          },
        ],
        math: [
          '\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2} = (\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 6} \\cdot \\frac{\\ln 6}{\\ln 4} = \\frac{3 \\ln 2}{2 \\ln 2} = \\frac{3}{2} \\quad \\text{(Option C)}',
        ],
        note: 'By the product law for limits and change of base, the $\\ln 6$ factors cancel identically, leaving $\\frac{\\ln 8}{\\ln 4} = \\frac{3 \\ln 2}{2 \\ln 2} = \\frac{3}{2}$, Option (C).',
        isKeyManipulation: true,
        tag: 'u18l-tel',
        chips: [{ text: '$(\\log_6 8)(\\log_4 6) = 3/2$ · Option (C)', tone: 'gold', tag: 'u18l-tel' }],
      },
    ],
    takeaway:
      'In limits of ratios involving $D_b(a^n)/n$, replace each factor by $\\log_b a$ via Theorem 3.3(b) and combine logarithms with change of base: $(\\log_6 8)(\\log_4 6) = \\log_4 8 = 3/2$.',
    pitfall:
      'Watch the order of base and argument when canceling logarithms: $(\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 4} = \\frac{3}{2}$, not $\\frac{2}{3}$, and justify dropping the floor via the $O(1/n) \\to 0$ sandwich from Theorem 3.3(b).',
    relations: [
      { kind: 'requires', target: '3/thm-3.3' },
    ],
  },
  {
    id: 'l2.12',
    chapter: 3,
    badge: 'L2.12',
    title: '6-Digit Multiples of 6 Using Only Digits {2, 3, 9}',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Model UGA, Q4',
    isPyq: true,
    priority: 'essential',
    page: 128,
    statement:
      'Using only the digits $2, 3$ and $9$, how many six digit numbers can be formed which are divisible by $6$? (A) $41$ (B) $80$ (C) $81$ (D) $161$.',
    hint:
      'Use $6 = 2 \\cdot 3$: only one digit in $\\{2, 3, 9\\}$ can sit in the units place. Notice that $3$ and $9$ are both $0 \\pmod{3}$, so group valid strings by how many of the first five digits equal $2$.',
    keyIdea:
      'Split $6 = 2 \\cdot 3$. Since $2$ is the only even digit available in $\\{2, 3, 9\\}$, divisibility by $2$ forces $d_0 = 2$; then because $3 \\equiv 9 \\equiv 0 \\pmod 3$, the digit sum modulo $3$ depends solely on how many of the first five digits equal $2$.',
    steps: [
      {
        label: '1. Split 6 = 2 · 3 and fix units digit d₀ = 2',
        whyMove:
          'Break $6 = 2 \\cdot 3$ into coprime tests: divisibility by $2$ pins down the units digit immediately because $2$ is the sole even digit in $\\{2, 3, 9\\}$.',
        lines: [
          {
            math: 'N = \\overline{d_5 d_4 d_3 d_2 d_1 d_0} \\; (d_i \\in \\{2, 3, 9\\}), \\qquad 6 \\mid N \\iff 2 \\mid N \\text{ and } 3 \\mid S(N)',
            reason: 'Use $\\gcd(2, 3) = 1$ (Thm 1.8(c)) together with the $2$- and $3$-tests (Thm 3.8(a),(f)).',
          },
          {
            math: '2 \\mid N \\iff d_0 \\text{ even} \\implies d_0 = 2',
            reason: 'Neither $3$ nor $9$ is even, leaving five free positions $(d_5, d_4, d_3, d_2, d_1) \\in \\{2, 3, 9\\}^5$.',
            highlight: true,
          },
        ],
        math: [
          'N = \\overline{d_5 d_4 d_3 d_2 d_1 d_0} \\; (d_i \\in \\{2, 3, 9\\}), \\qquad 6 \\mid N \\iff 2 \\mid N \\text{ and } 3 \\mid S(N)',
          '\\text{Only even digit in } \\{2, 3, 9\\} \\text{ is } 2 \\implies d_0 = 2',
        ],
        note: 'Because $2$ is the unique even digit in $\\{2, 3, 9\\}$, divisibility by $2$ forces $d_0 = 2$. It remains to choose $(d_5, d_4, d_3, d_2, d_1) \\in \\{2, 3, 9\\}^5$ so that $3 \\mid S(N)$.',
        tag: 'u16m-2',
        chips: [{ text: '$d_0 = 2$', tone: 'blue', tag: 'u16m-2' }],
      },
      {
        label: '2. Parameterize by the multiplicity k of digit 2 in the first five places',
        whyMove:
          'Observe that both $3$ and $9$ vanish modulo $3$: grouping strings by the number $k$ of $2$s among $d_1, \\dots, d_5$ collapses the divisibility condition to a single congruence on $k$.',
        lines: [
          {
            math: 'k := \\#\\{i \\in \\{1, \\dots, 5\\} : d_i = 2\\}, \\qquad 3 \\equiv 9 \\equiv 0 \\pmod{3} \\implies S(N) \\equiv 2(k + 1) \\pmod{3}',
            reason: 'Count $k$ copies of $2$ in the first five places plus $d_0 = 2$, while every $3$ or $9$ adds $0 \\pmod{3}$.',
          },
          {
            math: '3 \\mid 2(k + 1) \\xrightarrow{\\gcd(2, 3) = 1} 3 \\mid (k + 1) \\quad (0 \\le k \\le 5) \\iff k \\in \\{2, 5\\}',
            reason: 'Within $0 \\le k \\le 5$, only $k = 2$ and $k = 5$ make $k + 1$ divisible by $3$.',
            highlight: true,
          },
        ],
        math: [
          'k := \\#\\{i \\in \\{1, \\dots, 5\\} : d_i = 2\\}, \\qquad 3 \\equiv 9 \\equiv 0 \\pmod 3 \\implies S(N) \\equiv 2(k + 1) \\pmod 3',
          '3 \\mid S(N) \\iff 3 \\mid (k + 1) \\; (0 \\le k \\le 5) \\iff k \\in \\{2, 5\\}',
        ],
        note: 'Since both $3$ and $9$ contribute $0 \\pmod 3$, the residue of $S(N)$ modulo $3$ depends solely on the count $k$ of $2$s among $d_1, \\dots, d_5$. Thus $3 \\mid 2(k + 1)$ reduces to $k \\in \\{2, 5\\}$.',
        isKeyManipulation: true,
        tag: 'u16m-k',
        chips: [{ text: '$k \\in \\{2, 5\\}$', tone: 'gold', tag: 'u16m-k' }],
      },
      {
        label: '3. Sum the binomial counts for k = 2 and k = 5',
        lines: [
          {
            math: '\\text{Fixed } k:\\; \\binom{5}{k} \\text{ slots for } 2, \\quad 2^{5 - k} \\text{ choices from } \\{3, 9\\} \\text{ for the remaining slots}',
            reason: 'None of the digits is $0$, so every assignment yields a valid $6$-digit integer.',
          },
          {
            math: '\\binom{5}{2} 2^3 + \\binom{5}{5} 2^0 = 10 \\cdot 8 + 1 \\cdot 1 = 81 \\quad \\text{(Option C)}',
            reason: 'Sum the counts for $k = 2$ and $k = 5$ to get $81$ valid multiples of $6$.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{5}{2} 2^3 + \\binom{5}{5} 2^0 = 10 \\cdot 8 + 1 \\cdot 1 = 81 \\quad \\text{(Option C)}',
        ],
        note: 'For each valid $k$, choose the $k$ positions for $2$ in $\\binom{5}{k}$ ways and fill the remaining $5 - k$ slots from $\\{3, 9\\}$ in $2^{5-k}$ ways, yielding $80 + 1 = 81$ numbers, Option (C).',
        tag: 'u16m-cnt',
        chips: [{ text: '$\\binom{5}{2}2^3 + \\binom{5}{5}2^0 = 81$ · Option (C)', tone: 'green', tag: 'u16m-cnt' }],
      },
    ],
    takeaway:
      'Do not divide $3^5 = 243$ by $3$ by symmetry: because $\\{2, 3, 9\\}$ is not uniformly distributed modulo $3$, the counts for $S(N) \\equiv 0, 1, 2 \\pmod 3$ are $81, 90,$ and $72$, so always count explicitly by the multiplicity of the nonzero-residue digit.',
    pitfall:
      'Dividing $3^5 = 243$ by $3$ happens to give $81$ here only by coincidence; if the question had asked for remainder $1 \\pmod 3$, the true count would be $90$ rather than $81$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.8' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 3,
    badge: 'L2.13',
    title: 'Power-of-2 Josephus Circle on 1, 2, ..., 128',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'josephus-circle',
    source: 'ISI UGA 2020, Q9',
    isPyq: true,
    priority: 'essential',
    page: 129,
    bookFigure: 'Fig 3.5 · Power-of-2 Josephus Invariance on 2³ = 8 Elements',
    statement:
      '$1, 2, \\dots, 128$ are arranged clockwise in a circle. First delete $2$, skip $3$, delete $4$, and keep skipping one available number and deleting the next until one remains. What is the last number left? (A) $1$ (B) $63$ (C) $127$ (D) None of the above.',
    hint:
      'Test $N = 2, 4, 8$ by hand to guess the survivor and see what happens after one full sweep around a circle of size $2^m$: which element is deleted last, and which element starts the next round?',
    keyIdea:
      'Observe that $128 = 2^7$, and trace small powers of $2$ ($2, 4, 8$) to see that $1$ survives in each case. Because $2^m$ is even for $m \\ge 1$, one full pass deletes the last element right before the starting label $x_0$, leaving $2^{m-1}$ elements under the same rule and with the same starting label $x_0$.',
    steps: [
      {
        label: '1. Formulate the power-of-2 induction hypothesis',
        whyMove:
          'Recognize $128 = 2^7$ and generalize the labels to an arbitrary sequence $(x_0, x_1, \\dots, x_{2^m - 1})$ so one full lap reduces the problem cleanly from $2^m$ to $2^{m-1}$ without re-indexing.',
        lines: [
          {
            math: '\\text{Claim: on } (x_0, x_1, \\dots, x_{2^m - 1}) \\text{ with skip } x_0,\\text{ delete } x_1,\\dots,\\text{ the survivor is } x_0',
            reason: 'State the induction claim for arbitrary distinct labels so the sub-circle after Round 1 matches the $2^{m-1}$ case.',
          },
          {
            math: '\\text{Base case } m = 0:\\; (x_0) \\text{ has } 2^0 = 1 \\text{ element} \\implies \\text{survivor is } x_0',
            reason: 'With one element left, zero deletions take place and $x_0$ survives immediately.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Circle of } 2^m \\text{ elements } (x_0, x_1, \\dots, x_{2^m - 1}):\\; \\text{skip } x_0, \\text{ delete } x_1, \\dots \\implies \\text{survivor is } x_0',
        ],
        note: 'Base case ($m = 0$): with $2^0 = 1$ element $(x_0)$ in the circle, the process stops before any deletion occurs, so $x_0$ is the unique survivor.',
        tag: 'ring',
        chips: [{ text: '$128 = 2^7$', tone: 'blue', tag: 'ring' }],
      },
      {
        label: '2. Round 1 deletes odd-indexed entries and resets to x₀',
        whyMove:
          'Track the last element of the first lap carefully: because $2^m$ ($m \\ge 1$) is even, the final entry $x_{2^m - 1}$ is deleted right before $x_0$, handing the "skip" turn straight back to $x_0$.',
        lines: [
          {
            math: '\\text{Skip } x_0, x_2, \\dots, x_{2^m - 2}; \\qquad \\text{Delete } x_1, x_3, \\dots, x_{2^m - 1}',
            reason: 'For $m \\ge 1$, the circle has even size $2^m$, so every odd-indexed entry is removed in Round 1.',
          },
          {
            math: 'x_{2^m - 1} \\text{ deleted last} \\implies \\text{next action skips } x_0 \\text{ and deletes } x_2',
            reason: 'Round 2 begins in the exact same phase on the $2^{m-1}$ survivors $(x_0, x_2, \\dots, x_{2^m - 2})$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Skip } x_0, x_2, \\dots, x_{2^m - 2}; \\qquad \\text{Delete } x_1, x_3, \\dots, x_{2^m - 1}',
          'x_{2^m - 1} \\text{ deleted last} \\implies \\text{next action skips } x_0 \\text{ and deletes } x_2',
        ],
        note: 'Because $2^m$ is even, the final element $x_{2^m - 1}$ right before $x_0$ is deleted at the end of the first lap. The next step therefore skips $x_0$ and deletes $x_2$, reproducing the same game on $2^{m-1}$ elements headed by $x_0$.',
        isKeyManipulation: true,
        tag: 'round1',
        chips: [{ text: '$2^m \\to 2^{m-1}$ with same head $x_0$', tone: 'gold', tag: 'round1' }],
      },
      {
        label: '3. Halve repeatedly down to survivor J(128) = 1',
        lines: [
          {
            math: '\\text{Induction on } (x_0, x_2, \\dots, x_{2^m - 2}) \\implies \\text{survivor is } x_0 \\quad (\\forall\\, m \\ge 0)',
            reason: 'Applying the induction hypothesis to the $2^{m-1}$ remaining elements proves the claim for every $m \\ge 0$.',
          },
          {
            math: 'm = 7,\\; 2^7 = 128,\\; x_0 = 1 \\implies J(128) = 1 \\quad \\text{(Option A)}',
            reason: 'Setting $m = 7$ on $(1, 2, \\dots, 128)$ gives $1$ as the final survivor.',
            highlight: true,
          },
        ],
        math: [
          'm = 7,\\; 2^7 = 128,\\; x_0 = 1 \\implies J(128) = 1 \\quad \\text{(Option A)}',
        ],
        note: 'By induction on $m$, repeatedly halving $128 \\to 64 \\to 32 \\to \\dots \\to 1$ preserves the head label $x_0 = 1$ after every pass, giving $J(128) = 1$, Option (A).',
        tag: 'surv',
        chips: [{ text: '$J(128) = 1$ · Option (A)', tone: 'green', tag: 'surv' }],
      },
      {
        label: '4. General binary left-rotation formula J(n) = 2ℓ + 1',
        whyMove:
          'Extend the power-of-$2$ lemma to any $n$: write $n = 2^m + \\ell$ and run just the first $\\ell$ deletions until exactly $2^m$ elements remain, then read off the new head label $x_0\'$.',
        lines: [
          {
            math: 'n = 2^m + \\ell \\; (0 \\le \\ell < 2^m):\\quad \\text{delete } 2, 4, \\dots, 2\\ell \\implies 2^m \\text{ elements remain, headed by } x_0\' = 2\\ell + 1',
            reason: 'Verify $2\\ell + 1 \\le 2^m + \\ell = n$, so the process has not yet wrapped past $n$ when $2^m$ elements remain.',
          },
          {
            math: '\\text{Power-of-2 invariance on the remaining } 2^m \\text{ circle} \\implies J(n) = x_0\' = 2\\ell + 1',
            reason: 'The induction claim immediately declares the current head $2\\ell + 1$ the winner.',
          },
          {
            math: 'n = (1 b_{m-1} \\dots b_0)_2 = 2^m + \\ell \\implies J(n) = 2\\ell + 1 = (b_{m-1} \\dots b_0 1)_2',
            reason: 'Subtracting $2^m$, doubling, and adding $1$ left-rotates the top binary bit to the units place (Def 3.2).',
            highlight: true,
          },
        ],
        math: [
          'n = 2^m + \\ell \\; (0 \\le \\ell < 2^m):\\quad \\text{first } \\ell \\text{ deletions land at } x_0\' = 2\\ell + 1 \\text{ with } 2^m \\text{ left}',
          'n = (1 b_{m-1}\\dots b_0)_2 \\implies J(n) = (b_{m-1}\\dots b_0 1)_2 = 2\\ell + 1',
        ],
        note: 'For general $n = 2^m + \\ell$ ($0 \\le \\ell < 2^m$, so $2\\ell + 1 \\le 2^m + \\ell = n$), once the first $\\ell$ even elements $2, 4, \\dots, 2\\ell$ are removed, $2^m$ elements remain headed by $2\\ell + 1$. Applying the power-of-$2$ invariance yields $J(n) = 2\\ell + 1$, which rotates the leading binary bit of $n$ to the units place.',
        isKeyManipulation: true,
        tag: 'bits',
        chips: [{ text: '$(1b\\dots)_2 \\mapsto (b\\dots 1)_2$', tone: 'violet', tag: 'bits' }],
      },
    ],
    takeaway:
      'For the standard Josephus rule (skip $1$, delete $2$), writing $N = 2^m + \\ell$ with $0 \\le \\ell < 2^m$ yields $J(N) = 2\\ell + 1$ (left-rotating the leading binary bit of $N$ to the units place); at every exact power of $2$, $\\ell = 0$ gives $J(2^m) = 1$.',
    pitfall:
      'Always check which element is deleted first: here $2$ is deleted first (skip $1$, delete $2$), giving $J(2^m) = 1$; if a variant deletes $1$ first instead, every label shifts and $2^m$ survives.',
    relations: [
      { kind: 'requires', target: '3/def-3.2' },
    ],
  },
  {
    id: 'l2.14',
    chapter: 3,
    badge: 'L2.14',
    title: 'Infinite Geometric Sum from Negative Powers of 2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2020, Q18',
    isPyq: true,
    priority: 'essential',
    page: 130,
    statement:
      'Which of the following is the sum of an infinite geometric sequence whose terms come from $\\left\\{1, \\frac{1}{2}, \\frac{1}{4}, \\dots, \\frac{1}{2^n}, \\dots\\right\\}$? (A) $\\frac{1}{5}$ (B) $\\frac{1}{7}$ (C) $\\frac{1}{9}$ (D) $\\frac{1}{11}$.',
    hint:
      'Write the first term as $2^{-k}$ and common ratio as $2^{-m}$ ($m \\ge 1$), sum the infinite geometric series, and set it equal to $1/q$ for odd $q$. Compare powers of $2$ on both sides to see what form $q$ must take.',
    keyIdea:
      'Since every term of the geometric sequence belongs to $\\{2^{-n} : n \\ge 0\\}$, both the first term $a = 2^{-k}$ and the ratio $r = 2^{-m}$ with $m \\ge 1$ are powers of $2^{-1}$.\n\nWriting the sum as $2^{m-k}/(2^m - 1)$ and comparing $2$-adic valuations against $1/q$ for odd $q$ shows that the achievable odd denominators are precisely $q = 2^m - 1$.',
    steps: [
      {
        label: '1. Parameterize first term 2⁻ᵏ and ratio 2⁻ᵐ',
        whyMove:
          'Force both the first and second terms to lie in $\\{2^{-n} : n \\ge 0\\}$ with common ratio strictly between $0$ and $1$ for convergence: that pins the first term to $2^{-k}$ and the ratio to $2^{-m}$ and gives one closed fraction for the sum.',
        lines: [
          {
            math: '\\text{First term } 2^{-k} \\; (k \\in \\mathbb{Z}_{\\ge 0}), \\qquad \\text{ratio } 2^{-m} \\; (m \\in \\mathbb{Z}_{>0})',
            reason: 'Because the second term is a strictly smaller power of $2^{-1}$, the common ratio must equal $2^{-m}$ with $m \\ge 1$.',
          },
          {
            math: '\\sum_{n=0}^{\\infty} 2^{-k} (2^{-m})^n = \\frac{2^{-k}}{1 - 2^{-m}} = \\frac{2^{m - k}}{2^m - 1}',
            reason: 'Sum the convergent geometric series and multiply top and bottom by $2^m$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{First term } 2^{-k} \\; (k \\ge 0), \\qquad \\text{ratio } 2^{-m} \\; (m \\ge 1)',
          '\\sum_{n=0}^{\\infty} 2^{-k} (2^{-m})^n = \\frac{2^{-k}}{1 - 2^{-m}} = \\frac{2^{m-k}}{2^m - 1}',
        ],
        note: 'Because both the first and second terms lie in $\\{2^{-n} : n \\ge 0\\}$ and convergence forces the ratio strictly below $1$, the first term is $2^{-k}$ ($k \\ge 0$) and the ratio is $2^{-m}$ ($m \\ge 1$), giving the geometric sum $2^{m-k}/(2^m - 1)$.',
        tag: 'u20g-sum',
        chips: [{ text: 'Sum $= \\frac{2^{m-k}}{2^m - 1}$', tone: 'blue', tag: 'u20g-sum' }],
      },
      {
        label: '2. Compare parity against 1/q for odd q',
        whyMove:
          'Cross-multiply against $1/q$ and compare even versus odd factors: because both $q$ and $2^m - 1$ are odd, the power $2^{m-k}$ must disappear completely, pinning $q = 2^m - 1$.',
        lines: [
          {
            math: '\\frac{2^{m - k}}{2^m - 1} = \\frac{1}{q} \\; (q \\in \\{5, 7, 9, 11\\}) \\implies \\begin{cases} q \\cdot 2^{m - k} = 2^m - 1 & \\text{if } m \\ge k, \\\\ q = 2^{k - m}(2^m - 1) & \\text{if } k > m. \\end{cases}',
            reason: 'Clear denominators separately depending on the sign of $m - k$ so both sides are positive integers.',
          },
          {
            math: 'q \\text{ and } 2^m - 1 \\text{ both odd } (m \\ge 1) \\implies m - k = 0 \\implies k = m,\\; q = 2^m - 1',
            reason: 'If $m \\neq k$, one side is even and the other is odd (contradiction); hence $k = m$ and $q = 2^m - 1$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{2^{m - k}}{2^m - 1} = \\frac{1}{q} \\; (q \\in \\{5, 7, 9, 11\\}) \\implies \\begin{cases} q \\cdot 2^{m-k} = 2^m - 1 & \\text{if } m \\ge k, \\\\ q = 2^{k-m}(2^m - 1) & \\text{if } k > m. \\end{cases}',
          'q,\\; 2^m - 1 \\text{ both odd} \\implies m - k = 0 \\implies k = m,\\; q = 2^m - 1',
        ],
        note: 'Since both $q$ and $2^m - 1$ are odd for $m \\ge 1$, any nonzero exponent $|m - k| \\ge 1$ would make one side even and the other odd (equivalently by Thm 2.13(1)). Thus $k = m$ and $q = 2^m - 1$.',
        isKeyManipulation: true,
        tag: 'u20g-v2',
        chips: [{ text: '$q = 2^m - 1$ (Mersenne)', tone: 'gold', tag: 'u20g-v2' }],
      },
      {
        label: '3. Identify the unique Mersenne denominator q = 7 = 2³ − 1',
        lines: [
          {
            math: '\\{2^m - 1 : m \\ge 1\\} = \\{1, 3, 7, 15, \\dots\\} \\implies \\{5, 7, 9, 11\\} \\cap \\{2^m - 1\\} = \\{7\\}',
            reason: 'Among the four given denominators, only $7 = 2^3 - 1$ has the required Mersenne form (Def 3.10).',
          },
          {
            math: '\\sum_{n=1}^{\\infty} 2^{-3n} = \\frac{1}{8} + \\frac{1}{64} + \\frac{1}{512} + \\dots = \\frac{1}{7} = (0.\\overline{001})_2 \\quad \\text{(Option B)}',
            reason: 'Setting $k = m = 3$ constructs the explicit geometric series summing to $1/7$.',
            highlight: true,
          },
        ],
        math: [
          '7 = 2^3 - 1 \\in \\{5, 7, 9, 11\\}, \\qquad \\sum_{n=1}^{\\infty} 2^{-3n} = \\frac{1}{8} + \\frac{1}{64} + \\frac{1}{512} + \\dots = \\frac{1}{7} = (0.\\overline{001})_2',
        ],
        note: 'Among the four odd denominators $\\{5, 7, 9, 11\\}$, only $7 = 2^3 - 1$ has the form $2^m - 1$, realized by $\\sum_{n=1}^{\\infty} 2^{-3n} = 1/7$, Option (B).',
        tag: 'u20g-ans',
        chips: [{ text: '$\\frac{1}{7}$ · Option (B)', tone: 'green', tag: 'u20g-ans' }],
      },
    ],
    takeaway:
      'In base $2$, a purely periodic fraction with one $1$-bit per period of length $m$ equals $(0.\\overline{0\\dots 01})_2 = \\sum_{j=1}^{\\infty} 2^{-mj} = \\frac{1}{2^m - 1}$, singling out $\\frac{1}{7} = \\frac{1}{2^3 - 1}$.',
    pitfall:
      'Do not confuse a single geometric progression with an arbitrary repeating binary expansion: $\\frac{1}{5} = (0.\\overline{0011})_2$ has two $1$-bits per period, so it is a sum of two geometric series from $\\{2^{-n}\\}$, not one.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '3/def-3.10' },
    ],
  },
  {
    id: 'l2.15',
    chapter: 3,
    badge: 'L2.15',
    title: 'Repeating 6-Digit Integer xyxyxy Cannot Be a Perfect Power',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'repeating-block-power',
    source: 'CMI 2013, Part B, Q3',
    isPyq: true,
    priority: 'essential',
    page: 130,
    bookFigure: 'Fig 3.2 · Place-Value Block Factorization xyxyxy = 10101 · xy',
    statement:
      'A positive integer $N$ has its first, third and fifth digits equal and its second, fourth and sixth digits equal. In other words, when written in the usual decimal system it has the form $\\overline{xyxyxy}$, where $x$ and $y$ are the digits. Show that $N$ cannot be a perfect power, i.e., $N$ cannot equal $a^b$, where $a$ and $b$ are positive integers with $b > 1$.',
    hint:
      'Pull out the repeating block $\\overline{xy}$ to write $N = \\overline{xy} \\cdot 10101$, then prime-factor $10101$. Ask what $N = a^b$ ($b \\ge 2$) forces about every prime dividing $10101$ to the first power.',
    keyIdea:
      'Whenever an integer is formed by repeating a digit block, factor out the block first: $\\overline{xyxyxy} = \\overline{xy} \\cdot 10101$ (Figure 3.2).\n\nSince $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$ is square-free, writing $N = a^b$ with $b \\ge 2$ forces every prime divisor of $10101$ to divide $\\overline{xy}$ as well, giving $10101 \\mid \\overline{xy}$ despite $\\overline{xy} \\le 99$.',
    steps: [
      {
        label: '1. Factor three repeated blocks via base-100 place value',
        whyMove:
          'Pull the repeating two-digit block $\\overline{xy}$ out of $\\overline{xyxyxy}$ in base $100$: separating a fixed constant $10101$ from a tiny bounded factor $\\overline{xy} \\le 99$ sets up a prime-exponent clash.',
        lines: [
          {
            math: '10 \\le \\overline{xy} = 10x + y \\le 99 \\qquad (1 \\le x \\le 9,\\; 0 \\le y \\le 9)',
            reason: 'Because $N$ is a $6$-digit integer, its leading digit satisfies $x \\ge 1$, so $\\overline{xy} \\in [10, 99]$.',
          },
          {
            math: 'N = \\overline{xyxyxy} = \\overline{xy} \\cdot 10^4 + \\overline{xy} \\cdot 10^2 + \\overline{xy} = \\overline{xy} \\cdot 10101',
            reason: 'Factor out $\\overline{xy}$ using base-$100$ place value.',
            highlight: true,
          },
        ],
        math: [
          '10 \\le \\overline{xy} = 10x + y \\le 99 \\quad (1 \\le x \\le 9,\\; 0 \\le y \\le 9)',
          'N = \\overline{xyxyxy} = \\overline{xy} \\cdot (10^4 + 10^2 + 1) = \\overline{xy} \\cdot 10101',
        ],
        note: 'Grouping digits in pairs writes $\\overline{xyxyxy}$ in base $100$ as three identical copies of the two-digit block $\\overline{xy}$, giving the exact factorization $N = \\overline{xy} \\cdot 10101$.',
        tag: 'cmi13-fac',
        chips: [{ text: '$N = \\overline{xy} \\cdot 10101$', tone: 'blue', tag: 'cmi13-fac' }],
      },
      {
        label: '2. Factor 10101 = 3 · 7 · 13 · 37 into distinct primes',
        whyMove: 'Reduce $10101$ via $R_6 = 111111$ to expose its squarefree prime factorization.',
        lines: [
          {
            math: '10101 = \\frac{10^6 - 1}{99} = \\frac{111111}{11} = \\frac{3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37}{11}',
            reason: 'Relate $10101$ to $R_6 = 111111$ from Problem L1.4(a).',
          },
          {
            math: '10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37 \\qquad \\bigl(v_p(10101) = 1 \\text{ for each } p \\in \\{3, 7, 13, 37\\}\\bigr)',
            reason: 'All four prime factors appear to exponent $1$, making $10101$ squarefree.',
            highlight: true,
          },
        ],
        math: [
          '10101 = \\frac{10^6 - 1}{99} = \\frac{R_6}{11} = 3 \\cdot 7 \\cdot 13 \\cdot 37 \\quad (\\text{all exponents equal } 1)',
        ],
        note: 'From $R_6 = 111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ (Problem L1.4(a)), dividing by $11$ leaves four distinct prime factors $3, 7, 13, 37$, each dividing $10101$ to the first power.',
        tag: 'cmi13-sf',
        chips: [{ text: '$10101 = 3\\cdot 7\\cdot 13\\cdot 37$', tone: 'violet', tag: 'cmi13-sf' }],
      },
      {
        label: '3. Compare p-adic valuations on each prime divisor of 10101',
        whyMove:
          'In any $b$-th power $N = a^b$ ($b \\ge 2$), every prime dividing $N$ must occur with exponent at least $2$; since $10101$ supplies only exponent $1$ for each prime, $\\overline{xy}$ must supply a matching copy of every prime.',
        lines: [
          {
            math: 'N = a^b \\; (b \\ge 2),\\; p \\in \\{3, 7, 13, 37\\} \\implies p \\mid a^b \\xrightarrow{\\text{Lem 2.6}} p \\mid a \\implies v_p(N) = b\\, v_p(a) \\ge b \\ge 2',
            reason: 'Every prime dividing $a^b$ divides $a$, raising its valuation in $N$ to at least $b \\ge 2$.',
          },
          {
            math: 'v_p(\\overline{xy}) = v_p(N) - v_p(10101) \\ge 2 - 1 = 1 \\implies p \\mid \\overline{xy} \\quad (\\forall\\, p \\in \\{3, 7, 13, 37\\})',
            reason: 'By additivity of $v_p$ (Thm 2.13), $\\overline{xy}$ must be divisible by all four primes $3, 7, 13, 37$.',
            highlight: true,
          },
        ],
        math: [
          'N = a^b \\; (b \\ge 2), \\quad p \\in \\{3, 7, 13, 37\\} \\implies p \\mid N = a^b \\implies p \\mid a \\implies v_p(N) = b v_p(a) \\ge b \\ge 2',
          'v_p(\\overline{xy}) = v_p(N) - v_p(10101) \\ge 2 - 1 = 1 \\implies p \\mid \\overline{xy}',
        ],
        note: 'If $N = a^b$ with $b \\ge 2$, then each prime $p \\in \\{3, 7, 13, 37\\}$ satisfies $v_p(N) = b v_p(a) \\ge 2$. Since $v_p(10101) = 1$, additivity of $v_p$ gives $v_p(\\overline{xy}) \\ge 1$, so every prime divisor of $10101$ divides $\\overline{xy}$.',
        isKeyManipulation: true,
        tag: 'cmi13-vp',
        chips: [{ text: '$v_p(\\overline{xy}) \\ge 2 - 1 = 1$', tone: 'gold', tag: 'cmi13-vp' }],
      },
      {
        label: '4. Derive a size contradiction against 10 ≤ xy ≤ 99',
        whyMove: 'Combine the four distinct prime divisors of $\\overline{xy}$ into $10101 \\mid \\overline{xy}$ and clash against $\\overline{xy} \\le 99$.',
        lines: [
          {
            math: '3 \\mid \\overline{xy},\\; 7 \\mid \\overline{xy},\\; 13 \\mid \\overline{xy},\\; 37 \\mid \\overline{xy} \\xrightarrow{\\text{Thm 1.8(c)}} 3 \\cdot 7 \\cdot 13 \\cdot 37 = 10101 \\mid \\overline{xy}',
            reason: 'Distinct primes are pairwise coprime, so Theorem 1.8(c) forces their product $10101$ to divide $\\overline{xy}$.',
          },
          {
            math: '10 \\le \\overline{xy} \\le 99 < 10101 \\quad (\\text{contradicts Thm 1.5(f)}) \\implies N \\neq a^b',
            reason: 'By Theorem 1.5(f), no positive integer $\\le 99$ can be divisible by $10101$, proving $N$ is never a perfect power.',
            highlight: true,
          },
        ],
        math: [
          '3, 7, 13, 37 \\text{ distinct primes dividing } \\overline{xy} \\implies 3 \\cdot 7 \\cdot 13 \\cdot 37 = 10101 \\mid \\overline{xy}',
          '10 \\le \\overline{xy} \\le 99 < 10101 \\quad (\\text{contradicts Theorem 1.5(f)})',
        ],
        note: 'Since $3, 7, 13,$ and $37$ are pairwise coprime, their product $10101$ must divide $\\overline{xy}$. This contradicts $10 \\le \\overline{xy} \\le 99 < 10101$, proving that $N = \\overline{xyxyxy}$ cannot be a perfect power.',
        tag: 'cmi13-con',
        chips: [{ text: '$10101 \\mid \\overline{xy} \\le 99$ (Impossible)', tone: 'green', tag: 'cmi13-con' }],
      },
    ],
    takeaway:
      'Whenever a repeating-block integer factors as $N = K \\cdot M$ with $K$ squarefree and $K > M > 0$, $N$ cannot be a $b$-th power for any $b \\ge 2$, because every prime dividing $K$ would have to divide $M$ as well.',
    pitfall:
      'Testing a single prime factor like $37 \\mid \\overline{xy}$ still leaves $\\overline{xy} \\in \\{37, 74\\}$ to check; combining all four prime factors of squarefree $10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$ forces $10101 \\mid \\overline{xy} \\le 99$ in one line.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '3/thm-3.12' },
    ],
  },
  {
    id: 'l2.17',
    chapter: 3,
    badge: 'L2.17',
    title: 'Zero-Free Multiples of n',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104, Intro #52',
    priority: 'essential',
    page: 132,
    statement:
      'Determine all positive integers $n$ such that $n$ has a positive multiple whose decimal digits are all nonzero.',
    hint:
      'Rule out multiples of $10$ first, then factor $n = p^k m$ with $p \\in \\{2, 5\\}$ and $\\gcd(m, 10) = 1$. Build a zero-free multiple of $p^k$ on the right as in WE 3.20, then repeat a padded block $m$ times to gain divisibility by $m$.',
    keyIdea:
      'Clearly $10 \\nmid n$ is necessary because every multiple of $10$ ends in $0$. For sufficiency, split $n$ into coprime parts $n = p^k m$ with $p \\in \\{2, 5\\}$ and $\\gcd(m, 10) = 1$.\n\nHandle $p^k$ locally on the last $k$ digits by prefix induction (Worked Example 3.20), then pad on the left to a multiple of $\\operatorname{ord}_m(10)$ and concatenate $m$ copies so the result is divisible by $m$.',
    steps: [
      {
        label: '1. Necessity and coprime splitting n = pᵏ m',
        whyMove:
          'First rule out the obvious obstruction $10 \\mid n$; for every remaining $n$, at most one of $2$ or $5$ divides $n$, splitting $n$ into a local trailing-digit part $p^k$ and a base-$10$-coprime part $m$.',
        lines: [
          {
            math: '10 \\mid n \\implies 10 \\mid N \\text{ for every multiple } N \\implies \\text{units digit of } N \\text{ is } 0 \\; (\\text{impossible})',
            reason: 'Any positive multiple of a multiple of $10$ must end in $0$, proving $10 \\nmid n$ is necessary.',
          },
          {
            math: '10 \\nmid n \\implies n = p^k m \\qquad (p \\in \\{2, 5\\},\\; k \\in \\mathbb{Z}_{\\ge 0},\\; \\gcd(m, 10) = 1)',
            reason: 'Because $2$ and $5$ cannot both divide $n$, factor out the full $2$- or $5$-power $p^k$ leaving $\\gcd(m, 10) = 1$.',
            highlight: true,
          },
        ],
        math: [
          '10 \\mid n \\implies \\text{every positive multiple ends in } 0 \\; (\\text{impossible})',
          '10 \\nmid n \\implies n = p^k m \\quad (p \\in \\{2, 5\\},\\; k \\in \\mathbb{Z}_{\\ge 0},\\; \\gcd(m, 10) = 1)',
        ],
        note: 'Any positive multiple of $10$ ends in $0$, so $10 \\nmid n$ is necessary. When $10 \\nmid n$, at most one of $2$ and $5$ divides $n$, allowing us to write $n = p^k m$ with $p \\in \\{2, 5\\}$, $k \\ge 0$, and $\\gcd(m, 10) = 1$.',
        tag: 'zf-nec',
        chips: [{ text: 'Answer: $10 \\nmid n$', tone: 'blue', tag: 'zf-nec' }],
      },
      {
        label: '2. Stage 1: build a k-digit zero-free multiple N₀ of pᵏ',
        whyMove:
          'Satisfy divisibility by $p^k$ on the rightmost $k$ digits via prefix induction (Worked Example 3.20): whatever zero-free digits we later prepend on the left will automatically preserve $p^k \\mid N$.',
        lines: [
          {
            math: 'k = 0:\\; N_0 = 0 \\text{ (empty block)}; \\qquad p = 5,\\; k \\ge 1:\\; \\text{WE 3.20 gives } k\\text{-digit odd-digit } N_0 \\text{ with } 5^k \\mid N_0',
            reason: 'At $k = 0$, $p^0 = 1$ divides $1$ (an odd digit) and imposes no trailing-digit condition, so $N_0 = 0$ serves as an empty $0$-digit suffix; for $p = 5$ and $k \\ge 1$, WE 3.20 applies directly (all odd digits are nonzero).',
          },
          {
            math: 'p = 2:\\; 2 \\text{ (base } k = 1\\text{)}, \\qquad 1 \\cdot 10^k + N_0 = 2^k(5^k + N_0/2^k),\\; 2 \\cdot 10^k + N_0 = 2^k(2\\cdot 5^k + N_0/2^k)',
            reason: 'Inducting on $k$: since $5^k$ is odd, exactly one of the two bracketed integers is even, lifting $2^k \\mid N_0$ to a $(k + 1)$-digit zero-free multiple of $2^{k+1}$.',
            highlight: true,
          },
        ],
        math: [
          'p = 5,\\; k \\ge 1:\\; \\text{WE 3.20 gives } k\\text{-digit odd-digit } N_0 \\text{ with } 5^k \\mid N_0',
          'p = 2:\\; \\text{prepending } 1 \\text{ or } 2 \\text{ to } N_0 \\text{ yields } 2^k(5^k + N_0/2^k) \\text{ or } 2^k(2\\cdot 5^k + N_0/2^k)',
        ],
        note: 'Take $N_0 = 0$ (empty block) if $k = 0$. For $p = 5$, Worked Example 3.20 supplies a $k$-digit odd-digit multiple $N_0$ of $5^k$; for $p = 2$, inducting from $2$ by prepending $1$ or $2$ shifts the quotient by the odd integer $5^k$, so one choice makes the bracket even and lifts divisibility from $2^k$ to $2^{k+1}$.',
        tag: 'zf-pk',
        chips: [{ text: 'Prefix-induct $p^k \\mid N_0$', tone: 'violet', tag: 'zf-pk' }],
      },
      {
        label: '3. Stage 2: pad to a period multiple s and repeat m times',
        whyMove:
          'To gain divisibility by $m$ without disturbing $p^k$ or inserting zeros, left-pad $N_0$ with $1$s until its length $s$ is a multiple of $\\operatorname{ord}_m(10)$, then concatenate $m$ copies so every copy shifts by $10^s \\equiv 1 \\pmod{m}$.',
        lines: [
          {
            math: 'm = 1:\\; N = N_0 \\; (k \\ge 1) \\text{ or } N = 1 \\; (n = 1); \\qquad m \\ge 2:\\; s := (k + 1)\\operatorname{ord}_m(10) > k',
            reason: 'Handle $m = 1$ directly; for $m \\ge 2$, $\\gcd(m, 10) = 1$ guarantees $\\operatorname{ord}_m(10)$ exists (Thm 3.5(c)), giving $10^s \\equiv 1 \\pmod{m}$.',
          },
          {
            math: 'N_1 := \\underbrace{11\\dots 1}_{s - k} \\cdot 10^k + N_0 \\qquad (\\text{zero-free, exact length } s,\\; p^k \\mid N_1)',
            reason: 'Prepending $s - k \\ge 1$ ones keeps all digits nonzero and preserves $p^k \\mid N_1$ since $p^k \\mid 10^k$.',
          },
          {
            math: 'N := \\underbrace{\\overline{N_1 N_1 \\dots N_1}}_{m \\text{ copies}} = N_1\\bigl(1 + 10^s + 10^{2s} + \\dots + 10^{(m-1)s}\\bigr)',
            reason: 'Concatenating $m$ copies of the $s$-digit block $N_1$ uses only nonzero digits.',
            highlight: true,
          },
        ],
        math: [
          's := (k + 1)\\operatorname{ord}_m(10) > k \\implies 10^s \\equiv 1 \\pmod m',
          'N_1 := \\underbrace{11\\dots 1}_{s - k} \\cdot 10^k + N_0 \\implies p^k \\mid N_1 \\; (\\text{zero-free, } s \\text{ digits})',
          'N := \\underbrace{\\overline{N_1 N_1 \\dots N_1}}_{m \\text{ copies}} = N_1\\bigl(1 + 10^s + \\dots + 10^{(m-1)s}\\bigr)',
        ],
        note: 'If $m = 1$, take $N = N_0$ (or $N = 1$ when $n = 1$). For $m \\ge 2$, padding $N_0$ on the left with $s - k$ ones preserves $p^k \\mid N_1$ (since $p^k \\mid 10^k$) while adjusting the block length to $s = (k + 1)\\operatorname{ord}_m(10)$.',
        isKeyManipulation: true,
        tag: 'zf-pad',
        chips: [{ text: '$N = N_1(1 + 10^s + \\dots + 10^{(m-1)s})$', tone: 'gold', tag: 'zf-pad' }],
      },
      {
        label: '4. Verify both pᵏ ∣ N and m ∣ N',
        whyMove: 'Confirm that every digit of $N$ is nonzero and combine $p^k \\mid N$ with $m \\mid N$ via coprimality.',
        lines: [
          {
            math: 'p^k \\mid N_1 \\text{ and } N_1 \\mid N \\implies p^k \\mid N',
            reason: 'The common block factor $N_1$ carries $p^k$ into $N$.',
          },
          {
            math: '10^s \\equiv 1 \\pmod{m} \\implies 1 + 10^s + \\dots + 10^{(m-1)s} \\equiv \\underbrace{1 + \\dots + 1}_{m \\text{ terms}} = m \\equiv 0 \\pmod{m} \\implies m \\mid N',
            reason: 'Every shifted block contributes $1 \\pmod{m}$, so the $m$-term sum is divisible by $m$.',
          },
          {
            math: '\\gcd(p^k, m) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} n = p^k m \\mid N \\quad (\\text{all digits of } N \\text{ nonzero})',
            reason: 'Because $N$ concatenates $m$ copies of the zero-free block $N_1$, all digits of $N$ are nonzero, and Theorem 1.8(c) combines $p^k \\mid N$ and $m \\mid N$ into $n \\mid N$.',
            highlight: true,
          },
        ],
        math: [
          'p^k \\mid N_1 \\implies p^k \\mid N',
          '10^s \\equiv 1 \\pmod m \\implies 1 + 10^s + \\dots + 10^{(m-1)s} \\equiv m \\equiv 0 \\pmod m \\implies m \\mid N',
          '\\gcd(p^k, m) = 1 \\implies n = p^k m \\mid N',
        ],
        note: 'Because $N_1$ is zero-free, every digit of $N$ is nonzero. We have $p^k \\mid N_1 \\mid N$ and $m \\mid (1 + 10^s + \\dots + 10^{(m-1)s}) \\mid N$; since $\\gcd(p^k, m) = 1$, Theorem 1.8(c) combines them into $n = p^k m \\mid N$.',
        tag: 'zf-fin',
        chips: [{ text: '$n = p^k m \\mid N$', tone: 'green', tag: 'zf-fin' }],
      },
    ],
    takeaway:
      'To construct decimal multiples with restricted digits, split $n = p^k m$ ($p \\in \\{2, 5\\}$, $\\gcd(m, 10) = 1$): handle $p^k$ on the last $k$ digits by prefix induction, then pad to a multiple of $\\operatorname{ord}_m(10)$ and concatenate $m$ copies.',
    pitfall:
      'Do not confuse $10 \\nmid n$ with $\\gcd(n, 10) = 1$: integers divisible by $2$ alone (such as $12$, with $12 \\cdot 11 = 132$) or by $5$ alone (such as $15$, with $15 \\cdot 9 = 135$) do admit zero-free multiples, which is why Stage 1 handles $p^k$ before Stage 2 handles $m$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '3/thm-3.5' },
      { kind: 'requires', target: '3/we-3.20' },
    ],
  },
  {
    id: 'l3.1',
    chapter: 3,
    badge: 'L3.1',
    title: 'Bounding S(x)/S(2x) vs. Unboundedness of S(x)/S(3x)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104, Adv #2 / MOSP 1998',
    priority: 'essential',
    page: 133,
    statement:
      'Let $S(x)$ denote the sum of the decimal digits of a positive integer $x$. (a) Prove that $\\frac{S(x)}{S(2x)} \\le 5$ for all $x \\in \\mathbb{Z}_{>0}$. Can this bound be improved? (b) Prove that $\\frac{S(x)}{S(3x)}$ is unbounded above.',
    hint:
      'For (a), link $2x$ back to $x$ through $10x = 5(2x)$ and use subadditivity of digit sums (Theorem 3.9). For (b), search for a family of integers $x_m$ whose digit sum grows with $m$ while $3x_m$ collapses through carries.',
    keyIdea:
      'Ask what distinguishes multiplying by $2$ from multiplying by $3$ in base $10$. Because $2 \\mid 10$, we can pass from $2x$ back to $x$ via $10x = 5 \\cdot (2x)$ without altering the digit sum, so subadditivity gives $S(x) = S(5 \\cdot 2x) \\le 5 S(2x)$.\n\nBy contrast, $\\gcd(3, 10) = 1$ allows a long carry chain in $3x_m = 10^m + 2$ to collapse $S(x_m) = 3m + 1$ down to $3$.',
    steps: [
      {
        label: '1. Part (a): relate S(x) to S(2x) via S(x) = S(10x)',
        whyMove:
          'We need an upper bound on $S(x)$ in terms of $S(2x)$, not the reverse; use the base-$10$ invariance $S(x) = S(10x) = S(5 \\cdot 2x)$ so submultiplicativity (Theorem 3.9(c)) pulls out a factor of $5$.',
        lines: [
          {
            math: 'S(x) = S(10x) = S(5 \\cdot 2x) \\le 5\\, S(2x)',
            reason: 'Multiplying by $10$ appends a $0$ without changing $S$, and Theorem 3.9(c) gives $S(5y) \\le 5 S(y)$.',
          },
          {
            math: 'S(2x) > 0 \\implies \\frac{S(x)}{S(2x)} \\le 5 \\qquad (\\forall\\, x \\in \\mathbb{Z}_{>0})',
            reason: 'Divide by $S(2x) \\ge 1$ to establish the universal upper bound $5$.',
            highlight: true,
          },
        ],
        math: [
          'S(x) = S(10x) = S(5 \\cdot 2x) \\le 5 \\, S(2x) \\implies \\frac{S(x)}{S(2x)} \\le 5',
        ],
        note: 'Appending a trailing zero leaves the digit sum unchanged, so $S(x) = S(10x) = S(5 \\cdot 2x)$. Applying subadditivity of $S$ (Theorem 3.9(c)) gives $S(5 \\cdot 2x) \\le 5 S(2x)$, proving $S(x)/S(2x) \\le 5$ for every $x \\in \\mathbb{Z}_{>0}$.',
        isKeyManipulation: true,
        tag: 'ds23-a',
        chips: [{ text: '$S(x) = S(5 \\cdot 2x) \\le 5 S(2x)$', tone: 'gold', tag: 'ds23-a' }],
      },
      {
        label: '2. Part (a): verify sharpness at x = 5',
        whyMove: 'Exhibit a concrete positive integer attaining $S(x)/S(2x) = 5$ to prove the bound cannot be lowered.',
        lines: [
          {
            math: 'x = 5 \\implies S(5) = 5,\\; S(2 \\cdot 5) = S(10) = 1 \\implies \\frac{S(5)}{S(10)} = 5',
            reason: 'Equality is attained at $x = 5$, proving the bound $5$ cannot be improved.',
            highlight: true,
          },
        ],
        math: [
          'x = 5 \\implies \\frac{S(5)}{S(10)} = \\frac{5}{1} = 5',
        ],
        note: 'To show the bound $5$ cannot be lowered, check $x = 5$: we obtain $S(5) = 5$ and $S(10) = 1$, attaining $S(5)/S(10) = 5$ with equality.',
        tag: 'ds23-sh',
        chips: [{ text: 'Sharp at $x = 5$', tone: 'blue', tag: 'ds23-sh' }],
      },
      {
        label: '3. Part (b): construct the family 3xₘ = 10ᵐ + 2',
        whyMove:
          'To blow up $S(x)/S(3x)$, choose $3x_m$ to be an almost-all-zero multiple of $3$ like $10^m + 2$: dividing by $3$ fills all $m$ digits with $3$s and a $4$, making $S(x_m)$ grow linearly while $S(3x_m)$ stays fixed at $3$.',
        lines: [
          {
            math: 'S(10^m + 2) = 1 + 2 = 3 \\xrightarrow{\\text{Thm 3.8(a)}} 3 \\mid (10^m + 2) \\quad (\\forall\\, m \\ge 1)',
            reason: 'By Theorem 3.8(a), $x_m := (10^m + 2)/3$ is a positive integer for every $m \\ge 1$, with $S(3 x_m) = 3$.',
          },
          {
            math: 'x_m = \\frac{10^m - 1}{3} + 1 = \\underbrace{33\\dots 3}_{m - 1 \\text{ threes}}4 \\implies S(x_m) = 3(m - 1) + 4 = 3m + 1',
            reason: 'Since $(10^m - 1)/3 = 3 R_m = \\overline{33\\dots 3}$, adding $1$ changes only the units digit to $4$.',
          },
          {
            math: '\\frac{S(x_m)}{S(3 x_m)} = \\frac{3m + 1}{3} > m \\xrightarrow{m \\to \\infty} \\infty',
            reason: 'For any bound $M$, picking $m \\ge M$ exceeds $M$, proving $S(x)/S(3x)$ is unbounded above.',
            highlight: true,
          },
        ],
        math: [
          'x_m := \\frac{10^m + 2}{3} = \\underbrace{33\\dots 3}_{m - 1 \\text{ threes}}4, \\qquad 3 x_m = 10^m + 2 = 1\\underbrace{00\\dots 0}_{m - 1}2',
          'S(x_m) = 3(m - 1) + 4 = 3m + 1, \\quad S(3 x_m) = 1 + 2 = 3 \\implies \\frac{S(x_m)}{S(3 x_m)} = \\frac{3m + 1}{3} > m \\to \\infty',
        ],
        note: 'Since $10^m + 2$ has digit sum $3$, it is divisible by $3$, giving $x_m = \\overline{33\\dots 34}$ with $S(x_m) = 3m + 1$ while $S(3x_m) = 3$. Hence $S(x_m)/S(3x_m) = (3m + 1)/3 \\to \\infty$ as $m \\to \\infty$.',
        isKeyManipulation: true,
        tag: 'ds23-b',
        chips: [{ text: '$S(x_m)/S(3x_m) = (3m+1)/3 \\to \\infty$', tone: 'green', tag: 'ds23-b' }],
      },
    ],
    takeaway:
      'In base $10$, $S(x)/S(kx)$ is bounded precisely when every prime factor of $k$ divides $10$ (so $kx$ divides $10^r x$); otherwise a sparse multiple of $k$ such as $10^m + 2 = 3x_m$ collapses arbitrarily large digit sums through carries.',
    pitfall:
      'Do not confuse $S(2x) \\le 2 S(x)$ with the reversed ratio $S(x)/S(2x) \\le 5$: bounding $S(x)$ above in terms of $S(2x)$ relies on $10x = 5(2x)$ keeping $S(10x) = S(x)$, which is why the trick works for $k = 2$ and $5$ but fails for $k = 3$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.9' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 3,
    badge: 'L3.2',
    title: 'Pairwise Coprime Repunit Subsequence',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104, Adv #17 / MOSP 1997',
    priority: 'essential',
    page: 133,
    statement:
      'Prove that the repunit sequence $1, 11, 111, \\dots$ contains an infinite subsequence of pairwise relatively prime numbers.',
    hint:
      'Recall Lemma 3.11(b): $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$. Which infinite set of positive integers has every pair coprime so that $\\gcd(m, n) = 1$ forces $\\gcd(R_m, R_n) = R_1 = 1$?',
    keyIdea:
      'Whenever a problem asks for pairwise coprime terms in a sequence with a known GCD formula, check how the GCD depends on the indices.\n\nHere Lemma 3.11(b) gives $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ with $R_1 = 1$. Choosing pairwise coprime indices, most directly the primes $p_1 < p_2 < \\dots$ from Theorem 2.9, resolves the problem at once.',
    steps: [
      {
        label: '1. Recall the repunit GCD identity from Lemma 3.11',
        whyMove:
          'Reduce pairwise coprimality of repunits $R_m, R_n$ to pairwise coprimality of their indices $m, n$ by invoking the strong-divisibility law of Lemma 3.11(b).',
        lines: [
          {
            math: '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\forall\\, m, n \\in \\mathbb{Z}_{>0})',
            reason: 'Apply Lemma 3.11(b) in base $10$ ($R_n = (10^n - 1)/9$).',
          },
          {
            math: '\\gcd(m, n) = 1 \\implies \\gcd(R_m, R_n) = R_1 = 1',
            reason: 'Hence any infinite set of pairwise coprime indices produces pairwise coprime repunits.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\quad (\\forall\\, m, n \\in \\mathbb{Z}_{>0}), \\qquad R_1 = 1',
        ],
        note: 'By Lemma 3.11(b), the greatest common divisor of two decimal repunits is determined directly by their indices: $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$. In particular, two repunits $R_m$ and $R_n$ are relatively prime whenever $\\gcd(m, n) = 1$, since $R_1 = 1$.',
        tag: 'pc-law',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$', tone: 'blue', tag: 'pc-law' }],
      },
      {
        label: '2. Select the infinite prime-indexed subsequence',
        whyMove: 'Index repunits by the infinite sequence of primes (Theorem 2.9) so every pair of indices is coprime.',
        lines: [
          {
            math: 'p_1 < p_2 < p_3 < \\dots \\quad (\\text{all primes, infinite by Thm 2.9})',
            reason: 'Euclid\'s Theorem (Theorem 2.9) supplies an infinite strictly increasing sequence of prime indices.',
          },
          {
            math: '(R_{p_n})_{n \\ge 1} = (R_2, R_3, R_5, R_7, \\dots) = (11, 111, 11111, 1111111, \\dots)',
            reason: 'Because $n \\mapsto R_n = (10^n - 1)/9$ is strictly increasing, $(R_{p_n})$ is an infinite subsequence of distinct repunits.',
            highlight: true,
          },
        ],
        math: [
          'p_1 < p_2 < p_3 < \\dots \\text{ (all primes, infinite by Theorem 2.9)}',
          '(R_{p_n})_{n \\ge 1} = (R_2, R_3, R_5, R_7, \\dots) = (11, 111, 11111, 1111111, \\dots)',
        ],
        note: 'By Euclid\'s Theorem (Theorem 2.9), there are infinitely many primes $p_1 < p_2 < \\dots$. Because $n \\mapsto R_n = (10^n - 1)/9$ is strictly increasing on $\\mathbb{Z}_{>0}$, the terms $(R_{p_n})_{n \\ge 1}$ form an infinite subsequence of distinct repunits.',
        tag: 'pc-sub',
        chips: [{ text: 'Subsequence $(R_{p_n})_{n \\ge 1}$', tone: 'gold', tag: 'pc-sub' }],
      },
      {
        label: '3. Verify pairwise coprimality for every pair m < n',
        whyMove:
          'Check every pair $(m, n)$ with $m < n$ directly through Lemma 3.11(b), without ever needing the individual terms $R_{p_n}$ themselves to be prime.',
        lines: [
          {
            math: 'm < n \\implies p_m \\neq p_n \\text{ distinct primes} \\implies \\gcd(p_m, p_n) = 1',
            reason: 'Two distinct primes share no common divisor greater than $1$.',
          },
          {
            math: '\\gcd(R_{p_m}, R_{p_n}) = R_{\\gcd(p_m, p_n)} = R_1 = 1 \\qquad (\\forall\\, 1 \\le m < n)',
            reason: 'Substitute into Step 1 to confirm $(R_{p_n})_{n \\ge 1}$ is pairwise relatively prime.',
            highlight: true,
          },
        ],
        math: [
          'm < n \\implies \\gcd(p_m, p_n) = 1 \\implies \\gcd(R_{p_m}, R_{p_n}) = R_{\\gcd(p_m, p_n)} = R_1 = 1',
        ],
        note: 'For any $m < n$, distinct primes satisfy $\\gcd(p_m, p_n) = 1$. Substituting into Step 1 yields $\\gcd(R_{p_m}, R_{p_n}) = R_1 = 1$, proving that all terms of $(R_{p_n})_{n \\ge 1}$ are pairwise relatively prime.',
        isKeyManipulation: true,
        tag: 'pc-gcd',
        chips: [{ text: '$\\gcd(R_{p_m}, R_{p_n}) = R_1 = 1$', tone: 'green', tag: 'pc-gcd' }],
      },
    ],
    takeaway:
      'Whenever a sequence obeys $\\gcd(a_m, a_n) = a_{\\gcd(m, n)}$ with $a_1 = 1$ (repunits, Mersenne numbers, or Fibonacci numbers), indexing by primes $p_1 < p_2 < \\dots$ produces an infinite pairwise coprime subsequence (compare with the prime-free Sylvester recurrence in Chapter 1 L3.2).',
    pitfall:
      'Claiming that prime-indexed repunits $R_{p_k}$ are prime numbers is false ($R_3 = 111 = 3 \\cdot 37$ and $R_5 = 11111 = 41 \\cdot 271$ are both composite). The argument needs only $\\gcd(p_i, p_j) = 1$, which makes $R_{p_i}$ and $R_{p_j}$ coprime regardless of compositeness.',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '3/lem-3.11' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 3,
    badge: 'L3.3',
    title: 'Consecutive Integers Avoiding 11 | S(n) (39 vs. Minimal 38 Block)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104, Adv #20 / Romania 1999',
    priority: 'essential',
    page: 134,
    bookFigure: 'Fig 3.6 · Minimal 38-Integer Gap [999981, 1000018] Avoiding 11 | S(n)',
    statement:
      '(a) Prove that among any $39$ consecutive positive integers, at least one has decimal digit sum divisible by $11$. (b) Find the smallest block of $38$ consecutive positive integers none of which has digit sum divisible by $11$.',
    hint:
      'Look at any full decade $[10A, 10A + 9]$: its digit sums cover $10$ consecutive integers, so when can it dodge every multiple of $11$? Track how $S(A + 1) - S(A)$ depends on trailing nines of $A$ across three consecutive decades.',
    keyIdea:
      'Inside any full decade $D_A = [10A, 10A + 9]$, the digit sums are $10$ consecutive integers $S(A), \\dots, S(A) + 9$, so $D_A$ avoids multiples of $11$ if and only if $S(A) \\equiv 1 \\pmod{11}$.\n\nAny $39$ consecutive integers contain three consecutive decades $D_A, D_{A+1}, D_{A+2}$. Via $S(A + 1) = S(A) - 9t + 1$, forcing $S(A + 1) \\equiv S(A) \\pmod{11}$ requires $A$ to end in $t \\ge 5$ nines, so $A + 1$ ends in $0$ and breaks $S(A + 2) \\equiv 1 \\pmod{11}$.',
    steps: [
      {
        label: '1. Full-decade criterion and three decades in any 39-block',
        whyMove:
          'Group integers into full decades $[10A, 10A + 9]$ where $S(n)$ steps cleanly by $+1$ ten times in a row: dodging $0 \\pmod{11}$ across ten consecutive integers pins $S(A) \\equiv 1 \\pmod{11}$ uniquely.',
        lines: [
          {
            math: 'n \\in [10A, 10A + 9] \\implies S(n) \\in \\{S(A), S(A) + 1, \\dots, S(A) + 9\\}',
            reason: 'Within one decade, only the units digit changes from $0$ to $9$, with zero carries.',
          },
          {
            math: '[10A, 10A + 9] \\text{ avoids } 11 \\mid S(n) \\iff S(A) \\equiv 1 \\pmod{11}',
            reason: 'Ten consecutive residues modulo $11$ omit $0 \\pmod{11}$ if and only if they run from $1$ to $10 \\pmod{11}$.',
          },
          {
            math: 'I = [x, x + 38] \\implies \\exists\\, 10A \\in [x, x + 9] \\implies 10A + 29 \\le x + 38 \\implies [10A, 10A + 29] \\subset I',
            reason: 'Any $39$ consecutive integers contain three full consecutive decades, forcing $S(A) \\equiv S(A+1) \\equiv S(A+2) \\equiv 1 \\pmod{11}$.',
            highlight: true,
          },
        ],
        math: [
          '[10A, 10A + 9] \\text{ has digit sums } S(A), S(A)+1, \\dots, S(A)+9',
          '[10A, 10A + 9] \\text{ avoids } 11 \\mid S(n) \\iff S(A) \\equiv 1 \\pmod{11}',
          'I = [x, x + 38] \\implies \\exists\\, 10A \\in [x, x + 9] \\implies [10A, 10A + 29] \\subset I',
        ],
        note: 'Ten consecutive integers omit a multiple of $11$ if and only if they start at $1 \\pmod{11}$, so the decade $[10A, 10A + 9]$ avoids $11 \\mid S(n)$ if and only if $S(A) \\equiv 1 \\pmod{11}$.\n\nSince $I = [x, x + 38]$ encloses three full decades starting at $10A, 10(A + 1), 10(A + 2)$, avoiding multiples of $11$ forces $S(A) \\equiv S(A + 1) \\equiv S(A + 2) \\equiv 1 \\pmod{11}$.',
        isKeyManipulation: true,
        tag: 'c39-dec',
        chips: [{ text: '$[10A, 10A+9] \\text{ safe} \\iff S(A) \\equiv 1 \\pmod{11}$', tone: 'gold', tag: 'c39-dec' }],
      },
      {
        label: '2. Carry-drop equation forces t ≥ 5 trailing nines and breaks A + 2',
        whyMove:
          'Apply the carry identity (Theorem 3.9(b)) to $A + 1$: keeping $S(A + 1) \\equiv S(A) \\pmod{11}$ demands $t \\ge 5$ trailing nines in $A$, which guarantees $A + 1$ ends in $0$ and cannot carry again at $A + 2$.',
        lines: [
          {
            math: 'S(A + 1) = S(A) + 1 - 9t \\equiv S(A) \\pmod{11} \\implies 9t \\equiv 1 \\pmod{11}',
            reason: 'Here $t \\ge 0$ is the number of trailing nines of $A$, i.e., the carry count in $A + 1$ (Thm 3.9(b)).',
          },
          {
            math: '9 \\cdot 5 = 45 \\equiv 1 \\pmod{11} \\implies t \\equiv 5 \\pmod{11} \\implies t \\ge 5',
            reason: 'Invert $9$ modulo $11$ to show $A$ must end in at least $5$ nines.',
          },
          {
            math: 'A + 1 \\text{ ends in } t \\ge 5 \\text{ zeros (0 trailing nines)} \\implies S(A + 2) = S(A + 1) + 1 \\equiv 2 \\not\\equiv 1 \\pmod{11}',
            reason: 'With zero carries on $A + 1 \\to A + 2$, the third decade $[10(A+2), 10(A+2)+9] \\subset I$ must contain a multiple of $11$, proving part (a).',
            highlight: true,
          },
        ],
        math: [
          'S(A + 1) = S(A) - 9t + 1 \\equiv S(A) \\pmod{11} \\implies 9t \\equiv 1 \\pmod{11} \\implies t \\equiv 5 \\pmod{11} \\implies t \\ge 5',
          'A + 1 \\text{ ends in } t \\ge 5 \\text{ zeros (0 trailing nines)} \\implies S(A + 2) = S(A + 1) + 1 \\equiv 2 \\not\\equiv 1 \\pmod{11}',
        ],
        note: 'Let $t$ be the number of trailing nines of $A$, which equals the carry count when adding $1$ to $A$ in Theorem 3.9(b). From $9t \\equiv 1 \\pmod{11}$ we obtain $t \\equiv 5 \\pmod{11}$, hence $t \\ge 5$; then $A + 1$ ends in $0$, giving $S(A + 2) \\equiv 2 \\pmod{11}$, so the third decade in $I$ contains a multiple of $11$.',
        isKeyManipulation: true,
        tag: 'c39-9t',
        chips: [{ text: '$9t \\equiv 1 \\pmod{11} \\Rightarrow t \\ge 5$', tone: 'violet', tag: 'c39-9t' }],
      },
      {
        label: '3. Part (b): force alignment of a 38-block [10A − 9, 10A + 28]',
        whyMove:
          'To minimize a valid $38$-block $[x, x + 37]$, check $x \\bmod 10$ first: every residue except $1 \\pmod{10}$ still traps three full decades inside $[x, x + 37]$, forcing $x = 10A - 9$ and $A \\ge 99999$.',
        lines: [
          {
            math: 'x \\equiv 0 \\pmod{10} \\implies [x, x + 29] \\subset [x, x + 37]',
            reason: 'Starting at a multiple of $10$ encloses three full consecutive decades immediately, which fails by part (a).',
          },
          {
            math: 'x \\equiv 2, \\dots, 9 \\pmod{10} \\implies \\exists\\, 10A \\in [x + 1, x + 8] \\implies [10A, 10A + 29] \\subset [x, x + 37]',
            reason: 'Any units digit from $2$ through $9$ still leaves enough room for three full consecutive decades, failing by part (a).',
          },
          {
            math: 'x \\equiv 1 \\pmod{10} \\implies x = 10A - 9,\\; [10A, 10A + 19] \\subset [x, x + 37] \\implies t \\ge 5 \\implies A \\ge 99999',
            reason: 'Only $x \\equiv 1 \\pmod{10}$ avoids three full decades; Step 2 on the two enclosed decades forces $A$ to end in $\\ge 5$ nines, so $A \\ge 99999$.',
            highlight: true,
          },
        ],
        math: [
          'x \\not\\equiv 1 \\pmod{10} \\implies \\exists\\, 10A \\in [x, x + 8] \\implies [10A, 10A + 29] \\subset [x, x + 37]',
          'x = 10A - 9 \\implies [10A, 10A + 19] \\subset [10A - 9, 10A + 28] \\implies t \\ge 5 \\implies A \\ge 99999',
        ],
        note: 'Whenever $x \\not\\equiv 1 \\pmod{10}$, the $38$-block $[x, x + 37]$ still encloses three full consecutive decades, which fails by part (a). Hence $x = 10A - 9$, the block encloses two full decades starting at $10A$ and $10(A + 1)$, and $t \\ge 5$ forces $A \\ge 99999$.',
        tag: 'c39-align',
        chips: [{ text: '$x \\equiv 1 \\pmod{10} \\Rightarrow A \\ge 99999$', tone: 'blue', tag: 'c39-align' }],
      },
      {
        label: '4. Verify that A = 99999 yields the minimal block [999981, 1000018]',
        lines: [
          {
            math: 'A = 99999 \\implies S(A) = 45 \\equiv 1 \\pmod{11}, \\qquad x = 10A - 9 = 999981, \\quad x + 37 = 1000018',
            reason: 'Check that the lower bound $A = 99999$ already satisfies $S(A) \\equiv 1 \\pmod{11}$.',
          },
          {
            math: '[999981, 999989]: S \\in [45, 53], \\quad [999990, 999999]: S \\in [45, 54], \\quad [1000000, 1000009]: S \\in [1, 10], \\quad [1000010, 1000018]: S \\in [2, 10]',
            reason: 'None of the four sub-intervals ($9 + 10 + 10 + 9 = 38$ integers) contains a multiple of $11$.',
          },
          {
            math: 'S(999980) = 44,\\; S(1000019) = 11 \\implies \\text{minimal } 38\\text{-block is } [999981,\\; 1000018]',
            reason: 'Both flanking endpoints hit multiples of $11$, confirming exactness and minimality.',
            highlight: true,
          },
        ],
        math: [
          'A = 99999 \\implies S(99999) = 45 \\equiv 1 \\pmod{11}, \\qquad x = 10(99999) - 9 = 999981',
          '[999981, 999989]: S \\in [45, 53], \\quad [999990, 999999]: S \\in [45, 54], \\quad [1000000, 1000009]: S \\in [1, 10], \\quad [1000010, 1000018]: S \\in [2, 10]',
        ],
        note: 'At $A = 99999$, all four sub-intervals ($9 + 10 + 10 + 9 = 38$ integers) avoid multiples of $11$, flanked by $S(999980) = 44$ and $S(1000019) = 11$. Hence $\\{999981, 999982, \\dots, 1000018\\}$ is the smallest valid $38$-integer block.',
        tag: 'c39-min',
        chips: [{ text: '$[999981,\\; 1000018]$', tone: 'green', tag: 'c39-min' }],
      },
    ],
    takeaway:
      'Incrementing an integer ending in $t$ nines satisfies $S(A + 1) = S(A) - 9t + 1$; since $A + 1$ then ends in $0$, a large carry reset can occur between two adjacent decades but never twice in a row.',
    pitfall:
      'Finding $t = 5$ and $A = 99999$ from $9t \\equiv 1 \\pmod{11}$ is not enough on its own for part (b): you must also show $x \\not\\equiv 1 \\pmod{10}$ forces three full decades and verify that both partial-decade wings $[999981, 999989]$ and $[1000010, 1000018]$ avoid multiples of $11$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.9' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 3,
    badge: 'L3.4',
    title: 'Balanced Ternary Weighing of 27 Powers of 3',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'balanced-ternary-scale',
    source: 'Titu 104, Adv #35 / St. Petersburg 2000',
    priority: 'essential',
    page: 135,
    statement:
      'Find the smallest number of weighings on a balance scale needed to identify the individual weights of $27$ objects known to weigh $1, 3, 3^2, \\dots, 3^{26}$ in some order, where each weighing reports the exact signed difference (weight in left pan minus weight in right pan).',
    hint:
      'Assign each object $+1$ (left pan), $0$ (aside), or $-1$ (right pan) so each scale reading is a sum $\\sum \\varepsilon_i 3^i$. Ask how many unique objects one reading distinguishes, and apply Pigeonhole to prove $2$ weighings cannot suffice.',
    keyIdea:
      'Because the weights are $1, 3, \\dots, 3^{26}$ and each object goes in the left pan with coefficient $+1$, aside with $0$, or in the right pan with $-1$, every scale reading is a balanced ternary sum $W = \\sum_{i=0}^{26} \\varepsilon_i 3^i$.\n\nUniqueness of base-$3$ representation means a single reading recovers the pan placement of every weight $3^i$ at once, reducing the problem to giving the $27 = 3^3$ objects distinct length-$3$ ternary codewords.',
    steps: [
      {
        label: '1. Encode the pan difference as a balanced ternary sum',
        whyMove:
          'Model the three physical choices for each object (left pan, aside, right pan) as coefficients $+1, 0, -1$: because the weights are powers of $3$, every scale reading is a balanced ternary polynomial.',
        lines: [
          {
            math: '\\varepsilon_i := \\begin{cases} +1 & \\text{weight } 3^i \\text{ in left pan}, \\\\ 0 & \\text{weight } 3^i \\text{ set aside}, \\\\ -1 & \\text{weight } 3^i \\text{ in right pan} \\end{cases} \\qquad (0 \\le i \\le 26)',
            reason: 'Associate each unknown power-of-$3$ weight with its three-state pan indicator.',
          },
          {
            math: 'W = (\\text{left pan}) - (\\text{right pan}) = \\sum_{i=0}^{26} \\varepsilon_i 3^i \\qquad (\\varepsilon_i \\in \\{-1, 0, +1\\})',
            reason: 'Express the exact signed scale output $W$ as a balanced ternary sum.',
            highlight: true,
          },
        ],
        math: [
          'W = \\sum_{i=0}^{26} \\varepsilon_i 3^i \\quad (\\varepsilon_i \\in \\{-1, 0, +1\\})',
        ],
        note: 'Each weighing splits the $27$ objects into three groups: Left for $+1$, Aside for $0$, and Right for $-1$. The signed scale reading $W$ weights each unknown position $3^i$ by its pan indicator $\\varepsilon_i \\in \\{-1, 0, +1\\}$.',
        tag: 'bt-sum',
        chips: [{ text: '$W = \\sum \\varepsilon_i 3^i$', tone: 'blue', tag: 'bt-sum' }],
      },
      {
        label: '2. Shift by (3²⁷ − 1)/2 to decode all 27 pans at once',
        whyMove:
          'To invoke standard base-$3$ uniqueness (Theorem 3.1) on signed digits $\\{-1, 0, +1\\}$, add $1$ to every coefficient by shifting $W$ by $\\sum_{i=0}^{26} 3^i = (3^{27} - 1)/2$.',
        lines: [
          {
            math: '\\sum_{i=0}^{26} 3^i = \\frac{3^{27} - 1}{2} \\implies W + \\frac{3^{27} - 1}{2} = \\sum_{i=0}^{26} (\\varepsilon_i + 1) 3^i',
            reason: 'Shifting by $(3^{27} - 1)/2$ moves every coefficient into standard base-$3$ digits $\\varepsilon_i + 1 \\in \\{0, 1, 2\\}$.',
          },
          {
            math: '\\text{Uniqueness in base } 3 \\; (\\text{Thm 3.1}) \\implies W \\text{ uniquely determines } (\\varepsilon_0, \\varepsilon_1, \\dots, \\varepsilon_{26})',
            reason: 'One reading tells us, for every weight $3^i$, which pan held it in that weighing.',
            highlight: true,
          },
        ],
        math: [
          'W + \\frac{3^{27} - 1}{2} = \\sum_{i=0}^{26} (\\varepsilon_i + 1) 3^i \\quad (\\varepsilon_i + 1 \\in \\{0, 1, 2\\})',
        ],
        note: 'Adding $(3^{27} - 1)/2 = \\sum_{i=0}^{26} 3^i$ shifts each coefficient $\\varepsilon_i$ into the standard base-$3$ digit set $\\{0, 1, 2\\}$. By uniqueness of base-$3$ representation (Theorem 3.1 and Definition 3.2), a single reading $W$ determines all $27$ pan states simultaneously.',
        isKeyManipulation: true,
        tag: 'bt-dec',
        chips: [{ text: '1 reading decodes all 27 pans', tone: 'gold', tag: 'bt-dec' }],
      },
      {
        label: '3. Upper bound: 27 distinct codewords in {−1, 0, +1}³',
        whyMove: 'Assign the $27 = 3^3$ objects the $27$ distinct vectors in $\\{-1, 0, +1\\}^3$ and use coordinate $t$ to schedule object $j$ in weighing $t$.',
        lines: [
          {
            math: '\\mathbf{v}_j = (v_{j,1}, v_{j,2}, v_{j,3}) \\in \\{-1, 0, +1\\}^3 \\qquad (1 \\le j \\le 27 = 3^3,\\; \\text{all distinct})',
            reason: 'In weighing $t \\in \\{1, 2, 3\\}$, place object $j$ according to coordinate $v_{j,t} \\in \\{-1, 0, +1\\}$ (Right, Aside, Left).',
          },
          {
            math: '(W_1, W_2, W_3) \\xrightarrow{\\text{Step 2}} (\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3}) = \\mathbf{v}_j \\implies \\text{weight } 3^i \\text{ belongs to object } j',
            reason: 'Decoding all three readings recovers the unique codeword $(\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3})$ of each weight $3^i$, proving $3$ weighings suffice.',
            highlight: true,
          },
        ],
        math: [
          '\\mathbf{v}_j = (v_{j,1}, v_{j,2}, v_{j,3}) \\in \\{-1, 0, +1\\}^3 \\quad (1 \\le j \\le 27 = 3^3)',
          '(W_1, W_2, W_3) \\longmapsto (\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3}) = \\mathbf{v}_j \\; \\text{uniquely identifies object } j',
        ],
        note: 'Assign the $27$ objects the $27$ distinct vectors in $\\{-1, 0, +1\\}^3$ and place object $j$ according to its $1$st, $2$nd, and $3$rd coordinates in weighings $1, 2, 3$. Decoding $(W_1, W_2, W_3)$ recovers the vector $(\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3})$ for each weight $3^i$, identifying its unique object.',
        tag: 'bt-up',
        chips: [{ text: '$3^3 = 27$ unique codewords', tone: 'green', tag: 'bt-up' }],
      },
      {
        label: '4. Lower bound: two weighings fail by the Pigeonhole Principle',
        whyMove:
          'To rule out $2$ weighings even for adaptive strategies, apply Pigeonhole sequentially to the $3$-way pan partition of each weighing: some triple of objects must share the exact same two-weighing history.',
        lines: [
          {
            math: '\\{1, \\dots, 27\\} = P_{-1} \\sqcup P_0 \\sqcup P_{+1} \\implies \\exists\\, G_1 \\in \\{P_{-1}, P_0, P_{+1}\\},\\; |G_1| \\ge \\lceil 27/3 \\rceil = 9',
            reason: 'Weighing $1$ partitions the $27$ objects into three pan groups (Right, Aside, Left); by Pigeonhole, some group $G_1$ holds at least $9$ objects.',
          },
          {
            math: 'G_1 = Q_{-1} \\sqcup Q_0 \\sqcup Q_{+1} \\implies \\exists\\, G_2 \\subseteq G_1,\\; |G_2| \\ge \\lceil |G_1|/3 \\rceil \\ge 3',
            reason: 'Even after adapting to $W_1$, weighing $2$ splits $G_1$ into three pan groups, leaving a subset $G_2$ of at least $3$ objects with identical placements in both weighings.',
          },
          {
            math: '|G_2| \\ge 3 \\implies \\text{permuting weights in } G_2 \\text{ fixes } (W_1, W_2) \\implies k_{\\min} = 3',
            reason: 'Swapping the weights of any two objects in $G_2$ leaves $W_1$ (hence the adaptive choice of weighing $2$) and $W_2$ unchanged, so $2$ weighings fail and $3$ is optimal.',
            highlight: true,
          },
        ],
        math: [
          '\\{1, \\dots, 27\\} = P_{-1} \\sqcup P_0 \\sqcup P_{+1} \\implies \\exists\\, G_1,\\; |G_1| \\ge \\lceil 27/3 \\rceil = 9',
          'G_1 = Q_{-1} \\sqcup Q_0 \\sqcup Q_{+1} \\implies \\exists\\, G_2 \\subseteq G_1,\\; |G_2| \\ge \\lceil 9/3 \\rceil = 3',
        ],
        note: 'Because $W_1$ depends only on the unordered set of weights inside each pan, even an adaptive second weighing leaves a group $G_2$ of at least $3$ objects sharing identical pan placements in both weighings. Permuting weights inside $G_2$ leaves $W_1$ (hence the adaptive choice of weighing $2$) and $W_2$ unchanged, so the minimum is $3$.',
        tag: 'bt-low',
        chips: [{ text: 'Answer: $3$ weighings', tone: 'violet', tag: 'bt-low' }],
      },
    ],
    takeaway:
      'Balanced ternary $\\{-1, 0, +1\\}$ turns a balance scale on powers of $3$ into a parallel base-$3$ decoder: $k$ weighings identify up to $3^k$ weights $1, 3, \\dots, 3^{3^k - 1}$, and the Pigeonhole Principle shows $\\lceil \\log_3 N \\rceil$ is optimal even adaptively.',
    pitfall:
      'Do not assume the weighings must be non-adaptive when proving the lower bound: applying the Pigeonhole Principle sequentially to the largest pan group of weighing $1$ ($\\ge 9$ objects) and then weighing $2$ ($\\ge 3$ objects) proves that even adaptive strategies fail in $2$ weighings.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 3,
    badge: 'L3.5',
    title: 'Greedy p-Term AP-Free Sequence in Base p',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'greedy-ap-base',
    source: 'Titu 104, Adv #45 / USAMO 1995',
    priority: 'essential',
    page: 136,
    bookFigure: 'Fig 3.7 · Why Base-p Digits {0, ..., p-2} Form the Exact Greedy AP-Free Sequence',
    statement:
      'Let $p$ be an odd prime. Define $(a_n)_{n \\ge 0}$ by $a_0 = 0, a_1 = 1, \\dots, a_{p-2} = p - 2$, and for $n \\ge p - 1$, let $a_n$ be the least positive integer greater than $a_{n-1}$ that does not form a non-constant $p$-term arithmetic progression with any $p - 1$ preceding terms. Prove that for all $n \\ge 0$, $a_n$ is obtained by writing $n$ in base $p - 1$ and reading the resulting digit string in base $p$.',
    hint:
      'Describe the candidate set $S$ by which base-$p$ digit is missing, and verify by strong induction two facts: no $p$-term AP can stay inside $S$ (look at the lowest nonzero base-$p$ column of $d$), and every $y \\notin S$ finishes a $p$-term AP.',
    keyIdea:
      'Reading base-$(p - 1)$ strings in base $p$ produces precisely the set $S$ of nonnegative integers whose base-$p$ expansion omits digit $p - 1$, just as in Worked Example 3.21.\n\nTo show the greedy sequence coincides with $S$ by strong induction, verify two complementary claims: $S$ contains no non-constant $p$-term AP, and every $y \\notin S$ completes a $p$-term AP with $p - 1$ smaller elements of $S$.',
    steps: [
      {
        label: '1. Identify S via the base-(p − 1) to base-p bijection',
        whyMove:
          'First characterize the target sequence $(b_n)$ cleanly by its base-$p$ digits: reinterpreting base-$(p - 1)$ strings in base $p$ enumerates the exact set $S$ of integers omitting digit $p - 1$ in increasing order.',
        lines: [
          {
            math: 'S := \\{x \\in \\mathbb{Z}_{\\ge 0} : \\text{every base-}p\\text{ digit of } x \\text{ lies in } \\{0, 1, \\dots, p - 2\\}\\} = \\{b_0 < b_1 < b_2 < \\dots\\}',
            reason: 'By Theorem 3.1 and Worked Example 3.21, reading base-$(p - 1)$ strings in base $p$ is a strictly order-preserving bijection from $\\mathbb{Z}_{\\ge 0}$ onto $S$, so its $n$-th element $b_n$ matches the problem.',
          },
          {
            math: 'b_i = a_i = i \\qquad (0 \\le i \\le p - 2)',
            reason: 'Verify the initial $p - 1$ terms match the definition of $(a_n)$, anchoring the strong induction.',
            highlight: true,
          },
        ],
        math: [
          'S := \\{x \\in \\mathbb{Z}_{\\ge 0} : \\text{every base-}p\\text{ digit lies in } \\{0, \\dots, p - 2\\}\\} = \\{b_0 < b_1 < b_2 < \\dots\\}',
          'b_i = a_i = i \\quad (0 \\le i \\le p - 2)',
        ],
        note: 'Just as in Worked Example 3.21, reading base-$(p - 1)$ expansions in base $p$ is a strictly order-preserving bijection from $\\mathbb{Z}_{\\ge 0}$ onto $S$, so its $n$-th element $b_n$ is the sequence described in the problem.',
        tag: 'ap-bij',
        chips: [{ text: 'Base-$(p-1) \\to$ Base-$p$ morphism', tone: 'blue', tag: 'ap-bij' }],
      },
      {
        label: '2. Claim 1: S contains no non-constant p-term AP',
        whyMove:
          'Adding a common difference $d > 0$ can cause messy carries in high columns, so zoom in on the lowest nonzero base-$p$ column $r = v_p(d)$ of $d$: zero carry enters column $r$, where primality of $p$ forces every digit to appear.',
        lines: [
          {
            math: 'x + i d \\in S \\; (0 \\le i \\le p - 1,\\; d > 0), \\qquad d = p^r d\' \\quad (r = v_p(d),\\; p \\nmid d\')',
            reason: 'Factor out the highest power $p^r$ dividing the positive common difference $d$.',
          },
          {
            math: '\\left\\lfloor \\frac{x + i d}{p^r} \\right\\rfloor = \\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\implies (\\text{base-}p\\text{ digit at } p^r\\text{ of } x + i d) \\equiv \\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\pmod{p}',
            reason: 'Because $p^r \\mid d$, lower columns $< r$ receive zero contribution from $i d$, so no carry enters column $p^r$.',
          },
          {
            math: 'p \\text{ prime},\\; p \\nmid d\' \\implies \\left\\{\\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\bmod p\\right\\}_{i=0}^{p-1} = \\{0, \\dots, p - 1\\} \\implies \\exists\\, i,\\; \\text{digit } p - 1 \\text{ occurs} \\; (\\bot)',
            reason: 'Since $p$ is prime and $p \\nmid d\'$, as $i$ runs through $\\{0, \\dots, p - 1\\}$ the $p^r$-digit hits all $p$ residues modulo $p$, forcing digit $p - 1$ and contradicting $x + i d \\in S$.',
            highlight: true,
          },
        ],
        math: [
          'x + i d \\in S \\; (0 \\le i \\le p - 1), \\qquad d = p^r d\' \\; (r = v_p(d),\\; p \\nmid d\')',
          '\\left\\lfloor \\frac{x + i d}{p^r} \\right\\rfloor \\equiv \\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\pmod{p} \\quad (\\text{zero carry from columns } < r)',
        ],
        note: 'Because $p^r \\mid d$, adding $i d$ produces no carry into column $p^r$ from lower columns. Since $p$ is prime and $p \\nmid d\'$, as $i$ runs through $\\{0, \\dots, p - 1\\}$, the $p^r$-digit of $x + i d$ hits all $p$ residues modulo $p$, forcing digit $p - 1$ for some $i$ and contradicting $x + i d \\in S$.',
        isKeyManipulation: true,
        tag: 'ap-c1',
        chips: [{ text: '$v_p(d) = r \\Rightarrow$ col $r$ hits all mod $p$', tone: 'gold', tag: 'ap-c1' }],
      },
      {
        label: '3. Claim 2: every y ∉ S completes a p-term AP inside S',
        whyMove:
          'Given $y \\notin S$, look at all base-$p$ columns holding the forbidden digit $p - 1$: subtracting $1$ from every $(p - 1)$-digit in lockstep builds a borrow-free $p$-term AP in $S$ ending right at $y$.',
        lines: [
          {
            math: 'I = \\{i : y_i = p - 1\\} \\neq \\varnothing, \\qquad d = \\sum_{i \\in I} p^i \\ge 1',
            reason: 'Writing $y = \\sum_{i \\ge 0} y_i p^i \\notin S$, at least one base-$p$ digit of $y$ equals $p - 1$; collect those indices in $I$ and their place values in $d$.',
          },
          {
            math: 'y - i d \\in S \\quad (1 \\le i \\le p - 1)',
            reason: 'Subtracting $i d$ replaces every $(p - 1)$-digit of $y$ by $p - 1 - i \\in \\{0, \\dots, p - 2\\}$ with zero borrows, leaving all other digits unchanged.',
          },
          {
            math: 'y - (p - 1)d < y - (p - 2)d < \\dots < y - d < y',
            reason: 'This is a non-constant $p$-term AP with common difference $d$ whose first $p - 1$ terms lie strictly below $y$ in $S$.',
            highlight: true,
          },
        ],
        math: [
          'y = \\sum_{i \\ge 0} y_i p^i \\notin S:\\quad I = \\{i : y_i = p - 1\\} \\neq \\varnothing, \\qquad d = \\sum_{i \\in I} p^i \\ge 1',
          'y - (p - 1)d < y - (p - 2)d < \\dots < y - d < y \\qquad (y - i d \\in S \\text{ for } 1 \\le i \\le p - 1)',
        ],
        note: 'Subtracting $i d$ ($1 \\le i \\le p - 1$) replaces every $(p - 1)$-digit of $y$ simultaneously by $p - 1 - i \\in \\{0, \\dots, p - 2\\}$ without borrows, constructing $p - 1$ strictly smaller elements in $S$ that form a $p$-term arithmetic progression ending at $y$.',
        isKeyManipulation: true,
        tag: 'ap-c2',
        chips: [{ text: 'Replace all $(p-1)$-digits by $0, \\dots, p-2$', tone: 'violet', tag: 'ap-c2' }],
      },
      {
        label: '4. Close the strong induction aₙ = bₙ',
        lines: [
          {
            math: '\\text{Strong IH } (n \\ge p - 1):\\; a_i = b_i \\; (\\forall\\, i < n) \\implies \\{a_0, \\dots, a_{n-1}\\} = S \\cap [0, b_{n-1}]',
            reason: 'Because $(b_i)$ lists $S$ in increasing order, the first $n$ terms of $S$ exhaust $S \\cap [0, b_{n-1}]$.',
          },
          {
            math: 'y \\in (b_{n-1}, b_n) \\implies y \\notin S \\xrightarrow{\\text{Claim 2}} y - (p - 1)d < \\dots < y - d < y \\text{ with } y - i d \\in S \\cap [0, b_{n-1}]',
            reason: 'Every $y \\in (b_{n-1}, b_n)$ is blocked because each $y - i d \\in S$ satisfies $0 \\le y - i d < y < b_n$, hence lies in $S \\cap [0, b_{n-1}] = \\{a_0, \\dots, a_{n-1}\\}$.',
          },
          {
            math: 'b_n \\in S \\text{ avoids } p\\text{-term APs by Claim 1} \\implies a_n = b_n \\quad (\\forall\\, n \\ge 0)',
            reason: 'Since $b_n$ is the least admissible integer above $a_{n-1} = b_{n-1}$, strong induction proves $a_n = b_n$.',
            highlight: true,
          },
        ],
        math: [
          '\\{a_0, \\dots, a_{n-1}\\} = S \\cap [0, b_{n-1}], \\qquad y \\in (b_{n-1}, b_n) \\implies y \\notin S \\; (\\text{forbidden by Claim 2})',
          'b_n \\in S \\text{ avoids } p\\text{-term APs by Claim 1} \\implies a_n = b_n',
        ],
        note: 'Assuming $a_i = b_i$ for all $i < n$, every integer $y \\in (b_{n-1}, b_n)$ lies outside $S$, so Claim 2 supplies $p - 1$ smaller elements $y - (p - 1)d < \\dots < y - d$ in $S$.\n\nSince each $y - i d < y < b_n$ belongs to $S$, all of them lie in $S \\cap [0, b_{n-1}] = \\{a_0, \\dots, a_{n-1}\\}$, blocking $y$. Meanwhile $b_n \\in S$ is admissible by Claim 1, giving $a_n = b_n$ for all $n \\ge 0$.',
        tag: 'ap-ind',
        chips: [{ text: '$a_n = b_n$ for all $n \\ge 0$', tone: 'green', tag: 'ap-ind' }],
      },
    ],
    takeaway:
      'Greedy sequences avoiding $p$-term arithmetic progressions live naturally in base $p$.\n\nIsolate the lowest nonzero base-$p$ column of $d = p^r d\'$ to rule out APs inside digit-$(p - 1)$-free integers, and replace all $(p - 1)$-digits simultaneously by $0, 1, \\dots, p - 2$ to prove every omitted integer is blocked.',
    pitfall:
      'Primality of $p$ is essential in Claim 1: for composite $m = 4$, the base-$4$ numbers $0, 2, 4 = (10)_4, 6 = (12)_4$ all omit digit $3$, yet $(0, 2, 4, 6)$ forms a $4$-term arithmetic progression because $d = 2$ shares a factor with $4$ and never cycles column $0$ through all $4$ residues.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
];
