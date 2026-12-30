import type { ProofItemData } from './types';

/**
 * Chapter 8: Theory & Core Theorems (12/12 items, zero stubs):
 * def-8.1 through thm-8.13 (skipping 8.12), with LIVE canvases on lem-8.4, thm-8.5, thm-8.6, thm-8.9, and thm-8.11.
 */
export const CH08_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-8.1',
    chapter: 8,
    badge: 'Def 8.1',
    title: 'p-adic Valuation on ℤ and ℚ, and the Local Ring ℤ₍ₚ₎',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 283,
    statement:
      'Let $p$ be a prime number. (a) For a nonzero integer $n \\in \\mathbb{Z} \\setminus \\{0\\}$, the $p$-adic valuation $v_p(n)$ is the unique nonnegative integer $k$ such that $p^k \\parallel n$ (i.e., $p^k \\mid n$ and $p^{k+1} \\nmid n$): $v_p(n) := \\max\\{k \\in \\mathbb{Z}_{\\ge 0} : p^k \\mid n\\} = v_p(|n|)$. (b) For a nonzero rational $r = \\frac{a}{b} \\in \\mathbb{Q}^\\times$, define $v_p(a/b) := v_p(a) - v_p(b) \\in \\mathbb{Z}$. (c) By convention, $v_p(0) := +\\infty$. (d) The localization of $\\mathbb{Z}$ at $p$ is $\\mathbb{Z}_{(p)} := \\{r \\in \\mathbb{Q} : v_p(r) \\ge 0\\} = \\{a/b : a \\in \\mathbb{Z},\\, b \\in \\mathbb{Z}_{>0},\\, p \\nmid b\\}$, and globally $\\mathbb{Z} = \\bigcap_{p\\text{ prime}} \\mathbb{Z}_{(p)}$.',
    keyIdea:
      'Extending Chapter 2’s positive-integer prime-exponent vectors (Def 2.12, Thm 2.13) to all of $\\mathbb{Q}$ (allowing negative valuations) isolates a single prime $p$ into a signed coordinate $v_p(r) \\in \\mathbb{Z} \\cup \\{+\\infty\\}$, defining the local ring $\\mathbb{Z}_{(p)}$ and setting up the ultrametric inequality.',
    steps: [
      {
        label: '1. Verify well-definedness of vₚ(a/b) on ℚ×',
        math: ['\\frac{a_1}{b_1} = \\frac{a_2}{b_2} \\implies a_1 b_2 = b_1 a_2 \\implies v_p(a_1) + v_p(b_2) = v_p(b_1) + v_p(a_2) \\implies v_p(a_1) - v_p(b_1) = v_p(a_2) - v_p(b_2)'],
        note: 'Taking absolute values gives $|a_1|\\,|b_2| = |b_1|\\,|a_2|$, so additivity of $v_p$ on positive integers (Thm 2.13(1)) and $v_p(n) = v_p(|n|)$ guarantee that $v_p(r)$ depends only on the rational number $r$, never on which fraction represents it.',
        isKeyManipulation: true,
        tag: 'well-def',
        chips: [{ text: '$v_p(a/b) = v_p(a) - v_p(b)$', tone: 'blue', tag: 'well-def' }],
      },
      {
        label: '2. Extend conventions to 0 and characterize the local ring ℤ₍ₚ₎',
        math: ['v_p(0) := +\\infty, \\qquad \\mathbb{Z}_{(p)} = \\{r \\in \\mathbb{Q} : v_p(r) \\ge 0\\} = \\left\\{\\frac{a}{b} : a \\in \\mathbb{Z},\\; b \\in \\mathbb{Z}_{>0},\\; p \\nmid b\\right\\}'],
        note: 'With $k < +\\infty$, $k + (+\\infty) = +\\infty$, and $\\min(k, +\\infty) = k$, every valuation law extends cleanly to $0$ (and $0 = 0/1 \\in \\mathbb{Z}_{(p)}$). Canceling $p^{\\min(v_p(a), v_p(b))}$ from a nonzero fraction $a/b$ removes $p$ from the denominator if and only if $v_p(a) \\ge v_p(b)$.',
        tag: 'local-ring',
        chips: [{ text: '$r \\in \\mathbb{Z}_{(p)} \\iff p \\nmid \\text{reduced denom}$', tone: 'green', tag: 'local-ring' }],
      },
      {
        label: '3. Local-to-global integrality and concrete check r = −75/28',
        math: [
          '\\mathbb{Z} = \\bigcap_{p\\text{ prime}} \\mathbb{Z}_{(p)} \\iff \\bigl(r \\in \\mathbb{Z} \\iff v_p(r) \\ge 0 \\; \\forall p\\bigr)',
          'r = -\\frac{75}{28} = -\\frac{3 \\cdot 5^2}{2^2 \\cdot 7} \\implies v_2(r) = -2,\\; v_3(r) = 1,\\; v_5(r) = 2,\\; v_7(r) = -1',
        ],
        note: 'Here $r \\in \\mathbb{Z}_{(3)}$ and $r \\in \\mathbb{Z}_{(5)}$, whereas $r \\notin \\mathbb{Z}_{(2)}$ and $r \\notin \\mathbb{Z}_{(7)}$; finding a single prime $p$ with $v_p(r) < 0$ suffices to prove $r \\notin \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'local-global',
        chips: [{ text: '$v_p(r) < 0 \\implies r \\notin \\mathbb{Z}$', tone: 'gold', tag: 'local-global' }],
      },
    ],
    pitfall:
      'Never define a valuation at a composite base $m$ (such as base $4$ or $6$): because $m \\mid ab$ does not force $m \\mid a$ or $m \\mid b$, additivity fails. Also note that $v_p(0) = +\\infty$ (not $0$) whenever a sum could vanish.',
    takeaway:
      'Def 8.1 extends Chapter 2’s positive-integer exponent vectors (Def 2.12, Thm 2.13) to $\\mathbb{Q}$ and the local ring $\\mathbb{Z}_{(p)}$: to prove a rational number $r$ is not an integer, it suffices to exhibit one prime $p$ with $v_p(r) < 0$.',
    relations: [
      { kind: 'requires', target: '2/def-2.12' },
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'thm-8.2',
    chapter: 8,
    badge: 'Thm 8.2',
    title: 'Valuation Algebra on ℚ and Multi-Argument GCD/LCM Laws',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 284,
    statement:
      'Let $p$ be a prime and let $a, b \\in \\mathbb{Q}$. (1) Logarithmic Laws: $v_p(ab) = v_p(a) + v_p(b)$ and $v_p(-a) = v_p(a)$ for all $a, b \\in \\mathbb{Q}$; moreover, for $a, b \\in \\mathbb{Q}^\\times$ and $k \\in \\mathbb{Z}$, $v_p(a/b) = v_p(a) - v_p(b)$ and $v_p(a^k) = k\\,v_p(a)$. (2) Divisibility & Perfect Powers: For $a, b \\in \\mathbb{Q}^\\times$, $b/a \\in \\mathbb{Z} \\iff v_p(a) \\le v_p(b)$ for every prime $p$; and $a \\in \\mathbb{Q}^\\times$ ($a > 0$ when $k$ is even) is a $k$-th power in $\\mathbb{Q}$ ($k \\ge 1$) iff $k \\mid v_p(a)$ for every prime $p$. (3) Multi-Argument GCD and LCM: For nonzero integers $a_1, \\dots, a_m$, $v_p(\\gcd(a_1, \\dots, a_m)) = \\min_{1 \\le i \\le m} v_p(a_i)$ and $v_p(\\operatorname{lcm}(a_1, \\dots, a_m)) = \\max_{1 \\le i \\le m} v_p(a_i)$.',
    keyIdea:
      'Extending Chapter 2’s positive-integer prime-exponent dictionary (Def 2.12, Thm 2.13) to signed valuations on $\\mathbb{Q}^\\times$ and $\\mathbb{Z}_{(p)}$ converts products to sums, negative powers to sign flips, divisibility to $\\le$, and $m$-term $\\gcd$/$\\operatorname{lcm}$ to $\\min$/$\\max$.',
    steps: [
      {
        label: '1. Prove logarithmic multiplication, negation, and integer powers on ℚ×',
        math: [
          'a = \\frac{a_1}{a_2},\\; b = \\frac{b_1}{b_2} \\implies v_p(ab) = v_p(a_1 b_1) - v_p(a_2 b_2) = \\bigl(v_p(a_1) - v_p(a_2)\\bigr) + \\bigl(v_p(b_1) - v_p(b_2)\\bigr) = v_p(a) + v_p(b)',
          '2v_p(-1) = v_p(1) = 0 \\implies v_p(-1) = 0 \\implies v_p(-a) = v_p(a), \\qquad v_p(a^k) = k\\,v_p(a) \\; (k \\in \\mathbb{Z})',
        ],
        note: 'If $a = 0$ or $b = 0$, both sides equal $+\\infty$. Taking $b^{-1}$ gives $v_p(b^{-1}) = -v_p(b)$, setting $k = 0$ gives $v_p(a^0) = v_p(1) = 0$, and induction on $|k|$ yields $v_p(a^k) = k\\,v_p(a)$ for all $k \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'log-laws',
        chips: [{ text: '$v_p(ab) = v_p(a) + v_p(b),\\; v_p(a^k) = k v_p(a)$', tone: 'blue', tag: 'log-laws' }],
      },
      {
        label: '2. Characterize divisibility and rational k-th powers coordinatewise',
        math: ['\\frac{b}{a} = \\pm \\prod_p p^{v_p(b) - v_p(a)} \\in \\mathbb{Z} \\iff v_p(a) \\le v_p(b) \\; (\\forall p), \\qquad a = a_0^k \\; (a > 0 \\text{ if } k \\text{ even}) \\iff k \\mid v_p(a) \\; (\\forall p)'],
        note: 'By uniqueness in FTA (Thm 2.7), $b/a$ has trivial denominator if and only if every exponent satisfies $v_p(b) - v_p(a) \\ge 0$.\n\nFor $k$-th powers, $v_p(a) = 0$ for all but finitely many primes $p$, so $a_0 = \\operatorname{sgn}(a)\\prod_p p^{v_p(a)/k} \\in \\mathbb{Q}^\\times$ is a finite product with $a_0^k = a$, using $a > 0$ when $k$ is even.',
        isKeyManipulation: true,
        tag: 'div-pow',
        chips: [{ text: '$a \\mid b \\iff v_p(a) \\le v_p(b)\\; (\\forall p)$', tone: 'green', tag: 'div-pow' }],
      },
      {
        label: '3. Lift pairwise GCD/LCM min–max laws to m nonzero integers',
        math: ['v_p\\bigl(\\gcd(a_1, \\dots, a_m)\\bigr) = \\min_{1 \\le i \\le m} v_p(a_i), \\qquad v_p\\bigl(\\operatorname{lcm}(a_1, \\dots, a_m)\\bigr) = \\max_{1 \\le i \\le m} v_p(a_i)'],
        note: 'Because $\\gcd(a_1, \\dots, a_m) = \\gcd(|a_1|, \\dots, |a_m|)$ and similarly for $\\operatorname{lcm}$, inducting on $m$ via Thm 2.13(3) yields the multi-argument formulas immediately.',
        tag: 'gcd-lcm-m',
        chips: [{ text: '$v_p(\\gcd) = \\min,\\; v_p(\\operatorname{lcm}) = \\max$', tone: 'gold', tag: 'gcd-lcm-m' }],
      },
    ],
    pitfall:
      'Watch for two common slips. In Part (2), when $k$ is even such as $k = 2$, checking $k \\mid v_p(a)$ for every prime $p$ is not enough on its own: negative rationals like $-4$ have all even valuations yet are not real squares, so you must also verify $a > 0$.\n\nAlso remember that $v_p$ does not distribute over addition: in general, $v_p(a + b) \\neq v_p(a) + v_p(b)$.',
    takeaway:
      'Extending Chapter 2’s exponent laws (Def 2.12, Thm 2.13) to $\\mathbb{Q}$ and $\\mathbb{Z}_{(p)}$ translates any product, quotient, power, $\\gcd$, or $\\operatorname{lcm}$ relation into coordinatewise $\\min$/$\\max$ arithmetic at a single arbitrary prime $p$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '8/def-8.1' },
    ],
  },
  {
    id: 'thm-8.3',
    chapter: 8,
    badge: 'Thm 8.3',
    title: 'The Ultrametric (Strong) Triangle Inequality',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    bookFigure: 'Fig 8.1 · Ultrametric Tower at p = 3: Lock vs. Cancellation Jump',
    page: 285,
    statement:
      'Let $p$ be a prime and let $a, b \\in \\mathbb{Q}$. Then $v_p(a + b) \\ge \\min\\bigl(v_p(a), v_p(b)\\bigr)$. Moreover, if $v_p(a) \\neq v_p(b)$, then strict equality holds: $v_p(a + b) = \\min\\bigl(v_p(a), v_p(b)\\bigr)$. (Since $v_p(-b) = v_p(b)$, the exact same statement holds for $v_p(a - b)$.)',
    keyIdea:
      'Factor out the smaller prime power $p^\\alpha$ from $a + b = p^\\alpha(a_0 + p^{\\beta - \\alpha} b_0)$: when $\\alpha < \\beta$, $p$ divides $p^{\\beta - \\alpha} b_0$ but not $a_0$, ruling out any cancellation modulo $p$.',
    steps: [
      {
        label: '1. Factor out the smaller prime power pᵅ on nonzero integers',
        math: ['a = p^\\alpha a_0, \\quad b = p^\\beta b_0 \\quad (\\alpha \\le \\beta,\\; p \\nmid a_0, b_0) \\implies a + b = p^\\alpha\\bigl(a_0 + p^{\\beta - \\alpha} b_0\\bigr)'],
        note: 'If $a = 0$, both claims follow from $v_p(0) = +\\infty$, since $\\min(+\\infty, v_p(b)) = v_p(b) = v_p(0 + b)$, and the case $b = 0$ is identical.\n\nFor nonzero integers $a, b$, assume without loss of generality that $\\alpha = v_p(a) \\le v_p(b) = \\beta$. Because $\\beta - \\alpha \\ge 0$, the cofactor $a_0 + p^{\\beta - \\alpha} b_0$ is an integer, so $p^\\alpha \\mid (a + b)$ and $v_p(a + b) \\ge \\alpha$, even if $a + b = 0$.',
        isKeyManipulation: true,
        tag: 'factor-pa',
        chips: [{ text: '$a + b = p^\\alpha(a_0 + p^{\\beta - \\alpha} b_0)$', tone: 'blue', tag: 'factor-pa' }],
      },
      {
        label: '2. Prove strict equality whenever α < β (zero cancellation)',
        math: ['\\alpha < \\beta \\implies \\beta - \\alpha \\ge 1 \\implies a_0 + p^{\\beta - \\alpha} b_0 \\equiv a_0 \\not\\equiv 0 \\pmod{p} \\implies v_p(a + b) = \\alpha'],
        note: 'Note that $\\alpha < \\beta$ automatically forces $a + b \\neq 0$ (since $a + b = 0$ implies $v_p(a) = v_p(-b) = v_p(b)$). When $\\alpha = \\beta$, cancellation can occur and raise $v_p(a + b)$, for instance $v_3(12) = v_3(15) = 1$ while $v_3(12 + 15) = v_3(27) = 3 > 1$.',
        isKeyManipulation: true,
        tag: 'strict-eq',
        chips: [{ text: '$v_p(a) \\neq v_p(b) \\implies v_p(a+b) = \\min$', tone: 'green', tag: 'strict-eq' }],
      },
      {
        label: '3. Lift from ℤ to arbitrary rationals via a common denominator d',
        math: ['d \\in \\mathbb{Z}_{>0},\\; da, db \\in \\mathbb{Z} \\implies v_p(a + b) = v_p(da + db) - v_p(d) \\ge \\min\\bigl(v_p(da), v_p(db)\\bigr) - v_p(d) = \\min\\bigl(v_p(a), v_p(b)\\bigr)'],
        note: 'If $v_p(a) \\neq v_p(b)$, then $v_p(da) \\neq v_p(db)$, so equality holds in the middle step too. This also proves that $\\mathbb{Z}_{(p)}$ is closed under addition and forms a subring of $\\mathbb{Q}$.',
        tag: 'lift-q',
        chips: [{ text: '$\\mathbb{Z}_{(p)}$ is a subring of $\\mathbb{Q}$', tone: 'gold', tag: 'lift-q' }],
      },
    ],
    pitfall:
      'Never claim $v_p(a + b) = \\min(v_p(a), v_p(b))$ when $v_p(a) = v_p(b)$. Whenever two terms share the same valuation, their $p$-free parts can cancel modulo $p$ and make $v_p(a + b)$ strictly larger than $\\min(v_p(a), v_p(b))$ (for example $v_3(1) = v_3(2) = 0$ yet $v_3(1 + 2) = 1 > 0$, and $v_2(3 + 5) = 3 > 0$).',
    takeaway:
      'Two rationals of different $p$-adic valuations never cancel modulo $p$: the smaller valuation determines the exact valuation of their sum or difference.',
    relations: [
      { kind: 'requires', target: '8/def-8.1' },
      { kind: 'requires', target: '8/thm-8.2' },
    ],
  },
  {
    id: 'lem-8.4',
    chapter: 8,
    badge: 'Lem 8.4',
    title: 'Unique Minimum Principle',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'ultrametric-lock',
    priority: 'essential',
    bookFigure: 'Fig 8.1 · Unique Minimum Principle on O₄ (p = 3)',
    page: 285,
    statement:
      'Let $a_1, a_2, \\dots, a_m \\in \\mathbb{Q}$ and let $p$ be a prime. If there exists a unique index $i_0 \\in \\{1, \\dots, m\\}$ such that $v_p(a_{i_0}) < v_p(a_i)$ for all $i \\neq i_0$, then $v_p(a_1 + a_2 + \\dots + a_m) = v_p(a_{i_0})$. In particular, if $v_p(a_{i_0}) < 0$, then $a_1 + \\dots + a_m \\notin \\mathbb{Z}$ (and indeed $\\notin \\mathbb{Z}_{(p)}$).',
    keyIdea:
      'Group all remaining $m - 1$ terms into $B = \\sum_{i \\neq i_0} a_i$: by Thm 8.3, $v_p(B) \\ge \\min_{i \\neq i_0} v_p(a_i) > v_p(a_{i_0})$, so the strict-equality case of Thm 8.3 forces $v_p(a_{i_0} + B) = v_p(a_{i_0})$.',
    steps: [
      {
        label: '1. Group all non-minimal terms into B and bound vₚ(B)',
        whyMove: 'Bundle the remaining $m - 1$ summands into one quantity $B$ so the Ultrametric Inequality collapses the $m$-term sum into a two-term comparison $a_{i_0} + B$.',
        lines: [
          {
            math: 'B := \\sum_{i \\neq i_0} a_i, \\qquad \\mu := \\min_{i \\neq i_0} v_p(a_i) > v_p(a_{i_0})',
            reason: 'For $m = 1$ the statement holds directly; for $m \\ge 2$, strict uniqueness ensures every term inside $B$ has valuation at least $\\mu > v_p(a_{i_0})$.',
          },
          {
            math: 'v_p(B) = v_p\\!\\left(\\sum_{i \\neq i_0} a_i\\right) \\ge \\min_{i \\neq i_0} v_p(a_i) = \\mu > v_p(a_{i_0})',
            reason: 'Applying Thm 8.3 inductively across the $m - 1$ summands shows $v_p(B)$ cannot fall below $\\mu$, even if cancellation makes $B = 0$ ($v_p(0) = +\\infty$).',
            highlight: true,
          },
        ],
        math: ['B := \\sum_{i \\neq i_0} a_i \\implies v_p(B) \\ge \\min_{i \\neq i_0} v_p(a_i) > v_p(a_{i_0})'],
        note: 'For $m = 1$ the claim is immediate; for $m \\ge 2$, applying Thm 8.3 inductively to the $m - 1$ terms in $B$ ensures $v_p(B)$ cannot drop below $\\min_{i \\neq i_0} v_p(a_i) > v_p(a_{i_0})$ (including $B = 0$, where $v_p(0) = +\\infty$).',
        isKeyManipulation: true,
        tag: 'bundle',
        chips: [{ text: '$v_p(B) > v_p(a_{i_0})$', tone: 'blue', tag: 'bundle' }],
      },
      {
        label: '2. Apply strict ultrametric equality to aᵢ₀ + B',
        whyMove: 'Feed the strict separation $v_p(a_{i_0}) < v_p(B)$ directly into the strict-equality clause of Theorem 8.3 to freeze the valuation of the full sum.',
        lines: [
          {
            math: 'v_p(a_{i_0}) < v_p(B) \\implies v_p(a_{i_0}) \\neq v_p(B)',
            reason: 'Any internal cancellation among terms of $B$ can only push $v_p(B)$ higher, never down to $v_p(a_{i_0})$.',
          },
          {
            math: 'v_p(a_1 + \\dots + a_m) = v_p(a_{i_0} + B) \\stackrel{\\text{Thm 8.3}}{=} \\min\\bigl(v_p(a_{i_0}), v_p(B)\\bigr) = v_p(a_{i_0})',
            reason: 'Strict ultrametric equality locks the sum’s $p$-adic valuation at the lone minimal term $v_p(a_{i_0})$.',
            highlight: true,
          },
        ],
        math: ['v_p(a_{i_0}) \\neq v_p(B) \\implies v_p(a_1 + \\dots + a_m) = v_p(a_{i_0} + B) = \\min\\bigl(v_p(a_{i_0}), v_p(B)\\bigr) = v_p(a_{i_0})'],
        note: 'Regardless of how the terms in $B$ cancel among themselves, their combined valuation remains strictly above $v_p(a_{i_0})$, so the unique minimum determines the valuation of the sum.',
        isKeyManipulation: true,
        tag: 'lock',
        chips: [{ text: '$v_p(\\sum a_i) = v_p(a_{i_0})$', tone: 'green', tag: 'lock' }],
      },
      {
        label: '3. Immediate non-integrality corollary when vₚ(aᵢ₀) < 0',
        whyMove: 'Compare the locked negative valuation $v_p(\\sum a_i) < 0$ against the local-ring integrality criterion $\\mathbb{Z} \\subseteq \\mathbb{Z}_{(p)}$, whose elements all have nonnegative $p$-adic valuation.',
        lines: [
          {
            math: 'v_p(a_{i_0}) < 0 \\xrightarrow{\\text{Step 2}} v_p\\!\\left(\\sum_{i=1}^m a_i\\right) = v_p(a_{i_0}) < 0',
            reason: 'The exact valuation of the sum inherits the strict negativity of the unique minimum.',
          },
          {
            math: 'v_p\\!\\left(\\sum_{i=1}^m a_i\\right) < 0 \\implies \\sum_{i=1}^m a_i \\notin \\mathbb{Z}_{(p)} \\supseteq \\mathbb{Z}',
            reason: 'By Def 8.1(d), every integer lies in $\\mathbb{Z}_{(p)}$ with $v_p \\ge 0$, so a negative $p$-adic valuation at even one prime $p$ rules out integrality completely.',
            highlight: true,
          },
        ],
        math: ['v_p(a_{i_0}) < 0 \\implies v_p\\!\\left(\\sum_{i=1}^m a_i\\right) < 0 \\implies \\sum_{i=1}^m a_i \\notin \\mathbb{Z}_{(p)} \\supseteq \\mathbb{Z}'],
        note: 'Every integer satisfies $v_p \\ge 0$, so a negative unique minimum rules out integrality immediately (used in WE 8.13 and L3.1, while the exact valuation lock is used later in Lem 8.8, L1.5, and L2.3).',
        tag: 'nonint',
        chips: [{ text: 'Unique $v_p < 0 \\implies \\text{sum} \\notin \\mathbb{Z}$', tone: 'gold', tag: 'nonint' }],
      },
    ],
    pitfall:
      'The Unique Minimum Principle requires a strictly unique minimizing index $i_0$: if two or more terms tie at the lowest valuation, their $p$-free parts can cancel modulo $p$ and raise the valuation of the sum (for example, in $\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}$, both terms have $v_2 = -1$, yet their sum has $v_2 = +1$).',
    takeaway:
      'When trying to show that a rational sum is non-integral (or to pin its exact $p$-adic valuation), search for a prime $p$ at which one term attains the minimum valuation strictly uniquely.',
    relations: [
      { kind: 'requires', target: '8/def-8.1' },
      { kind: 'requires', target: '8/thm-8.3' },
    ],
  },
  {
    id: 'thm-8.5',
    chapter: 8,
    badge: 'Thm 8.5',
    title: "Legendre's Formula (Both Forms)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'legendre-kummer',
    priority: 'essential',
    bookFigure: 'Fig 8.2 · Layer-Cake Indicator Matrix for v₂(12!) = 10',
    page: 286,
    statement:
      'Let $p$ be a prime and let $n \\in \\mathbb{Z}_{>0}$. Write the base-$p$ expansion of $n$ (Thm 3.1) as $n = \\sum_{i=0}^m d_i p^i$ ($0 \\le d_i \\le p - 1,\\; d_m > 0$), and let $S_p(n) := \\sum_{i=0}^m d_i$ denote the sum of its base-$p$ digits. Then $v_p(n!) = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{k=1}^{\\lfloor \\log_p n \\rfloor} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\frac{n - S_p(n)}{p - 1}$. (By convention $0! = 1$, so both formulas also yield $v_p(0!) = 0$.)',
    keyIdea:
      'This unites Chapter 7’s floor-nesting derivation (Thm 7.4) with base-$p$ arithmetic.\n\nDouble-count the divisibility indicators $\\mathbf{1}_{p^k \\mid i}$ by columns to get $v_p(n!)$ and by rows to get $\\sum \\lfloor n/p^k \\rfloor$, then strip base-$p$ digit tails to telescope directly to $\\frac{n - S_p(n)}{p - 1}$.',
    whyItWorks:
      'In the product $1 \\cdot 2 \\cdots n$, each multiple of $p$ contributes one factor of $p$ ($\\lfloor n/p \\rfloor$ integers), each multiple of $p^2$ contributes a second factor ($\\lfloor n/p^2 \\rfloor$ integers), and so on. Summing these counts by level gives $v_p(n!)$ without factoring individual integers.',
    steps: [
      {
        label: '1. Build the m × n prime-power indicator grid',
        whyMove: 'Encode every divisibility relation $p^k \\mid i$ inside an $m \\times n$ zero-one grid so counting the same $1$-entries by columns versus by rows turns $v_p(n!)$ into a sum of floors.',
        lines: [
          {
            math: 'm := \\lfloor \\log_p n \\rfloor \\qquad (1 \\le k \\le m,\\; 1 \\le i \\le n)',
            reason: 'Since $p^{m+1} > n$, no integer $i \\in \\{1, \\dots, n\\}$ can have $v_p(i) > m$ (and for $n < p$ both sides equal $0$).',
          },
          {
            math: '\\mathbf{1}_{p^k \\mid i} := \\begin{cases} 1 & \\text{if } p^k \\mid i, \\\\ 0 & \\text{otherwise} \\end{cases} \\implies \\sum_{k=1}^{m} \\mathbf{1}_{p^k \\mid i} = v_p(i)',
            reason: 'Column $i$ holds $1$ in rows $k = 1, \\dots, v_p(i)$ and $0$ above, building a tower of height $v_p(i)$.',
            highlight: true,
          },
        ],
        math: [
          'm := \\lfloor \\log_p n \\rfloor \\qquad (1 \\le k \\le m,\\; 1 \\le i \\le n)',
          '\\mathbf{1}_{p^k \\mid i} := \\begin{cases} 1 & \\text{if } p^k \\mid i, \\\\ 0 & \\text{otherwise} \\end{cases}',
        ],
        note: 'For $n < p$, no integer $\\le n$ is divisible by $p$ so both sides equal $0$; for $n \\ge p$, column $i$ builds a tower of height $v_p(i) \\le m$, so our $m \\times n$ table captures every factor of $p$ inside $n!$.',
        tag: 'cols',
        chips: [{ text: '$\\mathbf{1}_{p^k \\mid i} = 1$ iff $p^k \\mid i$', tone: 'blue', tag: 'cols' }],
      },
      {
        label: '2. Sum the grid by columns vs. rows (Layer-Cake Double Counting)',
        whyMove: 'Swap the order of summation in the finite $m \\times n$ grid so column totals give $v_p(n!)$ while horizontal row totals count multiples of $p^k$ in $\\{1, \\dots, n\\}$.',
        lines: [
          {
            math: '\\sum_{i=1}^{n} \\sum_{k=1}^{m} \\mathbf{1}_{p^k \\mid i} = \\sum_{i=1}^{n} v_p(i) = v_p\\!\\left(\\prod_{i=1}^{n} i\\right) = v_p(n!)',
            reason: 'Additivity of $v_p$ (Thm 8.2(1)) turns the sum of all column heights into $v_p(n!)$.',
          },
          {
            math: '\\sum_{k=1}^{m} \\sum_{i=1}^{n} \\mathbf{1}_{p^k \\mid i} = \\sum_{k=1}^{m} \\#\\{1 \\le i \\le n : p^k \\mid i\\} = \\sum_{k=1}^{m} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{k=1}^{\\infty} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
            reason: 'Row $k$ holds $\\lfloor n/p^k \\rfloor$ ones (Lem 7.3(2)), and terms vanish for $k > m$, proving Legendre’s floor form.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{i=1}^n \\sum_{k=1}^m \\mathbf{1}_{p^k \\mid i} = \\sum_{i=1}^n v_p(i) = v_p(n!)',
          '\\sum_{k=1}^m \\sum_{i=1}^n \\mathbf{1}_{p^k \\mid i} = \\sum_{k=1}^m \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
        ],
        note: 'Column $i$ holds $v_p(i)$ ones; horizontal layer $k$ counts multiples of $p^k$ in $\\{1, \\dots, n\\}$, which is $\\lfloor n/p^k \\rfloor$ (and vanishes for $k > m$). Also gives the recursion $v_p(n!) = \\lfloor n/p \\rfloor + v_p(\\lfloor n/p \\rfloor!)$.',
        isKeyManipulation: true,
        tag: 'rows',
        chips: [{ text: '$v_p(n!) = \\sum_{k \\ge 1} \\lfloor n/p^k \\rfloor$', tone: 'green', tag: 'rows' }],
      },
      {
        label: '3. Collapse to the base-p digit-sum formula (n − Sₚ(n))/(p − 1)',
        whyMove: 'Write $n = \\sum_{i=0}^m d_i p^i$ in base $p$ so dividing by $p^k$ and flooring simply drops the lowest $k$ digits, turning the double sum into geometric series.',
        lines: [
          {
            math: '0 \\le \\sum_{i=0}^{k-1} d_i p^i \\le p^k - 1 < p^k \\implies \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{i=k}^{m} d_i p^{i-k}',
            reason: 'The low $k$ base-$p$ digits form a tail strictly smaller than $p^k$, so the floor strips them off cleanly.',
          },
          {
            math: 'v_p(n!) = \\sum_{k=1}^{m} \\sum_{i=k}^{m} d_i p^{i-k} = \\sum_{i=1}^{m} d_i \\sum_{k=1}^{i} p^{i-k} = \\sum_{i=0}^{m} d_i \\frac{p^i - 1}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
            reason: 'Swapping $1 \\le k \\le i \\le m$, summing $1 + p + \\dots + p^{i-1} = (p^i - 1)/(p - 1)$, and including the zero term $i = 0$ yields Legendre’s base-$p$ digit-sum formula.',
            highlight: true,
          },
        ],
        math: [
          '\\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{i=k}^m d_i p^{i-k} \\implies v_p(n!) = \\sum_{i=1}^m d_i \\sum_{k=1}^i p^{i-k}',
          '= \\sum_{i=0}^m d_i \\frac{p^i - 1}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
        ],
        note: 'Because $0 \\le \\sum_{i=0}^{k-1} d_i p^i \\le p^k - 1 < p^k$, taking the floor discards the low $k$ base-$p$ digits, and summing the geometric series yields $\\frac{n - S_p(n)}{p - 1}$.',
        isKeyManipulation: true,
        tag: 'binary',
        chips: [{ text: '$v_p(n!) = \\frac{n - S_p(n)}{p - 1}$', tone: 'gold', tag: 'binary' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Base-p Digit-Sum Derivation in Detail',
        summary: 'Explicitly prove the tail-stripping bound and swap summation order on 1 ≤ k ≤ i ≤ m.',
        steps: [
          {
            label: '1. Split n/pᵏ into high integer digits and strict < 1 tail',
            whyMove: 'Separate the base-$p$ expansion of $n/p^k$ at index $i = k$ so we can bound the fractional tail strictly below $1$ via the finite geometric sum.',
            lines: [
              {
                math: '\\frac{n}{p^k} = \\sum_{i=k}^{m} d_i p^{i-k} + \\frac{1}{p^k}\\sum_{i=0}^{k-1} d_i p^i \\qquad (0 \\le d_i \\le p - 1)',
                reason: 'Terms with $i \\ge k$ are integers, while terms with $0 \\le i \\le k - 1$ collect into a nonnegative tail.',
              },
              {
                math: '0 \\le \\sum_{i=0}^{k-1} d_i p^i \\le (p - 1)\\sum_{i=0}^{k-1} p^i = p^k - 1 < p^k \\implies \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\sum_{i=k}^{m} d_i p^{i-k}',
                reason: 'Because the tail quotient sits in $[0, 1)$, taking the floor deletes it completely.',
                highlight: true,
              },
            ],
            math: [
              '\\frac{n}{p^k} = \\sum_{i=k}^m d_i p^{i-k} + \\frac{1}{p^k}\\sum_{i=0}^{k-1} d_i p^i',
              '0 \\le \\sum_{i=0}^{k-1} d_i p^i \\le (p - 1)\\sum_{i=0}^{k-1} p^i = p^k - 1 < p^k',
            ],
            note: 'The tail fraction sits strictly in $[0, 1)$, so taking $\\lfloor \\cdot \\rfloor$ discards it identically: $\\lfloor n/p^k \\rfloor = \\sum_{i=k}^m d_i p^{i-k}$.',
            isKeyManipulation: true,
            tag: 'tail-strip',
          },
          {
            label: '2. Swap 1 ≤ k ≤ i ≤ m and sum each geometric block',
            whyMove: 'Regroup the triangular index region $1 \\le k \\le i \\le m$ by fixed digit index $i$ so each digit $d_i$ multiplies a clean geometric sum.',
            lines: [
              {
                math: 'v_p(n!) = \\sum_{k=1}^{m} \\sum_{i=k}^{m} d_i p^{i-k} = \\sum_{i=1}^{m} d_i \\sum_{k=1}^{i} p^{i-k}',
                reason: 'Every pair $(k, i)$ with $1 \\le k \\le i \\le m$ appears once in both orders of summation.',
              },
              {
                math: '\\sum_{k=1}^{i} p^{i-k} = 1 + p + p^2 + \\dots + p^{i-1} = \\frac{p^i - 1}{p - 1} \\implies v_p(n!) = \\sum_{i=1}^{m} d_i \\frac{p^i - 1}{p - 1}',
                reason: 'Summing the geometric series replaces the inner $k$-sum with $(p^i - 1)/(p - 1)$ for every $i \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              'v_p(n!) = \\sum_{k=1}^m \\sum_{i=k}^m d_i p^{i-k} = \\sum_{i=1}^m d_i \\sum_{k=1}^i p^{i-k}',
              '= \\sum_{i=1}^m d_i \\frac{p^i - 1}{p - 1}',
            ],
            note: 'Each digit $d_i$ in position $i$ contributes $d_i(1 + p + \\dots + p^{i-1}) = d_i \\frac{p^i - 1}{p - 1}$ across levels $k = 1, \\dots, i$.',
            isKeyManipulation: true,
            tag: 'swap-geom',
          },
          {
            label: '3. Reinsert i = 0 and check v₂(12!) = 10 & v₅(100!) = 24',
            whyMove: 'Include the zero term $d_0(p^0 - 1)/(p - 1) = 0$ so the numerator reconstructs $n = \\sum_{i=0}^m d_i p^i$ minus $S_p(n) = \\sum_{i=0}^m d_i$.',
            lines: [
              {
                math: '\\sum_{i=0}^{m} d_i \\frac{p^i - 1}{p - 1} = \\frac{\\sum_{i=0}^{m} d_i p^i - \\sum_{i=0}^{m} d_i}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
                reason: 'Adding $i = 0$ contributes $0$ and matches the full base-$p$ expansion and digit sum of $n$.',
                highlight: true,
              },
              {
                math: '12 = (1100)_2 \\implies v_2(12!) = \\frac{12 - 2}{1} = 10; \\qquad 100 = (400)_5 \\implies v_5(100!) = \\frac{100 - 4}{4} = 24',
                reason: 'Both benchmark checks agree with the floor sum, and $p = 2$ simplifies to $v_2(n!) = n - S_2(n)$.',
              },
            ],
            math: [
              '\\sum_{i=0}^m d_i \\frac{p^i - 1}{p - 1} = \\frac{n - S_p(n)}{p - 1}',
              '12 = (1100)_2 \\implies \\frac{12 - 2}{1} = 10, \\quad 100 = (400)_5 \\implies \\frac{100 - 4}{4} = 24',
            ],
            note: 'Reinserting $i = 0$ is valid since $(p^0 - 1)/(p - 1) = 0$. At $p = 2$, this gives the convenient binary form $v_2(n!) = n - S_2(n)$.',
            tag: 'check-12',
          },
        ],
      },
    ],
    pitfall:
      'Two common errors: applying Legendre’s formula directly to a composite divisor $m$ (for trailing zeros of $n!$, use $\\min(v_2(n!), v_5(n!)) = v_5(n!)$, not $\\sum \\lfloor n/10^k \\rfloor$); and dividing $n - S_p(n)$ by $p$ instead of $p - 1$.',
    takeaway:
      'Use $\\sum \\lfloor n/p^k \\rfloor$ for numerical valuations and inequalities, and use $\\frac{n - S_p(n)}{p - 1}$ for inverse trailing-zero equations, binary bounds ($v_2(n!) = n - S_2(n)$), and Kummer’s Theorem.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
    ],
  },
  {
    id: 'thm-8.6',
    chapter: 8,
    badge: 'Thm 8.6',
    title: "Kummer's Theorem",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'kummer-carries',
    priority: 'essential',
    bookFigure: 'Fig 8.3 · Kummer Carry Engine on C(100, 37) in Bases 2 and 5',
    page: 288,
    statement:
      'Let $p$ be a prime and let $m, n \\in \\mathbb{Z}_{\\ge 0}$. Then $v_p\\!\\binom{m + n}{m}$ equals the exact number of carries that occur when adding $m$ and $n$ in base $p$. Equivalently, $v_p\\!\\binom{m + n}{m} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}$. (Equivalently, for $0 \\le k \\le N$, $v_p\\!\\binom{N}{k}$ equals the number of carries in $k + (N - k)$, or the number of borrows when subtracting $N - k$ in base $p$.)',
    keyIdea:
      'Substitute Legendre’s digit-sum formula (Thm 8.5) into $\\binom{m+n}{m} = \\frac{(m+n)!}{m!\\,n!}$ so $(m + n) - m - n$ cancels, then sum the column-by-column base-$p$ addition equations for $m + n$.',
    whyItWorks:
      'Each carry in base-$p$ addition replaces $p$ units in one column with $1$ unit in the next, decreasing the digit sum by $p - 1$. Therefore $(S_p(m) + S_p(n) - S_p(m+n))/(p-1)$ equals the exact number of carries.',
    steps: [
      {
        label: '1. Substitute Legendre’s digit-sum formula into C(m + n, m)',
        whyMove: 'Express $\\binom{m+n}{m} = \\frac{(m+n)!}{m!\\,n!}$ using Legendre’s base-$p$ digit-sum formula (Thm 8.5) so the linear terms $(m + n) - m - n$ cancel completely.',
        lines: [
          {
            math: 'v_p\\!\\binom{m + n}{m} = v_p\\bigl((m + n)!\\bigr) - v_p(m!) - v_p(n!)',
            reason: 'Logarithmic valuation laws (Thm 8.2(1)) expand the factorial quotient into a signed sum (with $m = 0$ or $n = 0$ giving $0$).',
          },
          {
            math: '= \\frac{\\bigl(m + n - S_p(m + n)\\bigr) - \\bigl(m - S_p(m)\\bigr) - \\bigl(n - S_p(n)\\bigr)}{p - 1} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}',
            reason: 'Canceling $m + n - m - n = 0$ isolates the base-$p$ digit-sum defect divided by $p - 1$.',
            highlight: true,
          },
        ],
        math: ['v_p\\!\\binom{m + n}{m} = v_p((m + n)!) - v_p(m!) - v_p(n!) = \\frac{(m + n - S_p(m+n)) - (m - S_p(m)) - (n - S_p(n))}{p - 1} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}'],
        note: 'When $m = 0$ or $n = 0$, both sides equal $0$ ($0! = 1$, $S_p(0) = 0$, and adding $0$ creates $0$ carries). In general, the linear terms $m + n - m - n$ cancel completely, leaving only the base-$p$ digit-sum defect divided by $p - 1$.',
        isKeyManipulation: true,
        tag: 'digits',
        chips: [{ text: '$v_p\\binom{m+n}{m} = \\frac{S_p(m)+S_p(n)-S_p(m+n)}{p-1}$', tone: 'blue', tag: 'digits' }],
      },
      {
        label: '2. Write the base-p column addition equations with carries cᵢ ∈ {0, 1}',
        whyMove: 'Track base-$p$ addition column by column using the digits $m_i, n_i$ of $m, n$ and $s_i$ of $m + n$ so each carry $c_i \\in \\{0, 1\\}$ appears explicitly in an exact linear identity.',
        lines: [
          {
            math: 'm_i + n_i + c_{i-1} = s_i + p\\,c_i \\qquad (i \\ge 0,\\; 0 \\le s_i \\le p - 1,\\; c_{-1} = 0)',
            reason: 'Pad the base-$p$ digits $m_i, n_i, s_i \\in \\{0, \\dots, p - 1\\}$ with leading $0$s; once $p^i > m + n$, we have $m_i = n_i = s_i = c_{i-1} = c_i = 0$, leaving finitely many nonzero terms.',
          },
          {
            math: 'm_i + n_i + c_{i-1} \\le (p - 1) + (p - 1) + 1 = 2p - 1 < 2p \\implies c_i \\in \\{0, 1\\}',
            reason: 'By induction on $i$, no column sum can reach $2p$, so every carry takes value strictly $0$ or $1$.',
            highlight: true,
          },
        ],
        math: ['m_i + n_i + c_{i-1} = s_i + p\\,c_i \\qquad (0 \\le s_i \\le p - 1,\\; c_{-1} = 0,\\; c_i \\in \\{0, 1\\})'],
        note: 'Write $m_i, n_i, s_i \\in \\{0, \\dots, p - 1\\}$ for the $i$-th base-$p$ digits of $m$, $n$, and $m + n$ (padded with leading zeros). Inductively, $m_i + n_i + c_{i-1} \\le 2p - 1 < 2p$, so every carry is $0$ or $1$, and only finitely many terms are nonzero.',
        tag: 'carries',
        chips: [{ text: '$m_i + n_i + c_{i-1} = s_i + p c_i$', tone: 'green', tag: 'carries' }],
      },
      {
        label: '3. Sum over all columns i ≥ 0 to identify digit defect with carry count',
        whyMove: 'Add all column equations together so the incoming and outgoing carry sums combine into $(p - 1)\\sum_{i \\ge 0} c_i$ and match Step 1.',
        lines: [
          {
            math: '\\sum_{i \\ge 0} m_i + \\sum_{i \\ge 0} n_i + \\sum_{i \\ge 0} c_{i-1} = \\sum_{i \\ge 0} s_i + p\\sum_{i \\ge 0} c_i',
            reason: 'The digit sums equal $S_p(m)$, $S_p(n)$, and $S_p(m + n)$, while $c_{-1} = 0$ makes both finite carry sums equal $\\sum_{i \\ge 0} c_i$.',
          },
          {
            math: 'S_p(m) + S_p(n) - S_p(m + n) = (p - 1)\\sum_{i \\ge 0} c_i \\implies v_p\\!\\binom{m + n}{m} = \\sum_{i \\ge 0} c_i',
            reason: 'Dividing by $p - 1$ equates Step 1’s digit-sum defect with the exact count of base-$p$ carries.',
            highlight: true,
          },
        ],
        math: ['S_p(m) + S_p(n) + \\sum_{i \\ge 0} c_i = S_p(m + n) + p\\sum_{i \\ge 0} c_i \\implies \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1} = \\sum_{i \\ge 0} c_i'],
        note: 'Because $c_{-1} = 0$ and $c_i = 0$ for large $i$, both carry sums equal $\\sum_{i \\ge 0} c_i$. Checking $\\binom{10}{3} = 120 = 2^3 \\cdot 3 \\cdot 5$, the carries in $3 + 7$ give $3$ in base $2$, $1$ in base $3$, and $1$ in base $5$.',
        isKeyManipulation: true,
        tag: 'carries',
        chips: [{ text: '$v_p\\binom{m+n}{m} = \\#$ base-$p$ carries', tone: 'gold', tag: 'carries' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Term-by-Term Floor Carry Proof (Direct from Legendre)',
        summary:
          'Show that each individual Legendre floor difference $\\lfloor (m+n)/p^k \\rfloor - \\lfloor m/p^k \\rfloor - \\lfloor n/p^k \\rfloor$ equals $1$ if and only if adding $m$ and $n$ in base $p$ produces a carry out of column $k - 1$.',
        steps: [
          {
            label: '1. Expand vₚ(C(m + n, m)) as a sum of Legendre floor differences',
            whyMove: 'Apply Legendre’s floor sum directly to $(m + n)!$, $m!$, and $n!$ so each level $k \\ge 1$ yields a binary indicator $t_k \\in \\{0, 1\\}$.',
            lines: [
              {
                math: 'v_p\\!\\binom{m + n}{m} = \\sum_{k=1}^{\\infty} t_k, \\qquad t_k := \\left\\lfloor \\frac{m + n}{p^k} \\right\\rfloor - \\left\\lfloor \\frac{m}{p^k} \\right\\rfloor - \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
                reason: 'Every term $t_k$ vanishes once $p^k > m + n$, and Theorem 7.2(4) restricts each $t_k$ to $\\{0, 1\\}$.',
                highlight: true,
              },
            ],
            math: [
              'v_p\\!\\binom{m + n}{m} = \\sum_{k=1}^{\\infty} \\left(\\left\\lfloor \\frac{m + n}{p^k} \\right\\rfloor - \\left\\lfloor \\frac{m}{p^k} \\right\\rfloor - \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor\\right)',
            ],
            note: 'Applying Legendre’s floor formula (Thm 8.5) to $(m + n)!$, $m!$, and $n!$ writes $v_p\\!\\binom{m+n}{m}$ as a finite sum of terms $t_k := \\lfloor (m + n)/p^k \\rfloor - \\lfloor m/p^k \\rfloor - \\lfloor n/p^k \\rfloor$, each lying in $\\{0, 1\\}$ by Theorem 7.2.',
            tag: 'kum-alt-sum',
            chips: [{ text: '$t_k \\in \\{0, 1\\}$ at every level $k$', tone: 'blue', tag: 'kum-alt-sum' }],
          },
          {
            label: '2. Divide m and n by pᵏ to isolate the remainder sum',
            whyMove: 'Reduce $m$ and $n$ modulo $p^k$ via the Division Algorithm so the quotients cancel identically and $t_k$ detects whether the $k$-digit remainders overflow $p^k$.',
            lines: [
              {
                math: 'm = \\left\\lfloor \\frac{m}{p^k} \\right\\rfloor p^k + r_1,\\; n = \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor p^k + r_2 \\quad (0 \\le r_1, r_2 < p^k)',
                reason: 'By the Division Algorithm (Thm 1.3), the integer quotients upon dividing $m$ and $n$ by $p^k$ are $\\lfloor m/p^k \\rfloor$ and $\\lfloor n/p^k \\rfloor$.',
              },
              {
                math: 't_k = \\left\\lfloor \\left\\lfloor \\frac{m}{p^k} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor + \\frac{r_1 + r_2}{p^k} \\right\\rfloor - \\left\\lfloor \\frac{m}{p^k} \\right\\rfloor - \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\left\\lfloor \\frac{r_1 + r_2}{p^k} \\right\\rfloor = \\begin{cases} 1 & \\text{if } r_1 + r_2 \\ge p^k, \\\\ 0 & \\text{if } r_1 + r_2 < p^k \\end{cases}',
                reason: 'Integer-shift invariance cancels the floor quotients, and $0 \\le r_1 + r_2 < 2p^k$ pins $t_k = 1 \\iff r_1 + r_2 \\ge p^k$.',
                highlight: true,
              },
            ],
            math: [
              'm = \\left\\lfloor \\frac{m}{p^k} \\right\\rfloor p^k + r_1,\\quad n = \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor p^k + r_2 \\quad (0 \\le r_1, r_2 < p^k)',
              't_k = \\left\\lfloor \\frac{r_1 + r_2}{p^k} \\right\\rfloor = \\begin{cases} 1 & \\text{if } r_1 + r_2 \\ge p^k, \\\\ 0 & \\text{if } r_1 + r_2 < p^k \\end{cases}',
            ],
            note: 'By the Division Algorithm (Thm 1.3), pulling out the integer quotients $\\lfloor m/p^k \\rfloor$ and $\\lfloor n/p^k \\rfloor$ cancels them identically, reducing $t_k$ to $\\lfloor (r_1 + r_2)/p^k \\rfloor$. Since $0 \\le r_1 + r_2 < 2p^k$, this equals $1$ precisely when $r_1 + r_2 \\ge p^k$.',
            isKeyManipulation: true,
            tag: 'kum-alt-rem',
            chips: [{ text: '$t_k = 1 \\iff r_1 + r_2 \\ge p^k$', tone: 'gold', tag: 'kum-alt-rem' }],
          },
          {
            label: '3. Identify r₁ + r₂ ≥ pᵏ with a carry into column k',
            whyMove: 'Interpret $r_1$ and $r_2$ as the lowest $k$ base-$p$ digits of $m$ and $n$ so overflow $r_1 + r_2 \\ge p^k$ matches carry $c_{k-1} = 1$ column by column.',
            lines: [
              {
                math: 'r_1 = \\sum_{i=0}^{k-1} m_i p^i,\\; r_2 = \\sum_{i=0}^{k-1} n_i p^i \\implies \\bigl(r_1 + r_2 \\ge p^k \\iff c_{k-1} = 1\\bigr)',
                reason: 'Adding the lowest $k$ base-$p$ digits reaches or exceeds $p^k$ if and only if column $k - 1$ carries $1$ into column $k$.',
              },
              {
                math: 'v_p\\!\\binom{m + n}{m} = \\sum_{k=1}^{\\infty} t_k = \\sum_{k=1}^{\\infty} c_{k-1} = \\#\\{\\text{base-}p\\text{ carries in } m + n\\}',
                reason: 'Summing $t_k = c_{k-1}$ over all levels $k \\ge 1$ counts every base-$p$ carry once.',
                highlight: true,
              },
            ],
            math: [
              'r_1 = \\sum_{i=0}^{k-1} m_i p^i, \\quad r_2 = \\sum_{i=0}^{k-1} n_i p^i \\implies \\bigl(r_1 + r_2 \\ge p^k \\iff c_{k-1} = 1\\bigr)',
              'v_p\\!\\binom{m + n}{m} = \\sum_{k=1}^{\\infty} t_k = \\sum_{k=1}^{\\infty} c_{k-1} = \\#\\{\\text{base-}p\\text{ carries in } m + n\\}',
            ],
            note: 'Because $r_1$ and $r_2$ are the exact integers formed by the lowest $k$ base-$p$ digits (columns $0$ through $k - 1$) of $m$ and $n$, their sum overflows $p^k$ if and only if base-$p$ addition produces a carry $c_{k-1} = 1$ out of column $k - 1$ into column $k$. Summing $t_k = c_{k-1}$ over $k \\ge 1$ counts every carry once.',
            isKeyManipulation: true,
            tag: 'kum-alt-carry',
            chips: [{ text: 'Level $k$ term $=$ carry $c_{k-1}$', tone: 'green', tag: 'kum-alt-carry' }],
          },
        ],
      },
    ],
    pitfall:
      'Keep the arguments straight in Kummer’s Theorem: $v_p\\!\\binom{N}{k}$ counts the base-$p$ carries when adding $k$ and $N - k$ (not $N$ and $k$), or equivalently the borrows when subtracting $N - k$ in base $p$.',
    takeaway:
      'Kummer’s Theorem lets you read off $v_p\\!\\binom{N}{k}$ directly from adding $k + (N - k)$ in base $p$, and explains Lucas’s non-divisibility criterion ($p \\nmid \\binom{N}{k} \\iff$ zero carries $\\iff k_i \\le N_i$ for all $i$).',
    relations: [
      { kind: 'requires', target: '3/thm-3.9' },
      { kind: 'requires', target: '8/thm-8.5' },
    ],
  },
  {
    id: 'lem-8.7',
    chapter: 8,
    badge: 'Lem 8.7',
    title: 'Baseline Valuation: Coprime Exponent (p ∤ n)',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 290,
    statement:
      'Let $p$ be any prime (including $p = 2$), let $x, y \\in \\mathbb{Z}$ satisfy $p \\mid x - y$ and $p \\nmid x, p \\nmid y$, and let $n \\in \\mathbb{Z}_{>0}$ satisfy $p \\nmid n$. Then $v_p(x^n - y^n) = v_p(x - y)$. (Similarly, if $n$ is odd and $p \\mid x + y$ with $p \\nmid x, y$ and $p \\nmid n$, then $v_p(x^n + y^n) = v_p(x + y)$.)',
    keyIdea:
      'Factor $x^n - y^n = (x - y)\\sum_{j=0}^{n-1} x^{n-1-j} y^j$: since $x \\equiv y \\pmod{p}$, the cofactor reduces to $n x^{n-1} \\not\\equiv 0 \\pmod{p}$ and therefore contributes valuation $0$.',
    steps: [
      {
        label: '1. Factor out (x − y) and reduce the geometric cofactor mod p',
        math: ['x^n - y^n = (x - y)\\sum_{j=0}^{n-1} x^{n-1-j} y^j, \\qquad x \\equiv y \\pmod{p} \\implies \\sum_{j=0}^{n-1} x^{n-1-j} y^j \\equiv n x^{n-1} \\pmod{p}'],
        note: 'Because $x \\equiv y \\pmod{p}$, each of the $n$ monomials $x^{n-1-j} y^j$ is congruent to $x^{n-1} \\pmod{p}$, so their sum is congruent to $n x^{n-1} \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'cofactor-modp',
        chips: [{ text: '$\\sum x^{n-1-j} y^j \\equiv n x^{n-1} \\pmod p$', tone: 'blue', tag: 'cofactor-modp' }],
      },
      {
        label: '2. Coprimality p ∤ n and p ∤ x forces cofactor valuation = 0',
        math: ['p \\nmid n,\\; p \\nmid x \\implies n x^{n-1} \\not\\equiv 0 \\pmod{p} \\implies v_p\\!\\left(\\sum_{j=0}^{n-1} x^{n-1-j} y^j\\right) = 0'],
        note: 'Notice that this argument holds for every prime $p$, including $p = 2$ (where $2 \\nmid n$ simply means that $n$ is odd).',
        tag: 'val-zero',
        chips: [{ text: '$v_p(\\text{cofactor}) = 0$', tone: 'green', tag: 'val-zero' }],
      },
      {
        label: '3. Apply additivity and substitute y ↦ −y for odd-n sums',
        math: ['v_p(x^n - y^n) = v_p(x - y) + 0 = v_p(x - y); \\qquad n \\text{ odd} \\implies v_p(x^n + y^n) = v_p(x^n - (-y)^n) = v_p(x + y)'],
        note: 'Thus any factor of the exponent $n$ that is coprime to $p$ can be stripped away without changing $v_p$ (including the degenerate case $x = y$, or $x = -y$ with odd $n$, where both sides equal $+\\infty$).',
        isKeyManipulation: true,
        tag: 'strip-coprime',
        chips: [{ text: '$p \\nmid n \\implies v_p(x^n \\mp y^n) = v_p(x \\mp y)$', tone: 'gold', tag: 'strip-coprime' }],
      },
    ],
    pitfall:
      'Verify every hypothesis before invoking Lemma 8.7. If $p$ divides both $x$ and $y$, then $v_p(x^n - y^n)$ scales up by $n$, as in $v_3(6^5 - 3^5) = 5 \\neq v_3(3) = 1$.\n\nIf $p \\nmid (x - y)$, the geometric cofactor can introduce factors of $p$, as in $v_3(2^2 - 1^2) = 1 \\neq v_3(1) = 0$. Finally, the sum form $x^n + y^n$ also requires $n$ to be odd.',
    takeaway:
      'In LTE, the coprime-to-$p$ part of $n$ leaves $v_p$ unchanged and strips off in one step for every prime, including $p = 2$.',
    relations: [
      { kind: 'requires', target: '8/thm-8.2' },
      { kind: 'motivates', target: '8/lem-8.8' },
    ],
  },
  {
    id: 'lem-8.8',
    chapter: 8,
    badge: 'Lem 8.8',
    title: 'Fundamental Lifting Step: vₚ(xᵖ − yᵖ) = vₚ(x − y) + 1 for Odd p',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    bookFigure: 'Fig 8.4 · Odd Prime Unique Min vs. p = 2 Lifting Tie at v₂(x − y) = 1',
    page: 290,
    statement:
      'Let $p$ be an odd prime, and let $x, y \\in \\mathbb{Z}$ satisfy $p \\mid x - y$ and $p \\nmid x, p \\nmid y$. Then $v_p(x^p - y^p) = v_p(x - y) + 1$.',
    keyIdea:
      'Write $x = y + (x - y)$ and expand $(y + (x - y))^p - y^p$ binomially: the linear term $p y^{p-1}(x - y)$ has valuation $v_p(x - y) + 1$, while every higher term has valuation $\\ge v_p(x - y) + 2$ because $p \\ge 3$ forces $p\\,v_p(x - y) \\ge 3\\,v_p(x - y) \\ge v_p(x - y) + 2$.',
    steps: [
      {
        label: '1. Substitute x = y + (x − y) and expand binomially',
        math: ['x^p - y^p = \\bigl(y + (x - y)\\bigr)^p - y^p = p y^{p-1}(x - y) + \\sum_{k=2}^{p-1} \\binom{p}{k} y^{p-k}(x - y)^k + (x - y)^p'],
        note: 'If $x = y$, both sides are $+\\infty$. For $x \\neq y$, we have $v_p(x - y) \\ge 1$ and evaluate $v_p$ of every term on the right-hand side.',
        tag: 'binom-exp',
        chips: [{ text: '$x = y + (x - y),\\; v_p(x - y) \\ge 1$', tone: 'blue', tag: 'binom-exp' }],
      },
      {
        label: '2. Compare valuations: k = 1 gives vₚ(x − y) + 1, while k ≥ 2 all give ≥ vₚ(x − y) + 2',
        math: [
          'k = 1: \\quad v_p\\bigl(p y^{p-1}(x - y)\\bigr) = 1 + 0 + v_p(x - y) = v_p(x - y) + 1',
          '2 \\le k \\le p - 1: \\quad v_p\\!\\left(\\binom{p}{k} y^{p-k}(x - y)^k\\right) \\ge 1 + k\\,v_p(x - y) \\ge 1 + 2\\,v_p(x - y) \\ge v_p(x - y) + 2',
          'k = p \\; (p \\ge 3): \\quad v_p\\bigl((x - y)^p\\bigr) = p\\,v_p(x - y) \\ge 3\\,v_p(x - y) \\ge v_p(x - y) + 2',
        ],
        note: 'Since $p \\mid \\binom{p}{k}$ for $1 \\le k \\le p - 1$ and $p \\nmid y$, the middle terms exceed $v_p(x - y) + 1$; and oddness ($p \\ge 3$) guarantees $v_p((x - y)^p) = p\\,v_p(x - y) \\ge 3\\,v_p(x - y) \\ge v_p(x - y) + 2$.',
        isKeyManipulation: true,
        tag: 'term-vals',
        chips: [{ text: '$k=1: v_p(x-y)+1$ vs. $k \\ge 2: \\ge v_p(x-y)+2$', tone: 'green', tag: 'term-vals' }],
      },
      {
        label: '3. Unique Minimum Principle locks vₚ(xᵖ − yᵖ) = vₚ(x − y) + 1',
        math: ['v_p(x^p - y^p) = v_p(x - y) + 1'],
        note: 'By the Unique Minimum Principle (Lem 8.4), the lone term $k = 1$ with valuation $v_p(x - y) + 1$ lies strictly below every $k \\ge 2$ term ($\\ge v_p(x - y) + 2$), fixing $v_p(x^p - y^p) = v_p(x - y) + 1$.',
        isKeyManipulation: true,
        tag: 'lift-plus1',
        chips: [{ text: '$v_p(x^p - y^p) = v_p(x - y) + 1$', tone: 'gold', tag: 'lift-plus1' }],
      },
    ],
    pitfall:
      'Notice why $p = 2$ breaks this argument when $v_2(x - y) = 1$: in $(y + (x - y))^2 - y^2 = 2y(x - y) + (x - y)^2$, both terms tie at valuation $2$, allowing $v_2(3^2 - 1^2) = 3 \\neq 2$. Once $v_2(x - y) \\ge 2$ ($4 \\mid x - y$), $2\\,v_2(x - y) \\ge v_2(x - y) + 2 > v_2(x - y) + 1$ breaks the tie and restores $+1$ lifting.',
    takeaway:
      'Each extra factor of an odd prime $p$ in the exponent lifts $v_p(x^p - y^p)$ by $+1$, and seeing where $p \\ge 3$ is used ($p\\,v_p(x - y) \\ge v_p(x - y) + 2$) explains why $4 \\mid (x - y)$ repairs the $p = 2$ case.',
    relations: [
      { kind: 'requires', target: '8/lem-8.4' },
      { kind: 'motivates', target: '8/thm-8.10' },
    ],
  },
  {
    id: 'thm-8.9',
    chapter: 8,
    badge: 'Thm 8.9',
    title: 'Lifting the Exponent (LTE) Lemma for Odd Primes',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'lte-tower',
    priority: 'essential',
    bookFigure: 'Fig 8.5 · Complete LTE Decision Flowchart (Odd Primes & p = 2)',
    page: 292,
    statement:
      'Let $p$ be an odd prime ($p \\ge 3$), let $x, y \\in \\mathbb{Z}$ be integers not divisible by $p$ ($p \\nmid x,\\; p \\nmid y$), and let $n \\in \\mathbb{Z}_{>0}$. (1) Difference Form: If $p \\mid x - y$, then $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$. (2) Sum Form ($n$ odd): If $n$ is odd and $p \\mid x + y$, then $v_p(x^n + y^n) = v_p(x + y) + v_p(n)$.',
    keyIdea:
      'Factor $n$ into its prime-power part $p^{v_p(n)}$ and its $p$-free part: strip the $p$-free exponent via Lem 8.7, then apply the $+1$ lifting step (Lem 8.8) $v_p(n)$ times by induction.',
    whyItWorks:
      'Any factor of $n$ coprime to $p$ leaves $v_p$ unchanged, while each factor of $p$ inside $n$ increases $v_p(x^n - y^n)$ by $1$. Consequently the valuation equals the base valuation $v_p(x - y)$ plus $v_p(n)$.',
    steps: [
      {
        label: '1. Factor n = pᵉm (p ∤ m) and strip m via Lem 8.7',
        whyMove: 'Separate the exponent into its pure prime-power part $p^e$ and its $p$-free part $m$ so Lemma 8.7 discards $m$ immediately without changing $v_p$.',
        lines: [
          {
            math: 'n = p^e m \\quad (e := v_p(n) \\ge 0,\\; p \\nmid m) \\implies p \\mid (x^{p^e} - y^{p^e}),\\; p \\nmid x^{p^e}, y^{p^e}',
            reason: 'Raising $x \\equiv y \\pmod{p}$ to the power $p^e$ keeps $x^{p^e} \\equiv y^{p^e} \\pmod{p}$ and preserves coprimality to $p$.',
          },
          {
            math: 'v_p(x^n - y^n) = v_p\\!\\left((x^{p^e})^m - (y^{p^e})^m\\right) \\stackrel{\\text{Lem 8.7}}{=} v_p(x^{p^e} - y^{p^e})',
            reason: 'Because $p \\nmid m$, Lemma 8.7 strips the $p$-free exponent $m$ cleanly, leaving a pure $p^e$-th power.',
            highlight: true,
          },
        ],
        math: ['n = p^e m \\; (e = v_p(n),\\; p \\nmid m) \\implies v_p(x^n - y^n) = v_p\\!\\left((x^{p^e})^m - (y^{p^e})^m\\right) = v_p(x^{p^e} - y^{p^e})'],
        note: 'Since $x \\equiv y \\pmod{p}$, we also have $x^{p^e} \\equiv y^{p^e} \\pmod{p}$ and $p \\nmid x^{p^e}, y^{p^e}$, so Lem 8.7 strips the $p$-free factor $m$ cleanly, leaving $x - y$ lifted purely by powers of $p$.',
        tag: 'base',
        chips: [{ text: '$v_p(x^n - y^n) = v_p(x^{p^e} - y^{p^e})$', tone: 'blue', tag: 'base' }],
      },
      {
        label: '2. Induct on e = vₚ(n) using Lem 8.8 (+1 per factor of p)',
        whyMove: 'Iterate the odd-prime $+1$ lifting step (Lem 8.8) one power of $p$ at a time by induction on $e = v_p(n)$ to accumulate the exact lift $+e = +v_p(n)$.',
        lines: [
          {
            math: 'p \\mid (x^{p^e} - y^{p^e}),\\; p \\nmid x^{p^e}, y^{p^e} \\xrightarrow{\\text{Lem 8.8}} v_p(x^{p^{e+1}} - y^{p^{e+1}}) = v_p(x^{p^e} - y^{p^e}) + 1',
            reason: 'At every stage, oddness $p \\ge 3$ keeps the linear binomial term at $v_p(x - y) + 1$ strictly below every higher term ($\\ge v_p(x - y) + 2$).',
          },
          {
            math: 'e = 0:\\; v_p(x^1 - y^1) = v_p(x - y) \\implies v_p(x^{p^e} - y^{p^e}) = v_p(x - y) + e \\implies v_p(x^n - y^n) = v_p(x - y) + v_p(n)',
            reason: 'Base case $e = 0$ is immediate, so $e = v_p(n)$ lifts establish the Difference Form of odd-prime LTE.',
            highlight: true,
          },
        ],
        math: ['v_p(x^{p^{e+1}} - y^{p^{e+1}}) = v_p\\!\\left((x^{p^e})^p - (y^{p^e})^p\\right) = v_p(x^{p^e} - y^{p^e}) + 1 \\implies v_p(x^{p^e} - y^{p^e}) = v_p(x - y) + e'],
        note: 'At $e = 0$ the identity is immediate. At each stage, Lem 8.8 locks a $+1$ lift because oddness ($p \\ge 3$) keeps the linear binomial term strictly below every higher term (including $(x - y)^p$ at $p\\,v_p(x - y) \\ge v_p(x - y) + 2$); completing the induction yields $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$.',
        isKeyManipulation: true,
        tag: 'k1',
        chips: [
          { text: '$v_p(x^n - y^n) = v_p(x - y) + v_p(n)$', tone: 'green', tag: 'k1' },
          { text: 'Odd $p$: $(x - y)^p$ has $v_p \\ge v_p(x - y) + 2$', tone: 'violet', tag: 'kp' },
        ],
      },
      {
        label: '3. Sum form via y ↦ −y (odd n only) & precondition fallback',
        whyMove: 'Map $y \\mapsto -y$ for odd $n$ to convert $x^n + y^n$ into a difference, and handle $p \\nmid (x - y)$ by grouping powers into blocks of the least positive exponent $d$ with $x^d \\equiv y^d \\pmod{p}$.',
        lines: [
          {
            math: 'n \\text{ odd},\\; p \\mid (x + y) \\implies v_p(x^n + y^n) = v_p\\bigl(x^n - (-y)^n\\bigr) = v_p(x + y) + v_p(n)',
            reason: 'When $n$ is odd, $(-y)^n = -y^n$ preserves all Difference Form hypotheses for $(x, -y)$.',
            highlight: true,
          },
          {
            math: 'p \\nmid (x - y),\\; d := \\min\\{k \\ge 1 : x^k \\equiv y^k \\pmod{p}\\}: \\quad d \\nmid n \\Rightarrow v_p = 0, \\quad d \\mid n \\Rightarrow v_p(x^n - y^n) = v_p(x^d - y^d) + v_p(n/d)',
            reason: 'Fermat’s Little Theorem (Thm 5.1) and Well-Ordering (Def 1.1) yield such a least $d$; dividing $n = qd + r$ shows $p \\mid (x^n - y^n) \\iff d \\mid n$, where $(x^d)^{n/d} - (y^d)^{n/d}$ restores LTE.',
          },
        ],
        math: [
          'n \\text{ odd},\\; p \\mid x + y \\implies v_p(x^n + y^n) = v_p\\bigl(x^n - (-y)^n\\bigr) = v_p(x + y) + v_p(n)',
          '\\text{Fallback when } p \\nmid x - y: \\; d := \\min\\{k \\ge 1 : x^k \\equiv y^k \\pmod{p}\\}; \\; d \\nmid n \\Rightarrow v_p = 0, \\text{ else lift } (x^d)^{n/d} - (y^d)^{n/d}',
        ],
        note: 'When $p \\nmid (x - y)$, $x^{p-1} \\equiv 1 \\equiv y^{p-1} \\pmod{p}$ (Thm 5.1) and Well-Ordering (Def 1.1) yield a least positive exponent $d$ with $x^d \\equiv y^d \\pmod{p}$ (the order $\\operatorname{ord}_p(xy^{-1})$, formalized later in Ch. 9, Def 9.1). Writing $n = qd + r$ gives $p \\mid (x^n - y^n) \\iff d \\mid n$, where $p \\mid (x^d - y^d)$ restores LTE.\n\nQuick checks: $v_3(10^{27} - 1) = 2 + 3 = 5$, $v_5(3^{100} + 2^{100}) = 0$ because $100$ is even, and $v_5(3^{12} - 1) = v_5(81^3 - 1) = v_5(80) + v_5(3) = 1$.',
        isKeyManipulation: true,
        tag: 'result',
        chips: [{ text: 'Sum LTE requires odd $n$', tone: 'gold', tag: 'result' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Direct Binomial / Hensel Lifting via x = y + kpᵅ (MONT)',
        summary: 'Write x = y + kpᵅ (p ∤ k) and reduce (y + kpᵅ)ᵖ − yᵖ modulo pᵅ⁺² so every j ≥ 2 term vanishes cleanly, then induct e = vₚ(n) times.',
        steps: [
          {
            label: '1. Strip the coprime factor of n and set x = y + kpᵅ (p ∤ k)',
            whyMove: 'Strip the $p$-free factor $m$ of $n = p^e m$ first, then parameterize the exact prime-power gap as $x = y + k p^\\alpha$ with $p \\nmid k$ so congruences mod $p^{\\alpha+2}$ become transparent.',
            lines: [
              {
                math: 'n = p^e m \\; (e = v_p(n),\\; p \\nmid m) \\implies \\frac{(x^{p^e})^m - (y^{p^e})^m}{x^{p^e} - y^{p^e}} \\equiv m (y^{p^e})^{m-1} \\not\\equiv 0 \\pmod{p}',
                reason: 'Because $p \\nmid m$ and $p \\nmid y$, the geometric cofactor has valuation $0$, reducing to $v_p(x^{p^e} - y^{p^e})$.',
              },
              {
                math: 'x \\neq y \\implies x = y + k p^\\alpha \\qquad \\bigl(\\alpha = v_p(x - y) \\ge 1,\\; p \\nmid k\\bigr)',
                reason: 'Isolating the unit $k$ and exact exponent $\\alpha$ tracks every power of $p$ inside $(y + k p^\\alpha)^p - y^p$.',
                highlight: true,
              },
            ],
            math: [
              'n = p^e m \\; (e = v_p(n),\\; p \\nmid m), \\qquad x = y + k p^\\alpha \\quad \\bigl(\\alpha = v_p(x - y) \\ge 1,\\; p \\nmid k\\bigr)',
              '\\frac{(x^{p^e})^m - (y^{p^e})^m}{x^{p^e} - y^{p^e}} = \\sum_{j=0}^{m-1} (x^{p^e})^{m-1-j} (y^{p^e})^j \\equiv m (y^{p^e})^{m-1} \\not\\equiv 0 \\pmod{p} \\implies v_p(x^n - y^n) = v_p(x^{p^e} - y^{p^e})',
            ],
            note: 'If $x = y$, both sides equal $+\\infty$; otherwise write $x = y + k p^\\alpha$ with $\\alpha = v_p(x - y) \\ge 1$ and $p \\nmid k$. Because $x \\equiv y \\pmod{p}$ and $p \\nmid m y$, the geometric cofactor of $(x^{p^e})^m - (y^{p^e})^m$ is coprime to $p$, stripping the $p$-free factor $m$ immediately so only pure prime-power exponents $p^e$ remain.',
            tag: 'hensel-strip',
            chips: [{ text: 'Write $x = y + k p^\\alpha$, $p \\nmid k$', tone: 'blue', tag: 'hensel-strip' }],
          },
          {
            label: '2. Prove every j ≥ 2 term in (y + kpᵅ)ᵖ − yᵖ vanishes mod pᵅ⁺²',
            whyMove: 'Work modulo $p^{\\alpha+2}$ instead of computing full valuations: every $j \\ge 2$ term disappears cleanly mod $p^{\\alpha+2}$, isolating the linear $j = 1$ term.',
            lines: [
              {
                math: '(y + k p^\\alpha)^p - y^p = p y^{p-1} k p^\\alpha + \\sum_{j=2}^{p-1} \\binom{p}{j} y^{p-j} k^j p^{j\\alpha} + k^p p^{p\\alpha}',
                reason: 'Expanding via the Binomial Theorem cancels $y^p$ and leaves terms for $1 \\le j \\le p$.',
              },
              {
                math: '2 \\le j \\le p - 1:\\; p \\mid \\binom{p}{j} \\Rightarrow 1 + j\\alpha \\ge 1 + 2\\alpha \\ge \\alpha + 2; \\qquad j = p:\\; p \\ge 3 \\Rightarrow p\\alpha \\ge 3\\alpha \\ge \\alpha + 2',
                reason: 'Since $\\alpha \\ge 1$ and $p \\ge 3$, every single summand with $j \\ge 2$ is divisible by $p^{\\alpha+2}$.',
                highlight: true,
              },
            ],
            math: [
              '(y + k p^\\alpha)^p - y^p = p y^{p-1} k p^\\alpha + \\sum_{j=2}^{p-1} \\binom{p}{j} y^{p-j} k^j p^{j\\alpha} + k^p p^{p\\alpha}',
              '2 \\le j \\le p - 1: \\; p \\mid \\binom{p}{j} \\implies p^{1 + 2\\alpha} \\mid \\binom{p}{j} p^{j\\alpha}; \\qquad p \\ge 3 \\implies p\\alpha \\ge 3\\alpha \\ge \\alpha + 2',
            ],
            note: 'Since $\\alpha \\ge 1$ and $p \\mid \\binom{p}{j}$ for $2 \\le j \\le p - 1$, every middle binomial term carries at least $1 + j\\alpha \\ge 1 + 2\\alpha \\ge \\alpha + 2$ factors of $p$, while oddness $p \\ge 3$ forces $p\\alpha \\ge \\alpha + 2$ on the final term $k^p p^{p\\alpha}$ as well.',
            isKeyManipulation: true,
            tag: 'hensel-mod',
            chips: [{ text: '$\\binom{p}{j} p^{j\\alpha} \\equiv 0 \\pmod{p^{\\alpha+2}}$ ($j \\ge 2$)', tone: 'green', tag: 'hensel-mod' }],
          },
          {
            label: '3. Isolate xᵖ − yᵖ ≡ kyᵖ⁻¹pᵅ⁺¹ (mod pᵅ⁺²) and induct on e = vₚ(n)',
            whyMove: 'Read off the exact divisibility $p^{\\alpha+1} \\parallel (x^p - y^p)$ from the surviving $j = 1$ congruence, then repeat $e = v_p(n)$ times.',
            lines: [
              {
                math: 'x^p - y^p \\equiv k y^{p-1} p^{\\alpha+1} \\pmod{p^{\\alpha+2}}, \\qquad p \\nmid k y^{p-1} \\implies v_p(x^p - y^p) = \\alpha + 1',
                reason: 'Because $k$ and $y$ are both coprime to $p$, $p^{\\alpha+1}$ divides $x^p - y^p$ while $p^{\\alpha+2}$ does not.',
              },
              {
                math: 'v_p(x^{p^e} - y^{p^e}) = v_p(x - y) + e = v_p(x - y) + v_p(n)',
                reason: 'Applying the congruence $e$ times by induction on $e$ completes odd-prime LTE directly.',
                highlight: true,
              },
            ],
            math: [
              'x^p - y^p \\equiv k y^{p-1} p^{\\alpha+1} \\pmod{p^{\\alpha+2}}, \\qquad p \\nmid k y^{p-1} \\implies v_p(x^p - y^p) = \\alpha + 1 = v_p(x - y) + 1',
              'v_p(x^{p^e} - y^{p^e}) = v_p(x - y) + e = v_p(x - y) + v_p(n)',
            ],
            note: 'Because $p \\nmid k y^{p-1}$, the surviving $j = 1$ term cannot vanish modulo $p^{\\alpha+2}$, locking $v_p(x^p - y^p) = v_p(x - y) + 1$ in a single Hensel congruence; applying this $e = v_p(n)$ times by induction finishes LTE directly (MONT Lem 6.4.1–6.4.2).',
            isKeyManipulation: true,
            tag: 'hensel-induct',
            chips: [{ text: '$x^p - y^p \\equiv k y^{p-1} p^{\\alpha+1} \\pmod{p^{\\alpha+2}}$', tone: 'gold', tag: 'hensel-induct' }],
          },
        ],
      },
    ],
    pitfall:
      'Watch out for two frequent mistakes: do not apply sum-LTE when $n$ is even ($3^{100} + 2^{100} \\equiv 2 \\cdot 2^{100} \\not\\equiv 0 \\pmod 5$, so $v_5 = 0$), and do not apply LTE when $p \\nmid (x - y)$ without first regrouping by $d = \\operatorname{ord}_p(xy^{-1})$.',
    takeaway:
      'Before applying odd-prime LTE, verify all three hypotheses: $p \\ge 3$, $p \\nmid x, y$, and $p \\mid (x - y)$ (or $p \\mid (x + y)$ with $n$ odd).',
    relations: [
      { kind: 'requires', target: '8/lem-8.7' },
      { kind: 'requires', target: '8/lem-8.8' },
      { kind: 'appliesTo', target: '8/we-8.19' },
    ],
  },
  {
    id: 'thm-8.10',
    chapter: 8,
    badge: 'Thm 8.10',
    title: 'LTE Lemma for p = 2',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    bookFigure: 'Fig 8.5 · Complete LTE Decision Flowchart (p = 2 Branches)',
    page: 293,
    statement:
      'Let $x, y \\in \\mathbb{Z}$ be odd integers ($2 \\nmid x,\\; 2 \\nmid y$) and let $n \\in \\mathbb{Z}_{>0}$. (1) Strong Condition ($4 \\mid x - y$): If $4 \\mid x - y$, then $v_2(x^n - y^n) = v_2(x - y) + v_2(n)$. (2) General Even-$n$ Formula: If $n$ is even, then (regardless of whether $4 \\mid x - y$) $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$. (3) Odd-$n$ Cases: If $n$ is odd, then $v_2(x^n - y^n) = v_2(x - y)$ and $v_2(x^n + y^n) = v_2(x + y)$. (4) Even-$n$ Sum Trap: If $n$ is even, then $x^n + y^n \\equiv 2 \\pmod{4}$, so $v_2(x^n + y^n) = 1$.',
    keyIdea:
      'For odd $n$, Lemma 8.7 fixes $v_2$ immediately. When $4 \\mid (x - y)$, we have $v_2(x + y) = 1$, which yields a clean $+1$ lift on squaring. For any even $n$, rewriting the difference as $(x^2)^{n/2} - (y^2)^{n/2}$ guarantees $8 \\mid (x^2 - y^2)$ and reduces to the strong case.',
    steps: [
      {
        label: '1. Odd-n cases follow directly from Lem 8.7',
        math: ['n \\text{ odd } (2 \\nmid n),\\; x, y \\text{ odd} \\implies v_2(x^n - y^n) = v_2(x - y), \\qquad v_2(x^n + y^n) = v_2(x + y)'],
        note: 'When $n$ is odd, $2 \\nmid n$ and $2 \\mid (x - y)$, so Lemma 8.7 applies directly to $(x, y)$, and replacing $y$ with $-y$ handles the sum $x^n + y^n$ simultaneously.',
        tag: 'p2-odd',
        chips: [{ text: 'Odd $n$: $v_2(x^n \\mp y^n) = v_2(x \\mp y)$', tone: 'blue', tag: 'p2-odd' }],
      },
      {
        label: '2. Strong condition 4 | x − y restores exact +1 squaring lift',
        math: [
          '4 \\mid (x - y) \\implies x + y \\equiv 2y \\equiv 2 \\pmod{4} \\implies v_2(x + y) = 1',
          'v_2(x^2 - y^2) = v_2(x - y) + v_2(x + y) = v_2(x - y) + 1 \\implies v_2(x^n - y^n) = v_2(x - y) + v_2(n)',
        ],
        note: 'Since $4 \\mid (x - y)$ implies $4 \\mid (x^2 - y^2)$, induction on $e = v_2(n)$ gives $v_2(x^{2^e} - y^{2^e}) = v_2(x - y) + e$, and stripping the odd factor $m = n/2^e$ via Step 1 completes Part (1).',
        isKeyManipulation: true,
        tag: 'p2-strong',
        chips: [{ text: '$4 \\mid x-y \\implies v_2(x^n-y^n) = v_2(x-y)+v_2(n)$', tone: 'green', tag: 'p2-strong' }],
      },
      {
        label: '3. General even n lifts via (x²)ⁿ/² − (y²)ⁿ/² (where 8 | x² − y²)',
        math: ['2 \\mid n \\implies 8 \\mid x^2 - y^2 \\implies v_2(x^n - y^n) = v_2\\!\\left((x^2)^{n/2} - (y^2)^{n/2}\\right) = v_2(x^2 - y^2) + v_2(n/2) = v_2(x - y) + v_2(x + y) + v_2(n) - 1'],
        note: 'Because $x^2 \\equiv y^2 \\equiv 1 \\pmod{8}$, we always have $4 \\mid 8 \\mid (x^2 - y^2)$, so Part (1) applies to $(x^2, y^2)$ with exponent $n/2$.\n\nThis single formula handles both regimes: when $4 \\mid (x - y)$, $v_2(x + y) = 1$ cancels the $-1$, and when $4 \\nmid (x - y)$, $v_2(x - y) = 1$ leaves $v_2(x + y) + v_2(n)$.',
        isKeyManipulation: true,
        tag: 'p2-even',
        chips: [{ text: 'Even $n$: $v_2(x-y)+v_2(x+y)+v_2(n)-1$', tone: 'gold', tag: 'p2-even' }],
      },
      {
        label: '4. Even-n sum trap: xⁿ + yⁿ ≡ 1 + 1 = 2 (mod 4) never lifts',
        math: ['2 \\mid n \\implies (x^{n/2})^2 \\equiv (y^{n/2})^2 \\equiv 1 \\pmod{4} \\implies x^n + y^n \\equiv 2 \\pmod{4} \\implies v_2(x^n + y^n) = 1'],
        note: 'For odd $x, y$ and even $n$, $x^n + y^n$ is never divisible by $4$ (for instance $v_2(3^6 + 1^6) = 1$ and $v_2(5^{24} + 3^{24}) = 1$).',
        tag: 'p2-sum-trap',
        chips: [{ text: 'Even $n$ sum: $v_2(x^n + y^n) = 1$', tone: 'red', tag: 'p2-sum-trap' }],
      },
    ],
    pitfall:
      'Applying odd-prime LTE $v_2(x^n - y^n) = v_2(x - y) + v_2(n)$ at $p = 2$ without checking $4 \\mid (x - y)$ or including $v_2(x + y) - 1$ misses powers of $2$: on $v_2(3^2 - 1^2)$, it gives $1 + 1 = 2$ instead of $v_2(8) = 3$. Even-$n$ sums $x^n + y^n$ for odd $x, y$ stay at $v_2 = 1$.',
    takeaway:
      'At $p = 2$, branch on the parity of $n$ first: odd $n$ gives $v_2(x \\mp y)$, even-$n$ sums have $v_2 = 1$, and even-$n$ differences obey $v_2(x - y) + v_2(x + y) + v_2(n) - 1$.',
    relations: [
      { kind: 'requires', target: '8/lem-8.7' },
      { kind: 'appliesTo', target: '8/we-8.19' },
      { kind: 'commonlyConfusedWith', target: '8/thm-8.9' },
    ],
  },
  {
    id: 'thm-8.11',
    chapter: 8,
    badge: 'Thm 8.11',
    title: "Zsigmondy's Theorem on Primitive Prime Divisors",
    kind: 'Thm',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'zsigmondy-birth',
    priority: 'essential',
    bookFigure: 'Fig 8.6 · Zsigmondy Primitive Prime Birth Chart for 2ⁿ − 1 and 2ⁿ + 1',
    page: 295,
    statement:
      'Let $a > b \\ge 1$ be coprime integers ($\\gcd(a, b) = 1$) and let $n \\ge 2$. A prime $p$ is a primitive prime divisor of $a^n - b^n$ (resp. $a^n + b^n$) if $p \\mid a^n - b^n$ (resp. $p \\mid a^n + b^n$) and $p \\nmid a^k - b^k$ (resp. $p \\nmid a^k + b^k$) for every $1 \\le k < n$. (1) Difference Form ($a^n - b^n$): Exists except in precisely two cases: $(a, b, n) = (2, 1, 6)$, or $n = 2$ with $a + b = 2^k$ ($k \\ge 2$). (2) Sum Form ($a^n + b^n$): Exists except in the single case $(a, b, n) = (2, 1, 3)$. (3) Order & Congruence Bonus: Every primitive prime divisor $p$ of $a^n - b^n$ satisfies $p \\nmid b$, $\\operatorname{ord}_p(ab^{-1}) = n$, and $p \\equiv 1 \\pmod{n}$; every primitive prime divisor $p$ of $a^n + b^n$ is odd, satisfies $\\operatorname{ord}_p(ab^{-1}) = 2n$, and $p \\equiv 1 \\pmod{2n}$.',
    keyIdea:
      'We assume Zsigmondy’s 1892 existence theorem for $a^n - b^n$ (Part 1) without proof. Its full proof analyzes prime divisors of homogenized cyclotomic polynomials $\\Phi_n(a, b)$, whose prime arithmetic appears in Ch. 9 Thm 9.4.\n\nBelow, we prove the order and congruence bounds of Part 3 and reduce the Sum Form of Part 2 directly to Part 1 via $a^{2n} - b^{2n}$.',
    steps: [
      {
        label: '1. Prove order & congruence bonus p ≡ 1 (mod n) for differences',
        whyMove: 'Translate primitivity of $p \\mid (a^n - b^n)$ into the exact multiplicative order of $ab^{-1}$ modulo $p$ so Fermat’s Little Theorem immediately forces $n \\mid (p - 1)$.',
        lines: [
          {
            math: 'p \\mid (a^n - b^n),\\; \\gcd(a, b) = 1 \\implies p \\nmid b \\implies (ab^{-1})^n \\equiv 1 \\pmod{p}',
            reason: 'If $p \\mid b$, then $p \\mid a^n$ forces $p \\mid a$, contradicting $\\gcd(a, b) = 1$; thus $b^{-1} \\pmod{p}$ exists.',
          },
          {
            math: 'p \\nmid (a^k - b^k) \\; (1 \\le k < n) \\implies \\operatorname{ord}_p(ab^{-1}) = n \\xrightarrow{\\text{FLT}} n \\mid (p - 1) \\iff p \\equiv 1 \\pmod{n}',
            reason: 'Any smaller exponent $k$ with $(ab^{-1})^k \\equiv 1 \\pmod{p}$ would give $p \\mid (a^k - b^k)$, contradicting primitivity.',
            highlight: true,
          },
        ],
        math: ['p \\mid a^n - b^n \\text{ primitive} \\implies p \\nmid b,\\quad \\operatorname{ord}_p(ab^{-1}) = n \\implies n \\mid (p - 1) \\iff p \\equiv 1 \\pmod{n}'],
        note: 'If $p \\mid b$, then $p \\mid a^n$ contradicts $\\gcd(a, b) = 1$; if $(ab^{-1})^k \\equiv 1 \\pmod{p}$ for $1 \\le k < n$, then $p \\mid a^k - b^k$, contradicting primitivity.',
        isKeyManipulation: true,
        tag: 'ord-diff',
        chips: [{ text: 'Diff primitive: $p \\equiv 1 \\pmod n$', tone: 'blue', tag: 'ord-diff' }],
      },
      {
        label: '2. Prove p is odd and p ≡ 1 (mod 2n) for sums aⁿ + bⁿ (n ≥ 2)',
        whyMove: 'First rule out $p = 2$ (which already divides $a + b$ when $a, b$ are odd), then use $(ab^{-1})^n \\equiv -1 \\not\\equiv 1 \\pmod{p}$ to pin the multiplicative order at $2n$.',
        lines: [
          {
            math: 'p \\mid (a^n + b^n) \\text{ primitive } (n \\ge 2) \\implies p \\nmid b,\\; p \\text{ odd},\\; (ab^{-1})^n \\equiv -1 \\pmod{p}',
            reason: 'If $p = 2$ divides $a^n + b^n$ with $\\gcd(a, b) = 1$, then $a, b$ are both odd, so $2 \\mid (a + b)$ at $k = 1$, contradicting primitivity.',
          },
          {
            math: 'd := \\operatorname{ord}_p(ab^{-1}):\\; d \\mid 2n,\\; d \\nmid n \\implies v_2(d) = v_2(2n) \\ge 1 \\implies d = 2k \\; (k \\mid n)',
            reason: 'Squaring gives $(ab^{-1})^{2n} \\equiv 1$, while odd $p$ keeps $-1 \\not\\equiv 1 \\pmod{p}$, forcing $d$ to be even.',
          },
          {
            math: '\\bigl((ab^{-1})^k\\bigr)^2 \\equiv 1,\\; (ab^{-1})^k \\not\\equiv 1 \\implies (ab^{-1})^k \\equiv -1 \\pmod{p} \\implies p \\mid (a^k + b^k)',
            reason: 'Because $p$ is prime, the only non-$1$ square root of $1$ modulo $p$ is $-1$, so multiplying by $b^k$ gives $p \\mid (a^k + b^k)$.',
          },
          {
            math: 'p \\mid (a^k + b^k) \\; (k \\le n) \\implies k = n,\\; \\operatorname{ord}_p(ab^{-1}) = 2n \\implies p \\equiv 1 \\pmod{2n}',
            reason: 'Primitivity rules out $k < n$, locking $\\operatorname{ord}_p(ab^{-1}) = 2n$ and hence $p \\equiv 1 \\pmod{2n}$ by Fermat’s Little Theorem.',
            highlight: true,
          },
        ],
        math: [
          'p \\mid (a^n + b^n) \\text{ primitive } (n \\ge 2) \\implies p \\text{ odd},\\; (ab^{-1})^n \\equiv -1 \\pmod{p},\\; (ab^{-1})^{2n} \\equiv 1 \\pmod{p}',
          'd := \\operatorname{ord}_p(ab^{-1}) \\mid 2n,\\; d \\nmid n \\implies v_2(d) = v_2(2n) \\ge 1 \\implies d = 2k \\; (k \\mid n)',
          '(ab^{-1})^k \\equiv -1 \\pmod{p} \\implies p \\mid (a^k + b^k) \\implies k = n,\\; d = 2n \\implies p \\equiv 1 \\pmod{2n}',
        ],
        note: 'First, $p \\nmid b$ by $\\gcd(a, b) = 1$. Also $p = 2$ cannot be primitive for $n \\ge 2$: if $2 \\mid (a^n + b^n)$, then $a$ and $b$ are both odd, so $2 \\mid (a + b)$ already at $k = 1$.\n\nSince $p$ is odd, $-1 \\not\\equiv 1 \\pmod{p}$, so $d := \\operatorname{ord}_p(ab^{-1})$ divides $2n$ without dividing $n$, forcing $v_2(d) = v_2(2n) \\ge 1$.\n\nWrite $d = 2k$ with $k \\mid n$. Then $((ab^{-1})^k)^2 \\equiv 1$ while $(ab^{-1})^k \\not\\equiv 1$, so $(ab^{-1})^k \\equiv -1 \\pmod{p}$ and $p \\mid (a^k + b^k)$. Primitivity forces $k = n$, giving $d = 2n \\mid (p - 1)$.',
        tag: 'ord-sum',
        chips: [{ text: 'Sum primitive: $p \\equiv 1 \\pmod{2n}$', tone: 'green', tag: 'ord-sum' }],
      },
      {
        label: '3. Reduce Sum Form (2) directly to Difference Form (1) via a²ⁿ − b²ⁿ',
        whyMove: 'Factor $a^{2n} - b^{2n} = (a^n - b^n)(a^n + b^n)$ to build a bijection between primitive prime divisors of $a^n + b^n$ and those of $a^{2n} - b^{2n}$, inheriting Part (1)’s exceptions directly.',
        lines: [
          {
            math: 'a^{2n} - b^{2n} = (a^n - b^n)(a^n + b^n), \\qquad (a^k + b^k) \\mid (a^{2k} - b^{2k}) \\; (1 \\le k < n)',
            reason: 'A primitive prime $p$ of $a^{2n} - b^{2n}$ avoids $a^n - b^n$ and every $a^{2k} - b^{2k}$, so it divides $a^n + b^n$ primitively.',
          },
          {
            math: 'p \\text{ primitive for } a^n + b^n \\stackrel{\\text{Step 2}}{\\implies} \\operatorname{ord}_p(ab^{-1}) = 2n \\implies p \\text{ primitive for } a^{2n} - b^{2n}',
            reason: 'Conversely, order $2n$ prevents $p$ from dividing $a^k - b^k$ for every $1 \\le k < 2n$, completing the equivalence.',
            highlight: true,
          },
          {
            math: 'n \\ge 2 \\implies 2n \\ge 4 \\implies \\text{sole exception: } (a, b, 2n) = (2, 1, 6) \\iff (a, b, n) = (2, 1, 3)',
            reason: 'Because $2n \\ge 4$ bypasses the $2n = 2$ difference exception, $(2, 1, 3)$ is the unique sum exception.',
            highlight: true,
          },
        ],
        math: [
          'p \\text{ primitive for } a^n + b^n \\iff p \\text{ primitive for } a^{2n} - b^{2n}',
          '2n \\ge 4 \\implies \\text{sole sum exception: } (a, b, 2n) = (2, 1, 6) \\iff (a, b, n) = (2, 1, 3)',
        ],
        note: 'Assuming Part (1), link primitive primes through $a^{2n} - b^{2n} = (a^n - b^n)(a^n + b^n)$. If $p$ is primitive for $a^{2n} - b^{2n}$, then $p \\nmid (a^n - b^n)$ forces $p \\mid (a^n + b^n)$, and $p \\nmid (a^k + b^k)$ for $1 \\le k < n$ because $(a^k + b^k) \\mid (a^{2k} - b^{2k})$.\n\nConversely, if $p$ is primitive for $a^n + b^n$, Step 2 gives $\\operatorname{ord}_p(ab^{-1}) = 2n$, so $p \\nmid (a^k - b^k)$ for $1 \\le k < 2n$. Since $2n \\ge 4$ avoids the $n = 2$ difference exception, $(a, b, n) = (2, 1, 3)$ is the sole sum exception.',
        isKeyManipulation: true,
        tag: 'exceptions',
        chips: [{ text: 'Exceptions: $(2,1,6)$, $(n=2, a+b=2^k)$, sum $(2,1,3)$', tone: 'gold', tag: 'exceptions' }],
      },
    ],
    pitfall:
      'Always verify $a > b \\ge 1$ and $\\gcd(a, b) = 1$, and check Zsigmondy’s three exceptions: $(2, 1, 6)$ for $a^n - b^n$, $(n = 2, a + b = 2^k)$ for $a^n - b^n$, and $(2, 1, 3)$ for $a^n + b^n$. Valid solutions of exponential Diophantine equations frequently occur in those exact cases.',
    takeaway:
      'Whenever an exponential equation restricts $a^n \\pm b^n$ to a small finite set of primes, Zsigmondy reduces $n$ to small indices plus the three exceptions (see WE 8.19 and L3.4).',
    relations: [
      { kind: 'appliesTo', target: '8/l3.4' },
    ],
  },
  {
    id: 'thm-8.13',
    chapter: 8,
    badge: 'Thm 8.13',
    title: 'Bertrand’s Postulate via vₚ(C(2n, n)) & Kummer’s Carry Bound',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 296,
    source: 'Curriculum Pillar · Erdős 1932 Elementary Proof',
    statement:
      'For every positive integer $n \\ge 1$, there exists at least one prime $p$ satisfying $n < p \\le 2n$. (Equivalently, for every integer $n \\ge 2$, there is a prime strictly between $n$ and $2n$.)',
    keyIdea:
      'Compare the lower bound $\\binom{2n}{n} \\ge \\frac{4^n}{2n}$ with its prime factorization: Kummer’s carry bound caps every prime-power factor of $\\binom{2n}{n}$ at $2n$, Erdős’s middle gap eliminates every prime in $(\\frac{2}{3}n, n]$, and Chebyshev’s bound $\\prod_{p \\le 2n/3} p < 4^{2n/3}$ forces a prime in $(n, 2n]$ for all $n \\ge 468$.',
    whyItWorks:
      'Because $\\binom{2n}{n}$ grows like $4^n$, its prime-power factorization must carry substantial weight. All primes in $(\\frac{2}{3}n, n]$ cancel out completely from $\\binom{2n}{n}$, leaving primes up to $\\frac{2}{3}n$ too small to reach $\\frac{4^n}{2n}$ unless at least one prime lies in $(n, 2n]$.',
    steps: [
      {
        label: '1. Lower Bound C(2n, n) ≥ 4ⁿ / (2n) from the Binomial Sum',
        math: [
          '4^n = (1 + 1)^{2n} = 2 + \\sum_{k=1}^{2n-1} \\binom{2n}{k} \\le 2n \\binom{2n}{n} \\implies \\binom{2n}{n} \\ge \\frac{4^n}{2n} \\quad (n \\ge 1)',
        ],
        note: 'Among the $2n + 1$ terms of $(1 + 1)^{2n}$, the central binomial coefficient $\\binom{2n}{n}$ is the unique maximum, and the two endpoints $\\binom{2n}{0} + \\binom{2n}{2n} = 2 \\le \\binom{2n}{n}$ combine into one extra copy.',
        tag: 'lower-bound',
        chips: [{ text: '$\\binom{2n}{n} \\ge \\frac{4^n}{2n}$', tone: 'blue', tag: 'lower-bound' }],
      },
      {
        label: '2. Cap Every Prime Power at 2n and Clear the Middle Gap (2n/3, n]',
        math: [
          'v_p\\!\\binom{2n}{n} = \\sum_{k=1}^{\\lfloor \\log_p(2n) \\rfloor} \\underbrace{\\left(\\left\\lfloor \\frac{2n}{p^k} \\right\\rfloor - 2\\left\\lfloor \\frac{n}{p^k} \\right\\rfloor\\right)}_{\\in \\{0, 1\\}} \\le \\lfloor \\log_p(2n) \\rfloor \\implies p^{v_p\\binom{2n}{n}} \\le 2n',
          '\\frac{2}{3}n < p \\le n \\; (n \\ge 3): \\quad 2p \\le 2n < 3p \\implies v_p\\!\\binom{2n}{n} = \\left\\lfloor \\frac{2n}{p} \\right\\rfloor - 2\\left\\lfloor \\frac{n}{p} \\right\\rfloor = 2 - 2 = 0',
        ],
        note: 'By Legendre (Thm 8.5) and Kummer (Thm 8.6), each carry bit is $0$ or $1$. Thus every prime power dividing $\\binom{2n}{n}$ is at most $2n$, and every prime $p > \\sqrt{2n}$ divides $\\binom{2n}{n}$ at most once.\n\nFor $n \\ge 3$ and $p \\in (\\frac{2}{3}n, n]$, we have $p^2 > 2n$: indeed $p^2 > \\frac{4}{9}n^2 > 2n$ for $n \\ge 5$, and $3^2 = 9 > 2n$ for $n = 3, 4$. Hence no $k \\ge 2$ term occurs, and no prime in $(\\frac{2}{3}n, n]$ divides $\\binom{2n}{n}$.',
        isKeyManipulation: true,
        tag: 'erdos-gap',
        chips: [
          { text: '$p^{v_p} \\le 2n$', tone: 'green', tag: 'erdos-gap' },
          { text: '$v_p = 0$ on $(\\frac{2}{3}n, n]$', tone: 'gold', tag: 'erdos-gap' },
        ],
      },
      {
        label: '3. Contradict No Prime in (n, 2n] for n ≥ 468 via Chebyshev',
        math: [
          '\\frac{4^n}{2n} \\le \\binom{2n}{n} = \\prod_{p \\le \\sqrt{2n}} p^{v_p} \\cdot \\prod_{\\sqrt{2n} < p \\le \\frac{2}{3}n} p^{v_p} < (2n)^{\\pi(\\sqrt{2n})} \\cdot \\prod_{p \\le \\lfloor 2n/3 \\rfloor} p < (2n)^{\\sqrt{2n}} \\cdot 4^{2n/3}',
          '4^{n/3} < (2n)^{\\sqrt{2n} + 1} \\iff \\frac{2n}{3} < (\\sqrt{2n} + 1)\\log_2(2n) \\quad (\\text{impossible for } n \\ge 468)',
        ],
        note: 'Because $1$ is not prime, $\\pi(\\sqrt{2n}) < \\sqrt{2n}$, while Chebyshev’s bound (Ch. 2 L3.4) gives $\\prod_{p \\le \\lfloor 2n/3 \\rfloor} p < 4^{\\lfloor 2n/3 \\rfloor} \\le 4^{2n/3}$. Taking $\\log_2$ reduces the contradiction bound to $\\frac{2n}{3} < (\\sqrt{2n} + 1)\\log_2(2n)$.\n\nAt $n = 468$, $\\frac{2n}{3} = 312 > 311.85 \\approx (\\sqrt{936} + 1)\\log_2(936)$. For $n \\ge 468$, setting $k := \\lfloor \\sqrt{2n}/2 \\rfloor \\ge 15$ gives $2n + 2 \\le 4(k + 1)^2 < 2^k \\le 2^{\\sqrt{2n}/2}$, so each step $n \\to n + 1$ increases the right side by less than $\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}$, sealing the contradiction.',
        isKeyManipulation: true,
        tag: 'asymptotic',
        chips: [{ text: '$4^{n/3} > (2n)^{\\sqrt{2n}+1}$ for $n \\ge 468$', tone: 'violet', tag: 'asymptotic' }],
      },
      {
        label: '4. Close n ≤ 467 with Landau’s 11-Prime Chain',
        math: [
          '2 < 3 < 5 < 7 < 13 < 23 < 43 < 83 < 163 < 317 < 631 \\qquad (p_{k+1} < 2p_k \\text{ at every step})',
        ],
        note: 'For $n = 1$, $p = 2 \\in (1, 2]$ works directly; for any $2 \\le n \\le 467$, let $p_k$ be the largest prime in this chain with $p_k \\le n$, so $n < p_{k+1} < 2p_k \\le 2n$, completing the proof for all $n \\ge 1$ by elementary means.',
        tag: 'landau-chain',
        chips: [{ text: '11-prime chain covers $n \\le 467$', tone: 'green', tag: 'landau-chain' }],
      },
    ],
    takeaway:
      'Whenever a problem needs a prime in the window $(n, 2n]$ (for instance, showing that $H_n = \\sum_{k=1}^n \\frac{1}{k}$ is never an integer for $n \\ge 2$, or that $n!$ is never a $k$-th power for $n \\ge 2, k \\ge 2$), apply Theorem 8.13.',
    pitfall:
      'Erdős’s middle-gap vanishing $v_p\\binom{2n}{n} = 0$ holds on $(\\frac{2}{3}n, n]$ only for $n \\ge 3$ (at $n = 2$, $p = 2 \\in (\\frac{4}{3}, 2]$ still has $v_2\\binom{4}{2} = 1$ because $p^2 = 4 \\le 2n$ contributes at $k = 2$); handle $n < 468$ separately with Landau’s chain.',
    relations: [
      { kind: 'requires', target: '2/l3.4' },
      { kind: 'requires', target: '8/thm-8.5' },
      { kind: 'requires', target: '8/thm-8.6' },
    ],
  },
];
