import type { ProofItemData } from './types';

/**
 * Chapter 8: Deep Worked Examples (7/7 items, zero stubs):
 * we-8.13 through we-8.19, with altSolutions on we-8.15, we-8.18, and we-8.19.
 */
export const CH08_EXAMPLE_ITEMS: ProofItemData[] = [
  {
    id: 'we-8.13',
    chapter: 8,
    badge: 'WE 8.13',
    title: 'Odd Harmonic Sums via Unique Minimal 3-adic Valuation',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    bookFigure: 'Fig 8.1 · Unique Minimum Principle on O₄ (p = 3)',
    page: 299,
    statement:
      'Prove that for every integer $n \\ge 2$, the partial sum of odd reciprocals $O_n = 1 + \\frac{1}{3} + \\frac{1}{5} + \\dots + \\frac{1}{2n - 1}$ is never an integer.',
    hint:
      'All denominators are odd, so $v_2$ cannot distinguish them. Switch to $p = 3$, take the highest power $3^M \\le 2n - 1$, and check whether any other odd denominator up to $2n - 1$ can be divisible by $3^M$ before applying Lemma 8.4.',
    keyIdea:
      'Since every denominator is odd, $v_2$ gives $0$ on every term; move to $p = 3$ instead and show that the highest power $3^M \\le 2n - 1$ occurs uniquely among $1, 3, 5, \\dots, 2n - 1$, giving a unique minimum $v_3(1/3^M) = -M < 0$ for Lem 8.4.',
    steps: [
      {
        label: '1. Maximize v₃(2k − 1) over the odd denominators 1, 3, …, 2n − 1',
        math: ['M := \\max_{1 \\le k \\le n} v_3(2k - 1) \\ge 1, \\qquad 2k_0 - 1 = 3^M u \\quad (u \\text{ odd},\\; 3 \\nmid u)'],
        note: 'Because $n \\ge 2$, the fraction $1/3$ already sits inside $O_n$, guaranteeing that the highest power of $3$ among the denominators is at least $M \\ge 1$.',
        tag: 'max-v3',
        chips: [{ text: '$M = \\max v_3(2k - 1) \\ge 1$', tone: 'blue', tag: 'max-v3' }],
      },
      {
        label: '2. Prove u = 1 so 3ᴹ is the unique denominator achieving v₃ = M',
        math: ['u \\ge 3,\\; u \\text{ odd},\\; 3 \\nmid u \\implies u \\ge 5 \\implies 3^{M+1} = 3 \\cdot 3^M < 5 \\cdot 3^M \\le 3^M u = 2k_0 - 1 \\le 2n - 1 \\; (\\bot)'],
        note: 'Since $3^{M+1}$ is itself an odd positive integer $\\le 2n - 1$, it would appear as a denominator in $O_n$ with $v_3(3^{M+1}) = M + 1 > M$, contradicting the maximality of $M$.',
        isKeyManipulation: true,
        tag: 'unique-3m',
        chips: [{ text: '$u \\ge 5 \\implies 3^{M+1} \\le 2n - 1$ (contradiction)', tone: 'red', tag: 'unique-3m' }],
      },
      {
        label: '3. Apply the Unique Minimum Principle (Lem 8.4) at p = 3',
        math: ['v_3\\!\\left(\\frac{1}{3^M}\\right) = -M < v_3\\!\\left(\\frac{1}{2k - 1}\\right) \\; (\\forall 2k - 1 \\neq 3^M) \\implies v_3(O_n) = -M < 0 \\implies O_n \\notin \\mathbb{Z}'],
        note: 'Because every integer has $v_3 \\ge 0$, obtaining $v_3(O_n) = -M < 0$ proves $O_n \\notin \\mathbb{Z}$ for all $n \\ge 2$.',
        isKeyManipulation: true,
        tag: 'v3-neg',
        chips: [{ text: '$v_3(O_n) = -M < 0 \\implies O_n \\notin \\mathbb{Z}$', tone: 'gold', tag: 'v3-neg' }],
      },
    ],
    takeaway:
      'When all denominators are odd ($v_2 = 0$ on every term), switch to $p = 3$: because odd multiples of $3^M$ coprime to $3$ jump directly from $1 \\cdot 3^M$ to $5 \\cdot 3^M > 3^{M+1}$, the maximal power $3^M$ is automatically unique.',
    pitfall:
      'Using $p = 2$ fails because every odd denominator has $v_2 = 0$, and picking a larger prime like $p = 5$ breaks uniqueness ($5$ and $15 = 3 \\cdot 5$ both tie at $v_5 = 1$). Choosing $p = 3$ works because the next odd multiple coprime to $3$ is $5 \\cdot 3^M > 3^{M+1}$.',
    relations: [
      { kind: 'requires', target: '8/lem-8.4' },
      { kind: 'motivates', target: '8/l3.1' },
    ],
  },
  {
    id: 'we-8.14',
    chapter: 8,
    badge: 'WE 8.14',
    title: 'Factorial Valuations & Inverse Trailing Zeros',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 104 Ex 1.71 & HMMT 2003',
    page: 300,
    statement:
      '(a) Let $s$ and $t$ be positive integers such that $7^s \\parallel 400!$ and $3^t \\parallel ((3!)!)!$. Compute $s + t$. (b) Find the smallest positive integer $n$ such that $n!$ ends in exactly $290$ zeros in base $10$.',
    hint:
      'Use Legendre’s floor sum (Theorem 8.5) in (a) after simplifying $((3!)!)! = 720!$. In (b), rewrite $v_5(n!) = 290$ using the digit-sum form $n = 4(290) + S_5(n)$ to get a sharp starting guess near $1160$.',
    keyIdea:
      'Apply Legendre’s floor formula from Thm 8.5 directly for (a), and invert Legendre’s base-5 digit-sum formula $290 = (n - S_5(n))/4 \\iff n = 1160 + S_5(n)$ for (b).',
    steps: [
      {
        label: '1. Part (a): Evaluate s = v₇(400!) and t = v₃(720!) via Legendre',
        math: [
          '((3!)!)! = (6!)! = 720!, \\qquad s = v_7(400!) = \\left\\lfloor \\frac{400}{7} \\right\\rfloor + \\left\\lfloor \\frac{400}{49} \\right\\rfloor + \\left\\lfloor \\frac{400}{343} \\right\\rfloor = 57 + 8 + 1 = 66',
          't = v_3(720!) = 240 + 80 + 26 + 8 + 2 = 356 \\implies s + t = 66 + 356 = 422',
        ],
        note: 'Using iterative division by $p$ ($720 \\to 240 \\to 80 \\to 26 \\to 8 \\to 2$) yields $t = 356$ directly without computing powers of $3$.',
        tag: 'part-a',
        chips: [{ text: '$s + t = 66 + 356 = 422$', tone: 'blue', tag: 'part-a' }],
      },
      {
        label: '2. Part (b): Invert base-5 digit-sum Legendre to anchor at n = 1160',
        math: [
          '\\text{trailing zeros of } n! = \\min\\bigl(v_2(n!),\\; v_5(n!)\\bigr) = v_5(n!) = \\frac{n - S_5(n)}{4} = 290 \\iff n = 1160 + S_5(n)',
          '1160 = (14120)_5 \\implies S_5(1160) = 8 \\implies v_5(1160!) = 288',
        ],
        note: 'Because $v_p$ is defined only for primes $p$ and $v_2(n!) \\ge v_5(n!)$, the base-$10$ trailing-zero count equals $\\min(v_2(n!), v_5(n!)) = v_5(n!)$, where $S_5(n)$ is the base-$5$ digit sum of $n$. Starting at $4 \\cdot 290 = 1160$ leaves us $2$ factors of $5$ short ($288$ vs. $290$).',
        isKeyManipulation: true,
        tag: 'anchor-1160',
        chips: [{ text: '$v_5(1160!) = 288$ (need $+2$)', tone: 'green', tag: 'anchor-1160' }],
      },
      {
        label: '3. Step upward by multiples of 5 to lock smallest n = 1170',
        math: [
          '1165 = 5 \\cdot 233 \\; (+1 \\to 289), \\qquad 1170 = 5 \\cdot 234 = (14140)_5 \\; (+1 \\to 290)',
          'v_5(1170!) = \\frac{1170 - 10}{4} = 290',
        ],
        note: 'For $n \\le 1169$, $v_5(n!) \\le 289$, while $n \\in \\{1170, 1171, 1172, 1173, 1174\\}$ all give $v_5(n!) = 290$; hence the smallest solution is $n = 1170$.',
        isKeyManipulation: true,
        tag: 'ans-1170',
        chips: [{ text: 'Smallest $n = 1170$', tone: 'gold', tag: 'ans-1170' }],
      },
    ],
    takeaway:
      'To invert $v_p(n!) = T$, rewrite Legendre’s digit-sum formula as $n = (p - 1)T + S_p(n)$, evaluate $v_p\\bigl(((p - 1)T)!\\bigr)$ as a starting estimate, and step upward by multiples of $p$ to cover the remaining deficit.',
    pitfall:
      'Applying Legendre’s formula directly to the composite base $10$ fails because $v_p$ requires a prime $p$; base-$10$ trailing zeros instead equal $\\min(v_2(n!), v_5(n!)) = v_5(n!)$.\n\nWatch the final step closely because $v_5(n!)$ jumps by $v_5(n) \\ge 2$ at multiples of $25$: for instance, $v_5(24!) = 4$ skips straight to $v_5(25!) = 6$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.5' },
      { kind: 'appliesTo', target: '8/l1.1' },
    ],
  },
  {
    id: 'we-8.15',
    chapter: 8,
    badge: 'WE 8.15',
    title: 'Factorial & Binomial Divisibility via Legendre',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 Ex 1.74 & Ex 1.76',
    page: 301,
    statement:
      '(a) Let $m$ and $n$ be positive integers. Prove that $m!\\,(n!)^m \\mid (mn)!$. (b) Let $n > 2$ be a composite integer. Prove that not all of the binomial coefficients $\\binom{n}{1}, \\binom{n}{2}, \\dots, \\binom{n}{n-1}$ are divisible by $n$.',
    hint:
      'In (a), fix a prime $p$ and compare $v_p(m!) + m\\,v_p(n!)$ with $v_p((mn)!)$ by splitting Legendre’s sum at $p^s \\le n < p^{s+1}$. In (b), choose a prime $p \\mid n$ with $p^s \\le n < p^{s+1}$ and test $k = p^{s-1}$ if $n = p^s$ or $k = p^s$ otherwise.',
    keyIdea:
      'In (a), fix a prime $p$ and split Legendre’s sum for $(mn)!$ at $p^s \\le n < p^{s+1}$. In (b), pick a prime $p \\mid n$ with $p^s \\le n < p^{s+1}$ and test $k = p^{s-1}$ when $n = p^s$ versus $k = p^s$ when $n \\neq p^s$.',
    steps: [
      {
        label: '1. Part (a): Split Legendre sum for (mn)! at threshold pˢ ≤ n < pˢ⁺¹',
        math: [
          '\\sum_{i=1}^\\infty \\left\\lfloor \\frac{mn}{p^i} \\right\\rfloor = \\sum_{i=1}^s \\left\\lfloor m \\cdot \\frac{n}{p^i} \\right\\rfloor + \\sum_{j=1}^\\infty \\left\\lfloor \\frac{m}{p^j} \\cdot \\frac{n}{p^s} \\right\\rfloor \\ge m\\sum_{i=1}^s \\left\\lfloor \\frac{n}{p^i} \\right\\rfloor + \\sum_{j=1}^\\infty \\left\\lfloor \\frac{m}{p^j} \\right\\rfloor \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor',
          '= m\\,v_p(n!) + \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor v_p(m!) \\ge m\\,v_p(n!) + v_p(m!)'
        ],
        note: 'When $p > n$, $v_p(n!) = 0$ and $\\lfloor m/p^i \\rfloor \\le \\lfloor mn/p^i \\rfloor$ holds directly; for $p \\le n$, splitting at $p^s \\le n < p^{s+1}$ gives $\\sum_{i=1}^s \\lfloor n/p^i \\rfloor = v_p(n!)$ (since $p^{s+1} > n$) and $\\lfloor n/p^s \\rfloor \\ge 1$, yielding $m\\,v_p(n!) + v_p(m!)$.',
        isKeyManipulation: true,
        tag: 'split-s',
        chips: [{ text: '$v_p((mn)!) \\ge v_p(m!) + m v_p(n!)$', tone: 'blue', tag: 'split-s' }],
      },
      {
        label: '2. Part (b) Case 1 (n = pˢ, s ≥ 2): Drop to k = pˢ⁻¹',
        math: [
          '\\text{Pick any prime } p \\mid n \\text{ and define } s \\ge 1 \\text{ by } p^s \\le n < p^{s+1}. \\quad \\text{If } n = p^s \\; (\\text{composite} \\implies s \\ge 2):',
          'v_p\\!\\binom{p^s}{p^{s-1}} = \\sum_{i=1}^s \\left(\\left\\lfloor \\frac{p^s}{p^i} \\right\\rfloor - \\left\\lfloor \\frac{p^{s-1}}{p^i} \\right\\rfloor - \\left\\lfloor \\frac{p^s - p^{s-1}}{p^i} \\right\\rfloor\\right) = 0 + \\dots + 0 + (1 - 0 - 0) = 1 < s = v_p(n)',
        ],
        note: 'Fix any prime divisor $p \\mid n$ and choose $s \\ge 1$ with $p^s \\le n < p^{s+1}$. If $n = p^s$, compositeness of $n$ forces $s \\ge 2$; for $1 \\le i \\le s - 1$, $p^i$ divides both $p^s$ and $p^{s-1}$ so each bracket vanishes, and at $i = s$ the bracket equals $1 < s$, proving $n \\nmid \\binom{n}{p^{s-1}}$.',
        isKeyManipulation: true,
        tag: 'case-ppow',
        chips: [{ text: '$v_p\\binom{p^s}{p^{s-1}} = 1 < s$', tone: 'green', tag: 'case-ppow' }],
      },
      {
        label: '3. Part (b) Case 2 (n ≠ pˢ): Choose k = pˢ ∈ {1, …, n − 1}',
        math: ['1 \\le p^s \\le n - 1 \\implies v_p\\!\\binom{n}{p^s} = \\sum_{i=1}^s \\left(\\left\\lfloor \\frac{n}{p^i} \\right\\rfloor - p^{s-i} - \\left(\\left\\lfloor \\frac{n}{p^i} \\right\\rfloor - p^{s-i}\\right)\\right) = 0 \\implies p \\nmid \\binom{n}{p^s}'],
        note: 'For $i > s$ all floors vanish, and for $1 \\le i \\le s$ subtracting the integer $p^{s-i}$ pulls outside the floor, giving $v_p = 0$ and hence $n \\nmid \\binom{n}{p^s}$.',
        isKeyManipulation: true,
        tag: 'case-nonppow',
        chips: [{ text: '$n \\neq p^s \\implies p \\nmid \\binom{n}{p^s}$', tone: 'gold', tag: 'case-nonppow' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt Solution (Part a) · Combinatorial Partition Interpretation',
        summary: 'Prove (mn)! / [m! (n!)ᵐ] ∈ ℤ in one line by counting unlabeled partitions.',
        steps: [
          {
            label: '1. Form m ordered groups of size n from mn labeled objects',
            math: ['\\binom{mn}{n}\\binom{(m-1)n}{n}\\cdots\\binom{n}{n} = \\frac{(mn)!}{(n!)^m}'],
            note: 'Sequentially choosing $n$ objects for Group $1$, then Group $2$, …, up to Group $m$ counts all ordered partitions.',
            tag: 'ord-part',
          },
          {
            label: '2. Divide by m! to remove the ordering of the m equal-sized groups',
            math: ['\\#\\{\\text{unlabeled partitions of } mn \\text{ items into } m \\text{ groups of size } n\\} = \\frac{(mn)!}{m!\\,(n!)^m} \\in \\mathbb{Z}_{>0}'],
            note: 'Each unordered partition corresponds to exactly $m!$ ordered partitions, so the quotient is a positive integer.',
            isKeyManipulation: true,
            tag: 'unord-part',
          },
          {
            label: '3. Compare with the p-adic Legendre proof',
            math: ['m!\\,(n!)^m \\mid (mn)! \\quad \\forall m, n \\in \\mathbb{Z}_{>0}'],
            note: 'Both approaches confirm divisibility cleanly; Legendre generalizes even when no direct combinatorial model exists.',
            tag: 'comb-done',
          },
        ],
      },
    ],
    takeaway:
      'In binomial divisibility proofs, handle the pure prime-power case $n = p^s$ separately: $p^s$ lies outside $\\{1, \\dots, n - 1\\}$, so we drop down to $k = p^{s-1}$ where $v_p\\!\\binom{p^s}{p^{s-1}} = 1 < s$.',
    pitfall:
      'In part (b), do not set $k = p^s$ without separating the prime-power case $n = p^s$, since $p^s$ then lies outside $\\{1, \\dots, n - 1\\}$.\n\nLikewise, taking $k = p$ instead of $k = p^s$ does not guarantee $p \\nmid \\binom{n}{k}$: for $n = 12$, $2 \\mid \\binom{12}{2} = 66$, whereas $k = 2^3 = 8$ gives $\\binom{12}{8} = 495$ with $2 \\nmid 495$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.5' },
      { kind: 'motivates', target: '8/we-8.16' },
    ],
  },
  {
    id: 'we-8.16',
    chapter: 8,
    badge: 'WE 8.16',
    title: "Kummer's Theorem on Prime Powers and Central Binomials",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 302,
    statement:
      '(a) Let $p$ be a prime and $k \\ge 1$. For every $1 \\le j \\le p^k - 1$, prove that $v_p\\!\\binom{p^k}{j} = k - v_p(j)$. In particular, $p \\mid \\binom{p^k}{j}$ for all $1 \\le j \\le p^k - 1$. (b) Prove that for every integer $n \\ge 1$, $v_2\\!\\binom{2n}{n} = S_2(n)$.',
    hint:
      'Invoke Theorem 8.6 in both parts: for (a), look at the rightmost nonzero base-$p$ digit of $j$ when adding $j$ and $p^k - j$ to reach $p^k$ (every column from there up to $p^{k-1}$ overflows); for (b), evaluate Kummer’s digit-sum formula on $n + n = 2n$ in base $2$.',
    keyIdea:
      'Apply Kummer’s Theorem from Thm 8.6: in (a), trace the base-$p$ carries of $j + (p^k - j) = p^k$ starting from the lowest nonzero digit $a = v_p(j)$, and in (b), apply the digit-sum formula with $m = n$ and $p = 2$.',
    steps: [
      {
        label: '1. Part (a): Write j in base p with a = vₚ(j) trailing zeros',
        math: ['a := v_p(j) \\in \\{0, \\dots, k - 1\\}, \\qquad j = (c_{k-1} \\dots c_a \\underbrace{0 \\dots 0}_{a})_p \\quad (1 \\le c_a \\le p - 1)'],
        note: 'Because $j + (p^k - j) = p^k = (10\\dots 0)_p$, the digits of $p^k - j$ are uniquely determined position by position.',
        tag: 'base-p-j',
        chips: [{ text: '$a = v_p(j)$ trailing zeros in base $p$', tone: 'blue', tag: 'base-p-j' }],
      },
      {
        label: '2. Count exact carries in j + (pᵏ − j) = pᵏ to get k − vₚ(j)',
        math: [
          '\\text{Pos } 0\\dots a-1: 0 + 0 = 0 \\; (0 \\text{ carries}); \\qquad \\text{Pos } a: c_a + (p - c_a) = p \\; (\\text{carry } 1)',
          '\\text{Pos } i \\in \\{a+1, \\dots, k-1\\}: c_i + (p - 1 - c_i) + 1 = p \\; (\\text{carry } 1) \\implies v_p\\!\\binom{p^k}{j} = (k - 1) - a + 1 = k - v_p(j)',
        ],
        note: 'Once the first carry occurs at position $a$, it propagates through every position $a, a + 1, \\dots, k - 1$ before reaching position $k$, yielding $k - a = k - v_p(j) \\ge 1$ carries.',
        isKeyManipulation: true,
        tag: 'cascade-ka',
        chips: [{ text: '$v_p\\binom{p^k}{j} = k - v_p(j)$', tone: 'green', tag: 'cascade-ka' }],
      },
      {
        label: '3. Part (b): Apply Kummer’s digit-sum formula at m = n, p = 2',
        math: ['v_2\\!\\binom{2n}{n} = \\frac{S_2(n) + S_2(n) - S_2(2n)}{2 - 1} = 2S_2(n) - S_2(n) = S_2(n)'],
        note: 'Multiplying $n$ by $2$ simply appends a trailing $0$ bit, leaving $S_2(2n) = S_2(n)$ unchanged. Equivalently, adding $n + n$ in binary produces a carry at position $i$ if and only if bit $i$ of $n$ is $1$.',
        isKeyManipulation: true,
        tag: 'central-s2',
        chips: [{ text: '$v_2\\binom{2n}{n} = S_2(n)$', tone: 'gold', tag: 'central-s2' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Absorption Identity for Part (a) & Direct Legendre Difference for Part (b)",
        summary: "Prove $v_p\\!\\binom{p^k}{j} = k - v_p(j)$ from $j\\binom{p^k}{j} = p^k\\binom{p^k-1}{j-1}$ without counting carries, and prove $v_2\\!\\binom{2n}{n} = S_2(n)$ from $S_2(2n) = S_2(n)$.",
        steps: [
          {
            label: "1. Part (a): Apply the absorption identity j·C(pᵏ, j) = pᵏ·C(pᵏ − 1, j − 1)",
            math: [
              "j\\binom{p^k}{j} = p^k\\binom{p^k - 1}{j - 1} \\implies v_p(j) + v_p\\!\\binom{p^k}{j} = k + v_p\\!\\binom{p^k - 1}{j - 1}"
            ],
            note: "Taking $v_p$ of the elementary binomial identity $j\\binom{p^k}{j} = p^k\\binom{p^k - 1}{j - 1}$ isolates $v_p\\!\\binom{p^k}{j} = k - v_p(j) + v_p\\!\\binom{p^k - 1}{j - 1}$, reducing part (a) to showing $v_p\\!\\binom{p^k - 1}{j - 1} = 0$.",
            tag: "we-8.16-alt-1",
            chips: [
              {
                text: "Absorption isolates $k - v_p(j)$",
                tone: "blue",
                tag: "we-8.16-alt-1"
              }
            ]
          },
          {
            label: "2. Pair numerator and denominator factors in C(pᵏ − 1, j − 1)",
            math: [
              "\\binom{p^k - 1}{j - 1} = \\prod_{r=1}^{j-1} \\frac{p^k - r}{r}, \\qquad v_p(p^k - r) = v_p(r) \\quad (1 \\le r < p^k)"
            ],
            note: "For every $1 \\le r \\le j - 1 < p^k$, we have $v_p(r) < k = v_p(p^k)$, so the Unique Minimum Principle forces $v_p(p^k - r) = v_p(r)$. Every factor of $p$ cancels term by term, proving $v_p\\!\\binom{p^k - 1}{j - 1} = 0$ and $v_p\\!\\binom{p^k}{j} = k - v_p(j)$.",
            isKeyManipulation: true,
            tag: "we-8.16-alt-2",
            chips: [
              {
                text: "$v_p(p^k - r) = v_p(r)$ cancels",
                tone: "gold",
                tag: "we-8.16-alt-2"
              }
            ]
          },
          {
            label: "3. Part (b): Subtract Legendre’s base-2 digit-sum formula directly",
            math: [
              "v_2\\!\\binom{2n}{n} = v_2((2n)!) - 2v_2(n!) = \\bigl(2n - S_2(2n)\\bigr) - 2\\bigl(n - S_2(n)\\bigr) = 2S_2(n) - S_2(2n) = S_2(n)"
            ],
            note: "Doubling an integer in binary merely appends a trailing $0$-bit, leaving the sum of binary digits unchanged ($S_2(2n) = S_2(n)$). Subtracting Legendre’s formula gives $v_2\\!\\binom{2n}{n} = S_2(n)$ in one line.",
            tag: "we-8.16-alt-3",
            chips: [
              {
                text: "$S_2(2n) = S_2(n)$",
                tone: "green",
                tag: "we-8.16-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Keep both identities ready: $v_p\\!\\binom{p^k}{j} = k - v_p(j)$ handles WE 8.15(b) Case 1 directly, while $v_2\\!\\binom{2n}{n} = S_2(n)$ determines Catalan parity in L3.2.',
    pitfall:
      'Both formulas have sharp boundaries: $v_p\\!\\binom{p^k}{j} = k - v_p(j)$ requires $1 \\le j \\le p^k - 1$ (it fails at $j = 0$ and $j = p^k$), and $v_2\\!\\binom{2n}{n} = S_2(n)$ is specific to $p = 2$ (for $p = 3$ and $n = 2$, $v_3\\!\\binom{4}{2} = 1$ whereas $S_3(2) = 2$).',
    relations: [
      { kind: 'requires', target: '8/thm-8.6' },
    ],
  },
  {
    id: 'we-8.17',
    chapter: 8,
    badge: 'WE 8.17',
    title: 'Odd-Prime LTE in Action: Power Divisibility and Repunits',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 303,
    statement:
      '(a) Find all positive integers $n$ such that $3^{n-1} \\mid 2^n + 1$. (b) Compute $v_7(3^{147} + 4^{147})$ and $v_3(10^{3^k} - 1)$ for every integer $k \\ge 0$.',
    hint:
      'In (a), check $2^n + 1 \\pmod{3}$ to establish that $n$ must be odd, then apply odd-prime sum LTE at $p = 3$ to convert $3^{n-1} \\mid (2^n + 1)$ into $n \\le 2 + v_3(n)$. In (b), verify every LTE precondition before evaluating.',
    keyIdea:
      'In (a), rule out even $n$ mod $3$ first so odd-prime sum LTE applies at $p = 3$, turning $3^{n-1} \\mid 2^n + 1$ into $n \\le 2 + v_3(n)$ and pitting $3^e$ against $2 + e$. In (b), verify odd-prime LTE preconditions line by line.',
    steps: [
      {
        label: '1. Part (a): Force n odd via mod 3, then apply odd-prime sum LTE',
        math: [
          'n \\text{ even } (n \\ge 2) \\implies 2^n + 1 \\equiv (-1)^n + 1 = 2 \\not\\equiv 0 \\pmod{3} \\; (\\bot) \\implies n \\text{ odd}',
          '3 \\mid 2 + 1,\\; 3 \\nmid 2, 1 \\xrightarrow{\\text{Thm 8.9(2)}} v_3(2^n + 1) = v_3(2 + 1) + v_3(n) = 1 + v_3(n)',
        ],
        note: 'Any even $n \\ge 2$ satisfies $n - 1 \\ge 1$, requiring $3 \\mid (2^n + 1)$, which contradicts $2^n + 1 \\equiv 2 \\pmod{3}$. For odd $n$, odd-prime sum LTE converts $3^{n-1} \\mid (2^n + 1)$ into $n - 1 \\le 1 + v_3(n) \\iff n \\le 2 + v_3(n)$.',
        isKeyManipulation: true,
        tag: 'lte-bound',
        chips: [{ text: '$n \\text{ odd},\\; n \\le 2 + v_3(n)$', tone: 'blue', tag: 'lte-bound' }],
      },
      {
        label: '2. Write n = 3ᵉm (3 ∤ m) and pit 3ᵉ against 2 + e',
        math: [
          'e = 0: \\; n \\le 2 \\; (n \\text{ odd}) \\implies n = 1; \\qquad e = 1: \\; 3m \\le 3 \\implies m = 1,\\; n = 3',
          'e \\ge 2: \\; n \\ge 3^e > 2 + e \\; (\\text{since } 3^2 = 9 > 4 \\text{ and } 3^{e+1} - 3^e = 2 \\cdot 3^e > 1) \\implies \\text{no solutions}',
        ],
        note: 'Writing $n = 3^e m$ with $3 \\nmid m$ turns $n \\le 2 + v_3(n)$ into $3^e m \\le 2 + e$. For $e \\ge 2$, induction gives $3^e > 2 + e$, leaving no solutions.\n\nThe remaining cases are $e = 0$ with $n = 1$ and $e = 1$ with $n = 3$. Both check directly, since $3^0 \\mid 3$ and $3^2 = 9 \\mid 2^3 + 1 = 9$, so $n \\in \\{1, 3\\}$.',
        isKeyManipulation: true,
        tag: 'exp-vs-lin',
        chips: [{ text: 'Part (a): $n \\in \\{1, 3\\}$', tone: 'green', tag: 'exp-vs-lin' }],
      },
      {
        label: '3. Part (b): Verify preconditions and compute both valuations in 1 line',
        math: [
          '7 \\mid 3 + 4,\\; 147 = 3 \\cdot 7^2 \\text{ odd} \\implies v_7(3^{147} + 4^{147}) = v_7(7) + v_7(147) = 1 + 2 = 3',
          '3 \\mid 10 - 1,\\; 3 \\nmid 10, 1 \\implies v_3(10^{3^k} - 1) = v_3(9) + v_3(3^k) = 2 + k \\quad (\\forall k \\ge 0)',
        ],
        note: 'Each time the exponent of $10$ is multiplied by $3$, LTE adds $1$ to the $3$-adic valuation: check $k = 0$ ($v_3(9) = 2$) and $k = 1$ ($v_3(999) = v_3(27 \\cdot 37) = 3$).',
        tag: 'part-b',
        chips: [{ text: '$v_7 = 3,\\; v_3(10^{3^k}-1) = 2 + k$', tone: 'gold', tag: 'part-b' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt (Part a): Self-Contained Induction on v₃(n) Without Citing LTE",
        summary: "After forcing $n$ odd mod $3$, prove $v_3(2^{3^e m} + 1) = e + 1$ directly from $x^3 + 1 = (x + 1)(x^2 - x + 1)$ and $x^2 - x + 1 \\equiv 3 \\pmod{9}$.",
        steps: [
          {
            label: "1. Force n odd and evaluate the base case 3 ∤ n",
            math: [
              "n \\text{ odd},\\; 3 \\nmid m \\implies 2^m + 1 = 3(2^{m-1} - 2^{m-2} + \\cdots + 1),\\; \\text{quotient} \\equiv m \\not\\equiv 0 \\pmod{3}"
            ],
            note: "Modulo $3$, even $n$ gives $2^n + 1 \\equiv 2 \\pmod{3}$, impossible for $n \\ge 2$ (and $n = 1$ works directly). For odd $m$ not divisible by $3$, each of the $m$ alternating terms $(-1)^j 2^{m-1-j}$ is congruent to $1 \\pmod{3}$, so the quotient is $\\equiv m \\not\\equiv 0 \\pmod{3}$ and $v_3(2^m + 1) = 1$.",
            tag: "we-8.17-alt-1",
            chips: [
              {
                text: "$v_3(2^m + 1) = 1$ for $3 \\nmid m$",
                tone: "blue",
                tag: "we-8.17-alt-1"
              }
            ]
          },
          {
            label: "2. Prove each cubing step raises v₃ by exactly 1",
            math: [
              "x = 3t - 1 \\implies x^3 + 1 = (x + 1)(x^2 - x + 1), \\qquad x^2 - x + 1 = 9t^2 - 9t + 3 \\equiv 3 \\pmod{9}",
              "v_3(x^3 + 1) = v_3(x + 1) + 1 \\implies v_3(2^{3^e m} + 1) = e + 1"
            ],
            note: "Setting $x = 2^{3^{e-1} m} \\equiv -1 \\pmod{3}$ and writing $x = 3t - 1$ gives $x^2 - x + 1 = 3(3t^2 - 3t + 1)$, which is divisible by $3$ but never by $9$. By induction on $e$, $v_3(2^{3^e m} + 1) = e + 1$ with no external theorem required.",
            isKeyManipulation: true,
            tag: "we-8.17-alt-2",
            chips: [
              {
                text: "$x^2 - x + 1 \\equiv 3 \\pmod{9}$",
                tone: "gold",
                tag: "we-8.17-alt-2"
              }
            ]
          },
          {
            label: "3. Solve 3ᵉm − 1 ≤ e + 1 to isolate n ∈ {1, 3}",
            math: [
              "3^e m - 1 \\le e + 1 \\implies 3^e m \\le e + 2 \\implies (e, m) \\in \\{(0, 1),\\; (1, 1)\\} \\implies n \\in \\{1, 3\\}"
            ],
            note: "Since $3^e \\ge 1 + 2e$, the inequality $3^e m \\le e + 2$ forces $e \\le 1$ and $m = 1$, leaving only $n = 1$ and $n = 3$.",
            tag: "we-8.17-alt-3",
            chips: [
              {
                text: "$n \\in \\{1, 3\\}$",
                tone: "green",
                tag: "we-8.17-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'To solve $p^{f(n)} \\mid x^n \\pm y^n$, check parity first, use LTE to translate divisibility into $f(n) \\le c + v_p(n)$, and write $n = p^e m$ to compare exponential growth $p^e$ against linear growth $c + e$.',
    pitfall:
      'Sum LTE ($v_p(x^n + y^n) = v_p(x + y) + v_p(n)$) strictly requires $n$ to be odd: at $n = 2$, $v_3(2^2 + 1) = v_3(5) = 0$, whereas applying the formula blindly would claim $v_3(3) + v_3(2) = 1$. Always rule out even exponents first.',
    relations: [
      { kind: 'requires', target: '8/thm-8.9' },
      { kind: 'appliesTo', target: '8/l3.3' },
    ],
  },
  {
    id: 'we-8.18',
    chapter: 8,
    badge: 'WE 8.18',
    title: 'The p = 2 Spotlight: Solving 3ˣ − 2ʸ = 1',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 303,
    statement:
      'Find all pairs $(x, y)$ of positive integers satisfying $3^x - 2^y = 1$.',
    hint:
      'Rewrite the equation as $3^x - 1^x = 2^y$ and take $v_2$ of both sides via Theorem 8.10. Treat odd $x$ and even $x$ separately, remembering that $4 \\nmid (3 - 1)$ brings $v_2(3 + 1) - 1$ into the even case.',
    keyIdea:
      'Rewrite $3^x - 1^x = 2^y$ and take $v_2$ of both sides via Thm 8.10, branching on the parity of $x$ because $4 \\nmid (3 - 1)$.',
    steps: [
      {
        label: '1. Case 1 (x odd): Odd-n branch of Thm 8.10 forces y = 1',
        math: ['y = v_2(3^x - 1^x) = v_2(3 - 1) = 1 \\implies 3^x = 2^1 + 1 = 3 \\implies (x, y) = (1, 1)'],
        note: 'Since $3$ and $1$ are odd and $x$ is odd, Thm 8.10(3) forbids any lifting beyond $v_2(3 - 1) = 1$.',
        tag: 'odd-x',
        chips: [{ text: 'Odd $x$: $(x, y) = (1, 1)$', tone: 'blue', tag: 'odd-x' }],
      },
      {
        label: '2. Case 2 (x even): General even-n p = 2 LTE gives y = 2 + v₂(x)',
        math: ['y = v_2(3^x - 1^x) = v_2(3 - 1) + v_2(3 + 1) + v_2(x) - 1 = 1 + 2 + v_2(x) - 1 = 2 + v_2(x)'],
        note: 'Because $4 \\nmid (3 - 1)$, omitting the $v_2(3 + 1) - 1 = 1$ term would underestimate the exponent instead of giving $2 + v_2(x)$.',
        isKeyManipulation: true,
        tag: 'even-x-lte',
        chips: [{ text: '$y = 2 + v_2(x)$', tone: 'green', tag: 'even-x-lte' }],
      },
      {
        label: '3. Bound 3ˣ − 1 = 2ʸ ≤ 4x to isolate (x, y) = (2, 3)',
        math: ['2^{v_2(x)} \\le x \\implies 3^x - 1 = 2^y = 4 \\cdot 2^{v_2(x)} \\le 4x \\implies x = 2 \\; (3^2 - 1 = 8 = 2^3) \\implies (x, y) \\in \\{(1, 1),\\; (2, 3)\\}'],
        note: 'For all $x \\ge 3$, $3^x - 1 > 4x$ by induction: at $x = 3$, $26 > 12$; and $3^{x+1} - 1 = 3(3^x - 1) + 2 > 12x + 2 > 4(x + 1)$.',
        isKeyManipulation: true,
        tag: 'bound-4x',
        chips: [{ text: 'Solutions: $(1, 1),\\; (2, 3)$', tone: 'gold', tag: 'bound-4x' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt Solution (Even x = 2m) · Difference of Squares',
        summary: 'Factor 3²ᵐ − 1 = (3ᵐ − 1)(3ᵐ + 1) = 2ʸ into two powers of 2 differing by 2.',
        steps: [
          {
            label: '1. Factor 3²ᵐ − 1 into consecutive even factors',
            math: ['x = 2m \\; (m \\ge 1) \\implies (3^m - 1)(3^m + 1) = 2^y'],
            note: 'Writing $x = 2m$ splits $3^{2m} - 1 = (3^m - 1)(3^m + 1) = 2^y$; by unique factorization, every divisor of $2^y$ is a power of $2$, so both factors must be powers of $2$.',
            tag: 'dos-fac',
          },
          {
            label: '2. Only powers of 2 differing by 2 are 2 and 4',
            math: ['(3^m + 1) - (3^m - 1) = 2 \\implies 3^m - 1 = 2,\\; 3^m + 1 = 4 \\implies m = 1'],
            note: 'Once the smaller power reaches $4$, consecutive powers of $2$ differ by at least $8 - 4 = 4 > 2$, so the only powers of $2$ differing by $2$ are $2$ and $4$.',
            isKeyManipulation: true,
            tag: 'pow2-diff2',
          },
          {
            label: '3. Recover (x, y) = (2, 3) alongside odd case (1, 1)',
            math: ['m = 1 \\implies x = 2,\\; y = 3 \\implies (x, y) \\in \\{(1, 1),\\; (2, 3)\\}'],
            note: 'Setting $3^m - 1 = 2$ gives $m = 1$, hence $x = 2$ and $y = 3$, confirming $(1, 1)$ and $(2, 3)$ as the only solutions.',
            tag: 'dos-done',
          },
        ],
      },
    ],
    takeaway:
      'On $3^x - 1 = 2^y$, $4 \\nmid (3 - 1)$, so even-$x$ $p = 2$ LTE requires the $v_2(3 + 1) - 1 = 1$ term to obtain the exact exponent $2 + v_2(x)$.',
    pitfall:
      'Do not apply the odd-prime LTE formula $v_2(3^x - 1) = v_2(2) + v_2(x)$ when $x$ is even: because $4 \\nmid (3 - 1)$, that omits $v_2(3 + 1) - 1 = 1$ and falsely predicts $v_2(3^2 - 1) = 2$ instead of $v_2(8) = 3$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.10' },
      { kind: 'motivates', target: '8/we-8.19' },
    ],
  },
  {
    id: 'we-8.19',
    chapter: 8,
    badge: 'WE 8.19',
    title: 'Zsigmondy Meets LTE: Solving 3ˣ − 1 = 2ʸ · 5ᶻ',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 304,
    statement:
      'Find all triples $(x, y, z)$ of positive integers satisfying $3^x - 1 = 2^y \\cdot 5^z$.',
    hint:
      'Reduce $3^x - 1 = 2^y 5^z$ modulo $5$ first to force $4 \\mid x$, which already introduces both $2$ and $5$ via $3^4 - 1 = 80$. Then test $x = 4m \\ge 8$ using Theorem 8.11 (or double LTE at $p = 2$ and $p = 5$).',
    keyIdea:
      'Reduce modulo $5$ first to force $4 \\mid x$ (so $3^4 - 1 = 80 = 2^4 \\cdot 5$ already supplies both primes $2$ and $5$). Then rule out $x = 4m \\ge 8$ either via Zsigmondy’s Theorem (Thm 8.11) or via a self-contained double-LTE bound at $p = 2$ and $p = 5$.',
    steps: [
      {
        label: '1. Order lock modulo 5 forces 4 | x and yields m = 1 solution (4, 4, 1)',
        math: ['z \\ge 1 \\implies 5 \\mid 3^x - 1,\\; \\operatorname{ord}_5(3) = 4 \\implies x = 4m \\; (m \\in \\mathbb{Z}_{>0}); \\qquad m = 1 \\implies 3^4 - 1 = 80 = 2^4 \\cdot 5^1'],
        note: 'Powers of $3 \\pmod 5$ cycle $3, 4, 2, 1$, forcing $4 \\mid x$ and immediately producing $(x, y, z) = (4, 4, 1)$.',
        isKeyManipulation: true,
        tag: 'ord5-lock',
        chips: [{ text: '$\\operatorname{ord}_5(3) = 4 \\implies x = 4m$', tone: 'blue', tag: 'ord5-lock' }],
      },
      {
        label: '2. For m ≥ 2 (x ≥ 8), Zsigmondy produces a forbidden primitive prime',
        math: ['x = 4m \\ge 8 > 6,\\; x \\neq 2 \\xrightarrow{\\text{Thm 8.11(1)}} \\exists\\text{ prime } p \\mid 3^x - 1 \\text{ with } p \\nmid 3^k - 1 \\; (1 \\le k < x)'],
        note: 'Since $(3, 1, x)$ avoids both Zsigmondy exceptions ($(2, 1, 6)$ and $x = 2$), a primitive prime $p$ must divide $3^x - 1$.',
        isKeyManipulation: true,
        tag: 'zsig-kill',
        chips: [{ text: '$x \\ge 8 \\implies$ primitive prime $p \\mid 3^x - 1$', tone: 'green', tag: 'zsig-kill' }],
      },
      {
        label: '3. Primitive prime avoids {2, 5}, contradicting 3ˣ − 1 = 2ʸ · 5ᶻ',
        math: ['p \\nmid 3^1 - 1 = 2 \\;\\text{ and }\\; p \\nmid 3^4 - 1 = 2^4 \\cdot 5 \\implies p \\notin \\{2, 5\\} \\; (\\bot) \\implies (x, y, z) = (4, 4, 1)'],
        note: 'Because $p$ is a primitive prime divisor of $3^{4m} - 1$ ($m \\ge 2$), it cannot divide $3^1 - 1 = 2$ or $3^4 - 1 = 80$, so $p \\notin \\{2, 5\\}$, contradicting $3^x - 1 = 2^y 5^z$ and leaving $(4, 4, 1)$ unique.',
        isKeyManipulation: true,
        tag: 'uniq-441',
        chips: [{ text: 'Unique solution $(4, 4, 1)$', tone: 'gold', tag: 'uniq-441' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt Solution · Self-Contained Double-LTE Backup Without Zsigmondy',
        summary: 'If an exam disallows quoting Zsigmondy as a black box, apply LTE directly at both p = 2 and p = 5.',
        steps: [
          {
            label: '1. Evaluate y = v₂(3⁴ᵐ − 1) via even-n p = 2 LTE (Thm 8.10(2))',
            math: ['y = v_2(3^{4m} - 1) = v_2(3 - 1) + v_2(3 + 1) + v_2(4m) - 1 = 1 + 2 + (2 + v_2(m)) - 1 = 4 + v_2(m)'],
            note: 'Since $x = 4m$ is even, the $p = 2$ LTE formula gives $y = v_2(2) + v_2(4) + v_2(4m) - 1 = 1 + 2 + (2 + v_2(m)) - 1 = 4 + v_2(m)$.',
            tag: 'alt-v2',
          },
          {
            label: '2. Regroup 3⁴ᵐ − 1 = 81ᵐ − 1 and apply odd-prime LTE at p = 5',
            math: ['5 \\mid 81 - 1,\\; 5 \\nmid 81, 1 \\xrightarrow{\\text{Thm 8.9(1)}} z = v_5(81^m - 1) = v_5(80) + v_5(m) = 1 + v_5(m)'],
            note: 'Regrouping by $d = \\operatorname{ord}_5(3) = 4$ ensures $5 \\mid (81 - 1)$ so odd-prime LTE applies directly.',
            isKeyManipulation: true,
            tag: 'alt-v5',
          },
          {
            label: '3. Rule out m ≥ 2 via the coprime divisor bound 81ᵐ − 1 ≤ 80m',
            math: [
              '\\gcd\\bigl(2^{v_2(m)},\\; 5^{v_5(m)}\\bigr) = 1 \\implies 2^{v_2(m)} 5^{v_5(m)} \\mid m \\implies 81^m - 1 = 80 \\cdot 2^{v_2(m)} 5^{v_5(m)} \\le 80m',
              'm \\ge 2 \\implies \\frac{81^m - 1}{80} = 1 + 81 + \\dots + 81^{m-1} > m \\; (\\bot) \\implies m = 1 \\implies (4, 4, 1)',
            ],
            note: 'Because $2^{v_2(m)}$ and $5^{v_5(m)}$ are coprime divisors of $m$, their product divides $m$ and is at most $m$, giving $1 + 81 + \\dots + 81^{m-1} = (81^m - 1)/80 \\le m$.\n\nFor $m \\ge 2$, that geometric sum has $m$ terms, and every term after the first is at least $81 > 1$. Hence the sum strictly exceeds $m$, leaving $(4, 4, 1)$ unique without even needing induction.',
            isKeyManipulation: true,
            tag: 'alt-80m2',
          },
        ],
      },
    ],
    takeaway:
      'For equations of the form $a^n - 1 = p_1^{e_1} \\cdots p_r^{e_r}$, modular order forces $d \\mid n$ (supplying the small factors from $a^d - 1$), after which Zsigmondy rules out $n > \\max(6, d)$, while applying LTE at each prime $p_i$ yields a self-contained polynomial-versus-exponential bound.',
    pitfall:
      'In the double-LTE proof, do not apply $p = 5$ LTE directly to $3^x - 1$: since $5 \\nmid (3 - 1)$, you must first force $x = 4m$ via $\\operatorname{ord}_5(3) = 4$ and regroup as $81^m - 1$. In the Zsigmondy proof, always verify explicitly that $(3, 1, x)$ avoids both exceptions $x = 2$ and $(2, 1, 6)$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.11' },
      { kind: 'appliesTo', target: '8/l2.4' },
      { kind: 'motivates', target: '8/l3.4' },
    ],
  },
];
