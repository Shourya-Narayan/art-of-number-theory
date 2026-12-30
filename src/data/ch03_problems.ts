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
      'Peel off digits by multiplying each remainder by $k$ and taking its floor, then clear denominators with $d!$. For uniqueness, telescope the largest possible tail.',
    keyIdea:
      'Place values $1/k!$ work like a base growing by $k$ at each digit. Greedy extraction stops once $d!$ clears the denominator, and a telescoping tail bound secures uniqueness.',
    steps: [
      {
        label: '1. Canonical form convention and bounded fractional tail',
        whyMove:
          'First check how large the fractional part can get. Knowing it stays below $1$ fixes $a_1$ and explains the terminal convention.',
        lines: [
          {
            math: '0 \\le \\sum_{k=2}^{n} \\frac{a_k}{k!} \\le \\sum_{k=2}^{n} \\frac{k - 1}{k!} = \\sum_{k=2}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = 1 - \\frac{1}{n!} < 1',
            reason: 'Use $a_k \\le k - 1$ and telescope $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$ via Thm 3.14.',
          },
          {
            math: 'a_1 = \\lfloor q \\rfloor \\in \\mathbb{Z}_{\\ge 0}, \\qquad n = 1 \\; (q \\in \\mathbb{Z}_{>0}) \\;\\text{ or }\\; a_n \\neq 0 \\; (q \\notin \\mathbb{Z}_{>0})',
            reason: 'A tail in $[0, 1)$ forces $a_1$ to be the integer part of $q$, and forbidding trailing zeros fixes $n$.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le \\sum_{k=2}^{n} \\frac{a_k}{k!} \\le \\sum_{k=2}^{n} \\left(\\frac{1}{(k-1)!} - \\frac{1}{k!}\\right) = 1 - \\frac{1}{n!} < 1',
        ],
        note: 'Any valid expansion of a positive rational $q$ has fractional sum under $1$, pinning $a_1 = \\lfloor q \\rfloor \\ge 0$. Requiring $n = 1$ for integers and $a_n \\neq 0$ otherwise makes the length $n$ well defined.',
        tag: 'ugb21-conv',
        chips: [{ text: 'Tail $< 1 - 1/n! < 1$', tone: 'blue', tag: 'ugb21-conv' }],
      },
      {
        label: '2. Existence via greedy multiplication and denominator clearing',
        whyMove:
          'Extract each digit greedily by scaling the remainder by $k$. Multiplying by $d!$ later forces the $d$-th remainder to vanish.',
        lines: [
          {
            math: 'q \\in \\mathbb{Z}_{>0} \\implies n = 1,\\; a_1 = q; \\qquad q \\notin \\mathbb{Z},\\; d q \\in \\mathbb{Z} \\; (d \\ge 2) \\implies a_1 = \\lfloor q \\rfloor,\\; r_1 = q - a_1 \\in (0, 1)',
            reason: 'Handle integer $q$ directly; otherwise choose a denominator $d \\ge 2$ with $d q \\in \\mathbb{Z}$ and separate the fractional part $r_1$.',
          },
          {
            math: 'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k - 1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1) \\quad (2 \\le k \\le d)',
            reason: 'Because $0 \\le k r_{k-1} < k$, the floor $a_k$ lies in $\\{0, \\dots, k - 1\\}$ and the new remainder $r_k$ stays in $[0, 1)$.',
          },
          {
            math: 'q = a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!} + \\frac{r_d}{d!}',
            reason: 'Unroll $r_{k-1} = (a_k + r_k)/k$ step by step from $k = 2$ up to $k = d$.',
          },
          {
            math: 'r_d = d! q - d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
            reason: 'Both $d! q = (d - 1)!(d q)$ and every $d!/k!$ ($k \\le d$) are integers, so $r_d$ is an integer in $[0, 1)$ and must be $0$.',
            highlight: true,
          },
        ],
        math: [
          'q \\notin \\mathbb{Z},\\; d q \\in \\mathbb{Z} \\; (d \\ge 2), \\qquad a_1 = \\lfloor q \\rfloor,\\; r_1 = q - a_1 \\in (0, 1)',
          'a_k = \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k-1\\}, \\qquad r_k = k r_{k-1} - a_k \\in [0, 1)',
          'q = a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!} + \\frac{r_d}{d!} \\implies r_d = d! q - d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
        ],
        note: 'Scaling the identity by $d!$ clears the denominator of $q$ and turns every partial term into an integer. The leftover $r_d$ is therefore integral in $[0, 1)$, so the process stops by index $d$.',
        isKeyManipulation: true,
        tag: 'ugb21-ex',
        chips: [{ text: '$r_d \\in \\mathbb{Z} \\cap [0, 1) \\Rightarrow r_d = 0$', tone: 'gold', tag: 'ugb21-ex' }],
      },
      {
        label: '3. Uniqueness via telescoping tail bound and floor extraction',
        whyMove:
          'Match two expansions from left to right. Scaling any remaining difference by $j!$ traps both tails in $[0, 1)$.',
        lines: [
          {
            math: '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{n!} < \\frac{1}{(j - 1)!}',
            reason: 'Bound any tail from index $j \\ge 2$ strictly below $1/(j - 1)!$ by telescoping.',
          },
          {
            math: 'a_j + j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!}, \\qquad 0 \\le j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!},\\; j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!} < 1',
            reason: 'Cancel equal prefixes up to $j - 1$ and multiply by $j!$; both scaled tails stay in $[0, 1)$ (or equal $0$ when $j = n$).',
          },
          {
            math: '\\text{Take floors of both sides} \\implies a_j = c_j \\quad (\\forall\\, 1 \\le j \\le n)',
            reason: 'Taking floors matches $a_j = c_j$ by induction, and the no-trailing-zeros rule matches the lengths.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\left(\\frac{1}{(k-1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j-1)!} - \\frac{1}{n!} < \\frac{1}{(j-1)!}',
          'a_j + j! \\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j! \\sum_{k=j+1}^{n} \\frac{c_k}{k!} \\implies a_j = c_j',
        ],
        note: 'Pad two expansions $(a_k)$ and $(c_k)$ to a shared length $n$. Starting from $a_1 = \\lfloor q \\rfloor = c_1$, each step cancels earlier terms, multiplies by $j!$, and reads off $a_j = c_j$ via floors.',
        isKeyManipulation: true,
        tag: 'ugb21-uniq',
        chips: [{ text: '$j! \\sum_{k=j+1}^n \\frac{a_k}{k!} \\in [0, 1)$', tone: 'green', tag: 'ugb21-uniq' }],
      },
    ],
    takeaway:
      'Greedy extraction $a_k = \\lfloor k r_{k-1} \\rfloor$ terminates once $d!$ clears the denominator, and telescoping keeps every $j!$-scaled tail below $1$ for uniqueness.',
    pitfall:
      'Without banning trailing zeros ($n = 1$ for integers, $a_n \\neq 0$ otherwise), the length $n$ is not unique. Also remember $a_1 = \\lfloor q \\rfloor$ has no upper cap.',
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
      'Express the digit length of $n^k$ with a floor and logarithm. Check powers of $10$ first, then look at fractional parts of $k \\cdot \\frac{1}{2}\\log_{10} n$.',
    keyIdea:
      'Odd digit counts mean $\\lfloor k \\log_{10} n \\rfloor$ is always even (Thm 3.3(a)). Separate powers of $10$ from non-powers, where $\\frac{1}{2}\\log_{10} n$ is irrational.',
    steps: [
      {
        label: '1. Translate odd digit count into parity of the floor',
        whyMove:
          'Rewrite the digit-count condition using Thm 3.3(a), then settle exact powers of $10$ right away.',
        lines: [
          {
            math: '\\alpha := \\log_{10} n > 0, \\qquad D_{10}(n^k) = \\lfloor k \\alpha \\rfloor + 1 \\text{ odd} \\iff \\lfloor k \\alpha \\rfloor \\text{ even } (\\forall\\, k \\ge 1)',
            reason: 'By Thm 3.3(a), $n^k$ has $\\lfloor k \\alpha \\rfloor + 1$ decimal digits, which is odd exactly when $\\lfloor k \\alpha \\rfloor$ is even.',
          },
          {
            math: '\\text{Case 1: } n = 10^m \\; (m \\ge 1) \\implies D_{10}(n^k) = mk + 1 \\;\\xrightarrow{k = 1}\\; 2 \\mid m \\iff n = 100^r \\; (r \\in \\mathbb{Z}_{>0})',
            reason: 'Setting $k = 1$ requires $m + 1$ to be odd, so $m = 2r$ is even; conversely, $n = 100^r$ gives $2rk + 1$ digits for all $k \\ge 0$.',
            highlight: true,
          },
        ],
        math: [
          '\\alpha := \\log_{10} n > 0, \\qquad D_{10}(n^k) := \\lfloor k \\alpha \\rfloor + 1 \\;(\\text{decimal digits of } n^k) \\text{ odd} \\iff \\lfloor k \\alpha \\rfloor \\text{ even } (\\forall k \\ge 1)',
        ],
        note: 'Exact powers of $10$ settle Case 1 completely. For $n = 10^m$ ($m \\ge 1$), the digit length $mk + 1$ stays odd for every $k \\ge 1$ precisely when $m$ is even, i.e., $n = 100^r$ ($r \\ge 1$).',
        tag: 'ugb23-c1',
        chips: [{ text: '$n = 100^r$ works', tone: 'blue', tag: 'ugb23-c1' }],
      },
      {
        label: '2. Case 2: irrationality of (1/2) log₁₀ n',
        whyMove:
          'Set $\\beta = \\alpha/2$ so the parity of $\\lfloor 2k\\beta \\rfloor$ depends only on whether $\\{k\\beta\\}$ exceeds $1/2$.',
        lines: [
          {
            math: '\\log_{10} n = \\frac{p}{q} \\; (p, q \\in \\mathbb{Z}_{>0}) \\implies n^q = 10^p = 2^p 5^p \\xrightarrow{\\text{Thm 2.7}} n = 10^{p/q} \\; (p/q \\in \\mathbb{Z}_{>0})',
            reason: 'By unique prime factorization (Thm 2.7 and Thm 2.16(2)), $n^q = 2^p 5^p$ forces $n$ to be a power of $10$.',
          },
          {
            math: 'n \\neq 10^m \\implies \\beta = \\frac{\\alpha}{2} \\notin \\mathbb{Q} \\implies \\{k\\beta\\} \\in (0, 1) \\text{ and } \\{\\beta\\} \\neq \\frac{1}{2} \\quad (\\forall\\, k \\ge 1)',
            reason: 'Because $\\alpha$ is irrational, $\\beta = \\alpha/2$ is irrational too, so no multiple $k\\beta$ can be an integer or half-integer.',
          },
          {
            math: '\\lfloor k\\alpha \\rfloor = \\lfloor 2k\\beta \\rfloor = 2\\lfloor k\\beta \\rfloor + \\lfloor 2\\{k\\beta\\} \\rfloor \\text{ odd} \\iff \\{k\\beta\\} \\in (1/2, 1)',
            reason: 'Split $k\\beta = \\lfloor k\\beta \\rfloor + \\{k\\beta\\}$; whenever $\\{k\\beta\\} \\in (1/2, 1)$, $\\lfloor k\\alpha \\rfloor$ is odd (so $k = 1$ already fails if $\\{\\beta\\} > 1/2$).',
            highlight: true,
          },
        ],
        math: [
          '\\log_{10} n = \\frac{p}{q} \\implies n^q = 10^p = 2^p 5^p \\implies n = 10^{p/q} \\; (p/q \\in \\mathbb{Z}_{>0})',
          '\\beta := \\frac{\\alpha}{2} \\notin \\mathbb{Q} \\implies \\{k\\beta\\} \\in (0, 1) \\;\\text{ and }\\; \\{\\beta\\} \\neq \\frac{1}{2} \\quad (\\forall k \\ge 1)',
          '\\lfloor k \\alpha \\rfloor = \\lfloor 2k \\beta \\rfloor = 2 \\lfloor k \\beta \\rfloor + \\lfloor 2\\{k \\beta\\} \\rfloor',
        ],
        note: 'For any non-power of $10$, Thm 2.16(2) makes $\\beta = \\frac{1}{2}\\log_{10} n$ irrational, ruling out $\\{\\beta\\} = 1/2$. Finding one $k$ with $\\{k\\beta\\} \\in (1/2, 1)$ gives $n^k$ an even digit count.',
        isKeyManipulation: true,
        tag: 'ugb23-irr',
        chips: [{ text: '$\\{k\\beta\\} \\in (1/2, 1) \\Rightarrow \\lfloor k\\alpha \\rfloor$ odd', tone: 'gold', tag: 'ugb23-irr' }],
      },
      {
        label: '3. Elementary multiple landing in (1/2, 1)',
        whyMove:
          'When $\\delta = \\{\\beta\\} < 1/2$, steps of size $\\delta$ cannot leap over $(1/2, 1)$. Pick the first multiple past $1/2$.',
        lines: [
          {
            math: '\\delta := \\{\\beta\\} \\in (0, 1/2), \\qquad k := \\left\\lfloor \\frac{1}{2\\delta} \\right\\rfloor + 1 \\in \\mathbb{Z}_{>0}',
            reason: 'Choose $k$ as the least positive integer satisfying $k\\delta > 1/2$.',
          },
          {
            math: '\\frac{1}{2\\delta} < k \\le \\frac{1}{2\\delta} + 1 \\implies \\frac{1}{2} < k\\delta \\le \\frac{1}{2} + \\delta < 1',
            reason: 'Multiply the floor inequality by $\\delta > 0$, then use $\\delta < 1/2$ to keep $k\\delta$ below $1$.',
          },
          {
            math: 'k\\beta = k\\lfloor \\beta \\rfloor + k\\delta \\implies \\{k\\beta\\} = k\\delta \\in (1/2, 1) \\implies D_{10}(n^k) \\text{ even} \\implies n = 100^r',
            reason: 'This $k$ gives $n^k$ an even digit count, ruling out all non-powers of $10$ and leaving only $n = 100^r$ ($r \\ge 1$).',
            highlight: true,
          },
        ],
        math: [
          '\\delta := \\{\\beta\\} \\in (0, 1/2), \\qquad k := \\left\\lfloor \\frac{1}{2\\delta} \\right\\rfloor + 1 \\in \\mathbb{Z}_{>0}',
          '\\frac{1}{2\\delta} < k \\le \\frac{1}{2\\delta} + 1 \\implies \\frac{1}{2} < k\\delta \\le \\frac{1}{2} + \\delta < 1',
          'k\\beta = k\\lfloor \\beta \\rfloor + k\\delta \\implies \\{k\\beta\\} = k\\delta \\in (1/2, 1) \\implies D_{10}(n^k) \\text{ is even}',
        ],
        note: 'Since $k\\lfloor \\beta \\rfloor$ is an integer and $k\\delta$ lands strictly inside $(1/2, 1)$, we get $\\{k\\beta\\} = k\\delta \\in (1/2, 1)$. Every non-power of $10$ therefore fails, leaving $n = 100^r$ ($r \\in \\mathbb{Z}_{>0}$).',
        isKeyManipulation: true,
        tag: 'ugb23-step',
        chips: [{ text: '$k = \\lfloor 1/(2\\delta) \\rfloor + 1$', tone: 'green', tag: 'ugb23-step' }],
      },
    ],
    takeaway:
      'No heavy density theorem is needed to hit $(1/2, 1)$: when $0 < \\delta < 1/2$, taking $k = \\lfloor 1/(2\\delta) \\rfloor + 1$ places $k\\delta$ inside $(1/2, 1)$.',
    pitfall:
      'Skipping the parity check in Case 1 lets odd powers of $10$ slip in. Both $10$ and $10^3$ have rational $\\log_{10} n$, yet fail at $k = 1$ with $2$ and $4$ digits.',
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
      'In (a), compare the product $d_k d_{k-1} \\cdots d_0$ against $d_k \\cdot 10^k$. In (b), factor $n^2 - 12n + 36$ as a square and apply part (a).',
    keyIdea:
      'Keep the leading digit and bound each lower digit by $9 < 10$ to prove $g(n) \\le n$. Then $(n - 6)^2 \\le n$ traps $n$ in the single-digit range $[4, 9]$, where $g(n) = n$.',
    steps: [
      {
        label: '1. Part (a): digit-product bound g(n) ≤ n',
        whyMove:
          'Leave the leading digit $d_k$ untouched and bound the other $k$ digits by $9$ so the product sits below $d_k \\cdot 10^k$.',
        lines: [
          {
            math: 'n = \\overline{d_k d_{k-1} \\dots d_0} = \\sum_{i=0}^{k} d_i 10^i \\qquad (d_k \\ge 1,\\; 0 \\le d_i \\le 9)',
            reason: 'Write $n \\ge 1$ in base $10$ (Thm 3.1); if $0 \\in \\mathbb{N}$, then $g(0) = 0 \\le 0$ holds directly.',
          },
          {
            math: 'g(n) = d_k \\prod_{i=0}^{k-1} d_i \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le \\sum_{i=0}^{k} d_i 10^i = n',
            reason: 'Replace each non-leading digit by $9$, apply $9^k \\le 10^k$, and drop the nonnegative trailing terms.',
            highlight: true,
          },
        ],
        math: [
          'n = \\overline{d_k d_{k-1} \\dots d_0} \\quad (d_k \\ge 1,\\; 0 \\le d_i \\le 9)',
          'g(n) = d_k \\prod_{i=0}^{k-1} d_i \\le d_k \\cdot 9^k \\le d_k \\cdot 10^k \\le \\sum_{i=0}^{k} d_i 10^i = n',
        ],
        note: 'If $0 \\in \\mathbb{N}$, $g(0) = 0 \\le 0$ also holds. Equality occurs precisely for single-digit numbers ($k = 0$), while $g(n) < n$ for all $n \\ge 10$.',
        tag: 'ugb17-a',
        chips: [{ text: '$g(n) \\le d_k \\cdot 9^k \\le n$', tone: 'blue', tag: 'ugb17-a' }],
      },
      {
        label: '2. Part (b): restrict the domain via (n − 6)² ≤ n',
        whyMove:
          'Rewrite the left side as $(n - 6)^2$ and apply $g(n) \\le n$ to shrink the search to a few integers.',
        lines: [
          {
            math: '(n - 6)^2 = n^2 - 12n + 36 = g(n) \\le n',
            reason: 'Combine $(n - 6)^2 = g(n)$ with the upper bound $g(n) \\le n$ from part (a).',
          },
          {
            math: 'n^2 - 13n + 36 \\le 0 \\iff (n - 4)(n - 9) \\le 0 \\iff 4 \\le n \\le 9',
            reason: 'Move $n$ to the left and factor to trap every candidate in $[4, 9]$.',
            highlight: true,
          },
        ],
        math: [
          '(n - 6)^2 = g(n) \\le n \\implies n^2 - 13n + 36 \\le 0 \\implies (n - 4)(n - 9) \\le 0',
          '4 \\le n \\le 9',
        ],
        note: 'From $(n - 6)^2 \\le n$ we get $(n - 4)(n - 9) \\le 0$, so every solution must lie in the six-element single-digit set $\\{4, 5, 6, 7, 8, 9\\}$.',
        isKeyManipulation: true,
        tag: 'ugb17-b',
        chips: [{ text: '$4 \\le n \\le 9$', tone: 'gold', tag: 'ugb17-b' }],
      },
      {
        label: '3. Solve on the single-digit range where g(n) = n',
        lines: [
          {
            math: 'n \\in \\{4, 5, 6, 7, 8, 9\\} \\implies g(n) = n \\implies (n - 6)^2 = n \\iff (n - 4)(n - 9) = 0',
            reason: 'For single-digit $n \\in [4, 9]$, we have $g(n) = n$, turning the problem into a quadratic equation.',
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
        note: 'On $[4, 9]$, every integer has one digit, so $g(n) = n$ and $(n - 6)^2 = n$ factors as $(n - 4)(n - 9) = 0$. Checking $n = 4$ and $n = 9$ confirms both solutions.',
        tag: 'ugb17-ans',
        chips: [{ text: '$n \\in \\{4, 9\\}$', tone: 'green', tag: 'ugb17-ans' }],
      },
    ],
    takeaway:
      'When a polynomial in $n$ equals $g(n)$ or $S(n)$, applying $g(n) \\le d_k \\cdot 9^k \\le n$ first shrinks an infinite search to a tiny interval.',
    pitfall:
      'Stopping at $4 \\le n \\le 9$ misses the final filter: substituting $g(n) = n$ back into $(n - 6)^2 = g(n)$ leaves only the endpoints $n = 4$ and $n = 9$.',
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
      'Write both repunits via $(10^m - 1)/9$ and substitute a single variable for $10^{3^{n-1}}$. Factor a difference of cubes, then check modulo $3$.',
    keyIdea:
      'Three copies of $a_{n-1}$ side by side form $a_n$. Setting $x = 10^{3^{n-1}}$ gives $a_n = a_{n-1}(x^2 + x + 1)$, and the second factor has digit sum $3$.',
    steps: [
      {
        label: '1. Rewrite the 3ⁿ-digit repunit via block substitution',
        whyMove:
          'Introduce $x := 10^{3^{n-1}}$ so the nested powers simplify to a plain cube $x^3$ versus $x$.',
        lines: [
          {
            math: 'a_n = R_{3^n} = \\frac{10^{3^n} - 1}{9} \\qquad (n \\ge 1,\\; a_0 = 1)',
            reason: 'Write the $3^n$-digit repunit in geometric-series form (Def 3.10).',
          },
          {
            math: 'x := 10^{3^{n-1}} \\implies x^3 = 10^{3^n}, \\qquad a_{n-1} = \\frac{x - 1}{9}, \\qquad a_n = \\frac{x^3 - 1}{9}',
            reason: 'Substituting $x = 10^{3^{n-1}}$ makes $x^3 = 10^{3^n}$, turning $a_n/a_{n-1}$ into $(x^3 - 1)/(x - 1)$.',
            highlight: true,
          },
        ],
        math: [
          'a_n = R_{3^n} = \\frac{10^{3^n} - 1}{9} \\quad (a_0 = 1), \\qquad x := 10^{3^{n-1}}',
        ],
        note: 'Naming $x = 10^{3^{n-1}}$ hides the exponent tower cleanly: $a_{n-1} = (x - 1)/9$ and $a_n = (x^3 - 1)/9$, ready for polynomial factoring.',
        tag: 'r3n-sub',
        chips: [{ text: '$x := 10^{3^{n-1}}$', tone: 'blue', tag: 'r3n-sub' }],
      },
      {
        label: '2. Factor the difference of cubes x³ − 1',
        whyMove: 'Factor $x^3 - 1$ to pull $a_{n-1}$ out of $a_n$ and isolate the integer cofactor $Q_n$.',
        lines: [
          {
            math: 'x^3 - 1 = (x - 1)(x^2 + x + 1)',
            reason: 'Use the difference-of-cubes identity from Thm 2.15(2).',
          },
          {
            math: 'a_n = \\frac{x - 1}{9}(x^2 + x + 1) = a_{n-1}\\, Q_n, \\qquad Q_n := 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\in \\mathbb{Z}_{>0}',
            reason: 'This displays $a_n = a_{n-1} Q_n$ explicitly, so it remains to prove $3 \\mid Q_n$.',
            highlight: true,
          },
        ],
        math: [
          'a_n = \\frac{x^3 - 1}{9} = \\frac{x - 1}{9}(x^2 + x + 1) = a_{n-1}\\left(10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1\\right)',
        ],
        note: 'Factoring $x^3 - 1 = (x - 1)(x^2 + x + 1)$ expresses $a_n$ as $a_{n-1} Q_n$ with $Q_n = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\in \\mathbb{Z}_{>0}$.',
        tag: 'r3n-fac',
        chips: [{ text: '$a_n = a_{n-1}(x^2 + x + 1)$', tone: 'green', tag: 'r3n-fac' }],
      },
      {
        label: '3. Show 3 ∣ (x² + x + 1) modulo 3',
        whyMove:
          'Check $Q_n$ modulo $3$: every power of $10$ is $1 \\pmod{3}$, so the three terms add to $3$.',
        lines: [
          {
            math: '10 \\equiv 1 \\pmod{3} \\implies Q_n = 10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1 \\equiv 1 + 1 + 1 = 3 \\equiv 0 \\pmod{3}',
            reason: 'Since $10 \\equiv 1 \\pmod{3}$, each term reduces to $1$; equivalently $S(Q_n) = 3$ (Thm 3.8(a)).',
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
        note: 'In decimal, $Q_n$ consists of three $1$-digits and zeros elsewhere, so $S(Q_n) = 3$ and $3 \\mid Q_n$. Setting $Q_n = 3k$ gives $a_n = 3k\\,a_{n-1}$, completing the proof.',
        isKeyManipulation: true,
        tag: 'r3n-mod3',
        chips: [{ text: '$S(Q_n) = 1 + 1 + 1 = 3$', tone: 'gold', tag: 'r3n-mod3' }],
      },
    ],
    takeaway:
      'Splitting $a_n$ into three copies of $a_{n-1}$ leaves a three-term quotient with digit sum $3$. Inducting recovers $3^n \\mid R_{3^n}$ from Thm 3.12(b).',
    pitfall:
      'The quotient $a_n/a_{n-1}$ equals $111$ only at $n = 1$; in general it is $10^{2 \\cdot 3^{n-1}} + 10^{3^{n-1}} + 1$, with digit sum $3$ (divisible by $3$, not by $9$).',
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
      'For (a), split $100 = 99 + 1$ and $10 = 9 + 1$ in $100 d_2 + 10 d_1 + d_0$. For (b), expand $(9q_1 + r_1)(9q_2 + r_2)$ and match remainders.',
    keyIdea:
      'Work directly from Euclidean division $n = 9q + f(n)$ (Thm 1.3) without assuming congruences. In both parts, pulling out a multiple of $9$ preserves the remainder.',
    steps: [
      {
        label: '1. Division-algorithm definition of f(n)',
        whyMove:
          'Start from uniqueness of the Euclidean remainder (Thm 1.3) so neither part relies on congruence notation.',
        lines: [
          {
            math: 'n = 9q + f(n), \\qquad q \\in \\mathbb{Z}_{\\ge 0}, \\quad f(n) \\in \\{0, 1, \\dots, 8\\} \\quad (\\text{with } f(0) = 0)',
            reason: 'Thm 1.3 assigns a unique remainder $f(n) \\in \\{0, \\dots, 8\\}$, with $f(0) = 0$ covering multiples of $9$.',
          },
          {
            math: 'n = 9q\' + f(n\') \\; (q\' \\in \\mathbb{Z}_{\\ge 0}) \\implies f(n) = f(n\')',
            reason: 'Because $0 \\le f(n\') \\le 8$, uniqueness in Thm 1.3 guarantees $f(n) = f(n\')$ whenever $n - f(n\')$ is a multiple of $9$.',
            highlight: true,
          },
        ],
        math: [
          'n = 9q + f(n), \\qquad q \\in \\mathbb{Z}_{\\ge 0}, \\quad f(n) \\in \\{0, 1, \\dots, 8\\}',
        ],
        note: 'By Thm 1.3, each integer $n \\ge 0$ has a unique quotient $q$ and remainder $f(n) \\in \\{0, \\dots, 8\\}$ modulo $9$. Extending $f(0) = 0$ keeps products divisible by $9$ well defined.',
        tag: 'c9-def',
        chips: [{ text: '$0 \\le f(n) < 9$ unique', tone: 'blue', tag: 'c9-def' }],
      },
      {
        label: '2. Part (a): separate 9(11d₂ + d₁) from three-digit n',
        whyMove:
          'Write $100 = 99 + 1$ and $10 = 9 + 1$ so a clean multiple of $9$ splits off from the digit sum $m$.',
        lines: [
          {
            math: 'n = 100 d_2 + 10 d_1 + d_0 = (99 d_2 + 9 d_1) + (d_2 + d_1 + d_0) = 9(11 d_2 + d_1) + m',
            reason: 'Group the multiples of $9$ together and collect the three digits into $m = d_2 + d_1 + d_0$.',
          },
          {
            math: 'm = 9q_m + f(m) \\implies n = 9(11 d_2 + d_1 + q_m) + f(m) \\xrightarrow{\\text{Thm 1.3}} f(n) = f(m)',
            reason: 'Substitute $m = 9q_m + f(m)$; since $0 \\le f(m) \\le 8$, uniqueness in Thm 1.3 forces $f(n) = f(m)$.',
            highlight: true,
          },
        ],
        math: [
          'n = 100 d_2 + 10 d_1 + d_0 = (99 d_2 + 9 d_1) + (d_2 + d_1 + d_0) = 9(11 d_2 + d_1) + m',
          'm = 9q_m + f(m) \\implies n = 9(11 d_2 + d_1 + q_m) + f(m) \\implies f(n) = f(m)',
        ],
        note: 'Separating $9(11 d_2 + d_1)$ leaves $n$ and its digit sum $m$ differing by a multiple of $9$. Expanding $m = 9q_m + f(m)$ therefore shows both share the exact same remainder.',
        isKeyManipulation: true,
        tag: 'c9-a',
        chips: [{ text: '$n = 9(11 d_2 + d_1 + q_m) + f(m)$', tone: 'gold', tag: 'c9-a' }],
      },
      {
        label: '3. Part (b): expand the product n₁ n₂ modulo 9',
        whyMove: 'Multiply $(9q_1 + f(n_1))(9q_2 + f(n_2))$ out to collect every multiple of $9$ into one term.',
        lines: [
          {
            math: 'n_1 n_2 = (9q_1 + f(n_1))(9q_2 + f(n_2)) = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1)\\bigr) + f(n_1) f(n_2)',
            reason: 'Every term containing $q_1$ or $q_2$ has a factor of $9$, leaving only $f(n_1) f(n_2)$ outside.',
          },
          {
            math: 'f(n_1) f(n_2) = 9q_3 + f\\bigl(f(n_1) f(n_2)\\bigr) \\implies n_1 n_2 = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1) + q_3\\bigr) + f\\bigl(f(n_1) f(n_2)\\bigr)',
            reason: 'Since $0 \\le f(f(n_1) f(n_2)) \\le 8$, uniqueness of the remainder (Thm 1.3) gives $f(n_1 n_2) = f(f(n_1) \\cdot f(n_2))$.',
            highlight: true,
          },
        ],
        math: [
          'n_1 n_2 = (9q_1 + f(n_1))(9q_2 + f(n_2)) = 9\\bigl(9q_1 q_2 + q_1 f(n_2) + q_2 f(n_1)\\bigr) + f(n_1) f(n_2)',
          'f(n_1) f(n_2) = 9q_3 + f\\bigl(f(n_1) f(n_2)\\bigr) \\implies f(n_1 n_2) = f\\bigl(f(n_1) \\cdot f(n_2)\\bigr)',
        ],
        note: 'Expanding the product shows that $n_1 n_2$ and $f(n_1) f(n_2)$ differ by a multiple of $9$. Dividing $f(n_1) f(n_2)$ by $9$ and invoking Thm 1.3 proves the multiplicative identity.',
        tag: 'c9-b',
        chips: [{ text: '$9 \\mid (n_1 n_2 - f(n_1) f(n_2))$', tone: 'green', tag: 'c9-b' }],
      },
    ],
    takeaway:
      'Casting out nines follows straight from Thm 1.3: two integers leave the same remainder in $\\{0, \\dots, 8\\}$ whenever their difference is divisible by $9$.',
    pitfall:
      'Multiples of $9$ have Euclidean remainder $f(n) = 0$, not $9$. Remembering $f(0) = 0$ is needed in part (b) when $9 \\mid n_1 n_2$.',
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
      'Use $4M < 10000$ and parity of $N = 4M$ to pin down the leading digit $a$, then match units digits via $4d \\equiv a \\pmod{10}$ before expanding.',
    keyIdea:
      'Work from the outside in. Keeping $4M$ a four-digit even integer fixes $a = 2$ and $d = 8$ first, collapsing the middle digits to $13b + 1 = 2c$.',
    steps: [
      {
        label: '1. Determine the leading digit a = 2',
        whyMove:
          'Pin down the leading digit $a$ first: staying under $10000$ restricts $a$ to $\\{1, 2\\}$, and parity settles it.',
        lines: [
          {
            math: 'M = \\overline{abcd},\\; N = \\overline{dcba} \\qquad (a, d \\in \\{1, \\dots, 9\\},\\; b, c \\in \\{0, \\dots, 9\\})',
            reason: 'Both $M$ and $N$ are $4$-digit integers, so neither leading digit $a$ nor $d$ can be $0$ (Def 3.2).',
          },
          {
            math: '4M = N < 10000 \\implies M < 2500 \\implies a \\in \\{1, 2\\}',
            reason: 'Since $N = 4M < 10000$, we must have $M < 2500$, which restricts $a$ to $1$ or $2$.',
          },
          {
            math: '2 \\mid 4M = N \\implies 2 \\mid a \\implies a = 2',
            reason: 'Because $N = 4M$ is even, its units digit $a$ must be even, leaving only $a = 2$.',
            highlight: true,
          },
        ],
        math: [
          'M = \\overline{abcd},\\; N = \\overline{dcba} \\quad (a, d \\in \\{1, \\dots, 9\\},\\; b, c \\in \\{0, \\dots, 9\\})',
          '4M = N < 10000 \\implies M < 2500 \\implies a \\in \\{1, 2\\}',
          '2 \\mid N \\implies 2 \\mid a \\implies a = 2',
        ],
        note: 'Any leading digit $a \\ge 3$ would push $4M \\ge 12000$ into five digits, so $a \\in \\{1, 2\\}$. Evenness of $4M$ eliminates $a = 1$ and forces $a = 2$.',
        tag: 'rev4-a',
        chips: [{ text: '$a = 2$', tone: 'blue', tag: 'rev4-a' }],
      },
      {
        label: '2. Determine the units digit d = 8',
        whyMove: 'Now bound the leading digit $d$ of $N = 4M$ from below, then match units digits modulo $10$.',
        lines: [
          {
            math: 'a = 2 \\implies M \\ge 2000 \\implies N = 4M \\ge 8000 \\implies d \\in \\{8, 9\\}',
            reason: 'With $a = 2$, $M \\ge 2000$ makes $N = 4M \\ge 8000$, so the leading digit $d$ is $8$ or $9$.',
          },
          {
            math: '4d \\equiv a = 2 \\pmod{10}:\\quad 4 \\cdot 8 = 32 \\equiv 2,\\; 4 \\cdot 9 = 36 \\equiv 6 \\pmod{10} \\implies d = 8',
            reason: 'Comparing units digits gives $4d \\equiv 2 \\pmod{10}$, which rules out $d = 9$ and fixes $d = 8$.',
            highlight: true,
          },
        ],
        math: [
          'M \\ge 2000 \\implies N = 4M \\ge 8000 \\implies d \\in \\{8, 9\\}',
          '4d \\equiv a = 2 \\pmod{10}: \\quad 4 \\cdot 8 = 32 \\equiv 2,\\; 4 \\cdot 9 = 36 \\equiv 6 \\implies d = 8',
        ],
        note: 'Since $4M \\ge 8000$, the first digit $d$ of $N$ must be $8$ or $9$. Checking $4 \\cdot 8 = 32$ against $4 \\cdot 9 = 36$ matches units digit $a = 2$ uniquely at $d = 8$.',
        tag: 'rev4-d',
        chips: [{ text: '$d = 8$', tone: 'violet', tag: 'rev4-d' }],
      },
      {
        label: '3. Simplify 4M = N to 13b + 1 = 2c and solve',
        whyMove:
          'Plug $a = 2$ and $d = 8$ into the full base-$10$ expansion so the thousands terms cancel.',
        lines: [
          {
            math: '4(2000 + 100b + 10c + 8) = 8000 + 100c + 10b + 2 \\iff 390b + 30 = 60c \\iff 13b + 1 = 2c',
            reason: 'Cancel $8000$ from both sides, gather $b$ and $c$, and divide by $30$.',
          },
          {
            math: 'c \\le 9 \\implies 13b + 1 = 2c \\le 18 \\implies b \\in \\{0, 1\\}, \\qquad 2 \\mid (13b + 1) \\implies b = 1,\\; c = 7',
            reason: 'Since $c \\le 9$, we have $13b + 1 \\le 18$, so $b \\in \\{0, 1\\}$; parity of $13b + 1$ forces $b = 1$ and $c = 7$.',
          },
          {
            math: '4 \\times 2178 = 8712 \\implies M = 2178',
            reason: 'Multiplying $4 \\times 2178 = 8712$ verifies the unique $4$-digit solution.',
            highlight: true,
          },
        ],
        math: [
          '4(2000 + 100b + 10c + 8) = 8000 + 100c + 10b + 2 \\iff 390b + 30 = 60c \\iff 13b + 1 = 2c',
          'c \\le 9 \\implies 13b + 1 \\le 18 \\implies b \\in \\{0, 1\\}; \\quad 2 \\mid (13b + 1) \\implies b = 1,\\; c = 7',
          '4 \\times 2178 = 8712 \\implies M = 2178',
        ],
        note: 'After substituting $a = 2$ and $d = 8$, the condition simplifies to $13b + 1 = 2c \\le 18$. Parity forces $b$ to be odd inside $\\{0, 1\\}$, giving $b = 1$, $c = 7$, and $M = 2178$.',
        isKeyManipulation: true,
        tag: 'rev4-bc',
        chips: [{ text: '$13b + 1 = 2c \\Rightarrow M = 2178$', tone: 'gold', tag: 'rev4-bc' }],
      },
    ],
    takeaway:
      'For digit-reversal products $k \\cdot \\overline{abcd} = \\overline{dcba}$, lock the outer digits via $ka < 10$ and $kd \\equiv a \\pmod{10}$ before expanding.',
    pitfall:
      'Forgetting the leading-digit rule $a \\neq 0$ leaves $a \\in \\{0, 2\\}$ under parity, whereas $1 \\le a \\le 2$ with $2 \\mid a$ pins down $a = 2$.',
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
      'Notice $10^6 \\equiv 1 \\pmod{13}$ and write $N = R_{50} + (d - 1)10^{25}$. Reduce both pieces modulo $13$ to get a linear congruence for $d$.',
    keyIdea:
      'Since $13 \\mid 1001$, we have $10^3 \\equiv -1 \\pmod{13}$. Group the $50$ digits into $3$-digit blocks from the right so paired $111$ blocks cancel in one step.',
    steps: [
      {
        label: '1. Partition the 50 digits into 17 three-digit blocks',
        whyMove:
          'Break $N$ from the right into $3$-digit blocks $B_0, \\dots, B_{16}$ so nearly every block equals $111$.',
        lines: [
          {
            math: '\\text{26th digit from the right sits at } 10^{25} \\qquad (25 = 3 \\cdot 8 + 1 \\implies \\text{middle digit of } B_8)',
            reason: 'Convert $1$-based position $26$ from the right into the $0$-based exponent $10^{25}$.',
          },
          {
            math: 'B_0, \\dots, B_7 = 111 \\; (10^0\\text{–}10^{23}), \\qquad B_8 = \\overline{1d1} = 101 + 10d \\; (10^{24}\\text{–}10^{26})',
            reason: 'Blocks $B_0$ through $B_7$ are all $111$, and $B_8$ carries the unknown digit $d$ in its middle slot.',
          },
          {
            math: 'B_9, \\dots, B_{15} = 111 \\; (10^{27}\\text{–}10^{47}), \\qquad B_{16} = 11 \\; (10^{48}, 10^{49})',
            reason: 'Seven more $111$ blocks follow, ending with the two-digit leftmost block $B_{16} = 11$.',
            highlight: true,
          },
        ],
        math: [
          'B_0, \\dots, B_7 = 111 \\; (10^0\\text{–}10^{23}), \\qquad B_8 = \\overline{1d1} = 101 + 10d \\; (10^{24}\\text{–}10^{26})',
          'B_9, \\dots, B_{15} = 111 \\; (10^{27}\\text{–}10^{47}), \\qquad B_{16} = 11 \\; (10^{48}, 10^{49})',
        ],
        note: 'Starting at $10^0$ on the right, the $26$th digit sits at $10^{25}$, placing $d$ in the tens spot of $B_8 = 101 + 10d$. Every other block is $111$ except $B_{16} = 11$.',
        tag: 'u13-blk',
        chips: [{ text: '$B_8 = 101 + 10d$', tone: 'blue', tag: 'u13-blk' }],
      },
      {
        label: '2. Cancel paired 111 blocks via alternating sum modulo 13',
        whyMove:
          'Apply the alternating $3$-digit block test (Thm 3.8(c)): adjacent $111$ blocks cancel in pairs.',
        lines: [
          {
            math: '(B_0 - B_1) + \\dots + (B_6 - B_7) = 0, \\qquad -B_9 + (B_{10} - B_{11}) + (B_{12} - B_{13}) + (B_{14} - B_{15}) = -111',
            reason: 'The lower eight $111$ blocks cancel in four pairs, while the upper seven leave one unpaired $-111$.',
          },
          {
            math: 'N \\equiv \\sum_{j=0}^{16} (-1)^j B_j = 0 + (101 + 10d) - 111 + 11 = 10d + 1 \\pmod{13}',
            reason: 'By Thm 3.8(c) with $13 \\mid 1001$, the entire $50$-digit number reduces to $10d + 1 \\pmod{13}$.',
            highlight: true,
          },
        ],
        math: [
          '(B_0 - B_1) + \\dots + (B_6 - B_7) = 0, \\qquad -B_9 + B_{10} - \\dots - B_{15} = -111',
          'N \\equiv \\sum_{j=0}^{16} (-1)^j B_j = (101 + 10d) - 111 + 11 = 10d + 1 \\pmod{13}',
        ],
        note: 'Because $1001 = 7 \\cdot 11 \\cdot 13$, the alternating block sum matches $N \\pmod{13}$. Pairing identical $111$ blocks leaves just $B_8 - 111 + 11 = 10d + 1$.',
        isKeyManipulation: true,
        tag: 'u13-alt',
        chips: [{ text: '$N \\equiv 10d + 1 \\pmod{13}$', tone: 'gold', tag: 'u13-alt' }],
      },
      {
        label: '3. Solve 10d + 1 ≡ 0 (mod 13)',
        whyMove: 'Replace $10$ by $-3 \\pmod{13}$ and solve the linear congruence for the single digit $d$.',
        lines: [
          {
            math: '10d + 1 \\equiv -3d + 1 \\equiv 0 \\pmod{13} \\iff 3d \\equiv 1 \\equiv 27 \\pmod{13} \\iff d \\equiv 9 \\pmod{13}',
            reason: 'Substitute $10 \\equiv -3 \\pmod{13}$, then divide by $3$ using $27 \\equiv 1 \\pmod{13}$ and $\\gcd(3, 13) = 1$.',
          },
          {
            math: '0 \\le d \\le 9 \\implies d = 9 \\quad (10 \\cdot 9 + 1 = 91 = 7 \\cdot 13,\\text{ Option D})',
            reason: 'The only decimal digit congruent to $9 \\pmod{13}$ is $d = 9$.',
            highlight: true,
          },
        ],
        math: [
          '10d + 1 \\equiv -3d + 1 \\equiv 0 \\pmod{13} \\iff 3d \\equiv 1 \\equiv 27 \\pmod{13} \\iff d \\equiv 9 \\pmod{13}',
          '0 \\le d \\le 9 \\implies d = 9 \\quad \\text{(Option D)}',
        ],
        note: 'Reducing $10 \\equiv -3 \\pmod{13}$ turns $10d + 1 \\equiv 0$ into $3d \\equiv 1 \\equiv 27 \\pmod{13}$. Thus $d = 9$, which checks via $91 = 7 \\cdot 13$ and gives Option (D).',
        tag: 'u13-ans',
        chips: [{ text: '$d = 9$ · Option (D)', tone: 'green', tag: 'u13-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Period-6 Shortcut via R₅₀ = 100 R₄₈ + 11',
        summary: 'Write $N = R_{50} + (d - 1) \\cdot 10^{25}$ and reduce both exponents modulo the period $\\operatorname{ord}_{13}(10) = 6$.',
        steps: [
          {
            label: '1. Reduce R₅₀ and 10²⁵ modulo period 6',
            whyMove:
              'Split off the single changed digit from $R_{50}$, then reduce both $50$ and $25$ modulo period $6$.',
            lines: [
              {
                math: 'N = R_{50} + (d - 1) \\cdot 10^{25}',
                reason: 'Start from $50$ ones and add $(d - 1)$ at place value $10^{25}$.',
              },
              {
                math: '13 \\mid 1001 \\mid R_6 \\xrightarrow{\\text{Lem 3.11(a)}} 13 \\mid R_{48} \\implies R_{50} = 100 R_{48} + 11 \\equiv 11 \\pmod{13}',
                reason: 'Because $6 \\mid 48$, $13$ divides $R_{48}$, leaving just the trailing $11$.',
              },
              {
                math: '10^6 \\equiv 1 \\pmod{13},\\; 25 = 6 \\cdot 4 + 1 \\implies 10^{25} = (10^6)^4 \\cdot 10 \\equiv 10 \\pmod{13}',
                reason: 'Period $6$ reduces $10^{25}$ directly to $10^1 = 10 \\pmod{13}$.',
                highlight: true,
              },
            ],
            math: [
              'N = R_{50} + (d - 1) \\cdot 10^{25}',
              '13 \\mid R_6 \\mid R_{48} \\implies R_{50} = 100 R_{48} + 11 \\equiv 11 \\pmod{13}',
              '25 = 6 \\cdot 4 + 1 \\implies 10^{25} \\equiv 10^1 = 10 \\pmod{13}',
            ],
            note: 'Since $13 \\mid 1001 \\mid R_6$ and $6 \\mid 48$, Lem 3.11(a) gives $13 \\mid R_{48}$, leaving $R_{50} \\equiv 11 \\pmod{13}$. Period $6$ likewise cuts $10^{25}$ down to $10 \\pmod{13}$.',
            isKeyManipulation: true,
            tag: 'u13-alt-red',
            chips: [{ text: '$R_{50} \\equiv 11,\\; 10^{25} \\equiv 10 \\pmod{13}$', tone: 'gold', tag: 'u13-alt-red' }],
          },
          {
            label: '2. Solve the resulting congruence in d',
            lines: [
              {
                math: '0 \\equiv N \\equiv 11 + 10(d - 1) = 10d + 1 \\pmod{13}',
                reason: 'Plug both residues from Step 1 into $N \\equiv 0 \\pmod{13}$.',
              },
              {
                math: '10 \\cdot 9 + 1 = 91 = 7 \\cdot 13 \\implies d = 9 \\quad \\text{(Option D)}',
                reason: 'Since $\\gcd(10, 13) = 1$, $d = 9$ is the sole digit solution.',
                highlight: true,
              },
            ],
            math: [
              '0 \\equiv N \\equiv 11 + 10(d - 1) = 10d + 1 \\pmod{13} \\implies d = 9',
            ],
            note: 'Combining the two residues produces $10d + 1 \\equiv 0 \\pmod{13}$. Checking $10 \\cdot 9 + 1 = 91 = 7 \\cdot 13$ pins down $d = 9$, Option (D), without block indexing.',
            tag: 'u13-alt-fin',
            chips: [{ text: '$11 + 10(d-1) \\equiv 0 \\Rightarrow d = 9$', tone: 'green', tag: 'u13-alt-fin' }],
          },
        ],
      },
    ],
    takeaway:
      'For a repunit with one altered digit at $10^{k-1}$, writing $N = R_n + (d - 1)10^{k-1}$ and reducing modulo $\\operatorname{ord}_p(10)$ avoids block-indexing slips.',
    pitfall:
      'Watch the off-by-one trap: the $26$th digit from the right sits at $10^{25}$, not $10^{26}$ (which gives $d = 7$) or $10^{24}$ (which gives $d = 3$).',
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
      'Check divisibility by $5$ first to fix the units place. Then pair $E + O = 29$ with the min/max range of $E - O$ to find the only valid multiple of $11$.',
    keyIdea:
      'Split $55 = 5 \\cdot 11$. Divisibility by $5$ locks the last digit at $5$, while bounds and parity on the alternating sum $E - O$ force $(E, O) = (20, 9)$ uniquely.',
    steps: [
      {
        label: '1. Fix units digit d₀ = 5 modulo 5',
        whyMove:
          'Factor $55 = 5 \\cdot 11$ into coprime tests and run the $5$-test first to fix the units digit.',
        lines: [
          {
            math: 'N := \\overline{d_5 d_4 d_3 d_2 d_1 d_0}, \\qquad 55 = 5 \\cdot 11 \\; (\\gcd(5, 11) = 1) \\implies 5 \\mid N \\text{ and } 11 \\mid N',
            reason: 'Apply Thm 1.8(c) since $\\gcd(5, 11) = 1$.',
          },
          {
            math: '5 \\mid N \\iff d_0 \\in \\{0, 5\\}, \\qquad 0 \\notin \\{2, 3, 4, 5, 7, 8\\} \\implies d_0 = 5',
            reason: 'Because $0$ is absent from $\\{2, 3, 4, 5, 7, 8\\}$, the $5$-test (Thm 3.8(f)) forces $d_0 = 5$.',
            highlight: true,
          },
        ],
        math: [
          'N := \\overline{d_5 d_4 d_3 d_2 d_1 d_0}, \\qquad 55 = 5 \\cdot 11 \\; (\\gcd(5, 11) = 1) \\implies 5 \\mid N \\text{ and } 11 \\mid N',
          '0 \\notin \\{2, 3, 4, 5, 7, 8\\} \\implies d_0 = 5',
        ],
        note: 'Coprimality splits $55 \\mid N$ into $5 \\mid N$ and $11 \\mid N$. With no $0$ among the six digits, divisibility by $5$ fixes $d_0 = 5$ right away.',
        tag: 'u23-5',
        chips: [{ text: '$d_0 = 5$', tone: 'blue', tag: 'u23-5' }],
      },
      {
        label: '2. Bound E − O and filter by parity modulo 11',
        whyMove:
          'Use the fixed total $E + O = 29$ together with bounds and parity on $E - O$ to pinpoint $(E, O)$.',
        lines: [
          {
            math: 'E := d_0 + d_2 + d_4, \\quad O := d_1 + d_3 + d_5, \\qquad E + O = 2 + 3 + 4 + 5 + 7 + 8 = 29 \\text{ (odd)}',
            reason: 'Split into even- and odd-position sums; by Thm 3.8(b), $11 \\mid N$ means $11 \\mid (E - O)$.',
          },
          {
            math: '10 = 5 + 2 + 3 \\le E \\le 5 + 7 + 8 = 20, \\qquad 9 = 2 + 3 + 4 \\le O \\le 4 + 7 + 8 = 19 \\implies -9 \\le E - O \\le 11',
            reason: 'With $d_0 = 5$ placed in $E$, sum the smallest and largest remaining digits for both $E$ and $O$.',
          },
          {
            math: '11 \\mid (E - O),\\; E - O \\equiv 29 \\equiv 1 \\pmod{2},\\; E - O \\in [-9, 11] \\implies E - O = 11 \\implies E = 20,\\; O = 9',
            reason: 'Since $E - O$ has the same odd parity as $E + O = 29$, $0$ is ruled out and $E - O = 11$ is forced.',
            highlight: true,
          },
        ],
        math: [
          'E = d_0 + d_2 + d_4, \\quad O = d_1 + d_3 + d_5, \\qquad E + O = 2 + 3 + 4 + 5 + 7 + 8 = 29 \\text{ (odd)}',
          '10 = 5 + 2 + 3 \\le E \\le 5 + 7 + 8 = 20, \\qquad 9 = 2 + 3 + 4 \\le O \\le 4 + 7 + 8 = 19',
          '-9 \\le E - O \\le 11,\\; 11 \\mid (E - O),\\; E - O \\text{ odd} \\implies E - O = 11 \\implies E = 20,\\; O = 9',
        ],
        note: 'Any value of $E - O$ lies in $[-9, 11]$ and must be odd like $E + O = 29$. The sole odd multiple of $11$ there is $E - O = 11$, giving $E = 20$ and $O = 9$.',
        isKeyManipulation: true,
        tag: 'u23-11',
        chips: [{ text: '$E = 20,\\; O = 9$', tone: 'gold', tag: 'u23-11' }],
      },
      {
        label: '3. Count valid arrangements of both position sets',
        whyMove: 'With $d_0 = 5$ and $E = 20$, find the only pair for $\\{d_2, d_4\\}$ and multiply the independent permutations.',
        lines: [
          {
            math: 'd_0 = 5,\\; E = 20 \\implies d_2 + d_4 = 15 \\implies \\{d_2, d_4\\} = \\{7, 8\\} \\; (2! = 2 \\text{ ways})',
            reason: 'Among $\\{2, 3, 4, 7, 8\\}$, only $\\{7, 8\\}$ adds up to $15$.',
          },
          {
            math: '\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\} \\; (3! = 6 \\text{ ways}) \\implies 2! \\cdot 3! = 12 \\quad \\text{(Option B)}',
            reason: 'All digits are nonzero, so permuting both groups independently gives $2! \\cdot 3! = 12$.',
            highlight: true,
          },
        ],
        math: [
          'd_0 = 5 \\implies d_2 + d_4 = 15 \\implies \\{d_2, d_4\\} = \\{7, 8\\} \\; (2! = 2)',
          '\\{d_1, d_3, d_5\\} = \\{2, 3, 4\\} \\; (3! = 6) \\implies 2 \\cdot 6 = 12 \\quad \\text{(Option B)}',
        ],
        note: 'Removing $d_0 = 5$ from $E = 20$ forces $d_2 + d_4 = 15$, which uniquely selects $\\{7, 8\\}$ for the remaining even slots and $\\{2, 3, 4\\}$ for the odd slots. That yields $2! \\cdot 3! = 12$, Option (B).',
        tag: 'u23-cnt',
        chips: [{ text: '$2! \\cdot 3! = 12$ · Option (B)', tone: 'green', tag: 'u23-cnt' }],
      },
    ],
    takeaway:
      'To count permutations divisible by $11$, pair $E + O = S(N)$ with the range and parity of $E - O$ to lock $(E, O)$ before counting subsets.',
    pitfall:
      'Checking $E - O = 0$ is wasted effort once you spot that $E + O = 29$ is odd: $E - O$ shares the same parity, so only $E - O = 11$ can work.',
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
      'Reduce the decimal fraction $0.1875$ to lowest terms and bracket it between consecutive powers of $1/2$. Check whether a second base-$2$ form changes the answer.',
    keyIdea:
      'Ignore the integer part $21$ and write $0.1875 = 3/16 = 2^{-3} + 2^{-4}$. Since $3/16$ is dyadic, also confirm its dual binary tail agrees up to bit $a_{-3}$.',
    steps: [
      {
        label: '1. Convert integer and fractional parts into base 2',
        whyMove:
          'Reduce $0.1875$ to a fraction over a power of $2$ so the negative powers of $2$ read off directly.',
        lines: [
          {
            math: '21 = 16 + 4 + 1 = 2^4 + 2^2 + 2^0 = (10101)_2',
            reason: 'Convert $21$ into base $2$; it affects only indices $i \\ge 0$ (Def 3.4).',
          },
          {
            math: '0.1875 = \\frac{1875}{10000} = \\frac{3}{16} = \\frac{2 + 1}{16} = 2^{-3} + 2^{-4} \\implies 21.1875 = (10101.0011)_2',
            reason: 'Divide numerator and denominator by $625$ to get $3/16 = 2^{-3} + 2^{-4}$, giving the terminating tail $.0011_2$.',
            highlight: true,
          },
        ],
        math: [
          '21 = 16 + 4 + 1 = 2^4 + 2^2 + 2^0 = (10101)_2',
          '0.1875 = \\frac{1875}{10000} = \\frac{3}{16} = \\frac{2 + 1}{16} = 2^{-3} + 2^{-4}',
        ],
        note: 'Putting the two halves together gives the terminating expansion $(10101.0011)_2$, whose first four fractional bits are $a_{-1} = 0$, $a_{-2} = 0$, $a_{-3} = 1$, and $a_{-4} = 1$.',
        tag: 'u22-bin',
        chips: [{ text: '$0.1875 = 2^{-3} + 2^{-4}$', tone: 'blue', tag: 'u22-bin' }],
      },
      {
        label: '2. Check the dual non-terminating 2-adic representation',
        whyMove:
          'A dyadic rational has a second binary form ending in repeating $1$s (Thm 3.5(b)); check whether it shifts $k$.',
        lines: [
          {
            math: '2^{-4} = \\sum_{j=5}^{\\infty} 2^{-j} \\implies (10101.0011)_2 = (10101.0010\\overline{1})_2',
            reason: 'Replacing the last nonzero bit $a_{-4} = 1$ with $0\\overline{1}$ yields the sole alternate expansion (Thm 3.5(b)).',
          },
          {
            math: '2^{-3} < \\frac{3}{16} < 2^{-2} \\implies (a_{-1}, a_{-2}, a_{-3}) = (0, 0, 1) \\text{ in both expansions}',
            reason: 'Because $3/16$ sits strictly between $2^{-3}$ and $2^{-2}$, the first nonzero bit remains at $k = 3$.',
            highlight: true,
          },
        ],
        math: [
          '(10101.0011)_2 = (10101.0010\\overline{1})_2, \\qquad 2^{-3} < \\frac{3}{16} < 2^{-2}',
        ],
        note: 'Substituting $2^{-4} = \\sum_{j=5}^{\\infty} 2^{-j}$ alters bits only from index $-4$ onward. Both valid binary expansions therefore share $(a_{-1}, a_{-2}, a_{-3}) = (0, 0, 1)$.',
        isKeyManipulation: true,
        tag: 'u22-dual',
        chips: [{ text: 'Both expansions have $k = 3$', tone: 'gold', tag: 'u22-dual' }],
      },
      {
        label: '3. Conclude minimal index k = 3',
        lines: [
          {
            math: 'a_{-1} = a_{-2} = 0, \\quad a_{-3} = 1 \\implies k = 3 \\quad \\text{(Option A)}',
            reason: 'Both valid expansions start with two zeros and hit $1$ at $k = 3$.',
            highlight: true,
          },
        ],
        math: [
          'a_{-1} = a_{-2} = 0, \\quad a_{-3} = 1 \\implies k = 3 \\quad \\text{(Option A)}',
        ],
        note: 'Since $a_{-1} = a_{-2} = 0$ and $a_{-3} = 1$ in every binary representation of $21.1875$, the least positive index is $k = 3$, Option (A).',
        tag: 'u22-ans',
        chips: [{ text: '$k = 3$ · Option (A)', tone: 'green', tag: 'u22-ans' }],
      },
    ],
    takeaway:
      'To locate the first nonzero binary bit of $\\{x\\} \\in (0, 1)$, bracket $\\{x\\}$ between powers of $2$: here $2^{-3} < 3/16 < 2^{-2}$ gives $k = 3$.',
    pitfall:
      'Dyadic rationals have two binary expansions, so always check the repeating-$1$s tail. For an exact power $2^{-m}$, the two forms would disagree right at $a_{-m}$.',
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
      'Break $495$ into three coprime prime powers and test each on $\\overline{abccba}$. One condition is free, one fixes the outer digit, and the last bounds $b + c$.',
    keyIdea:
      'Split $495 = 5 \\cdot 9 \\cdot 11$. Every $6$-digit palindrome is divisible by $11$, the $5$-test forces $a = 5$, and the $9$-test counts pairs $(b, c)$.',
    steps: [
      {
        label: '1. Factor 495 = 5 · 9 · 11 and note 11 divides every 6-digit palindrome',
        whyMove:
          'Factor $495$ into pairwise coprime divisors $5, 9, 11$ so each test targets a different part of $\\overline{abccba}$.',
        lines: [
          {
            math: 'N = \\overline{abccba} \\; (1 \\le a \\le 9,\\; 0 \\le b, c \\le 9), \\qquad 495 = 5 \\cdot 9 \\cdot 11 \\; (\\text{pairwise coprime})',
            reason: 'By Thm 1.8(c), $495 \\mid N$ is equivalent to divisibility by $5$, $9$, and $11$.',
          },
          {
            math: 'S_{\\text{alt}}(N) = a - b + c - c + b - a = 0 \\xrightarrow{\\text{Thm 3.8(b)}} 11 \\mid N \\; (\\text{for all } a, b, c)',
            reason: 'Mirrored digits cancel in $S_{\\text{alt}}(N) = 0$, so $11 \\mid N$ holds automatically (Thm 3.8(b) and L1.2(b)).',
            highlight: true,
          },
        ],
        math: [
          'N = \\overline{abccba} \\quad (1 \\le a \\le 9,\\; 0 \\le b, c \\le 9), \\qquad 495 = 5 \\cdot 9 \\cdot 11',
          'S_{\\text{alt}}(N) = a - b + c - c + b - a = 0 \\implies 11 \\mid N \\; (\\text{automatic})',
        ],
        note: 'Because $5, 9,$ and $11$ are pairwise coprime, we can check each divisor separately. Every even-length palindrome has alternating digit sum $0$, so the $11$-test is satisfied for all $a, b, c$.',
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
            reason: 'Because $a$ is also the leading digit (Def 3.2), $a = 0$ is impossible, leaving $a = 5$.',
            highlight: true,
          },
        ],
        math: [
          '5 \\mid N \\implies a \\in \\{0, 5\\}, \\qquad a \\neq 0 \\implies a = 5',
        ],
        note: 'Divisibility by $5$ restricts the final digit $a$ to $\\{0, 5\\}$. Since a $6$-digit number cannot start with $0$, the outer digit must be $a = 5$.',
        tag: 'u18-5',
        chips: [{ text: '$a = 5$', tone: 'violet', tag: 'u18-5' }],
      },
      {
        label: '3. Count valid pairs (b, c) modulo 9',
        whyMove:
          'Plug $a = 5$ into $S(N) = 2(a + b + c)$ and drop the factor $2$ using $\\gcd(2, 9) = 1$ to count $(b, c)$.',
        lines: [
          {
            math: '9 \\mid S(N) = 2(5 + b + c) \\xrightarrow{\\gcd(2, 9) = 1} 9 \\mid (5 + b + c)',
            reason: 'Apply Thm 3.8(a) and cancel $2$ using Euclid\'s Lemma (Thm 1.8(d)).',
          },
          {
            math: '0 \\le b + c \\le 18 \\implies 5 \\le 5 + b + c \\le 23 \\implies 5 + b + c \\in \\{9, 18\\} \\iff b + c \\in \\{4, 13\\}',
            reason: 'Inside $[5, 23]$, the only multiples of $9$ are $9$ and $18$.',
          },
          {
            math: 'b + c = 4:\\; b \\in \\{0, 1, 2, 3, 4\\} \\; (5); \\qquad b + c = 13:\\; b \\in \\{4, 5, 6, 7, 8, 9\\} \\; (6) \\implies 5 + 6 = 11 \\; (\\text{Option B})',
            reason: 'Each valid $b$ determines a unique digit $c \\in [0, 9]$, giving $5 + 6 = 11$ palindromes.',
            highlight: true,
          },
        ],
        math: [
          '9 \\mid S(N) = 2(a + b + c) = 2(5 + b + c) \\iff 9 \\mid (5 + b + c)',
          '5 \\le 5 + b + c \\le 23 \\implies 5 + b + c \\in \\{9, 18\\} \\iff b + c \\in \\{4, 13\\}',
          'b + c = 4:\\; b \\in \\{0, 1, 2, 3, 4\\} \\; (5\\text{ pairs}), \\qquad b + c = 13:\\; b \\in \\{4, 5, 6, 7, 8, 9\\} \\; (6\\text{ pairs})',
          '5 + 6 = 11 \\text{ palindromes} \\quad \\text{(Option B)}',
        ],
        note: 'Since $\\gcd(2, 9) = 1$, Thm 1.8(d) simplifies $9 \\mid 2(5 + b + c)$ to $b + c \\in \\{4, 13\\}$. That gives $5$ digit pairs for sum $4$ and $6$ for sum $13$, totaling $11$ palindromes, Option (B).',
        isKeyManipulation: true,
        tag: 'u18-9',
        chips: [{ text: '$b + c \\in \\{4, 13\\} \\Rightarrow 5 + 6 = 11$', tone: 'gold', tag: 'u18-9' }],
      },
    ],
    takeaway:
      'Factoring $495 = 5 \\cdot 9 \\cdot 11$ separates the constraints cleanly: $11$ is free for even palindromes, $5$ locks $a = 5$, and $9$ leaves $b + c \\in \\{4, 13\\}$.',
    pitfall:
      'Remember both boundaries: $a = 0$ is barred because $a$ leads the number, and $b + c = 13$ allows only $6$ values $b \\in \\{4, \\dots, 9\\}$ since $c \\le 9$.',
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
      'Split the fraction into $(p(n)/n) \\cdot (q(n)/n)$ and evaluate each limit with Theorem 3.3(b). Then simplify the product using change of base.',
    keyIdea:
      'Split the ratio into $(p(n)/n)(q(n)/n)$ so each piece converges to a single logarithm by Theorem 3.3(b). Multiplying them cancels the intermediate base $6$.',
    steps: [
      {
        label: '1. Express p(n) and q(n) using Theorem 3.3(a)',
        whyMove:
          'Write both digit counts as floor logarithms, then factor $p(n)q(n)/n^2$ into two separate ratios.',
        lines: [
          {
            math: 'p(n) = D_6(8^n) = \\lfloor n \\log_6 8 \\rfloor + 1, \\qquad q(n) = D_4(6^n) = \\lfloor n \\log_4 6 \\rfloor + 1',
            reason: 'Apply the digit-length formula (Theorem 3.3(a)) to $8^n$ in base $6$ and $6^n$ in base $4$.',
          },
          {
            math: '\\frac{p(n) q(n)}{n^2} = \\frac{p(n)}{n} \\cdot \\frac{q(n)}{n}',
            reason: 'Separating the two factors lets us find each limit on its own.',
            highlight: true,
          },
        ],
        math: [
          'p(n) = D_6(8^n) = \\lfloor n \\log_6 8 \\rfloor + 1, \\qquad q(n) = D_4(6^n) = \\lfloor n \\log_4 6 \\rfloor + 1',
        ],
        note: 'Theorem 3.3(a) turns both digit counts into linear multiples of $n$ plus a rounding error between $0$ and $1$.',
        tag: 'u18l-def',
        chips: [{ text: '$p(n) = \\lfloor n\\log_6 8 \\rfloor + 1$', tone: 'blue', tag: 'u18l-def' }],
      },
      {
        label: '2. Take individual limits via Theorem 3.3(b)',
        whyMove: 'Trap each ratio within $1/n$ of its logarithm so the floor error vanishes as $n$ grows.',
        lines: [
          {
            math: '\\log_6 8 < \\frac{p(n)}{n} \\le \\log_6 8 + \\frac{1}{n}, \\qquad \\log_4 6 < \\frac{q(n)}{n} \\le \\log_4 6 + \\frac{1}{n}',
            reason: 'Because $x < \\lfloor x \\rfloor + 1 \\le x + 1$, dividing by $n$ shrinks the floor error into $(0, 1/n]$.',
          },
          {
            math: '\\lim_{n \\to \\infty} \\frac{p(n)}{n} = \\log_6 8, \\qquad \\lim_{n \\to \\infty} \\frac{q(n)}{n} = \\log_4 6',
            reason: 'The Squeeze Theorem (Theorem 3.3(b)) gives both limits directly.',
            highlight: true,
          },
        ],
        math: [
          '\\lim_{n \\to \\infty} \\frac{p(n)}{n} = \\log_6 8, \\qquad \\lim_{n \\to \\infty} \\frac{q(n)}{n} = \\log_4 6',
        ],
        note: 'Dividing by $n$ sends the floor error to $0$, so Theorem 3.3(b) gives $p(n)/n \\to \\log_6 8$ and $q(n)/n \\to \\log_4 6$.',
        tag: 'u18l-sep',
        chips: [{ text: '$p(n)/n \\to \\log_6 8,\\; q(n)/n \\to \\log_4 6$', tone: 'violet', tag: 'u18l-sep' }],
      },
      {
        label: '3. Evaluate the product via change of base',
        whyMove:
          'Convert both logarithms to natural logs so $\\ln 6$ cancels and only powers of $2$ remain.',
        lines: [
          {
            math: '\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2} = (\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 6} \\cdot \\frac{\\ln 6}{\\ln 4}',
            reason: 'Multiply the two finite limits and rewrite each logarithm using $\\ln$.',
          },
          {
            math: '= \\frac{\\ln(2^3)}{\\ln(2^2)} = \\frac{3 \\ln 2}{2 \\ln 2} = \\frac{3}{2} \\quad \\text{(Option C)}',
            reason: 'Cancel $\\ln 6$ and then $\\ln 2 > 0$ to reach the exact limit $3/2$.',
            highlight: true,
          },
        ],
        math: [
          '\\lim_{n \\to \\infty} \\frac{p(n) q(n)}{n^2} = (\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 6} \\cdot \\frac{\\ln 6}{\\ln 4} = \\frac{3 \\ln 2}{2 \\ln 2} = \\frac{3}{2} \\quad \\text{(Option C)}',
        ],
        note: 'By the product limit law and change of base, $\\ln 6$ cancels out and leaves $\\frac{\\ln 8}{\\ln 4} = \\frac{3}{2}$, which is Option (C).',
        isKeyManipulation: true,
        tag: 'u18l-tel',
        chips: [{ text: '$(\\log_6 8)(\\log_4 6) = 3/2$ · Option (C)', tone: 'gold', tag: 'u18l-tel' }],
      },
    ],
    takeaway:
      'Replace $D_b(a^n)/n$ by $\\log_b a$ via Theorem 3.3(b), then use change of base to cancel shared numbers across factors.',
    pitfall:
      'Flipping base and argument turns $(\\log_6 8)(\\log_4 6) = \\frac{\\ln 8}{\\ln 4} = \\frac{3}{2}$ upside down into $\\frac{2}{3}$. Keep $\\log_b a = \\frac{\\ln a}{\\ln b}$ straight.',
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
      'Use $6 = 2 \\cdot 3$: only one digit from $\\{2, 3, 9\\}$ can go in the units place. Since $3$ and $9$ vanish mod $3$, count by how many of the first five digits are $2$.',
    keyIdea:
      'Divisibility by $2$ forces the last digit to be $2$. Modulo $3$, both $3$ and $9$ contribute $0$, so only the count of $2$s in the first five slots matters.',
    steps: [
      {
        label: '1. Split 6 = 2 · 3 and fix units digit d₀ = 2',
        whyMove:
          'Test $2$ and $3$ separately; because $2$ is the only even digit allowed, the units place is locked right away.',
        lines: [
          {
            math: 'N = \\overline{d_5 d_4 d_3 d_2 d_1 d_0} \\; (d_i \\in \\{2, 3, 9\\}), \\qquad 6 \\mid N \\iff 2 \\mid N \\text{ and } 3 \\mid S(N)',
            reason: 'Since $\\gcd(2, 3) = 1$, combine Theorem 1.8(c) with the $2$- and $3$-tests from Theorem 3.8(a),(f).',
          },
          {
            math: '2 \\mid N \\iff d_0 \\text{ even} \\implies d_0 = 2',
            reason: 'Neither $3$ nor $9$ is even, so $d_0$ must be $2$ and the first five digits are chosen from $\\{2, 3, 9\\}$.',
            highlight: true,
          },
        ],
        math: [
          'N = \\overline{d_5 d_4 d_3 d_2 d_1 d_0} \\; (d_i \\in \\{2, 3, 9\\}), \\qquad 6 \\mid N \\iff 2 \\mid N \\text{ and } 3 \\mid S(N)',
          '\\text{Only even digit in } \\{2, 3, 9\\} \\text{ is } 2 \\implies d_0 = 2',
        ],
        note: 'Because $2$ is the only even digit in $\\{2, 3, 9\\}$, divisibility by $2$ forces $d_0 = 2$, leaving five digits to pick so that $3 \\mid S(N)$.',
        tag: 'u16m-2',
        chips: [{ text: '$d_0 = 2$', tone: 'blue', tag: 'u16m-2' }],
      },
      {
        label: '2. Parameterize by the multiplicity k of digit 2 in the first five places',
        whyMove:
          'Ignore the $3$s and $9$s modulo $3$, and let $k$ count how many of the first five digits equal $2$.',
        lines: [
          {
            math: 'k := \\#\\{i \\in \\{1, \\dots, 5\\} : d_i = 2\\}, \\qquad 3 \\equiv 9 \\equiv 0 \\pmod{3} \\implies S(N) \\equiv 2(k + 1) \\pmod{3}',
            reason: 'Together with $d_0 = 2$, there are $k + 1$ twos in $N$, while every $3$ and $9$ adds $0 \\pmod{3}$.',
          },
          {
            math: '3 \\mid 2(k + 1) \\xrightarrow{\\gcd(2, 3) = 1} 3 \\mid (k + 1) \\quad (0 \\le k \\le 5) \\iff k \\in \\{2, 5\\}',
            reason: 'Among $k \\in \\{0, 1, 2, 3, 4, 5\\}$, only $k = 2$ and $k = 5$ make $k + 1$ a multiple of $3$.',
            highlight: true,
          },
        ],
        math: [
          'k := \\#\\{i \\in \\{1, \\dots, 5\\} : d_i = 2\\}, \\qquad 3 \\equiv 9 \\equiv 0 \\pmod 3 \\implies S(N) \\equiv 2(k + 1) \\pmod 3',
          '3 \\mid S(N) \\iff 3 \\mid (k + 1) \\; (0 \\le k \\le 5) \\iff k \\in \\{2, 5\\}',
        ],
        note: 'Because $3$ and $9$ add $0 \\pmod 3$, the digit sum depends only on how many $2$s appear among $d_1, \\dots, d_5$. Thus $3 \\mid 2(k + 1)$ leaves $k \\in \\{2, 5\\}$.',
        isKeyManipulation: true,
        tag: 'u16m-k',
        chips: [{ text: '$k \\in \\{2, 5\\}$', tone: 'gold', tag: 'u16m-k' }],
      },
      {
        label: '3. Sum the binomial counts for k = 2 and k = 5',
        whyMove: 'Choose which positions hold $2$, then fill the remaining slots independently with $3$ or $9$.',
        lines: [
          {
            math: '\\text{Fixed } k:\\; \\binom{5}{k} \\text{ slots for } 2, \\quad 2^{5 - k} \\text{ choices from } \\{3, 9\\} \\text{ for the remaining slots}',
            reason: 'Zero is not in the digit set, so every assignment produces a valid $6$-digit number.',
          },
          {
            math: '\\binom{5}{2} 2^3 + \\binom{5}{5} 2^0 = 10 \\cdot 8 + 1 \\cdot 1 = 81 \\quad \\text{(Option C)}',
            reason: 'Add the counts for $k = 2$ and $k = 5$ to get $81$ valid numbers.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{5}{2} 2^3 + \\binom{5}{5} 2^0 = 10 \\cdot 8 + 1 \\cdot 1 = 81 \\quad \\text{(Option C)}',
        ],
        note: 'For each valid $k$, choose the $k$ slots for $2$ in $\\binom{5}{k}$ ways and fill the rest from $\\{3, 9\\}$ in $2^{5-k}$ ways, giving $80 + 1 = 81$, Option (C).',
        tag: 'u16m-cnt',
        chips: [{ text: '$\\binom{5}{2}2^3 + \\binom{5}{5}2^0 = 81$ · Option (C)', tone: 'green', tag: 'u16m-cnt' }],
      },
    ],
    takeaway:
      'When most allowed digits are $0 \\pmod{3}$, count strings by how many copies of the nonzero-residue digit appear rather than assuming an equal $1/3$ split.',
    pitfall:
      'Guessing $3^5 / 3 = 81$ works here purely by luck. Since $\\{2, 3, 9\\}$ is lopsided mod $3$, the true counts for remainders $0, 1, 2$ are $81, 90,$ and $72$.',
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
      'Try $N = 2, 4, 8$ by hand to spot who survives. On a circle of size $2^m$, track which entry is deleted last in Round 1 and who starts Round 2.',
    keyIdea:
      'Since $128 = 2^7$ is an even power of $2$, one full lap deletes the last seat right before $1$. Every round halves the circle while keeping $1$ in the starting spot.',
    steps: [
      {
        label: '1. Formulate the power-of-2 induction hypothesis',
        whyMove:
          'State the claim for arbitrary labels $(x_0, \\dots, x_{2^m - 1})$ so Round 2 has the exact same setup on half as many seats.',
        lines: [
          {
            math: '\\text{Claim: on } (x_0, x_1, \\dots, x_{2^m - 1}) \\text{ with skip } x_0,\\text{ delete } x_1,\\dots,\\text{ the survivor is } x_0',
            reason: 'Using generic labels lets us apply the induction hypothesis directly to the survivors of Round 1.',
          },
          {
            math: '\\text{Base case } m = 0:\\; (x_0) \\text{ has } 2^0 = 1 \\text{ element} \\implies \\text{survivor is } x_0',
            reason: 'With one seat, no deletions happen and $x_0$ wins immediately.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Circle of } 2^m \\text{ elements } (x_0, x_1, \\dots, x_{2^m - 1}):\\; \\text{skip } x_0, \\text{ delete } x_1, \\dots \\implies \\text{survivor is } x_0',
        ],
        note: 'For the base case $m = 0$, the circle has only $2^0 = 1$ element $(x_0)$, so no deletion occurs and $x_0$ survives.',
        tag: 'ring',
        chips: [{ text: '$128 = 2^7$', tone: 'blue', tag: 'ring' }],
      },
      {
        label: '2. Round 1 deletes odd-indexed entries and resets to x₀',
        whyMove:
          'Check who gets deleted at the end of the first lap: an even circle size $2^m$ hands the skip turn right back to $x_0$.',
        lines: [
          {
            math: '\\text{Skip } x_0, x_2, \\dots, x_{2^m - 2}; \\qquad \\text{Delete } x_1, x_3, \\dots, x_{2^m - 1}',
            reason: 'Because $2^m$ is even for $m \\ge 1$, the first lap removes every odd-indexed seat.',
          },
          {
            math: 'x_{2^m - 1} \\text{ deleted last} \\implies \\text{next action skips } x_0 \\text{ and deletes } x_2',
            reason: 'Round 2 starts with the exact same skip-delete rule on the $2^{m-1}$ survivors headed by $x_0$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Skip } x_0, x_2, \\dots, x_{2^m - 2}; \\qquad \\text{Delete } x_1, x_3, \\dots, x_{2^m - 1}',
          'x_{2^m - 1} \\text{ deleted last} \\implies \\text{next action skips } x_0 \\text{ and deletes } x_2',
        ],
        note: 'Because $2^m$ is even, $x_{2^m - 1}$ is deleted right before $x_0$. The next move skips $x_0$ and deletes $x_2$, repeating the same game on $2^{m-1}$ seats.',
        isKeyManipulation: true,
        tag: 'round1',
        chips: [{ text: '$2^m \\to 2^{m-1}$ with same head $x_0$', tone: 'gold', tag: 'round1' }],
      },
      {
        label: '3. Halve repeatedly down to survivor J(128) = 1',
        whyMove: 'Apply the induction hypothesis to the $2^{m-1}$ survivors, then plug in $m = 7$.',
        lines: [
          {
            math: '\\text{Induction on } (x_0, x_2, \\dots, x_{2^m - 2}) \\implies \\text{survivor is } x_0 \\quad (\\forall\\, m \\ge 0)',
            reason: 'By induction, the starting label $x_0$ survives on every power-of-$2$ circle.',
          },
          {
            math: 'm = 7,\\; 2^7 = 128,\\; x_0 = 1 \\implies J(128) = 1 \\quad \\text{(Option A)}',
            reason: 'Setting $m = 7$ and $x_0 = 1$ gives $1$ as the final survivor.',
            highlight: true,
          },
        ],
        math: [
          'm = 7,\\; 2^7 = 128,\\; x_0 = 1 \\implies J(128) = 1 \\quad \\text{(Option A)}',
        ],
        note: 'Halving $128 \\to 64 \\to 32 \\to \\dots \\to 1$ keeps $x_0 = 1$ at the head of every round, so $J(128) = 1$, Option (A).',
        tag: 'surv',
        chips: [{ text: '$J(128) = 1$ · Option (A)', tone: 'green', tag: 'surv' }],
      },
      {
        label: '4. General binary left-rotation formula J(n) = 2ℓ + 1',
        whyMove:
          'For any $n = 2^m + \\ell$, delete the first $\\ell$ even numbers so a $2^m$-seat circle remains, then read off its new starting seat.',
        lines: [
          {
            math: 'n = 2^m + \\ell \\; (0 \\le \\ell < 2^m):\\quad \\text{delete } 2, 4, \\dots, 2\\ell \\implies 2^m \\text{ elements remain, headed by } x_0\' = 2\\ell + 1',
            reason: 'Since $2\\ell + 1 \\le 2^m + \\ell = n$, we reach $2^m$ survivors before wrapping past $n$.',
          },
          {
            math: '\\text{Power-of-2 invariance on the remaining } 2^m \\text{ circle} \\implies J(n) = x_0\' = 2\\ell + 1',
            reason: 'By Step 3, whoever sits at the starting seat $x_0\' = 2\\ell + 1$ now survives.',
          },
          {
            math: 'n = (1 b_{m-1} \\dots b_0)_2 = 2^m + \\ell \\implies J(n) = 2\\ell + 1 = (b_{m-1} \\dots b_0 1)_2',
            reason: 'Dropping $2^m$, doubling, and adding $1$ moves the leading binary $1$-bit to the units place (Def 3.2).',
            highlight: true,
          },
        ],
        math: [
          'n = 2^m + \\ell \\; (0 \\le \\ell < 2^m):\\quad \\text{first } \\ell \\text{ deletions land at } x_0\' = 2\\ell + 1 \\text{ with } 2^m \\text{ left}',
          'n = (1 b_{m-1}\\dots b_0)_2 \\implies J(n) = (b_{m-1}\\dots b_0 1)_2 = 2\\ell + 1',
        ],
        note: 'For general $n = 2^m + \\ell$ ($0 \\le \\ell < 2^m$), removing $2, 4, \\dots, 2\\ell$ leaves $2^m$ seats starting at $2\\ell + 1$. Step 3 then yields $J(n) = 2\\ell + 1$, a left-rotation of the binary digits of $n$.',
        isKeyManipulation: true,
        tag: 'bits',
        chips: [{ text: '$(1b\\dots)_2 \\mapsto (b\\dots 1)_2$', tone: 'violet', tag: 'bits' }],
      },
    ],
    takeaway:
      'Write $N = 2^m + \\ell$ ($0 \\le \\ell < 2^m$): the skip-$1$-delete-$2$ survivor is $J(N) = 2\\ell + 1$, so every power of $2$ leaves $1$.',
    pitfall:
      'Check which number is deleted first. Deleting $2$ first leaves $1$ on a power-of-$2$ circle, whereas deleting $1$ first shifts the game so $2^m$ survives.',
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
      'Write the first term as $2^{-k}$ and ratio as $2^{-m}$ ($m \\ge 1$), sum the series, and set it equal to $1/q$ for odd $q$. Compare powers of $2$ on both sides.',
    keyIdea:
      'Any convergent geometric series from $\\{2^{-n}\\}$ sums to $2^{m-k}/(2^m - 1)$. Equating this to $1/q$ for odd $q$ cancels the power of $2$ and forces $q = 2^m - 1$.',
    steps: [
      {
        label: '1. Parameterize first term 2⁻ᵏ and ratio 2⁻ᵐ',
        whyMove:
          'Express the first term and ratio as negative powers of $2$, then write the geometric sum as one fraction.',
        lines: [
          {
            math: '\\text{First term } 2^{-k} \\; (k \\in \\mathbb{Z}_{\\ge 0}), \\qquad \\text{ratio } 2^{-m} \\; (m \\in \\mathbb{Z}_{>0})',
            reason: 'Convergence requires ratio $< 1$, and both the first and second terms lie in $\\{2^{-n} : n \\ge 0\\}$.',
          },
          {
            math: '\\sum_{n=0}^{\\infty} 2^{-k} (2^{-m})^n = \\frac{2^{-k}}{1 - 2^{-m}} = \\frac{2^{m - k}}{2^m - 1}',
            reason: 'Sum the infinite geometric series and multiply numerator and denominator by $2^m$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{First term } 2^{-k} \\; (k \\ge 0), \\qquad \\text{ratio } 2^{-m} \\; (m \\ge 1)',
          '\\sum_{n=0}^{\\infty} 2^{-k} (2^{-m})^n = \\frac{2^{-k}}{1 - 2^{-m}} = \\frac{2^{m-k}}{2^m - 1}',
        ],
        note: 'Because every term is a nonpositive power of $2$ and the ratio must lie below $1$, the series starts at $2^{-k}$ with ratio $2^{-m}$ ($m \\ge 1$) and sums to $2^{m-k}/(2^m - 1)$.',
        tag: 'u20g-sum',
        chips: [{ text: 'Sum $= \\frac{2^{m-k}}{2^m - 1}$', tone: 'blue', tag: 'u20g-sum' }],
      },
      {
        label: '2. Compare parity against 1/q for odd q',
        whyMove:
          'Cross-multiply against $1/q$ and match even and odd factors: both $q$ and $2^m - 1$ are odd, so the factor $2^{m-k}$ must be $1$.',
        lines: [
          {
            math: '\\frac{2^{m - k}}{2^m - 1} = \\frac{1}{q} \\; (q \\in \\{5, 7, 9, 11\\}) \\implies \\begin{cases} q \\cdot 2^{m - k} = 2^m - 1 & \\text{if } m \\ge k, \\\\ q = 2^{k - m}(2^m - 1) & \\text{if } k > m. \\end{cases}',
            reason: 'Clear denominators according to the sign of $m - k$ so both sides are positive integers.',
          },
          {
            math: 'q \\text{ and } 2^m - 1 \\text{ both odd } (m \\ge 1) \\implies m - k = 0 \\implies k = m,\\; q = 2^m - 1',
            reason: 'Any nonzero power of $2$ makes one side even while the other stays odd, so $k = m$ and $q = 2^m - 1$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{2^{m - k}}{2^m - 1} = \\frac{1}{q} \\; (q \\in \\{5, 7, 9, 11\\}) \\implies \\begin{cases} q \\cdot 2^{m-k} = 2^m - 1 & \\text{if } m \\ge k, \\\\ q = 2^{k-m}(2^m - 1) & \\text{if } k > m. \\end{cases}',
          'q,\\; 2^m - 1 \\text{ both odd} \\implies m - k = 0 \\implies k = m,\\; q = 2^m - 1',
        ],
        note: 'Since $q$ and $2^m - 1$ are both odd for $m \\ge 1$, Theorem 2.13(1) forbids any positive power of $2$ on either side. Hence $k = m$ and $q = 2^m - 1$.',
        isKeyManipulation: true,
        tag: 'u20g-v2',
        chips: [{ text: '$q = 2^m - 1$ (Mersenne)', tone: 'gold', tag: 'u20g-v2' }],
      },
      {
        label: '3. Identify the unique Mersenne denominator q = 7 = 2³ − 1',
        whyMove: 'Check which of the four answer choices has the form $2^m - 1$ and write out its series.',
        lines: [
          {
            math: '\\{2^m - 1 : m \\ge 1\\} = \\{1, 3, 7, 15, \\dots\\} \\implies \\{5, 7, 9, 11\\} \\cap \\{2^m - 1\\} = \\{7\\}',
            reason: 'Only $7 = 2^3 - 1$ among $\\{5, 7, 9, 11\\}$ is a binary repunit $2^m - 1$ (Def 3.10).',
          },
          {
            math: '\\sum_{n=1}^{\\infty} 2^{-3n} = \\frac{1}{8} + \\frac{1}{64} + \\frac{1}{512} + \\dots = \\frac{1}{7} = (0.\\overline{001})_2 \\quad \\text{(Option B)}',
            reason: 'Setting $k = m = 3$ builds the exact series summing to $1/7$.',
            highlight: true,
          },
        ],
        math: [
          '7 = 2^3 - 1 \\in \\{5, 7, 9, 11\\}, \\qquad \\sum_{n=1}^{\\infty} 2^{-3n} = \\frac{1}{8} + \\frac{1}{64} + \\frac{1}{512} + \\dots = \\frac{1}{7} = (0.\\overline{001})_2',
        ],
        note: 'Among $5, 7, 9,$ and $11$, only $7 = 2^3 - 1$ fits $2^m - 1$, achieved by $\\sum_{n=1}^{\\infty} 2^{-3n} = 1/7$, Option (B).',
        tag: 'u20g-ans',
        chips: [{ text: '$\\frac{1}{7}$ · Option (B)', tone: 'green', tag: 'u20g-ans' }],
      },
    ],
    takeaway:
      'A single repeating binary $1$-bit every $m$ places sums to $\\sum_{j=1}^{\\infty} 2^{-mj} = \\frac{1}{2^m - 1}$, picking out Mersenne denominators like $7 = 2^3 - 1$.',
    pitfall:
      'Every fraction $1/q$ has a repeating binary expansion, such as $\\frac{1}{5} = (0.\\overline{0011})_2$, but two $1$-bits per period take two geometric series rather than one.',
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
      'Pull out the two-digit block to write $N = \\overline{xy} \\cdot 10101$, then factor $10101$. Ask what $N = a^b$ ($b \\ge 2$) demands from every prime that divides $10101$ once.',
    keyIdea:
      'Factor out the repeating chunk to get $\\overline{xyxyxy} = \\overline{xy} \\cdot 10101$. Since $10101$ is square-free, a perfect power must copy all of $10101$ into the tiny factor $\\overline{xy}$.',
    steps: [
      {
        label: '1. Factor three repeated blocks via base-100 place value',
        whyMove:
          'Pull out the repeating pair $\\overline{xy}$ so $N$ splits into a big fixed constant and a small two-digit number.',
        lines: [
          {
            math: '10 \\le \\overline{xy} = 10x + y \\le 99 \\qquad (1 \\le x \\le 9,\\; 0 \\le y \\le 9)',
            reason: 'A $6$-digit number has leading digit $x \\ge 1$, so the two-digit block lies in $[10, 99]$.',
          },
          {
            math: 'N = \\overline{xyxyxy} = \\overline{xy} \\cdot 10^4 + \\overline{xy} \\cdot 10^2 + \\overline{xy} = \\overline{xy} \\cdot 10101',
            reason: 'Read $\\overline{xyxyxy}$ in base $100$ and factor out $\\overline{xy}$.',
            highlight: true,
          },
        ],
        math: [
          '10 \\le \\overline{xy} = 10x + y \\le 99 \\quad (1 \\le x \\le 9,\\; 0 \\le y \\le 9)',
          'N = \\overline{xyxyxy} = \\overline{xy} \\cdot (10^4 + 10^2 + 1) = \\overline{xy} \\cdot 10101',
        ],
        note: 'Grouping digits in pairs writes $\\overline{xyxyxy}$ in base $100$ as three copies of $\\overline{xy}$, factoring out $10101$.',
        tag: 'cmi13-fac',
        chips: [{ text: '$N = \\overline{xy} \\cdot 10101$', tone: 'blue', tag: 'cmi13-fac' }],
      },
      {
        label: '2. Factor 10101 = 3 · 7 · 13 · 37 into distinct primes',
        whyMove: 'Factor $10101$ completely to see that none of its primes are repeated.',
        lines: [
          {
            math: '10101 = \\frac{10^6 - 1}{99} = \\frac{111111}{11} = \\frac{3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37}{11}',
            reason: 'Use the repunit factorization $R_6 = 111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ from Problem L1.4(a).',
          },
          {
            math: '10101 = 3 \\cdot 7 \\cdot 13 \\cdot 37 \\qquad \\bigl(v_p(10101) = 1 \\text{ for each } p \\in \\{3, 7, 13, 37\\}\\bigr)',
            reason: 'All four primes appear to exponent $1$, so $10101$ is square-free.',
            highlight: true,
          },
        ],
        math: [
          '10101 = \\frac{10^6 - 1}{99} = \\frac{R_6}{11} = 3 \\cdot 7 \\cdot 13 \\cdot 37 \\quad (\\text{all exponents equal } 1)',
        ],
        note: 'Dividing $R_6 = 111111 = 3 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 37$ (Problem L1.4(a)) by $11$ leaves four distinct primes, each to the first power.',
        tag: 'cmi13-sf',
        chips: [{ text: '$10101 = 3\\cdot 7\\cdot 13\\cdot 37$', tone: 'violet', tag: 'cmi13-sf' }],
      },
      {
        label: '3. Compare p-adic valuations on each prime divisor of 10101',
        whyMove:
          'Every prime in a $b$-th power ($b \\ge 2$) appears at least twice, so $\\overline{xy}$ must supply a second copy of each prime in $10101$.',
        lines: [
          {
            math: 'N = a^b \\; (b \\ge 2),\\; p \\in \\{3, 7, 13, 37\\} \\implies p \\mid a^b \\xrightarrow{\\text{Lem 2.6}} p \\mid a \\implies v_p(N) = b\\, v_p(a) \\ge b \\ge 2',
            reason: 'By Euclid\'s Lemma (Lem 2.6), each prime dividing $a^b$ divides $a$, so its exponent in $N$ is at least $b \\ge 2$.',
          },
          {
            math: 'v_p(\\overline{xy}) = v_p(N) - v_p(10101) \\ge 2 - 1 = 1 \\implies p \\mid \\overline{xy} \\quad (\\forall\\, p \\in \\{3, 7, 13, 37\\})',
            reason: 'Since $v_p(10101) = 1$, additivity of $v_p$ (Thm 2.13) forces all four primes $3, 7, 13, 37$ to divide $\\overline{xy}$.',
            highlight: true,
          },
        ],
        math: [
          'N = a^b \\; (b \\ge 2), \\quad p \\in \\{3, 7, 13, 37\\} \\implies p \\mid N = a^b \\implies p \\mid a \\implies v_p(N) = b v_p(a) \\ge b \\ge 2',
          'v_p(\\overline{xy}) = v_p(N) - v_p(10101) \\ge 2 - 1 = 1 \\implies p \\mid \\overline{xy}',
        ],
        note: 'If $N = a^b$ ($b \\ge 2$), each $p \\in \\{3, 7, 13, 37\\}$ has $v_p(N) \\ge 2$ while $v_p(10101) = 1$, forcing $v_p(\\overline{xy}) \\ge 1$ for all four primes.',
        isKeyManipulation: true,
        tag: 'cmi13-vp',
        chips: [{ text: '$v_p(\\overline{xy}) \\ge 2 - 1 = 1$', tone: 'gold', tag: 'cmi13-vp' }],
      },
      {
        label: '4. Derive a size contradiction against 10 ≤ xy ≤ 99',
        whyMove: 'Multiply the four prime divisors together to show $10101$ would have to divide a two-digit number.',
        lines: [
          {
            math: '3 \\mid \\overline{xy},\\; 7 \\mid \\overline{xy},\\; 13 \\mid \\overline{xy},\\; 37 \\mid \\overline{xy} \\xrightarrow{\\text{Thm 1.8(c)}} 3 \\cdot 7 \\cdot 13 \\cdot 37 = 10101 \\mid \\overline{xy}',
            reason: 'Distinct primes are pairwise coprime, so their product $10101$ divides $\\overline{xy}$ by Theorem 1.8(c).',
          },
          {
            math: '10 \\le \\overline{xy} \\le 99 < 10101 \\quad (\\text{contradicts Thm 1.5(f)}) \\implies N \\neq a^b',
            reason: 'No positive integer at most $99$ is divisible by $10101$ (Thm 1.5(f)), so $N$ cannot be a perfect power.',
            highlight: true,
          },
        ],
        math: [
          '3, 7, 13, 37 \\text{ distinct primes dividing } \\overline{xy} \\implies 3 \\cdot 7 \\cdot 13 \\cdot 37 = 10101 \\mid \\overline{xy}',
          '10 \\le \\overline{xy} \\le 99 < 10101 \\quad (\\text{contradicts Theorem 1.5(f)})',
        ],
        note: 'Because $3, 7, 13, 37$ are distinct primes, their product $10101$ must divide $\\overline{xy}$. That contradicts $10 \\le \\overline{xy} \\le 99$, so $N$ is never a perfect power.',
        tag: 'cmi13-con',
        chips: [{ text: '$10101 \\mid \\overline{xy} \\le 99$ (Impossible)', tone: 'green', tag: 'cmi13-con' }],
      },
    ],
    takeaway:
      'If $N = K \\cdot M$ with $K$ square-free and $K > M > 0$, then $N$ cannot be $a^b$ ($b \\ge 2$), because every prime in $K$ would have to divide $M$ too.',
    pitfall:
      'Checking just one prime like $37 \\mid \\overline{xy}$ still leaves $\\overline{xy} \\in \\{37, 74\\}$ to rule out. Combining all four primes of $10101$ finishes in one step.',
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
      'Rule out multiples of $10$, then write $n = p^k m$ with $p \\in \\{2, 5\\}$ and $\\gcd(m, 10) = 1$. Fix $p^k$ on the last $k$ digits first (WE 3.20), then repeat a padded block $m$ times.',
    keyIdea:
      'Every multiple of $10$ ends in $0$, so $10 \\nmid n$ is required. For any other $n = p^k m$, fix $p^k$ on the trailing digits, pad with $1$s to a period of $m$, and repeat $m$ times.',
    steps: [
      {
        label: '1. Necessity and coprime splitting n = pᵏ m',
        whyMove:
          'Exclude multiples of $10$ first; any remaining $n$ splits into one power of $2$ or $5$ times a factor coprime to $10$.',
        lines: [
          {
            math: '10 \\mid n \\implies 10 \\mid N \\text{ for every multiple } N \\implies \\text{units digit of } N \\text{ is } 0 \\; (\\text{impossible})',
            reason: 'Any positive multiple of a multiple of $10$ ends in $0$, so $10 \\nmid n$ is necessary.',
          },
          {
            math: '10 \\nmid n \\implies n = p^k m \\qquad (p \\in \\{2, 5\\},\\; k \\in \\mathbb{Z}_{\\ge 0},\\; \\gcd(m, 10) = 1)',
            reason: 'Since $2$ and $5$ cannot both divide $n$, pull out whichever prime power $p^k$ divides $n$.',
            highlight: true,
          },
        ],
        math: [
          '10 \\mid n \\implies \\text{every positive multiple ends in } 0 \\; (\\text{impossible})',
          '10 \\nmid n \\implies n = p^k m \\quad (p \\in \\{2, 5\\},\\; k \\in \\mathbb{Z}_{\\ge 0},\\; \\gcd(m, 10) = 1)',
        ],
        note: 'Multiples of $10$ always end in $0$, so $10 \\nmid n$ is necessary. Otherwise at most one of $2$ and $5$ divides $n$, giving $n = p^k m$ with $\\gcd(m, 10) = 1$.',
        tag: 'zf-nec',
        chips: [{ text: 'Answer: $10 \\nmid n$', tone: 'blue', tag: 'zf-nec' }],
      },
      {
        label: '2. Stage 1: build a k-digit zero-free multiple N₀ of pᵏ',
        whyMove:
          'Match $p^k$ on the rightmost $k$ digits first; any digits added on the left later will not disturb divisibility by $p^k$.',
        lines: [
          {
            math: 'k = 0:\\; N_0 = 0 \\text{ (empty block)}; \\qquad p = 5,\\; k \\ge 1:\\; \\text{WE 3.20 gives } k\\text{-digit odd-digit } N_0 \\text{ with } 5^k \\mid N_0',
            reason: 'If $k = 0$, no trailing suffix is needed; for $p = 5$ ($k \\ge 1$), WE 3.20 builds a $k$-digit odd-digit multiple of $5^k$.',
          },
          {
            math: 'p = 2:\\; 2 \\text{ (base } k = 1\\text{)}, \\qquad 1 \\cdot 10^k + N_0 = 2^k(5^k + N_0/2^k),\\; 2 \\cdot 10^k + N_0 = 2^k(2\\cdot 5^k + N_0/2^k)',
            reason: 'Inducting on $k$: since $5^k$ is odd, one of $5^k + N_0/2^k$ or $2\\cdot 5^k + N_0/2^k$ is even, lifting $2^k \\mid N_0$ to $2^{k+1}$.',
            highlight: true,
          },
        ],
        math: [
          'p = 5,\\; k \\ge 1:\\; \\text{WE 3.20 gives } k\\text{-digit odd-digit } N_0 \\text{ with } 5^k \\mid N_0',
          'p = 2:\\; \\text{prepending } 1 \\text{ or } 2 \\text{ to } N_0 \\text{ yields } 2^k(5^k + N_0/2^k) \\text{ or } 2^k(2\\cdot 5^k + N_0/2^k)',
        ],
        note: 'Take $N_0 = 0$ (empty suffix) for $k = 0$, WE 3.20 for $p = 5$, and prefix induction with digits $1$ or $2$ for $p = 2$ (since $5^k$ is odd, one choice makes the quotient even).',
        tag: 'zf-pk',
        chips: [{ text: 'Prefix-induct $p^k \\mid N_0$', tone: 'violet', tag: 'zf-pk' }],
      },
      {
        label: '3. Stage 2: pad to a period multiple s and repeat m times',
        whyMove:
          'Pad $N_0$ on the left with $1$s until its length $s$ satisfies $10^s \\equiv 1 \\pmod{m}$, then copy that block $m$ times.',
        lines: [
          {
            math: 'm = 1:\\; N = N_0 \\; (k \\ge 1) \\text{ or } N = 1 \\; (n = 1); \\qquad m \\ge 2:\\; s := (k + 1)\\operatorname{ord}_m(10) > k',
            reason: 'For $m = 1$ we are done; for $m \\ge 2$, $\\gcd(m, 10) = 1$ guarantees $\\operatorname{ord}_m(10)$ exists (Thm 3.5(c)), so $10^s \\equiv 1 \\pmod{m}$.',
          },
          {
            math: 'N_1 := \\underbrace{11\\dots 1}_{s - k} \\cdot 10^k + N_0 \\qquad (\\text{zero-free, exact length } s,\\; p^k \\mid N_1)',
            reason: 'Prepending $s - k \\ge 1$ ones keeps every digit nonzero and preserves $p^k \\mid N_1$ because $p^k \\mid 10^k$.',
          },
          {
            math: 'N := \\underbrace{\\overline{N_1 N_1 \\dots N_1}}_{m \\text{ copies}} = N_1\\bigl(1 + 10^s + 10^{2s} + \\dots + 10^{(m-1)s}\\bigr)',
            reason: 'Placing $m$ copies of $N_1$ side by side uses only nonzero digits.',
            highlight: true,
          },
        ],
        math: [
          's := (k + 1)\\operatorname{ord}_m(10) > k \\implies 10^s \\equiv 1 \\pmod m',
          'N_1 := \\underbrace{11\\dots 1}_{s - k} \\cdot 10^k + N_0 \\implies p^k \\mid N_1 \\; (\\text{zero-free, } s \\text{ digits})',
          'N := \\underbrace{\\overline{N_1 N_1 \\dots N_1}}_{m \\text{ copies}} = N_1\\bigl(1 + 10^s + \\dots + 10^{(m-1)s}\\bigr)',
        ],
        note: 'If $m = 1$, take $N = N_0$ (or $1$ if $n = 1$). For $m \\ge 2$, padding $N_0$ with $s - k$ ones keeps $p^k \\mid N_1$ while hitting length $s = (k + 1)\\operatorname{ord}_m(10)$.',
        isKeyManipulation: true,
        tag: 'zf-pad',
        chips: [{ text: '$N = N_1(1 + 10^s + \\dots + 10^{(m-1)s})$', tone: 'gold', tag: 'zf-pad' }],
      },
      {
        label: '4. Verify both pᵏ ∣ N and m ∣ N',
        whyMove: 'Check that $N$ is divisible by both $p^k$ and $m$, then combine them since they are coprime.',
        lines: [
          {
            math: 'p^k \\mid N_1 \\text{ and } N_1 \\mid N \\implies p^k \\mid N',
            reason: 'Divisibility by $p^k$ passes straight from $N_1$ to $N$.',
          },
          {
            math: '10^s \\equiv 1 \\pmod{m} \\implies 1 + 10^s + \\dots + 10^{(m-1)s} \\equiv \\underbrace{1 + \\dots + 1}_{m \\text{ terms}} = m \\equiv 0 \\pmod{m} \\implies m \\mid N',
            reason: 'Each of the $m$ shifted copies contributes $1 \\pmod{m}$, so their sum is a multiple of $m$.',
          },
          {
            math: '\\gcd(p^k, m) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} n = p^k m \\mid N \\quad (\\text{all digits of } N \\text{ nonzero})',
            reason: 'All digits of $N$ are nonzero, and coprimality (Thm 1.8(c)) merges $p^k \\mid N$ and $m \\mid N$ into $n \\mid N$.',
            highlight: true,
          },
        ],
        math: [
          'p^k \\mid N_1 \\implies p^k \\mid N',
          '10^s \\equiv 1 \\pmod m \\implies 1 + 10^s + \\dots + 10^{(m-1)s} \\equiv m \\equiv 0 \\pmod m \\implies m \\mid N',
          '\\gcd(p^k, m) = 1 \\implies n = p^k m \\mid N',
        ],
        note: 'Since $N_1$ has no zeros, $N$ has no zeros either. Both $p^k$ and $m$ divide $N$, and $\\gcd(p^k, m) = 1$ combines them into $n \\mid N$ by Theorem 1.8(c).',
        tag: 'zf-fin',
        chips: [{ text: '$n = p^k m \\mid N$', tone: 'green', tag: 'zf-fin' }],
      },
    ],
    takeaway:
      'To build restricted-digit multiples, split $n = p^k m$ ($p \\in \\{2, 5\\}$): fix $p^k$ on the last $k$ digits first, then pad to a period of $m$ and repeat $m$ times.',
    pitfall:
      'Confusing $10 \\nmid n$ with $\\gcd(n, 10) = 1$ wrongly rejects multiples of $2$ or $5$ alone, like $12 \\cdot 11 = 132$ or $15 \\cdot 9 = 135$.',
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
      'For (a), rewrite $S(x)$ as $S(10x) = S(5 \\cdot 2x)$ and apply Theorem 3.9. For (b), pick sparse multiples of $3$ like $10^m + 2$ whose quotient $x_m$ is packed with $3$s.',
    keyIdea:
      'Because $2 \\mid 10$, we can turn $2x$ back into $x$ via $S(x) = S(5 \\cdot 2x) \\le 5 S(2x)$. For $3$, carries in $3x_m = 10^m + 2$ collapse arbitrarily large digit sums down to $3$.',
    steps: [
      {
        label: '1. Part (a): relate S(x) to S(2x) via S(x) = S(10x)',
        whyMove:
          'Append a zero to $x$ so $2x$ appears as a factor of $10x = 5(2x)$, then apply subadditivity.',
        lines: [
          {
            math: 'S(x) = S(10x) = S(5 \\cdot 2x) \\le 5\\, S(2x)',
            reason: 'Multiplying by $10$ leaves $S$ unchanged, and Theorem 3.9(c) gives $S(5y) \\le 5 S(y)$.',
          },
          {
            math: 'S(2x) > 0 \\implies \\frac{S(x)}{S(2x)} \\le 5 \\qquad (\\forall\\, x \\in \\mathbb{Z}_{>0})',
            reason: 'Dividing by $S(2x) \\ge 1$ yields the upper bound $5$ for every positive integer $x$.',
            highlight: true,
          },
        ],
        math: [
          'S(x) = S(10x) = S(5 \\cdot 2x) \\le 5 \\, S(2x) \\implies \\frac{S(x)}{S(2x)} \\le 5',
        ],
        note: 'Appending a trailing zero preserves the digit sum, so $S(x) = S(10x) = S(5 \\cdot 2x) \\le 5 S(2x)$ by Theorem 3.9(c), giving $S(x)/S(2x) \\le 5$.',
        isKeyManipulation: true,
        tag: 'ds23-a',
        chips: [{ text: '$S(x) = S(5 \\cdot 2x) \\le 5 S(2x)$', tone: 'gold', tag: 'ds23-a' }],
      },
      {
        label: '2. Part (a): verify sharpness at x = 5',
        whyMove: 'Test $x = 5$ to show equality actually occurs, so $5$ cannot be lowered.',
        lines: [
          {
            math: 'x = 5 \\implies S(5) = 5,\\; S(2 \\cdot 5) = S(10) = 1 \\implies \\frac{S(5)}{S(10)} = 5',
            reason: 'At $x = 5$ the ratio equals $5$, proving the bound is sharp.',
            highlight: true,
          },
        ],
        math: [
          'x = 5 \\implies \\frac{S(5)}{S(10)} = \\frac{5}{1} = 5',
        ],
        note: 'At $x = 5$ we have $S(5) = 5$ and $S(10) = 1$, so $S(5)/S(10) = 5$ and no smaller upper bound can work.',
        tag: 'ds23-sh',
        chips: [{ text: 'Sharp at $x = 5$', tone: 'blue', tag: 'ds23-sh' }],
      },
      {
        label: '3. Part (b): construct the family 3xₘ = 10ᵐ + 2',
        whyMove:
          'Pick $3x_m = 10^m + 2$ so $S(3x_m)$ stays fixed at $3$ while dividing by $3$ fills $x_m$ with $m$ nonzero digits.',
        lines: [
          {
            math: 'S(10^m + 2) = 1 + 2 = 3 \\xrightarrow{\\text{Thm 3.8(a)}} 3 \\mid (10^m + 2) \\quad (\\forall\\, m \\ge 1)',
            reason: 'By Theorem 3.8(a), $x_m := (10^m + 2)/3$ is a positive integer for every $m \\ge 1$, with $S(3x_m) = 3$.',
          },
          {
            math: 'x_m = \\frac{10^m - 1}{3} + 1 = \\underbrace{33\\dots 3}_{m - 1 \\text{ threes}}4 \\implies S(x_m) = 3(m - 1) + 4 = 3m + 1',
            reason: 'Since $(10^m - 1)/3 = \\overline{33\\dots 3}$, adding $1$ only changes the last digit to $4$.',
          },
          {
            math: '\\frac{S(x_m)}{S(3 x_m)} = \\frac{3m + 1}{3} > m \\xrightarrow{m \\to \\infty} \\infty',
            reason: 'Because $m$ can be arbitrarily large, $S(x)/S(3x)$ has no upper bound.',
            highlight: true,
          },
        ],
        math: [
          'x_m := \\frac{10^m + 2}{3} = \\underbrace{33\\dots 3}_{m - 1 \\text{ threes}}4, \\qquad 3 x_m = 10^m + 2 = 1\\underbrace{00\\dots 0}_{m - 1}2',
          'S(x_m) = 3(m - 1) + 4 = 3m + 1, \\quad S(3 x_m) = 1 + 2 = 3 \\implies \\frac{S(x_m)}{S(3 x_m)} = \\frac{3m + 1}{3} > m \\to \\infty',
        ],
        note: 'Because $10^m + 2$ has digit sum $3$, $x_m = (10^m + 2)/3 = \\overline{33\\dots 34}$ is an integer with $S(x_m) = 3m + 1$ and $S(3x_m) = 3$, so the ratio grows without bound.',
        isKeyManipulation: true,
        tag: 'ds23-b',
        chips: [{ text: '$S(x_m)/S(3x_m) = (3m+1)/3 \\to \\infty$', tone: 'green', tag: 'ds23-b' }],
      },
    ],
    takeaway:
      'In base $10$, $S(x)/S(kx)$ stays bounded only when $k$ has no prime factors outside $\\{2, 5\\}$; otherwise sparse multiples of $k$ collapse huge digit sums through carries.',
    pitfall:
      'Mixing up $S(2x) \\le 2S(x)$ with $S(x)/S(2x) \\le 5$ goes in the wrong direction. Bounding $S(x)$ above needs $10x = 5(2x)$, which works for $2$ and $5$ but not $3$.',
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
      'Use $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ from Lemma 3.11(b). Pick an infinite list of indices that are pairwise coprime so every pair reduces to $R_1 = 1$.',
    keyIdea:
      'By Lemma 3.11(b), $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$ and $R_1 = 1$. Indexing repunits by the primes $p_1 < p_2 < \\dots$ gives an infinite pairwise coprime subsequence at once.',
    steps: [
      {
        label: '1. Recall the repunit GCD identity from Lemma 3.11',
        whyMove:
          'Turn coprimality of repunits into coprimality of their indices using Lemma 3.11(b).',
        lines: [
          {
            math: '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\qquad (\\forall\\, m, n \\in \\mathbb{Z}_{>0})',
            reason: 'Apply the repunit GCD law (Lemma 3.11(b)) in base $10$.',
          },
          {
            math: '\\gcd(m, n) = 1 \\implies \\gcd(R_m, R_n) = R_1 = 1',
            reason: 'Any pair of coprime indices automatically gives a pair of coprime repunits.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(R_m, R_n) = R_{\\gcd(m, n)} \\quad (\\forall\\, m, n \\in \\mathbb{Z}_{>0}), \\qquad R_1 = 1',
        ],
        note: 'By Lemma 3.11(b), $\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$. Since $R_1 = 1$, two repunits are coprime whenever their indices are coprime.',
        tag: 'pc-law',
        chips: [{ text: '$\\gcd(R_m, R_n) = R_{\\gcd(m, n)}$', tone: 'blue', tag: 'pc-law' }],
      },
      {
        label: '2. Select the infinite prime-indexed subsequence',
        whyMove: 'Pick the prime numbers as our index set so there are infinitely many terms and every pair of indices is coprime.',
        lines: [
          {
            math: 'p_1 < p_2 < p_3 < \\dots \\quad (\\text{all primes, infinite by Thm 2.9})',
            reason: 'Euclid\'s Theorem (Theorem 2.9) guarantees infinitely many primes.',
          },
          {
            math: '(R_{p_n})_{n \\ge 1} = (R_2, R_3, R_5, R_7, \\dots) = (11, 111, 11111, 1111111, \\dots)',
            reason: 'Since $R_n = (10^n - 1)/9$ grows strictly with $n$, these terms form an infinite subsequence.',
            highlight: true,
          },
        ],
        math: [
          'p_1 < p_2 < p_3 < \\dots \\text{ (all primes, infinite by Theorem 2.9)}',
          '(R_{p_n})_{n \\ge 1} = (R_2, R_3, R_5, R_7, \\dots) = (11, 111, 11111, 1111111, \\dots)',
        ],
        note: 'By Theorem 2.9 there are infinitely many primes $p_1 < p_2 < \\dots$, and since $R_n$ is strictly increasing, $(R_{p_n})_{n \\ge 1}$ is an infinite subsequence.',
        tag: 'pc-sub',
        chips: [{ text: 'Subsequence $(R_{p_n})_{n \\ge 1}$', tone: 'gold', tag: 'pc-sub' }],
      },
      {
        label: '3. Verify pairwise coprimality for every pair m < n',
        whyMove:
          'Plug any two distinct prime indices into Step 1; we never need the repunits themselves to be prime.',
        lines: [
          {
            math: 'm < n \\implies p_m \\neq p_n \\text{ distinct primes} \\implies \\gcd(p_m, p_n) = 1',
            reason: 'Distinct primes share no common factor greater than $1$.',
          },
          {
            math: '\\gcd(R_{p_m}, R_{p_n}) = R_{\\gcd(p_m, p_n)} = R_1 = 1 \\qquad (\\forall\\, 1 \\le m < n)',
            reason: 'Substituting into Step 1 proves every pair in $(R_{p_n})_{n \\ge 1}$ is relatively prime.',
            highlight: true,
          },
        ],
        math: [
          'm < n \\implies \\gcd(p_m, p_n) = 1 \\implies \\gcd(R_{p_m}, R_{p_n}) = R_{\\gcd(p_m, p_n)} = R_1 = 1',
        ],
        note: 'For any $m < n$, distinct primes satisfy $\\gcd(p_m, p_n) = 1$, so Step 1 gives $\\gcd(R_{p_m}, R_{p_n}) = R_1 = 1$ for every pair.',
        isKeyManipulation: true,
        tag: 'pc-gcd',
        chips: [{ text: '$\\gcd(R_{p_m}, R_{p_n}) = R_1 = 1$', tone: 'green', tag: 'pc-gcd' }],
      },
    ],
    takeaway:
      'For any sequence satisfying $\\gcd(a_m, a_n) = a_{\\gcd(m, n)}$ with $a_1 = 1$, taking prime indices produces an infinite pairwise coprime subsequence (compare Chapter 1 L3.2).',
    pitfall:
      'Prime-indexed repunits are rarely prime themselves ($R_3 = 3 \\cdot 37$ and $R_5 = 41 \\cdot 271$). Coprimality of indices alone makes the repunits pairwise coprime.',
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
      'In any full decade $[10A, 10A + 9]$, the digit sums are $10$ consecutive integers. Check when a decade dodges multiples of $11$, then track trailing nines across three decades.',
    keyIdea:
      'A full decade $[10A, 10A + 9]$ dodges $11 \\mid S(n)$ only when $S(A) \\equiv 1 \\pmod{11}$. Staying at $1 \\pmod{11}$ across two decades forces $A$ to end in $5$ nines, so the next decade cannot repeat it.',
    steps: [
      {
        label: '1. Full-decade criterion and three decades in any 39-block',
        whyMove:
          'Break any $39$ consecutive integers into full decades $[10A, 10A + 9]$, where the digit sum increases by $1$ ten times in a row.',
        lines: [
          {
            math: 'n \\in [10A, 10A + 9] \\implies S(n) \\in \\{S(A), S(A) + 1, \\dots, S(A) + 9\\}',
            reason: 'Across one decade, the units digit runs from $0$ to $9$ with no carries.',
          },
          {
            math: '[10A, 10A + 9] \\text{ avoids } 11 \\mid S(n) \\iff S(A) \\equiv 1 \\pmod{11}',
            reason: 'Ten consecutive numbers skip $0 \\pmod{11}$ only if they run from $1$ through $10 \\pmod{11}$.',
          },
          {
            math: 'I = [x, x + 38] \\implies \\exists\\, 10A \\in [x, x + 9] \\implies 10A + 29 \\le x + 38 \\implies [10A, 10A + 29] \\subset I',
            reason: 'Any $39$ consecutive integers contain three full decades, forcing $S(A) \\equiv S(A+1) \\equiv S(A+2) \\equiv 1 \\pmod{11}$.',
            highlight: true,
          },
        ],
        math: [
          '[10A, 10A + 9] \\text{ has digit sums } S(A), S(A)+1, \\dots, S(A)+9',
          '[10A, 10A + 9] \\text{ avoids } 11 \\mid S(n) \\iff S(A) \\equiv 1 \\pmod{11}',
          'I = [x, x + 38] \\implies \\exists\\, 10A \\in [x, x + 9] \\implies [10A, 10A + 29] \\subset I',
        ],
        note: 'A full decade $[10A, 10A + 9]$ avoids $11 \\mid S(n)$ iff $S(A) \\equiv 1 \\pmod{11}$. Any $39$-block holds three full decades, forcing $S(A) \\equiv S(A+1) \\equiv S(A+2) \\equiv 1 \\pmod{11}$.',
        isKeyManipulation: true,
        tag: 'c39-dec',
        chips: [{ text: '$[10A, 10A+9] \\text{ safe} \\iff S(A) \\equiv 1 \\pmod{11}$', tone: 'gold', tag: 'c39-dec' }],
      },
      {
        label: '2. Carry-drop equation forces t ≥ 5 trailing nines and breaks A + 2',
        whyMove:
          'Count how many trailing nines $A$ needs so $S(A + 1)$ resets back to $1 \\pmod{11}$, then check what happens at $A + 2$.',
        lines: [
          {
            math: 'S(A + 1) = S(A) + 1 - 9t \\equiv S(A) \\pmod{11} \\implies 9t \\equiv 1 \\pmod{11}',
            reason: 'Here $t \\ge 0$ counts the trailing nines of $A$, which is the number of carries in $A + 1$ (Thm 3.9(b)).',
          },
          {
            math: '9 \\cdot 5 = 45 \\equiv 1 \\pmod{11} \\implies t \\equiv 5 \\pmod{11} \\implies t \\ge 5',
            reason: 'Solving $9t \\equiv 1 \\pmod{11}$ forces $A$ to end in at least $5$ nines.',
          },
          {
            math: 'A + 1 \\text{ ends in } t \\ge 5 \\text{ zeros (0 trailing nines)} \\implies S(A + 2) = S(A + 1) + 1 \\equiv 2 \\not\\equiv 1 \\pmod{11}',
            reason: 'Because $A + 1$ ends in $0$, adding $1$ causes no carry, so the third decade inside $I$ must hit a multiple of $11$.',
            highlight: true,
          },
        ],
        math: [
          'S(A + 1) = S(A) - 9t + 1 \\equiv S(A) \\pmod{11} \\implies 9t \\equiv 1 \\pmod{11} \\implies t \\equiv 5 \\pmod{11} \\implies t \\ge 5',
          'A + 1 \\text{ ends in } t \\ge 5 \\text{ zeros (0 trailing nines)} \\implies S(A + 2) = S(A + 1) + 1 \\equiv 2 \\not\\equiv 1 \\pmod{11}',
        ],
        note: 'If $A$ ends in $t$ nines, Theorem 3.9(b) gives $9t \\equiv 1 \\pmod{11}$, so $t \\ge 5$. Then $A + 1$ ends in $0$, making $S(A + 2) \\equiv 2 \\pmod{11}$ and proving part (a).',
        isKeyManipulation: true,
        tag: 'c39-9t',
        chips: [{ text: '$9t \\equiv 1 \\pmod{11} \\Rightarrow t \\ge 5$', tone: 'violet', tag: 'c39-9t' }],
      },
      {
        label: '3. Part (b): force alignment of a 38-block [10A − 9, 10A + 28]',
        whyMove:
          'Check $x \\bmod 10$ for a $38$-block $[x, x + 37]$: only $x \\equiv 1 \\pmod{10}$ avoids containing three full decades.',
        lines: [
          {
            math: 'x \\equiv 0 \\pmod{10} \\implies [x, x + 29] \\subset [x, x + 37]',
            reason: 'Starting at a multiple of $10$ encloses three full decades, which fails by part (a).',
          },
          {
            math: 'x \\equiv 2, \\dots, 9 \\pmod{10} \\implies \\exists\\, 10A \\in [x + 1, x + 8] \\implies [10A, 10A + 29] \\subset [x, x + 37]',
            reason: 'Any units digit from $2$ to $9$ still leaves room for three full decades, failing by part (a).',
          },
          {
            math: 'x \\equiv 1 \\pmod{10} \\implies x = 10A - 9,\\; [10A, 10A + 19] \\subset [x, x + 37] \\implies t \\ge 5 \\implies A \\ge 99999',
            reason: 'Only $x = 10A - 9$ leaves just two full decades; Step 2 on those two decades forces $t \\ge 5$, so $A \\ge 99999$.',
            highlight: true,
          },
        ],
        math: [
          'x \\not\\equiv 1 \\pmod{10} \\implies \\exists\\, 10A \\in [x, x + 8] \\implies [10A, 10A + 29] \\subset [x, x + 37]',
          'x = 10A - 9 \\implies [10A, 10A + 19] \\subset [10A - 9, 10A + 28] \\implies t \\ge 5 \\implies A \\ge 99999',
        ],
        note: 'Unless $x \\equiv 1 \\pmod{10}$, the $38$-block still holds three full decades and fails by part (a). Thus $x = 10A - 9$ with two full decades inside, forcing $t \\ge 5$ and $A \\ge 99999$.',
        tag: 'c39-align',
        chips: [{ text: '$x \\equiv 1 \\pmod{10} \\Rightarrow A \\ge 99999$', tone: 'blue', tag: 'c39-align' }],
      },
      {
        label: '4. Verify that A = 99999 yields the minimal block [999981, 1000018]',
        whyMove: 'Test the smallest candidate $A = 99999$ across all four pieces of the $38$-block.',
        lines: [
          {
            math: 'A = 99999 \\implies S(A) = 45 \\equiv 1 \\pmod{11}, \\qquad x = 10A - 9 = 999981, \\quad x + 37 = 1000018',
            reason: 'At $A = 99999$, the digit sum already hits $45 \\equiv 1 \\pmod{11}$.',
          },
          {
            math: '[999981, 999989]: S \\in [45, 53], \\quad [999990, 999999]: S \\in [45, 54], \\quad [1000000, 1000009]: S \\in [1, 10], \\quad [1000010, 1000018]: S \\in [2, 10]',
            reason: 'None of these four intervals ($9 + 10 + 10 + 9 = 38$ integers) contains a multiple of $11$.',
          },
          {
            math: 'S(999980) = 44,\\; S(1000019) = 11 \\implies \\text{minimal } 38\\text{-block is } [999981,\\; 1000018]',
            reason: 'Both neighbors just outside the block are divisible by $11$, confirming $[999981, 1000018]$ is minimal.',
            highlight: true,
          },
        ],
        math: [
          'A = 99999 \\implies S(99999) = 45 \\equiv 1 \\pmod{11}, \\qquad x = 10(99999) - 9 = 999981',
          '[999981, 999989]: S \\in [45, 53], \\quad [999990, 999999]: S \\in [45, 54], \\quad [1000000, 1000009]: S \\in [1, 10], \\quad [1000010, 1000018]: S \\in [2, 10]',
        ],
        note: 'At $A = 99999$, all $38$ numbers in $[999981, 1000018]$ dodge multiples of $11$, while $S(999980) = 44$ and $S(1000019) = 11$. This is the smallest valid block.',
        tag: 'c39-min',
        chips: [{ text: '$[999981,\\; 1000018]$', tone: 'green', tag: 'c39-min' }],
      },
    ],
    takeaway:
      'Adding $1$ to a number ending in $t$ nines drops $S$ by $9t - 1$. Because $A + 1$ then ends in $0$, a carry reset can happen once between decades, never twice in a row.',
    pitfall:
      'Finding $A = 99999$ from $9t \\equiv 1 \\pmod{11}$ is only half of part (b). You must also prove $x \\equiv 1 \\pmod{10}$ and check both partial-decade wings.',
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
      'Score each object $+1$ (left), $0$ (aside), or $-1$ (right) so a scale reading is $\\sum \\varepsilon_i 3^i$. See what one reading reveals, then use Pigeonhole to rule out $2$ weighings.',
    keyIdea:
      'Each scale reading is a balanced ternary sum $\\sum \\varepsilon_i 3^i$, which uniquely tells where every weight sat. Giving $27 = 3^3$ objects distinct length-$3$ codes takes $3$ weighings.',
    steps: [
      {
        label: '1. Encode the pan difference as a balanced ternary sum',
        whyMove:
          'Record each object\'s placement as $+1$ (left), $0$ (aside), or $-1$ (right) to write the scale output as a base-$3$ sum.',
        lines: [
          {
            math: '\\varepsilon_i := \\begin{cases} +1 & \\text{weight } 3^i \\text{ in left pan}, \\\\ 0 & \\text{weight } 3^i \\text{ set aside}, \\\\ -1 & \\text{weight } 3^i \\text{ in right pan} \\end{cases} \\qquad (0 \\le i \\le 26)',
            reason: 'Label each unknown weight $3^i$ by its three-way pan indicator.',
          },
          {
            math: 'W = (\\text{left pan}) - (\\text{right pan}) = \\sum_{i=0}^{26} \\varepsilon_i 3^i \\qquad (\\varepsilon_i \\in \\{-1, 0, +1\\})',
            reason: 'The signed difference $W$ is a sum of powers of $3$ with coefficients in $\\{-1, 0, +1\\}$.',
            highlight: true,
          },
        ],
        math: [
          'W = \\sum_{i=0}^{26} \\varepsilon_i 3^i \\quad (\\varepsilon_i \\in \\{-1, 0, +1\\})',
        ],
        note: 'Each weighing places every object Left ($+1$), Aside ($0$), or Right ($-1$), so the signed reading $W$ weights each power $3^i$ by its pan sign $\\varepsilon_i$.',
        tag: 'bt-sum',
        chips: [{ text: '$W = \\sum \\varepsilon_i 3^i$', tone: 'blue', tag: 'bt-sum' }],
      },
      {
        label: '2. Shift by (3²⁷ − 1)/2 to decode all 27 pans at once',
        whyMove:
          'Add $1$ to every signed digit by shifting $W$ by $(3^{27} - 1)/2$ so ordinary base-$3$ uniqueness applies.',
        lines: [
          {
            math: '\\sum_{i=0}^{26} 3^i = \\frac{3^{27} - 1}{2} \\implies W + \\frac{3^{27} - 1}{2} = \\sum_{i=0}^{26} (\\varepsilon_i + 1) 3^i',
            reason: 'Adding $\\sum 3^i$ shifts each $\\varepsilon_i \\in \\{-1, 0, +1\\}$ into a standard base-$3$ digit $\\varepsilon_i + 1 \\in \\{0, 1, 2\\}$.',
          },
          {
            math: '\\text{Uniqueness in base } 3 \\; (\\text{Thm 3.1}) \\implies W \\text{ uniquely determines } (\\varepsilon_0, \\varepsilon_1, \\dots, \\varepsilon_{26})',
            reason: 'By Theorem 3.1, a single reading tells us which pan held every weight $3^i$.',
            highlight: true,
          },
        ],
        math: [
          'W + \\frac{3^{27} - 1}{2} = \\sum_{i=0}^{26} (\\varepsilon_i + 1) 3^i \\quad (\\varepsilon_i + 1 \\in \\{0, 1, 2\\})',
        ],
        note: 'Shifting $W$ by $(3^{27} - 1)/2$ turns $\\{-1, 0, +1\\}$ into standard base-$3$ digits $\\{0, 1, 2\\}$. By Theorem 3.1 and Definition 3.2, one reading decodes all $27$ pan placements.',
        isKeyManipulation: true,
        tag: 'bt-dec',
        chips: [{ text: '1 reading decodes all 27 pans', tone: 'gold', tag: 'bt-dec' }],
      },
      {
        label: '3. Upper bound: 27 distinct codewords in {−1, 0, +1}³',
        whyMove: 'Give each of the $27 = 3^3$ objects its own length-$3$ ternary address to schedule $3$ weighings.',
        lines: [
          {
            math: '\\mathbf{v}_j = (v_{j,1}, v_{j,2}, v_{j,3}) \\in \\{-1, 0, +1\\}^3 \\qquad (1 \\le j \\le 27 = 3^3,\\; \\text{all distinct})',
            reason: 'In weighing $t \\in \\{1, 2, 3\\}$, place object $j$ in the pan given by coordinate $v_{j,t}$.',
          },
          {
            math: '(W_1, W_2, W_3) \\xrightarrow{\\text{Step 2}} (\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3}) = \\mathbf{v}_j \\implies \\text{weight } 3^i \\text{ belongs to object } j',
            reason: 'Decoding all three readings recovers the unique address of each weight $3^i$, so $3$ weighings suffice.',
            highlight: true,
          },
        ],
        math: [
          '\\mathbf{v}_j = (v_{j,1}, v_{j,2}, v_{j,3}) \\in \\{-1, 0, +1\\}^3 \\quad (1 \\le j \\le 27 = 3^3)',
          '(W_1, W_2, W_3) \\longmapsto (\\varepsilon_{i,1}, \\varepsilon_{i,2}, \\varepsilon_{i,3}) = \\mathbf{v}_j \\; \\text{uniquely identifies object } j',
        ],
        note: 'Assign the $27$ objects the $27$ distinct triples in $\\{-1, 0, +1\\}^3$ and place them by coordinate in weighings $1, 2, 3$. Decoding $(W_1, W_2, W_3)$ matches every weight $3^i$ to its object.',
        tag: 'bt-up',
        chips: [{ text: '$3^3 = 27$ unique codewords', tone: 'green', tag: 'bt-up' }],
      },
      {
        label: '4. Lower bound: two weighings fail by the Pigeonhole Principle',
        whyMove:
          'Apply Pigeonhole to each weighing\'s $3$-way split so even adaptive strategies leave three objects indistinguishable.',
        lines: [
          {
            math: '\\{1, \\dots, 27\\} = P_{-1} \\sqcup P_0 \\sqcup P_{+1} \\implies \\exists\\, G_1 \\in \\{P_{-1}, P_0, P_{+1}\\},\\; |G_1| \\ge \\lceil 27/3 \\rceil = 9',
            reason: 'Weighing $1$ divides the $27$ objects into three pans, so some group $G_1$ holds at least $9$ objects.',
          },
          {
            math: 'G_1 = Q_{-1} \\sqcup Q_0 \\sqcup Q_{+1} \\implies \\exists\\, G_2 \\subseteq G_1,\\; |G_2| \\ge \\lceil |G_1|/3 \\rceil \\ge 3',
            reason: 'Even if weighing $2$ adapts to $W_1$, splitting $G_1$ three ways leaves at least $3$ objects in the same pan both times.',
          },
          {
            math: '|G_2| \\ge 3 \\implies \\text{permuting weights in } G_2 \\text{ fixes } (W_1, W_2) \\implies k_{\\min} = 3',
            reason: 'Swapping two weights inside $G_2$ keeps both $W_1$ and $W_2$ identical, so $2$ weighings cannot work and $3$ is minimal.',
            highlight: true,
          },
        ],
        math: [
          '\\{1, \\dots, 27\\} = P_{-1} \\sqcup P_0 \\sqcup P_{+1} \\implies \\exists\\, G_1,\\; |G_1| \\ge \\lceil 27/3 \\rceil = 9',
          'G_1 = Q_{-1} \\sqcup Q_0 \\sqcup Q_{+1} \\implies \\exists\\, G_2 \\subseteq G_1,\\; |G_2| \\ge \\lceil 9/3 \\rceil = 3',
        ],
        note: 'Even adaptively, two $3$-way pan splits leave at least $3$ objects sharing the same pan in both weighings. Swapping their weights leaves $(W_1, W_2)$ unchanged, so $3$ weighings are required.',
        tag: 'bt-low',
        chips: [{ text: 'Answer: $3$ weighings', tone: 'violet', tag: 'bt-low' }],
      },
    ],
    takeaway:
      'Balanced ternary $\\{-1, 0, +1\\}$ turns one weighing of powers of $3$ into a base-$3$ decoder: $k$ weighings identify $3^k$ objects, and Pigeonhole proves $\\lceil \\log_3 N \\rceil$ is optimal.',
    pitfall:
      'Proving the lower bound only for fixed schedules leaves adaptive strategies open. Tracking the largest surviving pan group ($27 \\to 9 \\to 3$) rules out adaptive $2$-weighing plans too.',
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
      'Let $S$ be the numbers missing base-$p$ digit $p - 1$. Show two facts for strong induction: $S$ contains no $p$-term AP (check the lowest nonzero base-$p$ digit of $d$), and every $y \\notin S$ finishes one.',
    keyIdea:
      'Reinterpreting base-$(p - 1)$ strings in base $p$ lists all numbers missing base-$p$ digit $p - 1$. Strong induction matches the greedy sequence once we check two facts about that set.',
    steps: [
      {
        label: '1. Identify S via the base-(p − 1) to base-p bijection',
        whyMove:
          'Describe the target sequence $(b_n)$ directly by its base-$p$ digits and check the initial $p - 1$ terms.',
        lines: [
          {
            math: 'S := \\{x \\in \\mathbb{Z}_{\\ge 0} : \\text{every base-}p\\text{ digit of } x \\text{ lies in } \\{0, 1, \\dots, p - 2\\}\\} = \\{b_0 < b_1 < b_2 < \\dots\\}',
            reason: 'As in Theorem 3.1 and Worked Example 3.21, reading base-$(p - 1)$ strings in base $p$ lists $S$ in strictly increasing order.',
          },
          {
            math: 'b_i = a_i = i \\qquad (0 \\le i \\le p - 2)',
            reason: 'The first $p - 1$ terms match $a_0, \\dots, a_{p-2}$, setting up our base case.',
            highlight: true,
          },
        ],
        math: [
          'S := \\{x \\in \\mathbb{Z}_{\\ge 0} : \\text{every base-}p\\text{ digit lies in } \\{0, \\dots, p - 2\\}\\} = \\{b_0 < b_1 < b_2 < \\dots\\}',
          'b_i = a_i = i \\quad (0 \\le i \\le p - 2)',
        ],
        note: 'Reading base-$(p - 1)$ expansions in base $p$ lists the set $S$ of integers without base-$p$ digit $p - 1$ in increasing order, matching $a_0, \\dots, a_{p-2}$ (Worked Example 3.21).',
        tag: 'ap-bij',
        chips: [{ text: 'Base-$(p-1) \\to$ Base-$p$ morphism', tone: 'blue', tag: 'ap-bij' }],
      },
      {
        label: '2. Claim 1: S contains no non-constant p-term AP',
        whyMove:
          'Zoom in on the lowest nonzero base-$p$ column of the step size $d$ so carries from below cannot interfere.',
        lines: [
          {
            math: 'x + i d \\in S \\; (0 \\le i \\le p - 1,\\; d > 0), \\qquad d = p^r d\' \\quad (r = v_p(d),\\; p \\nmid d\')',
            reason: 'Pull out the highest power $p^r$ dividing the positive common difference $d$.',
          },
          {
            math: '\\left\\lfloor \\frac{x + i d}{p^r} \\right\\rfloor = \\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\implies (\\text{base-}p\\text{ digit at } p^r\\text{ of } x + i d) \\equiv \\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\pmod{p}',
            reason: 'Since $p^r \\mid d$, adding $id$ never changes columns below $p^r$ and sends zero carry into column $p^r$.',
          },
          {
            math: 'p \\text{ prime},\\; p \\nmid d\' \\implies \\left\\{\\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\bmod p\\right\\}_{i=0}^{p-1} = \\{0, \\dots, p - 1\\} \\implies \\exists\\, i,\\; \\text{digit } p - 1 \\text{ occurs} \\; (\\bot)',
            reason: 'Because $p$ is prime and $p \\nmid d\'$, column $p^r$ hits every residue $0, \\dots, p - 1$ as $i$ varies, contradicting $x + id \\in S$.',
            highlight: true,
          },
        ],
        math: [
          'x + i d \\in S \\; (0 \\le i \\le p - 1), \\qquad d = p^r d\' \\; (r = v_p(d),\\; p \\nmid d\')',
          '\\left\\lfloor \\frac{x + i d}{p^r} \\right\\rfloor \\equiv \\left\\lfloor \\frac{x}{p^r} \\right\\rfloor + i d\' \\pmod{p} \\quad (\\text{zero carry from columns } < r)',
        ],
        note: 'Because $p^r \\mid d$, no carry enters column $p^r$. Since $p$ is prime and $p \\nmid d\'$, column $p^r$ cycles through all $p$ digits mod $p$, forcing digit $p - 1$ and contradicting $x + id \\in S$.',
        isKeyManipulation: true,
        tag: 'ap-c1',
        chips: [{ text: '$v_p(d) = r \\Rightarrow$ col $r$ hits all mod $p$', tone: 'gold', tag: 'ap-c1' }],
      },
      {
        label: '3. Claim 2: every y ∉ S completes a p-term AP inside S',
        whyMove:
          'Lower every forbidden $(p - 1)$-digit of $y$ together by $1, 2, \\dots, p - 1$ to build a borrow-free AP inside $S$ ending at $y$.',
        lines: [
          {
            math: 'I = \\{i : y_i = p - 1\\} \\neq \\varnothing, \\qquad d = \\sum_{i \\in I} p^i \\ge 1',
            reason: 'Writing $y = \\sum_{i \\ge 0} y_i p^i \\notin S$, collect all positions holding digit $p - 1$ into $I$ and form $d$.',
          },
          {
            math: 'y - i d \\in S \\quad (1 \\le i \\le p - 1)',
            reason: 'Subtracting $id$ turns every $(p - 1)$-digit into $p - 1 - i \\in \\{0, \\dots, p - 2\\}$ with no borrows, leaving other digits intact.',
          },
          {
            math: 'y - (p - 1)d < y - (p - 2)d < \\dots < y - d < y',
            reason: 'These $p$ terms form a non-constant AP whose first $p - 1$ entries lie strictly below $y$ in $S$.',
            highlight: true,
          },
        ],
        math: [
          'y = \\sum_{i \\ge 0} y_i p^i \\notin S:\\quad I = \\{i : y_i = p - 1\\} \\neq \\varnothing, \\qquad d = \\sum_{i \\in I} p^i \\ge 1',
          'y - (p - 1)d < y - (p - 2)d < \\dots < y - d < y \\qquad (y - i d \\in S \\text{ for } 1 \\le i \\le p - 1)',
        ],
        note: 'Subtracting $id$ ($1 \\le i \\le p - 1$) lowers every $(p - 1)$-digit of $y$ to $p - 1 - i$ without borrows, giving $p - 1$ smaller terms in $S$ that end in a $p$-term AP at $y$.',
        isKeyManipulation: true,
        tag: 'ap-c2',
        chips: [{ text: 'Replace all $(p-1)$-digits by $0, \\dots, p-2$', tone: 'violet', tag: 'ap-c2' }],
      },
      {
        label: '4. Close the strong induction aₙ = bₙ',
        whyMove: 'Combine Claims 1 and 2 to show every gap integer $y \\in (b_{n-1}, b_n)$ is blocked while $b_n$ is allowed.',
        lines: [
          {
            math: '\\text{Strong IH } (n \\ge p - 1):\\; a_i = b_i \\; (\\forall\\, i < n) \\implies \\{a_0, \\dots, a_{n-1}\\} = S \\cap [0, b_{n-1}]',
            reason: 'Because $(b_i)$ lists $S$ in order, the first $n$ terms cover all of $S$ up to $b_{n-1}$.',
          },
          {
            math: 'y \\in (b_{n-1}, b_n) \\implies y \\notin S \\xrightarrow{\\text{Claim 2}} y - (p - 1)d < \\dots < y - d < y \\text{ with } y - i d \\in S \\cap [0, b_{n-1}]',
            reason: 'Every $y \\in (b_{n-1}, b_n)$ finishes a $p$-term AP with $p - 1$ smaller elements of $S \\cap [0, b_{n-1}] = \\{a_0, \\dots, a_{n-1}\\}$, so $y$ is forbidden.',
          },
          {
            math: 'b_n \\in S \\text{ avoids } p\\text{-term APs by Claim 1} \\implies a_n = b_n \\quad (\\forall\\, n \\ge 0)',
            reason: 'Since $b_n$ is the smallest legal choice above $b_{n-1}$, strong induction proves $a_n = b_n$.',
            highlight: true,
          },
        ],
        math: [
          '\\{a_0, \\dots, a_{n-1}\\} = S \\cap [0, b_{n-1}], \\qquad y \\in (b_{n-1}, b_n) \\implies y \\notin S \\; (\\text{forbidden by Claim 2})',
          'b_n \\in S \\text{ avoids } p\\text{-term APs by Claim 1} \\implies a_n = b_n',
        ],
        note: 'By strong induction, every $y \\in (b_{n-1}, b_n)$ lies outside $S$ and is blocked by Claim 2 using earlier terms in $S \\cap [0, b_{n-1}]$. Meanwhile $b_n \\in S$ is valid by Claim 1, so $a_n = b_n$.',
        tag: 'ap-ind',
        chips: [{ text: '$a_n = b_n$ for all $n \\ge 0$', tone: 'green', tag: 'ap-ind' }],
      },
    ],
    takeaway:
      'To analyze greedy $p$-term AP-free sets, work in base $p$: check the lowest nonzero column of $d$ to forbid APs, and lower $(p - 1)$-digits in lockstep to block every skipped integer.',
    pitfall:
      'Claim 1 needs $p$ to be prime: in composite base $4$, the numbers $0, 2, (10)_4, (12)_4$ omit digit $3$ yet still form a $4$-term AP with $d = 2$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
];
