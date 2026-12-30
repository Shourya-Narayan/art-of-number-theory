import type { ProofItemData } from './types';

/**
 * Chapter 8: Deep Worked Examples (7/7 items, zero stubs):
 * we-8.13 through we-8.19, with altSolutions on we-8.15, we-8.16, we-8.17, we-8.18, and we-8.19.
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
        whyMove:
          'Because every denominator in $O_n$ is odd, $v_2$ equals $0$ on every term and detects nothing. Switch to the next prime $3$, maximize $v_3(2k - 1)$ across the denominators, and factor a maximizer as $3^M u$.',
        lines: [
          {
            math: 'O_n = 1 + \\frac{1}{3} + \\frac{1}{5} + \\dots + \\frac{1}{2n - 1}, \\qquad v_2\\!\\left(\\frac{1}{2k - 1}\\right) = 0 \\quad (1 \\le k \\le n)',
            reason: 'Every denominator $2k - 1$ is odd, so $2$-adic valuation cannot isolate a negative term.',
          },
          {
            math: 'M := \\max_{1 \\le k \\le n} v_3(2k - 1) \\ge 1 \\qquad (\\text{since } n \\ge 2 \\implies 3 \\le 2n - 1)',
            reason: 'Because $n \\ge 2$, the term $1/3$ already appears in $O_n$, guaranteeing $M \\ge 1$.',
          },
          {
            math: '2k_0 - 1 = 3^M u \\qquad (u \\in \\mathbb{Z}_{>0},\\; u \\text{ odd},\\; 3 \\nmid u)',
            reason: 'Pick an odd denominator attaining $v_3 = M$ and factor out $3^M$; its cofactor $u$ is odd and coprime to $3$.',
            highlight: true,
          },
        ],
        math: ['M := \\max_{1 \\le k \\le n} v_3(2k - 1) \\ge 1, \\qquad 2k_0 - 1 = 3^M u \\quad (u \\text{ odd},\\; 3 \\nmid u)'],
        note: 'Because $n \\ge 2$, the fraction $1/3$ already sits inside $O_n$, guaranteeing that the highest power of $3$ among the denominators is at least $M \\ge 1$.',
        tag: 'max-v3',
        chips: [{ text: '$M = \\max v_3(2k - 1) \\ge 1$', tone: 'blue', tag: 'max-v3' }],
      },
      {
        label: '2. Prove u = 1 so 3ᴹ is the unique denominator achieving v₃ = M',
        whyMove:
          'To invoke the Unique Minimum Principle (Lem 8.4), we must rule out ties at valuation $-M$. Test whether any odd cofactor $u > 1$ coprime to $3$ can fit inside $2n - 1$ without leaving room for $3^{M+1}$.',
        lines: [
          {
            math: 'u > 1,\\; u \\text{ odd},\\; 3 \\nmid u \\implies u \\ge 5',
            reason: 'Among odd positive integers greater than $1$, $u = 3$ is divisible by $3$, so the smallest candidate is $u = 5$.',
          },
          {
            math: '3^{M+1} = 3 \\cdot 3^M < 5 \\cdot 3^M \\le 3^M u = 2k_0 - 1 \\le 2n - 1',
            reason: 'Comparing $3 \\cdot 3^M$ against $u \\cdot 3^M$ places the odd integer $3^{M+1}$ inside the denominator range $\\{1, 3, \\dots, 2n - 1\\}$.',
          },
          {
            math: 'v_3(3^{M+1}) = M + 1 > M = \\max_{1 \\le k \\le n} v_3(2k - 1) \\; (\\bot) \\implies u = 1,\\; 2k_0 - 1 = 3^M',
            reason: 'Having $3^{M+1}$ among the denominators contradicts the maximality of $M$, forcing $u = 1$ uniquely.',
            highlight: true,
          },
        ],
        math: ['u > 1,\\; u \\text{ odd},\\; 3 \\nmid u \\implies u \\ge 5 \\implies 3^{M+1} = 3 \\cdot 3^M < 5 \\cdot 3^M \\le 3^M u = 2k_0 - 1 \\le 2n - 1 \\; (\\bot)'],
        note: 'Since $3^{M+1}$ is itself an odd positive integer $\\le 2n - 1$, it would appear as a denominator in $O_n$ with $v_3(3^{M+1}) = M + 1 > M$, contradicting the maximality of $M$.',
        isKeyManipulation: true,
        tag: 'unique-3m',
        chips: [{ text: '$u \\ge 5 \\implies 3^{M+1} \\le 2n - 1$ (contradiction)', tone: 'red', tag: 'unique-3m' }],
      },
      {
        label: '3. Apply the Unique Minimum Principle (Lem 8.4) at the prime 3',
        whyMove:
          'Passing to reciprocals flips the sign of $v_3$ by Thm 8.2(1): the unique maximum $v_3(3^M) = M$ becomes the unique minimum $v_3(1/3^M) = -M < 0$, which settles non-integrality by Lem 8.4.',
        lines: [
          {
            math: 'v_3\\!\\left(\\frac{1}{3^M}\\right) = -M, \\qquad v_3\\!\\left(\\frac{1}{2k - 1}\\right) = -v_3(2k - 1) \\ge -(M - 1) > -M \\quad (2k - 1 \\neq 3^M)',
            reason: 'By Thm 8.2(1) and uniqueness of $3^M$, every other reciprocal in $O_n$ has $3$-adic valuation strictly greater than $-M$.',
          },
          {
            math: 'v_3(O_n) = v_3\\!\\left(\\frac{1}{3^M}\\right) = -M < 0 \\implies O_n \\notin \\mathbb{Z}_{(3)} \\implies O_n \\notin \\mathbb{Z}',
            reason: 'Apply the Unique Minimum Principle (Lem 8.4) and Def 8.1(d): every integer has $v_3 \\ge 0$, so $O_n$ is never an integer for any $n \\ge 2$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Simplify the nested factorial $((3!)!)!$ from the inside out first, then apply Legendre’s floor formula (Thm 8.5) via repeated integer division by $p$ so you never have to compute large prime powers by hand.',
        lines: [
          {
            math: '3! = 6, \\qquad (3!)! = 6! = 720 \\implies ((3!)!)! = 720!',
            reason: 'Collapse the nested factorials from the innermost layer outward before evaluating $v_3$.',
          },
          {
            math: 's = v_7(400!) = \\left\\lfloor \\frac{400}{7} \\right\\rfloor + \\left\\lfloor \\frac{400}{49} \\right\\rfloor + \\left\\lfloor \\frac{400}{343} \\right\\rfloor = 57 + 8 + 1 = 66',
            reason: 'Apply Legendre’s floor sum (Thm 8.5) at $p = 7$; stop after $7^3 = 343$ because $7^4 = 2401 > 400$.',
          },
          {
            math: 't = v_3(720!) = \\left\\lfloor \\frac{720}{3} \\right\\rfloor + \\left\\lfloor \\frac{720}{9} \\right\\rfloor + \\left\\lfloor \\frac{720}{27} \\right\\rfloor + \\left\\lfloor \\frac{720}{81} \\right\\rfloor + \\left\\lfloor \\frac{720}{243} \\right\\rfloor = 240 + 80 + 26 + 8 + 2 = 356',
            reason: 'Divide iteratively by $3$ ($720 \\to 240 \\to 80 \\to 26 \\to 8 \\to 2$) and stop since $3^6 = 729 > 720$.',
          },
          {
            math: 's + t = 66 + 356 = 422',
            reason: 'Sum the two exact prime-power exponents to complete Part (a).',
            highlight: true,
          },
        ],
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
        whyMove:
          'Base-$10$ trailing zeros cannot be computed by plugging composite $10$ into Legendre; instead write them as $\\min(v_2(n!), v_5(n!)) = v_5(n!)$ and rearrange the base-$5$ digit-sum formula $v_5(n!) = (n - S_5(n))/4$ to land right next to the solution.',
        lines: [
          {
            math: '10 = 2 \\cdot 5, \\quad v_2(n!) \\ge v_5(n!) \\implies \\#\\{\\text{trailing zeros of } n!\\} = \\min\\bigl(v_2(n!),\\; v_5(n!)\\bigr) = v_5(n!)',
            reason: 'Every factor of $10$ pairs one $2$ with one $5$, and $5$ is always the rarer prime in $n!$.',
          },
          {
            math: 'v_5(n!) = \\frac{n - S_5(n)}{5 - 1} = 290 \\iff n = 4 \\cdot 290 + S_5(n) = 1160 + S_5(n)',
            reason: 'Invert Legendre’s base-$5$ digit-sum form (Thm 8.5): since $S_5(n) > 0$, we must have $n > 1160$.',
          },
          {
            math: '1160 = 1\\cdot 625 + 4\\cdot 125 + 1\\cdot 25 + 2\\cdot 5 + 0 = (14120)_5 \\implies S_5(1160) = 8',
            reason: 'Convert the anchor $1160$ to base $5$ to read off its digit sum $S_5(1160) = 1 + 4 + 1 + 2 + 0 = 8$.',
          },
          {
            math: 'v_5(1160!) = \\frac{1160 - 8}{4} = 288 \\qquad (\\text{deficit of } 290 - 288 = 2)',
            reason: 'Evaluate $v_5(1160!)$ directly from the digit-sum formula; we need two additional factors of $5$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Because $v_5(n!)$ jumps only at multiples of $5$, march upward from $1160$ in steps of $5$ and check $v_5(n)$ at each step so you cannot accidentally skip past $290$ at a multiple of $25$.',
        lines: [
          {
            math: '1165 = 5 \\cdot 233 \\; (5 \\nmid 233) \\implies v_5(1165) = 1 \\implies v_5(1165!) = 288 + 1 = 289',
            reason: 'Adding $5$ crosses one simple multiple of $5$, raising the valuation from $288$ to $289$.',
          },
          {
            math: '1170 = 5 \\cdot 234 \\; (5 \\nmid 234) \\implies v_5(1170) = 1 \\implies v_5(1170!) = 289 + 1 = 290',
            reason: 'Stepping to $1170$ adds one more factor of $5$ without hitting a multiple of $25$, landing on $290$ precisely.',
          },
          {
            math: '1170 = (14140)_5,\\; S_5(1170) = 10 \\implies v_5(1170!) = \\frac{1170 - 10}{4} = 290; \\qquad v_5(1169!) = 289',
            reason: 'Cross-check with Thm 8.5 and verify $1169!$ stops at $289$, establishing $n = 1170$ as the minimal solution.',
            highlight: true,
          },
        ],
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
      'In (a), fix a prime $p$ and compare $v_p(m!) + m\\,v_p(n!)$ with $v_p((mn)!)$ by splitting Legendre’s sum at the largest power of $p$ not exceeding $n$. In (b), pick a prime $p \\mid n$ and test the largest power of $p$ strictly less than $n$ as the lower index.',
    keyIdea:
      'In (a), fix a prime $p$ and split Legendre’s sum for $(mn)!$ at $p^s \\le n < p^{s+1}$. In (b), pick a prime $p \\mid n$ with $p^s \\le n < p^{s+1}$ and test $\\binom{n}{p^{s-1}}$ when $n = p^s$ versus $\\binom{n}{p^s}$ when $n \\neq p^s$.',
    steps: [
      {
        label: '1. Part (a): Split Legendre sum for (mn)! at threshold pˢ ≤ n < pˢ⁺¹',
        whyMove:
          'By Thm 8.2(2), proving $m!\\,(n!)^m \\mid (mn)!$ reduces to checking $v_p((mn)!) \\ge v_p(m!) + m\\,v_p(n!)$ for an arbitrary prime $p$. Split Legendre’s sum for $(mn)!$ at $p^s \\le n < p^{s+1}$ so the first $s$ levels supply $m\\,v_p(n!)$ and the tail $i > s$ supplies $v_p(m!)$.',
        lines: [
          {
            math: 'p > n \\implies v_p(n!) = 0,\\; \\left\\lfloor \\frac{mn}{p^i} \\right\\rfloor \\ge \\left\\lfloor \\frac{m}{p^i} \\right\\rfloor \\implies v_p((mn)!) \\ge v_p(m!) + m\\,v_p(n!)',
            reason: 'Handle the degenerate case $p > n$ first, where $v_p(n!) = 0$ and monotonicity of floors suffices immediately.',
          },
          {
            math: 'p \\le n: \\text{ choose } s \\ge 1 \\text{ with } p^s \\le n < p^{s+1} \\implies v_p(n!) = \\sum_{i=1}^s \\left\\lfloor \\frac{n}{p^i} \\right\\rfloor,\\quad \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor \\ge 1',
            reason: 'Define the cutoff $s = \\lfloor \\log_p n \\rfloor$ so all terms with $i > s$ vanish in Legendre’s sum for $v_p(n!)$.',
          },
          {
            math: '\\sum_{i=1}^\\infty \\left\\lfloor \\frac{mn}{p^i} \\right\\rfloor = \\sum_{i=1}^s \\left\\lfloor m \\cdot \\frac{n}{p^i} \\right\\rfloor + \\sum_{i=1}^\\infty \\left\\lfloor \\frac{m}{p^i} \\cdot \\frac{n}{p^s} \\right\\rfloor \\ge m\\sum_{i=1}^s \\left\\lfloor \\frac{n}{p^i} \\right\\rfloor + \\sum_{i=1}^\\infty \\left\\lfloor \\frac{m}{p^i} \\right\\rfloor \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor',
            reason: 'Shift the tail index by $s$ and use $\\lfloor xy \\rfloor \\ge \\lfloor x \\rfloor \\lfloor y \\rfloor$ for $x, y \\ge 0$ (since $\\lfloor x \\rfloor \\lfloor y \\rfloor$ is an integer $\\le xy$).',
          },
          {
            math: 'v_p((mn)!) \\ge m\\,v_p(n!) + \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor v_p(m!) \\ge m\\,v_p(n!) + v_p(m!) \\quad (\\forall p) \\implies m!\\,(n!)^m \\mid (mn)!',
            reason: 'Substitute $\\lfloor n/p^s \\rfloor \\ge 1$ and apply Thm 8.2(2) across all primes $p$ to establish divisibility.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{i=1}^\\infty \\left\\lfloor \\frac{mn}{p^i} \\right\\rfloor = \\sum_{i=1}^s \\left\\lfloor m \\cdot \\frac{n}{p^i} \\right\\rfloor + \\sum_{i=1}^\\infty \\left\\lfloor \\frac{m}{p^i} \\cdot \\frac{n}{p^s} \\right\\rfloor \\ge m\\sum_{i=1}^s \\left\\lfloor \\frac{n}{p^i} \\right\\rfloor + \\sum_{i=1}^\\infty \\left\\lfloor \\frac{m}{p^i} \\right\\rfloor \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor',
          '= m\\,v_p(n!) + \\left\\lfloor \\frac{n}{p^s} \\right\\rfloor v_p(m!) \\ge m\\,v_p(n!) + v_p(m!)',
        ],
        note: 'When $p > n$, $v_p(n!) = 0$ and $\\lfloor m/p^i \\rfloor \\le \\lfloor mn/p^i \\rfloor$ holds directly; for $p \\le n$, splitting at $p^s \\le n < p^{s+1}$ gives $\\sum_{i=1}^s \\lfloor n/p^i \\rfloor = v_p(n!)$ (since $p^{s+1} > n$) and $\\lfloor n/p^s \\rfloor \\ge 1$, yielding $m\\,v_p(n!) + v_p(m!)$.',
        isKeyManipulation: true,
        tag: 'split-s',
        chips: [{ text: '$v_p((mn)!) \\ge v_p(m!) + m v_p(n!)$', tone: 'blue', tag: 'split-s' }],
      },
      {
        label: '2. Part (b) Case 1 (n = pˢ, s ≥ 2): Drop to lower index pˢ⁻¹',
        whyMove:
          'To exhibit one binomial coefficient in $\\{1, \\dots, n - 1\\}$ not divisible by $n$, pick a prime $p \\mid n$ and set $p^s \\le n < p^{s+1}$. If $n = p^s$ is a pure prime power, $p^s$ lies outside $\\{1, \\dots, n - 1\\}$, so drop one notch to $p^{s-1}$ and compare $v_p$ against $s = v_p(n)$.',
        lines: [
          {
            math: 'p \\mid n \\text{ prime},\\; p^s \\le n < p^{s+1}; \\qquad n = p^s \\text{ composite} \\implies s \\ge 2,\\; 1 \\le p^{s-1} \\le n - 1',
            reason: 'Because $n > 2$ is composite, $n = p^s$ forces $s \\ge 2$, ensuring $p^{s-1}$ is an admissible lower index.',
          },
          {
            math: 'v_p\\!\\binom{p^s}{p^{s-1}} = \\sum_{i=1}^s \\left(\\left\\lfloor \\frac{p^s}{p^i} \\right\\rfloor - \\left\\lfloor \\frac{p^{s-1}}{p^i} \\right\\rfloor - \\left\\lfloor \\frac{p^s - p^{s-1}}{p^i} \\right\\rfloor\\right)',
            reason: 'Expand $v_p\\!\\binom{p^s}{p^{s-1}} = v_p((p^s)!) - v_p((p^{s-1})!) - v_p((p^s - p^{s-1})!)$ by Legendre’s formula (Thm 8.5); every level $i > s$ vanishes.',
          },
          {
            math: '1 \\le i \\le s - 1: \\; p^{s-i} - p^{s-1-i} - (p^{s-i} - p^{s-1-i}) = 0; \\qquad i = s: \\; 1 - 0 - 0 = 1',
            reason: 'For $i < s$ every quotient is an integer and cancels; at $i = s$ we get $1 - 0 - 0 = 1$ since $0 < p^s - p^{s-1} < p^s$.',
          },
          {
            math: 'v_p\\!\\binom{p^s}{p^{s-1}} = 1 < s = v_p(n) \\implies n \\nmid \\binom{n}{p^{s-1}}',
            reason: 'Since $v_p\\!\\binom{n}{p^{s-1}} < v_p(n)$, Thm 8.2(2) confirms that $n$ cannot divide $\\binom{n}{p^{s-1}}$.',
            highlight: true,
          },
        ],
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
        label: '3. Part (b) Case 2 (n ≠ pˢ): Choose lower index pˢ ∈ {1, …, n − 1}',
        whyMove:
          'When $n$ is not a pure power of $p$, the largest power $p^s < n$ lies strictly inside $\\{1, \\dots, n - 1\\}$. Testing $\\binom{n}{p^s}$ aligns every level $1 \\le i \\le s$ with an integer shift $p^{s-i}$, forcing every Legendre bracket to vanish.',
        lines: [
          {
            math: 'n \\neq p^s,\\; p^s \\le n < p^{s+1} \\implies 1 \\le p^s \\le n - 1,\\; \\left\\lfloor \\frac{n}{p^i} \\right\\rfloor = 0 \\quad (i > s)',
            reason: 'Now $p^s$ is an admissible lower index in $\\{1, \\dots, n - 1\\}$, and Legendre’s sum terminates at $i = s$.',
          },
          {
            math: '1 \\le i \\le s \\implies \\left\\lfloor \\frac{n - p^s}{p^i} \\right\\rfloor = \\left\\lfloor \\frac{n}{p^i} - p^{s-i} \\right\\rfloor = \\left\\lfloor \\frac{n}{p^i} \\right\\rfloor - p^{s-i}',
            reason: 'Because $p^{s-i}$ is an integer for every $1 \\le i \\le s$, it pulls straight out of the floor function.',
          },
          {
            math: 'v_p\\!\\binom{n}{p^s} = \\sum_{i=1}^s \\left(\\left\\lfloor \\frac{n}{p^i} \\right\\rfloor - p^{s-i} - \\left(\\left\\lfloor \\frac{n}{p^i} \\right\\rfloor - p^{s-i}\\right)\\right) = 0 \\implies p \\nmid \\binom{n}{p^s} \\implies n \\nmid \\binom{n}{p^s}',
            reason: 'Every term in the sum cancels to $0$, so $p$ does not divide $\\binom{n}{p^s}$ and therefore $n$ cannot divide it either.',
            highlight: true,
          },
        ],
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
            whyMove:
              'Whenever a ratio of factorials resembles a multinomial count, interpret it combinatorially: counting partitions into $m$ equal groups proves integrality without checking any prime valuation.',
            lines: [
              {
                math: '\\binom{mn}{n}\\binom{(m-1)n}{n}\\cdots\\binom{2n}{n}\\binom{n}{n}',
                reason: 'Choose $n$ objects for Group $1$, then $n$ from the remaining $(m - 1)n$ for Group $2$, continuing down to Group $m$.',
              },
              {
                math: '= \\frac{(mn)!}{n!\\,((m-1)n)!} \\cdot \\frac{((m-1)n)!}{n!\\,((m-2)n)!} \\cdots \\frac{n!}{n!\\,0!} = \\frac{(mn)!}{(n!)^m}',
                reason: 'Intermediate factorials telescope pairwise, leaving $(mn)! / (n!)^m$ ordered partitions.',
                highlight: true,
              },
            ],
            math: ['\\binom{mn}{n}\\binom{(m-1)n}{n}\\cdots\\binom{n}{n} = \\frac{(mn)!}{(n!)^m}'],
            note: 'Sequentially choosing $n$ objects for Group $1$, then Group $2$, …, up to Group $m$ counts all ordered partitions.',
            tag: 'ord-part',
          },
          {
            label: '2. Divide by m! to remove the ordering of the m equal-sized groups',
            whyMove:
              'Because all $m$ groups have the same size $n$, permuting the group labels produces $m!$ distinct ordered tuples for each unordered partition, so $m!$ divides the ordered count evenly.',
            lines: [
              {
                math: '\\text{Each unlabeled partition yields } m! \\text{ distinct labeled tuples } (G_1, \\dots, G_m)',
                reason: 'The $m$ nonempty blocks are pairwise disjoint and equal in size, so permuting their $m$ labels gives $m!$ distinct arrangements.',
              },
              {
                math: '\\#\\{\\text{unlabeled partitions of } mn \\text{ items into } m \\text{ groups of size } n\\} = \\frac{(mn)!}{m!\\,(n!)^m} \\in \\mathbb{Z}_{>0}',
                reason: 'Dividing the ordered count by $m!$ counts a finite nonempty set of partitions, forcing the ratio to be a positive integer.',
                highlight: true,
              },
            ],
            math: ['\\#\\{\\text{unlabeled partitions of } mn \\text{ items into } m \\text{ groups of size } n\\} = \\frac{(mn)!}{m!\\,(n!)^m} \\in \\mathbb{Z}_{>0}'],
            note: 'Each unordered partition corresponds to exactly $m!$ ordered partitions, so the quotient is a positive integer.',
            isKeyManipulation: true,
            tag: 'unord-part',
          },
          {
            label: '3. Compare with the p-adic Legendre proof',
            lines: [
              {
                math: '\\frac{(mn)!}{m!\\,(n!)^m} \\in \\mathbb{Z}_{>0} \\iff m!\\,(n!)^m \\mid (mn)! \\qquad (\\forall m, n \\in \\mathbb{Z}_{>0})',
                reason: 'Integrality of the partition count proves the divisibility directly, matching the Legendre valuation bound.',
                highlight: true,
              },
            ],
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
      'Apply Kummer’s Theorem from Thm 8.6: in (a), trace the base-$p$ carries of $j + (p^k - j) = p^k$ starting from the lowest nonzero digit at position $v_p(j)$, and in (b), apply the digit-sum formula to $n + n = 2n$ at prime $2$.',
    steps: [
      {
        label: '1. Part (a): Write j in base p with e = vₚ(j) trailing zeros',
        whyMove:
          'By Kummer’s Theorem (Thm 8.6), $v_p\\!\\binom{p^k}{j}$ counts base-$p$ carries in $j + (p^k - j) = p^k$. Write $j$ in base $p$ with digits $j_i$ so its trailing zeros expose $e = v_p(j)$ and locate the exact column where the first carry begins.',
        lines: [
          {
            math: 'e := v_p(j); \\qquad 1 \\le j \\le p^k - 1 \\implies e \\in \\{0, 1, \\dots, k - 1\\}',
            reason: 'Since $j$ is positive and strictly less than $p^k$, its $p$-adic valuation cannot reach $k$.',
          },
          {
            math: 'j = (j_{k-1} \\dots j_{e+1} j_e \\underbrace{0 \\dots 0}_{e})_p \\qquad (1 \\le j_e \\le p - 1,\\; 0 \\le j_i \\le p - 1)',
            reason: 'In base $p$, $p^e \\parallel j$ means $j$ ends in $e$ zero digits followed by a nonzero digit $j_e$ at position $e$.',
            highlight: true,
          },
        ],
        math: ['e := v_p(j) \\in \\{0, \\dots, k - 1\\}, \\qquad j = (j_{k-1} \\dots j_e \\underbrace{0 \\dots 0}_{e})_p \\quad (1 \\le j_e \\le p - 1)'],
        note: 'Because $j + (p^k - j) = p^k = (10\\dots 0)_p$, the base-$p$ digits of $p^k - j$ are uniquely determined position by position.',
        tag: 'base-p-j',
        chips: [{ text: '$e = v_p(j)$ trailing zeros in base $p$', tone: 'blue', tag: 'base-p-j' }],
      },
      {
        label: '2. Count exact carries in j + (pᵏ − j) = pᵏ to get k − vₚ(j)',
        whyMove:
          'Read the base-$p$ digits of $p^k - j$ directly from $j + (p^k - j) = (10\\dots 0)_p$: zero columns below position $e$ stay quiet, position $e$ overflows to $p$, and every higher column up to $k - 1$ absorbs the incoming carry and overflows again.',
        lines: [
          {
            math: '\\text{Positions } 0 \\le i \\le e - 1: \\quad 0 + 0 = 0 \\quad (\\text{carry } 0)',
            reason: 'Both $j$ and $p^k - j$ are divisible by $p^e$, so all columns below position $e$ add $0 + 0$ with no carry.',
          },
          {
            math: '\\text{Position } e: \\quad j_e + (p - j_e) = p \\quad (\\text{sum digit } 0,\\; \\text{carry } 1)',
            reason: 'Since $1 \\le j_e \\le p - 1$ and the target digit of $p^k$ at column $e$ is $0$, the complementary digit is $p - j_e$, triggering a carry.',
          },
          {
            math: '\\text{Positions } e + 1 \\le i \\le k - 1: \\quad j_i + (p - 1 - j_i) + 1 = p \\quad (\\text{sum digit } 0,\\; \\text{carry } 1)',
            reason: 'With incoming carry $1$, each remaining column up to $k - 1$ sums to $p$ to output $0$, propagating the carry into position $k$ (where $0 + 0 + 1 = 1$ stops the cascade).',
          },
          {
            math: 'v_p\\!\\binom{p^k}{j} = \\#\\{e, e + 1, \\dots, k - 1\\} = k - e = k - v_p(j) \\ge 1',
            reason: 'Apply Kummer’s Theorem (Thm 8.6): $k - e$ carries occur, proving $v_p\\!\\binom{p^k}{j} = k - v_p(j)$ and $p \\mid \\binom{p^k}{j}$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Pos } 0\\dots e-1: 0 + 0 = 0 \\; (0 \\text{ carries}); \\qquad \\text{Pos } e: j_e + (p - j_e) = p \\; (\\text{carry } 1)',
          '\\text{Pos } i \\in \\{e+1, \\dots, k-1\\}: j_i + (p - 1 - j_i) + 1 = p \\; (\\text{carry } 1) \\implies v_p\\!\\binom{p^k}{j} = (k - 1) - e + 1 = k - v_p(j)',
        ],
        note: 'Once the first carry occurs at position $e$, it propagates through every position $e, e + 1, \\dots, k - 1$ before reaching position $k$, yielding $k - e = k - v_p(j) \\ge 1$ carries.',
        isKeyManipulation: true,
        tag: 'cascade-ka',
        chips: [{ text: '$v_p\\binom{p^k}{j} = k - v_p(j)$', tone: 'green', tag: 'cascade-ka' }],
      },
      {
        label: '3. Part (b): Apply Kummer’s digit-sum formula to n + n at p = 2',
        whyMove:
          'For central binomial coefficients $\\binom{2n}{n}$, Kummer’s digit-sum form simplifies cleanly at $p = 2$ because the denominator $p - 1$ equals $1$ and doubling $n$ leaves the binary digit sum $S_2(2n) = S_2(n)$ unchanged.',
        lines: [
          {
            math: '2n \\text{ in base } 2 \\text{ appends one trailing } 0 \\text{ to } n \\implies S_2(2n) = S_2(n)',
            reason: 'Shifting every binary bit left by one place leaves the count of $1$-bits invariant.',
          },
          {
            math: 'v_2\\!\\binom{2n}{n} = \\frac{S_2(n) + S_2(n) - S_2(2n)}{2 - 1} = 2S_2(n) - S_2(n) = S_2(n)',
            reason: 'Apply Kummer’s digit-sum identity (Thm 8.6) to $n + n = 2n$ at prime $2$ to evaluate $v_2\\!\\binom{2n}{n}$ directly.',
            highlight: true,
          },
        ],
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
            whyMove:
              "When you want $v_p\\!\\binom{p^k}{j} = k - v_p(j)$ without base-$p$ expansions, apply the absorption identity $j\\binom{p^k}{j} = p^k\\binom{p^k - 1}{j - 1}$ to pull $k - v_p(j)$ out in one algebraic step.",
            lines: [
              {
                math: "j\\binom{p^k}{j} = j \\cdot \\frac{(p^k)!}{j!\\,(p^k - j)!} = p^k \\cdot \\frac{(p^k - 1)!}{(j - 1)!\\,(p^k - j)!} = p^k\\binom{p^k - 1}{j - 1}",
                reason: "Verify the absorption identity directly from the factorial formula for $1 \\le j \\le p^k - 1$.",
              },
              {
                math: "v_p(j) + v_p\\!\\binom{p^k}{j} = k + v_p\\!\\binom{p^k - 1}{j - 1} \\iff v_p\\!\\binom{p^k}{j} = k - v_p(j) + v_p\\!\\binom{p^k - 1}{j - 1}",
                reason: "Apply $v_p(ab) = v_p(a) + v_p(b)$ (Thm 8.2(1)); it now suffices to show $v_p\\!\\binom{p^k - 1}{j - 1} = 0$.",
                highlight: true,
              },
            ],
            math: [
              "j\\binom{p^k}{j} = p^k\\binom{p^k - 1}{j - 1} \\implies v_p(j) + v_p\\!\\binom{p^k}{j} = k + v_p\\!\\binom{p^k - 1}{j - 1}",
            ],
            note: "Taking $v_p$ of the elementary binomial identity $j\\binom{p^k}{j} = p^k\\binom{p^k - 1}{j - 1}$ isolates $v_p\\!\\binom{p^k}{j} = k - v_p(j) + v_p\\!\\binom{p^k - 1}{j - 1}$, reducing part (a) to showing $v_p\\!\\binom{p^k - 1}{j - 1} = 0$.",
            tag: "we-8.16-alt-1",
            chips: [
              {
                text: "Absorption isolates $k - v_p(j)$",
                tone: "blue",
                tag: "we-8.16-alt-1",
              },
            ],
          },
          {
            label: "2. Pair numerator and denominator factors in C(pᵏ − 1, j − 1)",
            whyMove:
              "Expand $\\binom{p^k - 1}{j - 1}$ as a product of ratios $(p^k - i)/i$: because $i < p^k$ keeps $v_p(i) < k = v_p(p^k)$, strict ultrametric equality (Thm 8.3) pairs off every factor of $p$ between numerator and denominator.",
            lines: [
              {
                math: "\\binom{p^k - 1}{j - 1} = \\prod_{i=1}^{j-1} \\frac{p^k - i}{i} \\qquad (1 \\le i \\le j - 1 < p^k)",
                reason: "Match the $i$-th factor $p^k - i$ in the falling factorial numerator against $i$ in $(j - 1)!$.",
              },
              {
                math: "1 \\le i < p^k \\implies v_p(i) < k = v_p(p^k) \\xrightarrow{\\text{Thm 8.3}} v_p(p^k - i) = \\min\\bigl(k, v_p(i)\\bigr) = v_p(i)",
                reason: "Unequal $p$-adic valuations trigger strict ultrametric equality, so numerator and denominator share the same $v_p$ at every $i$.",
              },
              {
                math: "v_p\\!\\binom{p^k - 1}{j - 1} = \\sum_{i=1}^{j-1}\\bigl(v_p(p^k - i) - v_p(i)\\bigr) = 0 \\implies v_p\\!\\binom{p^k}{j} = k - v_p(j)",
                reason: "All prime factors $p$ cancel pairwise, leaving $v_p\\!\\binom{p^k - 1}{j - 1} = 0$ and finishing Part (a).",
                highlight: true,
              },
            ],
            math: [
              "\\binom{p^k - 1}{j - 1} = \\prod_{i=1}^{j-1} \\frac{p^k - i}{i}, \\qquad v_p(p^k - i) = v_p(i) \\quad (1 \\le i < p^k)",
            ],
            note: "For every $1 \\le i \\le j - 1 < p^k$, we have $v_p(i) < k = v_p(p^k)$, so the Unique Minimum Principle forces $v_p(p^k - i) = v_p(i)$. Every factor of $p$ cancels term by term, proving $v_p\\!\\binom{p^k - 1}{j - 1} = 0$ and $v_p\\!\\binom{p^k}{j} = k - v_p(j)$.",
            isKeyManipulation: true,
            tag: "we-8.16-alt-2",
            chips: [
              {
                text: "$v_p(p^k - i) = v_p(i)$ cancels",
                tone: "gold",
                tag: "we-8.16-alt-2",
              },
            ],
          },
          {
            label: "3. Part (b): Subtract Legendre’s base-2 digit-sum formula directly",
            lines: [
              {
                math: "v_2((2n)!) = 2n - S_2(2n), \\qquad v_2(n!) = n - S_2(n)",
                reason: "Apply Legendre’s base-$2$ digit-sum formula (Thm 8.5) to both factorials in $\\binom{2n}{n} = (2n)!/(n!)^2$.",
              },
              {
                math: "v_2\\!\\binom{2n}{n} = \\bigl(2n - S_2(2n)\\bigr) - 2\\bigl(n - S_2(n)\\bigr) = 2S_2(n) - S_2(2n) = S_2(n)",
                reason: "Cancel $2n - 2n$ and substitute $S_2(2n) = S_2(n)$ to recover $v_2\\!\\binom{2n}{n} = S_2(n)$ directly.",
                highlight: true,
              },
            ],
            math: [
              "v_2\\!\\binom{2n}{n} = v_2((2n)!) - 2v_2(n!) = \\bigl(2n - S_2(2n)\\bigr) - 2\\bigl(n - S_2(n)\\bigr) = 2S_2(n) - S_2(2n) = S_2(n)",
            ],
            note: "Doubling an integer in binary merely appends a trailing $0$-bit, leaving the sum of binary digits unchanged ($S_2(2n) = S_2(n)$). Subtracting Legendre’s formula gives $v_2\\!\\binom{2n}{n} = S_2(n)$ in one line.",
            tag: "we-8.16-alt-3",
            chips: [
              {
                text: "$S_2(2n) = S_2(n)$",
                tone: "green",
                tag: "we-8.16-alt-3",
              },
            ],
          },
        ],
      },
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
        whyMove:
          'Before applying sum LTE to $2^n + 1$, check $2^n + 1 \\pmod{3}$ to see why $n$ must be odd; once $n$ is odd, every hypothesis of Thm 8.9(2) holds and converts divisibility into an inequality on $v_3(n)$.',
        lines: [
          {
            math: 'n \\ge 2 \\text{ even} \\implies 3 \\mid 3^{n-1} \\mid (2^n + 1), \\quad \\text{yet } 2^n + 1 \\equiv (-1)^n + 1 = 2 \\not\\equiv 0 \\pmod{3} \\; (\\bot)',
            reason: 'For any even $n \\ge 2$, $n - 1 \\ge 1$ requires $3 \\mid (2^n + 1)$, contradicting $2^n + 1 \\equiv 2 \\pmod{3}$; hence $n$ is odd.',
          },
          {
            math: '3 \\text{ odd},\\; 3 \\nmid 2, 1,\\; 3 \\mid (2 + 1),\\; n \\text{ odd} \\xrightarrow{\\text{Thm 8.9(2)}} v_3(2^n + 1) = v_3(2 + 1) + v_3(n) = 1 + v_3(n)',
            reason: 'Every hypothesis of odd-prime sum LTE holds at prime $3$, giving the exact $3$-adic valuation $1 + v_3(n)$.',
          },
          {
            math: '3^{n-1} \\mid (2^n + 1) \\iff n - 1 \\le 1 + v_3(n) \\iff n \\le 2 + v_3(n)',
            reason: 'Translate divisibility by $3^{n-1}$ into a valuation inequality via Thm 8.2(2).',
            highlight: true,
          },
        ],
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
        whyMove:
          'To solve an inequality mixing $n$ with $v_3(n)$, factor out the $3$-part $n = 3^e m$ ($3 \\nmid m$) so $v_3(n) = e$ becomes an explicit variable and exponential growth $3^e$ quickly overtakes linear growth $2 + e$.',
        lines: [
          {
            math: 'n = 3^e m \\; (e = v_3(n) \\ge 0,\\; 3 \\nmid m,\\; m \\text{ odd}) \\implies 3^e m \\le 2 + e',
            reason: 'Substitute $n = 3^e m$ into $n \\le 2 + v_3(n)$; because $n$ is odd, the cofactor $m$ must also be odd.',
          },
          {
            math: 'e = 0: \\; m \\le 2 \\; (m \\text{ odd}) \\implies m = 1,\\; n = 1; \\qquad e = 1: \\; 3m \\le 3 \\implies m = 1,\\; n = 3',
            reason: 'Test $e = 0$ and $e = 1$ directly; both candidates satisfy $3^0 \\mid 3$ and $3^2 = 9 \\mid 2^3 + 1 = 9$.',
          },
          {
            math: 'e \\ge 2: \\; 3^e m \\ge 3^e > 2 + e \\quad (3^2 = 9 > 4,\\; 3^{e+1} - 3^e = 2 \\cdot 3^e > 1) \\implies n \\in \\{1, 3\\}',
            reason: 'Induction proves $3^e > 2 + e$ for all $e \\ge 2$, leaving $n \\in \\{1, 3\\}$ as the complete solution set.',
            highlight: true,
          },
        ],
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
        whyMove:
          'In Part (b), verify every LTE precondition explicitly before writing the formula: check that the prime is odd, divides neither base, divides the base sum or difference, and the exponent is odd for the sum case.',
        lines: [
          {
            math: '7 \\text{ odd},\\; 7 \\nmid 3, 4,\\; 7 \\mid (3 + 4),\\; 147 = 3 \\cdot 7^2 \\text{ odd} \\xrightarrow{\\text{Thm 8.9(2)}} v_7(3^{147} + 4^{147}) = v_7(7) + v_7(147) = 1 + 2 = 3',
            reason: 'All odd-prime sum LTE hypotheses hold at prime $7$, and factoring $147 = 3 \\cdot 7^2$ gives $v_7(147) = 2$.',
          },
          {
            math: '3 \\text{ odd},\\; 3 \\nmid 10, 1,\\; 3 \\mid (10 - 1) \\xrightarrow{\\text{Thm 8.9(1)}} v_3(10^{3^k} - 1) = v_3(9) + v_3(3^k) = 2 + k \\quad (\\forall k \\ge 0)',
            reason: 'Difference LTE applies for every $k \\ge 0$ regardless of exponent parity, yielding $2 + k$ (check $k = 0$: $v_3(9) = 2$).',
            highlight: true,
          },
        ],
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
            whyMove:
              "If you want a self-contained proof without quoting LTE, first establish $n$ odd modulo $3$, then factor $2^m + 1$ for $3 \\nmid m$ directly to pin down the base valuation $v_3(2^m + 1) = 1$.",
            lines: [
              {
                math: "n \\ge 2 \\text{ even} \\implies 2^n + 1 \\equiv 2 \\not\\equiv 0 \\pmod{3} \\; (\\bot) \\implies n \\text{ odd}",
                reason: "Exclude even $n \\ge 2$ modulo $3$ as before (while $n = 1$ satisfies $3^0 \\mid 3$ directly).",
              },
              {
                math: "m \\text{ odd},\\; 3 \\nmid m \\implies 2^m + 1 = (2 + 1)\\sum_{j=0}^{m-1} (-1)^j 2^{m-1-j}, \\qquad (-1)^j 2^{m-1-j} \\equiv (-1)^{m-1} = 1 \\pmod{3}",
                reason: "Factor out $2 + 1 = 3$; because $2 \\equiv -1 \\pmod{3}$ and $m - 1$ is even, every term in the quotient is $\\equiv 1 \\pmod{3}$.",
              },
              {
                math: "\\sum_{j=0}^{m-1} (-1)^j 2^{m-1-j} \\equiv m \\not\\equiv 0 \\pmod{3} \\implies v_3(2^m + 1) = 1",
                reason: "The quotient is not divisible by $3$, establishing the base case $v_3(2^m + 1) = 1$ whenever $3 \\nmid m$.",
                highlight: true,
              },
            ],
            math: [
              "n \\text{ odd},\\; 3 \\nmid m \\implies 2^m + 1 = 3(2^{m-1} - 2^{m-2} + \\cdots + 1),\\; \\text{quotient} \\equiv m \\not\\equiv 0 \\pmod{3}",
            ],
            note: "Modulo $3$, even $n$ gives $2^n + 1 \\equiv 2 \\pmod{3}$, impossible for $n \\ge 2$ (and $n = 1$ works directly). For odd $m$ not divisible by $3$, each of the $m$ alternating terms $(-1)^j 2^{m-1-j}$ is congruent to $1 \\pmod{3}$, so the quotient is $\\equiv m \\not\\equiv 0 \\pmod{3}$ and $v_3(2^m + 1) = 1$.",
            tag: "we-8.17-alt-1",
            chips: [
              {
                text: "$v_3(2^m + 1) = 1$ for $3 \\nmid m$",
                tone: "blue",
                tag: "we-8.17-alt-1",
              },
            ],
          },
          {
            label: "2. Prove each cubing step raises v₃ by exactly 1",
            whyMove:
              "Write the exponent as $3^e m$ and step $x \\mapsto x^3$ one factor of $3$ at a time: factoring $x^3 + 1 = (x + 1)(x^2 - x + 1)$ reduces the induction step to checking $x^2 - x + 1 \\pmod{9}$ for $x \\equiv -1 \\pmod{3}$.",
            lines: [
              {
                math: "x := 2^{3^{e-1} m} \\equiv -1 \\pmod{3} \\implies x = 3t - 1 \\; (t \\in \\mathbb{Z}), \\qquad x^3 + 1 = (x + 1)(x^2 - x + 1)",
                reason: "Since $3^{e-1} m$ is odd, $x \\equiv (-1)^{\\text{odd}} = -1 \\pmod{3}$, allowing the parametrization $x = 3t - 1$.",
              },
              {
                math: "x^2 - x + 1 = (3t - 1)^2 - (3t - 1) + 1 = 9t^2 - 9t + 3 = 3(3t^2 - 3t + 1) \\equiv 3 \\pmod{9}",
                reason: "The cofactor $x^2 - x + 1$ is always divisible by $3$ and never by $9$, so $v_3(x^2 - x + 1) = 1$.",
              },
              {
                math: "v_3(x^3 + 1) = v_3(x + 1) + 1 \\xrightarrow{\\text{induction on } e} v_3(2^{3^e m} + 1) = e + 1",
                reason: "Adding $1$ at each of the $e$ cubing steps builds $v_3(2^{3^e m} + 1) = e + 1$ from the base case $e = 0$.",
                highlight: true,
              },
            ],
            math: [
              "x = 3t - 1 \\implies x^3 + 1 = (x + 1)(x^2 - x + 1), \\qquad x^2 - x + 1 = 9t^2 - 9t + 3 \\equiv 3 \\pmod{9}",
              "v_3(x^3 + 1) = v_3(x + 1) + 1 \\implies v_3(2^{3^e m} + 1) = e + 1",
            ],
            note: "Setting $x = 2^{3^{e-1} m} \\equiv -1 \\pmod{3}$ and writing $x = 3t - 1$ gives $x^2 - x + 1 = 3(3t^2 - 3t + 1)$, which is divisible by $3$ but never by $9$. By induction on $e$, $v_3(2^{3^e m} + 1) = e + 1$ with no external theorem required.",
            isKeyManipulation: true,
            tag: "we-8.17-alt-2",
            chips: [
              {
                text: "$x^2 - x + 1 \\equiv 3 \\pmod{9}$",
                tone: "gold",
                tag: "we-8.17-alt-2",
              },
            ],
          },
          {
            label: "3. Solve 3ᵉm − 1 ≤ e + 1 to isolate n ∈ {1, 3}",
            lines: [
              {
                math: "3^{n-1} \\mid (2^n + 1) \\iff 3^e m - 1 \\le e + 1 \\iff 3^e m \\le e + 2",
                reason: "Substitute $n = 3^e m$ and $v_3(2^n + 1) = e + 1$ into the divisibility condition $n - 1 \\le v_3(2^n + 1)$.",
              },
              {
                math: "3^e \\ge 1 + 2e \\; (\\forall e \\ge 0) \\text{ and } 3^2 = 9 > 4 \\implies (e, m) \\in \\{(0, 1),\\; (1, 1)\\} \\implies n \\in \\{1, 3\\}",
                reason: "Exponential growth eliminates $e \\ge 2$ and forces $m = 1$ for $e \\in \\{0, 1\\}$, giving $n = 1$ and $n = 3$.",
                highlight: true,
              },
            ],
            math: [
              "3^e m - 1 \\le e + 1 \\implies 3^e m \\le e + 2 \\implies (e, m) \\in \\{(0, 1),\\; (1, 1)\\} \\implies n \\in \\{1, 3\\}",
            ],
            note: "Since $3^e \\ge 1 + 2e$, the inequality $3^e m \\le e + 2$ forces $e \\le 1$ and $m = 1$, leaving only $n = 1$ and $n = 3$.",
            tag: "we-8.17-alt-3",
            chips: [
              {
                text: "$n \\in \\{1, 3\\}$",
                tone: "green",
                tag: "we-8.17-alt-3",
              },
            ],
          },
        ],
      },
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
        whyMove:
          'Rewrite $3^x - 2^y = 1$ as $3^x - 1^x = 2^y$ so $y = v_2(3^x - 1^x)$. For prime $2$, Thm 8.10 branches on the parity of the exponent $x$ because $4 \\nmid (3 - 1)$, so treat odd $x$ first where no lifting can occur.',
        lines: [
          {
            math: '3^x - 1^x = 2^y \\implies y = v_2(3^x - 1^x) \\qquad (2 \\nmid 3,\\; 2 \\nmid 1)',
            reason: 'Isolate $2^y$ and take $v_2$ of both sides; both bases $3$ and $1$ are odd, matching Thm 8.10.',
          },
          {
            math: 'x \\text{ odd} \\xrightarrow{\\text{Thm 8.10(3)}} y = v_2(3^x - 1^x) = v_2(3 - 1) = 1',
            reason: 'For odd exponent $x$, the coprime-exponent branch (Lem 8.7 / Thm 8.10(3)) permits no lifting beyond $v_2(2) = 1$.',
          },
          {
            math: '3^x = 2^1 + 1 = 3 \\implies (x, y) = (1, 1)',
            reason: 'Substitute $y = 1$ back into $3^x - 2^y = 1$ to obtain the unique odd-$x$ solution $(1, 1)$.',
            highlight: true,
          },
        ],
        math: ['y = v_2(3^x - 1^x) = v_2(3 - 1) = 1 \\implies 3^x = 2^1 + 1 = 3 \\implies (x, y) = (1, 1)'],
        note: 'Since $3$ and $1$ are odd and $x$ is odd, Thm 8.10(3) forbids any lifting beyond $v_2(3 - 1) = 1$.',
        tag: 'odd-x',
        chips: [{ text: 'Odd $x$: $(x, y) = (1, 1)$', tone: 'blue', tag: 'odd-x' }],
      },
      {
        label: '2. Case 2 (x even): General even-n p = 2 LTE gives y = 2 + v₂(x)',
        whyMove:
          'When $x$ is even, check whether $4 \\mid (3 - 1)$ before lifting: because $3 - 1 = 2$ is not divisible by $4$, you must use the general even-exponent LTE formula for prime $2$ (Thm 8.10(2)) including $v_2(3 + 1) - 1$.',
        lines: [
          {
            math: 'x \\text{ even},\\; 2 \\nmid 3, 1,\\; 4 \\nmid (3 - 1) \\xrightarrow{\\text{Thm 8.10(2)}} y = v_2(3 - 1) + v_2(3 + 1) + v_2(x) - 1',
            reason: 'Apply the general even-exponent formula of Thm 8.10 because the strong condition $4 \\mid (3 - 1)$ fails here.',
          },
          {
            math: 'y = v_2(2) + v_2(4) + v_2(x) - 1 = 1 + 2 + v_2(x) - 1 = 2 + v_2(x)',
            reason: 'Evaluate $v_2(2) = 1$ and $v_2(4) = 2$ to pin $y$ in terms of $v_2(x)$.',
            highlight: true,
          },
        ],
        math: ['y = v_2(3^x - 1^x) = v_2(3 - 1) + v_2(3 + 1) + v_2(x) - 1 = 1 + 2 + v_2(x) - 1 = 2 + v_2(x)'],
        note: 'Because $4 \\nmid (3 - 1)$, omitting the $v_2(3 + 1) - 1 = 1$ term would underestimate the exponent instead of giving $2 + v_2(x)$.',
        isKeyManipulation: true,
        tag: 'even-x-lte',
        chips: [{ text: '$y = 2 + v_2(x)$', tone: 'green', tag: 'even-x-lte' }],
      },
      {
        label: '3. Bound 3ˣ − 1 = 2ʸ ≤ 4x to isolate (x, y) = (2, 3)',
        whyMove:
          'Replace $2^{v_2(x)}$ by the elementary divisor bound $2^{v_2(x)} \\le x$: turning $2^y = 4 \\cdot 2^{v_2(x)}$ into $3^x - 1 \\le 4x$ pits exponential growth against linear growth and leaves only $x = 2$.',
        lines: [
          {
            math: '2^{v_2(x)} \\mid x \\implies 2^{v_2(x)} \\le x \\implies 3^x - 1 = 2^y = 4 \\cdot 2^{v_2(x)} \\le 4x',
            reason: 'Substitute $y = 2 + v_2(x)$ and bound the highest power of $2$ dividing $x$ above by $x$ itself.',
          },
          {
            math: 'x = 2: \\; 3^2 - 1 = 8 = 4(2) \\implies y = 3; \\qquad x \\ge 3 \\implies 3^x - 1 > 4x \\; (\\bot)',
            reason: 'At $x = 3$, $26 > 12$, and inductively $3^{x+1} - 1 = 3(3^x - 1) + 2 > 12x + 2 > 4(x + 1)$ for all $x \\ge 3$.',
          },
          {
            math: '(x, y) \\in \\{(1, 1),\\; (2, 3)\\}',
            reason: 'Combine the odd-$x$ solution $(1, 1)$ and the even-$x$ solution $(2, 3)$ and verify $3^1 - 2^1 = 1$, $3^2 - 2^3 = 1$.',
            highlight: true,
          },
        ],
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
            whyMove:
              'When the exponent $x = 2m$ is even, $3^{2m} - 1$ factors as a difference of squares into two positive integers whose product is a pure power of $2$, avoiding $p = 2$ LTE altogether.',
            lines: [
              {
                math: 'x = 2m \\; (m \\ge 1) \\implies 3^{2m} - 1 = (3^m - 1)(3^m + 1) = 2^y',
                reason: 'Apply the difference-of-squares factorization to split $2^y$ into two positive integer factors.',
              },
              {
                math: '3^m - 1 = 2^a, \\qquad 3^m + 1 = 2^b \\qquad (1 \\le a < b,\\; a + b = y)',
                reason: 'By unique factorization (FTA, Thm 2.7), every positive divisor of $2^y$ is itself a power of $2$.',
                highlight: true,
              },
            ],
            math: ['x = 2m \\; (m \\ge 1) \\implies (3^m - 1)(3^m + 1) = 2^y'],
            note: 'Writing $x = 2m$ splits $3^{2m} - 1 = (3^m - 1)(3^m + 1) = 2^y$; by unique factorization, every divisor of $2^y$ is a power of $2$, so both factors must be powers of $2$.',
            tag: 'dos-fac',
          },
          {
            label: '2. Only powers of 2 differing by 2 are 2 and 4',
            whyMove:
              'Subtract the two factor equations to eliminate $3^m$: powers of $2$ grow by doubling, so their consecutive gaps exceed $2$ as soon as the smaller power passes $2$.',
            lines: [
              {
                math: '2^b - 2^a = (3^m + 1) - (3^m - 1) = 2 \\implies 2^a(2^{b-a} - 1) = 2',
                reason: 'Factor out the smaller power $2^a$; since $b > a$, the second factor $2^{b-a} - 1$ is odd and positive.',
              },
              {
                math: '2^a = 2 \\text{ and } 2^{b-a} - 1 = 1 \\implies a = 1,\\; b = 2 \\implies 3^m - 1 = 2,\\; 3^m + 1 = 4 \\implies m = 1',
                reason: 'Comparing $2$-adic valuations fixes $a = 1$ and $b - a = 1$, leaving $3^m = 3$ and $m = 1$.',
                highlight: true,
              },
            ],
            math: ['(3^m + 1) - (3^m - 1) = 2 \\implies 3^m - 1 = 2,\\; 3^m + 1 = 4 \\implies m = 1'],
            note: 'Once the smaller power reaches $4$, consecutive powers of $2$ differ by at least $8 - 4 = 4 > 2$, so the only powers of $2$ differing by $2$ are $2$ and $4$.',
            isKeyManipulation: true,
            tag: 'pow2-diff2',
          },
          {
            label: '3. Recover (x, y) = (2, 3) alongside odd case (1, 1)',
            lines: [
              {
                math: 'm = 1 \\implies x = 2m = 2,\\; y = a + b = 3 \\implies (x, y) \\in \\{(1, 1),\\; (2, 3)\\}',
                reason: 'Combine $(2, 3)$ with the odd-$x$ solution $(1, 1)$ from Case 1 to obtain all solutions.',
                highlight: true,
              },
            ],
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
      'Reduce $3^x - 1 = 2^y 5^z$ modulo $5$ first to force $4 \\mid x$, which already introduces both $2$ and $5$ via $3^4 - 1 = 80$. Then test $x \\ge 8$ using Theorem 8.11 (or double LTE at primes $2$ and $5$).',
    keyIdea:
      'Reduce modulo $5$ first to force $4 \\mid x$ (so $3^4 - 1 = 80 = 2^4 \\cdot 5$ already supplies both primes $2$ and $5$). Then rule out $x \\ge 8$ either via Zsigmondy’s Theorem (Thm 8.11) or via a self-contained double-LTE bound at primes $2$ and $5$.',
    steps: [
      {
        label: '1. Order lock modulo 5 forces 4 | x and yields m = 1 solution (4, 4, 1)',
        whyMove:
          'Whenever an exponential equation restricts $3^x - 1$ to a fixed set of primes, start by reducing modulo each odd prime on the right-hand side: here $5 \\mid (3^x - 1)$ forces $\\operatorname{ord}_5(3) = 4 \\mid x$ and produces the base solution at $m = 1$.',
        lines: [
          {
            math: 'z \\ge 1 \\implies 5 \\mid (3^x - 1) \\iff 3^x \\equiv 1 \\pmod{5}',
            reason: 'Use positivity $z \\ge 1$ to extract a modulo-$5$ congruence on the exponent $x$.',
          },
          {
            math: '3^1 \\equiv 3,\\; 3^2 \\equiv 4,\\; 3^3 \\equiv 2,\\; 3^4 \\equiv 1 \\pmod{5} \\implies \\operatorname{ord}_5(3) = 4 \\implies x = 4m \\; (m \\in \\mathbb{Z}_{>0})',
            reason: 'Compute the multiplicative order of $3$ modulo $5$ directly; thus $4$ divides $x$.',
          },
          {
            math: 'm = 1 \\implies x = 4,\\quad 3^4 - 1 = 80 = 2^4 \\cdot 5^1 \\implies (x, y, z) = (4, 4, 1)',
            reason: 'Evaluate the minimal case $m = 1$, which already supplies both primes $2$ and $5$ and gives a valid solution.',
            highlight: true,
          },
        ],
        math: ['z \\ge 1 \\implies 5 \\mid 3^x - 1,\\; \\operatorname{ord}_5(3) = 4 \\implies x = 4m \\; (m \\in \\mathbb{Z}_{>0}); \\qquad m = 1 \\implies 3^4 - 1 = 80 = 2^4 \\cdot 5^1'],
        note: 'Powers of $3 \\pmod 5$ cycle $3, 4, 2, 1$, forcing $4 \\mid x$ and immediately producing $(x, y, z) = (4, 4, 1)$.',
        isKeyManipulation: true,
        tag: 'ord5-lock',
        chips: [{ text: '$\\operatorname{ord}_5(3) = 4 \\implies x = 4m$', tone: 'blue', tag: 'ord5-lock' }],
      },
      {
        label: '2. For m ≥ 2 (x ≥ 8), Zsigmondy produces a forbidden primitive prime',
        whyMove:
          'Because $3^1 - 1 = 2$ and $3^4 - 1 = 80$ already account for both allowed primes $2$ and $5$, apply Zsigmondy’s Theorem (Thm 8.11(1)) to $3^x - 1^x$ for $x = 4m \\ge 8$ after checking its two difference-form exceptions.',
        lines: [
          {
            math: '3 > 1,\\; \\gcd(3, 1) = 1,\\; x = 4m \\ge 8',
            reason: 'Verify the coprimality and size hypotheses of Zsigmondy’s Difference Form (Thm 8.11(1)).',
          },
          {
            math: '(3, 1, x) \\neq (2, 1, 6) \\quad \\text{and} \\quad x \\ge 8 \\neq 2',
            reason: 'Check both difference-form Zsigmondy exceptions explicitly: bases $(3, 1)$ and exponent $x \\ge 8$ avoid both $(2, 1, 6)$ and exponent $2$.',
          },
          {
            math: '\\xrightarrow{\\text{Thm 8.11(1)}} \\exists\\text{ prime } p \\mid (3^x - 1) \\text{ such that } p \\nmid (3^k - 1) \\quad (\\forall 1 \\le k < x)',
            reason: 'Zsigmondy’s Theorem guarantees a primitive prime divisor $p$ dividing $3^x - 1$ and no earlier $3^k - 1$.',
            highlight: true,
          },
        ],
        math: ['x = 4m \\ge 8 > 6,\\; x \\neq 2 \\xrightarrow{\\text{Thm 8.11(1)}} \\exists\\text{ prime } p \\mid 3^x - 1 \\text{ with } p \\nmid 3^k - 1 \\; (1 \\le k < x)'],
        note: 'Since $(3, 1, x)$ avoids both Zsigmondy exceptions ($(2, 1, 6)$ and $x = 2$), a primitive prime $p$ must divide $3^x - 1$.',
        isKeyManipulation: true,
        tag: 'zsig-kill',
        chips: [{ text: '$x \\ge 8 \\implies$ primitive prime $p \\mid 3^x - 1$', tone: 'green', tag: 'zsig-kill' }],
      },
      {
        label: '3. Primitive prime avoids {2, 5}, contradicting 3ˣ − 1 = 2ʸ · 5ᶻ',
        whyMove:
          'Play the primitivity condition against the earlier indices $k = 1$ and $k = 4$: since $2 \\mid (3^1 - 1)$ and $5 \\mid (3^4 - 1)$, a primitive prime for $x \\ge 8$ cannot belong to $\\{2, 5\\}$, creating an immediate contradiction.',
        lines: [
          {
            math: '1 < 4 < 8 \\le x \\implies p \\nmid (3^1 - 1) = 2 \\quad \\text{and} \\quad p \\nmid (3^4 - 1) = 2^4 \\cdot 5',
            reason: 'Primitivity forbids $p$ from dividing $3^k - 1$ for any $1 \\le k < x$, in particular $k = 1$ and $k = 4$.',
          },
          {
            math: 'p \\notin \\{2, 5\\} \\quad \\text{while} \\quad p \\mid (3^x - 1) = 2^y \\cdot 5^z \\; (\\bot) \\implies m = 1,\\; (x, y, z) = (4, 4, 1)',
            reason: 'Only $2$ and $5$ divide $2^y 5^z$, ruling out $m \\ge 2$ and establishing $(4, 4, 1)$ as the unique triple.',
            highlight: true,
          },
        ],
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
            whyMove:
              'To eliminate $m \\ge 2$ without quoting Zsigmondy, compute both unknown exponents $y$ and $z$ explicitly via LTE after substituting $x = 4m$, starting with the general even-$n$ formula at $p = 2$.',
            lines: [
              {
                math: 'x = 4m \\text{ even},\\; 2 \\nmid 3, 1,\\; 4 \\nmid (3 - 1) \\xrightarrow{\\text{Thm 8.10(2)}} y = v_2(3 - 1) + v_2(3 + 1) + v_2(4m) - 1',
                reason: 'Apply even-$n$ $p = 2$ LTE carefully because $4 \\nmid (3 - 1) = 2$ prevents dropping $v_2(3 + 1) - 1$.',
              },
              {
                math: 'y = 1 + 2 + (2 + v_2(m)) - 1 = 4 + v_2(m)',
                reason: 'Substitute $v_2(2) = 1$, $v_2(4) = 2$, and $v_2(4m) = 2 + v_2(m)$ to determine $y$ in terms of $v_2(m)$.',
                highlight: true,
              },
            ],
            math: ['y = v_2(3^{4m} - 1) = v_2(3 - 1) + v_2(3 + 1) + v_2(4m) - 1 = 1 + 2 + (2 + v_2(m)) - 1 = 4 + v_2(m)'],
            note: 'Since $x = 4m$ is even, the $p = 2$ LTE formula gives $y = v_2(2) + v_2(4) + v_2(4m) - 1 = 1 + 2 + (2 + v_2(m)) - 1 = 4 + v_2(m)$.',
            tag: 'alt-v2',
          },
          {
            label: '2. Regroup 3⁴ᵐ − 1 = 81ᵐ − 1 and apply odd-prime LTE at the prime 5',
            whyMove:
              'Because $5 \\nmid (3 - 1) = 2$, odd-prime LTE cannot touch $3^x - 1$ directly; bundle $3^4 = 81$ so $5 \\mid (81 - 1) = 80$, which satisfies every hypothesis of Thm 8.9(1).',
            lines: [
              {
                math: '3^{4m} - 1 = 81^m - 1^m, \\qquad 5 \\text{ odd},\\; 5 \\nmid 81, 1,\\; 5 \\mid (81 - 1) = 80',
                reason: 'Regroup by the order $\\operatorname{ord}_5(3) = 4$ so the base difference $81 - 1 = 80$ becomes divisible by $5$.',
              },
              {
                math: '\\xrightarrow{\\text{Thm 8.9(1)}} z = v_5(81^m - 1^m) = v_5(80) + v_5(m) = 1 + v_5(m)',
                reason: 'Apply odd-prime difference LTE at prime $5$ with $v_5(80) = 1$ to pin $z = 1 + v_5(m)$.',
                highlight: true,
              },
            ],
            math: ['5 \\mid 81 - 1,\\; 5 \\nmid 81, 1 \\xrightarrow{\\text{Thm 8.9(1)}} z = v_5(81^m - 1) = v_5(80) + v_5(m) = 1 + v_5(m)'],
            note: 'Regrouping by $\\operatorname{ord}_5(3) = 4$ ensures $5 \\mid (81 - 1)$ so odd-prime LTE applies directly.',
            isKeyManipulation: true,
            tag: 'alt-v5',
          },
          {
            label: '3. Rule out m ≥ 2 via the coprime divisor bound 81ᵐ − 1 ≤ 80m',
            whyMove:
              'Combine $y = 4 + v_2(m)$ and $z = 1 + v_5(m)$ using coprimality of $2^{v_2(m)}$ and $5^{v_5(m)}$: their product divides $m$ and hence cannot exceed $m$, turning $81^m - 1 = 2^y 5^z$ into a geometric-sum contradiction for $m \\ge 2$.',
            lines: [
              {
                math: '2^y \\cdot 5^z = 2^{4 + v_2(m)} \\cdot 5^{1 + v_5(m)} = 80 \\cdot 2^{v_2(m)} 5^{v_5(m)}',
                reason: 'Substitute the two LTE formulas back into $81^m - 1 = 2^y 5^z$ and factor out $2^4 \\cdot 5 = 80$.',
              },
              {
                math: '\\gcd\\bigl(2^{v_2(m)},\\; 5^{v_5(m)}\\bigr) = 1 \\implies 2^{v_2(m)} 5^{v_5(m)} \\mid m \\implies 81^m - 1 \\le 80m',
                reason: 'Coprime prime-power divisors of $m$ have product dividing $m$ (Thm 1.8(c)), bounding the right-hand side by $80m$.',
              },
              {
                math: 'm \\ge 2 \\implies \\frac{81^m - 1}{80} = 1 + 81 + \\dots + 81^{m-1} > m \\; (\\bot) \\implies m = 1,\\; (x, y, z) = (4, 4, 1)',
                reason: 'For $m \\ge 2$, the geometric sum has $m$ terms with at least one term $\\ge 81 > 1$, so $m = 1$ is the sole solution.',
                highlight: true,
              },
            ],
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
