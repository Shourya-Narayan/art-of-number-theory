import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 16 non-LIVE theory items in Chapter 5.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch05.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH05_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '5/thm-5.1': {
    intuition: {
      kind: 'basic',
      text: 'When $p$ is prime and $p \\nmid a$, multiplying the $p - 1$ nonzero classes $\\{1, 2, \\dots, p - 1\\}$ by $a$ permutes them without collisions or zeros. Comparing the product of all classes before and after scaling pulls out $a^{p-1}$ while leaving $(p - 1)!$ unchanged, forcing $a^{p-1} \\equiv 1 \\pmod{p}$.',
    },
    statementFlow: {
      label: 'Two Forms:',
      subtitle: 'for a prime $p$ and any integer $a \\in \\mathbb{Z}$',
      rows: [
        {
          badge: '(a)',
          title: 'Coprime Base',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\nmid a', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'a^{p-1} \\equiv 1 \\pmod{p}', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Unconditional Form',
          parts: [
            { type: 'pill', math: '\\forall\\, a \\in \\mathbb{Z}', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'a^p \\equiv a \\pmod{p}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Scaling $\\{1, 2, 3, 4, 5, 6\\}$ by $a = 3$ modulo $p = 7$',
      caption: 'Every nonzero residue appears once in the bottom column, so the two columns have the same product modulo $7$.',
      headers: ['Original $k$', 'Scaled $3k$', 'Least residue $3k \\bmod 7$', 'Effect on product'],
      rows: [
        { cells: ['$1$', '$3$', '$3$', 'pulls out factor $3$'] },
        { cells: ['$2$', '$6$', '$6$', 'pulls out factor $3$'] },
        { cells: ['$3$', '$9$', '$2$', 'pulls out factor $3$'] },
        { cells: ['$4$', '$12$', '$5$', 'pulls out factor $3$'] },
        { cells: ['$5$', '$15$', '$1$', 'pulls out factor $3$'] },
        { cells: ['$6$', '$18$', '$4$', 'pulls out factor $3$'] },
        { cells: ['Product: $6!$', '$3^6 \\cdot 6!$', '$3 \\cdot 6 \\cdot 2 \\cdot 5 \\cdot 1 \\cdot 4 = 6!$', 'Cancel $6!$ $\\Rightarrow$ $3^6 \\equiv 1 \\pmod{7}$'], highlight: true },
      ],
      footer: 'Since $\\gcd(6!, 7) = 1$, modular cancellation (Thm 4.3) divides out $6!$ cleanly and leaves $3^6 = 729 = 104 \\cdot 7 + 1 \\equiv 1 \\pmod{7}$.',
    },
    example: {
      heading: 'Reduce a high prime-modulus power using part (a):',
      setupMath: '3^{50} \\bmod 13 \\qquad (p = 13,\\; 13 \\nmid 3)',
      branches: [
        {
          pillMath: '3^{12} \\equiv 1 \\pmod{13}, \\qquad 50 = 4(12) + 2',
          pillTone: 'blue',
          label: 'reduce the exponent modulo $p - 1 = 12$ (not modulo $13$)',
        },
        {
          pillMath: '3^{50} = (3^{12})^4 \\cdot 3^2 \\equiv 1^4 \\cdot 9 = 9 \\pmod{13}',
          pillTone: 'gold',
          label: 'cross-check via shorter period: $3^3 = 27 \\equiv 1 \\pmod{13}$, and $50 = 16(3) + 2$ gives $3^2 = 9$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '3^{50} \\equiv 9 \\pmod{13}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the least nonnegative residue of $2^{45}$ modulo $13$ using $2^{12} \\equiv 1 \\pmod{13}$.',
        inputPrefix: '$r =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $45 = 3(12) + 9$, so $2^{45} \\equiv 2^9 = 512 = 39(13) + 5 \\equiv 5 \\pmod{13}$ (or $2^6 = 64 \\equiv -1$, so $2^9 \\equiv -8 \\equiv 5$).',
        wrongFeedback: 'First reduce $45$ modulo $13 - 1 = 12$ to get $9$, then compute $2^9 \\bmod 13$ using $2^4 = 16 \\equiv 3$ or $2^6 = 64 \\equiv -1$.',
        revealAnswer: 'Answer: $5$. Writing $45 = 3(12) + 9$ gives $2^{45} \\equiv 2^9 = 2^6 \\cdot 2^3 \\equiv (-1)(8) = -8 \\equiv 5 \\pmod{13}$.',
      },
    },
    proof: {
      eyebrow: 'Scaling Bijection (Lem 4.9) + Cancellation (Thm 4.3)',
      title: 'Proof of Fermat’s Little Theorem',
      tone: 'blue',
      steps: [
        {
          heading: '1. Scale the nonzero residues $1, 2, \\dots, p - 1$ by $a$ when $p \\nmid a$',
          whyMove: 'Show that the $p - 1$ multiples $a, 2a, \\dots, (p - 1)a$ include no zero and no repeated residue modulo $p$, forcing them to permute $1, 2, \\dots, p - 1$.',
          lines: [
            {
              math: '1 \\le k \\le p - 1 \\;\\land\\; p \\nmid a \\xrightarrow{\\text{Lem 2.6}} p \\nmid ka',
              reason: 'By Euclid’s Lemma for primes, no multiple $ka$ ($1 \\le k < p$) is divisible by $p$.',
            },
            {
              math: 'k_1 a \\equiv k_2 a \\pmod{p} \\implies p \\mid (k_1 - k_2)a \\xrightarrow{\\text{Lem 2.6}} p \\mid (k_1 - k_2) \\implies k_1 = k_2',
              reason: 'Because $|k_1 - k_2| < p$, the $p - 1$ multiples $a, 2a, \\dots, (p - 1)a$ are pairwise incongruent modulo $p$.',
            },
            {
              math: '\\{ka \\bmod p : 1 \\le k \\le p - 1\\} = \\{1, 2, \\dots, p - 1\\}',
              reason: 'Any $p - 1$ pairwise incongruent nonzero residues modulo $p$ permute $1, 2, \\dots, p - 1$ (Lem 4.9(2)).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Multiply both sets and cancel $(p - 1)!$',
          whyMove: 'Take the product of all $p - 1$ residues so the unknown permutation order cancels out completely.',
          lines: [
            {
              math: '\\prod_{k=1}^{p-1} (ka) \\equiv \\prod_{k=1}^{p-1} k \\pmod{p} \\iff (p - 1)!\\, a^{p-1} \\equiv (p - 1)! \\pmod{p}',
              reason: 'Multiplying congruent lists in any order preserves their product modulo $p$ (Thm 4.2(2)).',
            },
            {
              math: '\\gcd\\!\\bigl((p - 1)!,\\; p\\bigr) = 1 \\xrightarrow{\\text{Thm 4.3}} a^{p-1} \\equiv 1 \\pmod{p}',
              reason: 'Every factor $1, \\dots, p - 1$ is coprime to prime $p$, so Lem 1.16(a) lets Thm 4.3 cancel $(p - 1)!$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce the unconditional congruence $a^p \\equiv a \\pmod{p}$',
          lines: [
            {
              math: 'p \\nmid a \\implies a^p = a \\cdot a^{p-1} \\equiv a \\cdot 1 = a \\pmod{p}',
              reason: 'Multiplying part (a) by $a$ immediately settles every integer not divisible by $p$.',
            },
            {
              math: 'p \\mid a \\implies a \\equiv 0 \\pmod{p} \\implies a^p \\equiv 0 \\equiv a \\pmod{p}',
              reason: 'When $p \\mid a$, both $a^p$ and $a$ lie in the zero residue class modulo $p$, proving (b) for all $a \\in \\mathbb{Z}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm51-cancel',
        label: 'Check the cancellation:',
        prompt: 'Why would the same multiplication argument fail if we tried it with $\\{1, 2, 3, 4, 5\\}$ modulo the composite number $n = 6$ and $a = 5$?',
        answer: 'Here $5! = 120$ is divisible by $6$, so $\\gcd(5!, 6) = 6 > 1$ blocks cancellation of $5!$ modulo $6$. To run the scaling proof modulo a composite $n$, you must restrict to the integers coprime to $n$ (which leads to Euler’s Theorem later in this chapter).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $a^{p-1} \\equiv 1 \\pmod{p}$ fail at $a = 14, p = 7$, while $a^p \\equiv a \\pmod{p}$ still holds?',
      answer: 'Because $7 \\mid 14$, we have $14^6 \\equiv 0^6 = 0 \\not\\equiv 1 \\pmod{7}$, violating the hypothesis $p \\nmid a$ of part (a). Part (b) survives because $14^7 \\equiv 0 \\equiv 14 \\pmod{7}$ matches both sides at $0$.',
    },
  },

  '5/def-5.2': {
    intuition: {
      kind: 'key-tip',
      text: 'Fermat’s congruence $a^{n-1} \\equiv 1 \\pmod{n}$ is a necessary condition for primality, not a sufficient one. A base-$a$ pseudoprime is a composite integer that passes the test for one coprime base $a$, whereas a Carmichael number passes for every coprime base simultaneously.',
    },
    statementFlow: {
      label: 'Composite Impostors:',
      subtitle: 'for a composite integer $n > 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Base-$a$ Pseudoprime',
          parts: [
            { type: 'pill', math: 'n \\text{ composite},\\; \\gcd(a, n) = 1', tone: 'blue' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: 'a^{n-1} \\equiv 1 \\pmod{n}', tone: 'gold' },
          ],
        },
        {
          badge: '(2)',
          title: 'Carmichael Number',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\text{ composite}', tone: 'blue' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\forall\\, a \\text{ with } \\gcd(a, n) = 1:\\; a^{n-1} \\equiv 1 \\pmod{n}', tone: 'red' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How four odd composites behave under the Fermat test $a^{n-1} \\bmod n$',
      caption: 'Notice that Carmichael numbers satisfy $a^{n-1} \\equiv 1 \\pmod{n}$ for coprime bases only; bases sharing a prime factor with $n$ still fail.',
      headers: ['Composite $n$', '$2^{n-1} \\bmod n$', '$3^{n-1} \\bmod n$', '$7^{n-1} \\bmod n$', 'Classification'],
      rows: [
        { cells: ['$21 = 3 \\cdot 7$', '$4$', '$9$ ($\\gcd = 3$)', '$7$ ($\\gcd = 7$)', 'Ordinary composite (caught immediately by base $2$)'] },
        { cells: ['$91 = 7 \\cdot 13$', '$64$', '$1$', '$77$ ($\\gcd = 7$)', 'Base-$3$ pseudoprime (fails base $2$)'] },
        { cells: ['$645 = 3 \\cdot 5 \\cdot 43$', '$1$', '$36$ ($\\gcd = 3$)', '$436$', 'Base-$2$ pseudoprime (fails base $7$)'] },
        { cells: ['$1105 = 5 \\cdot 13 \\cdot 17$', '$1$', '$1$', '$1$', 'Carmichael number ($4, 12, 16 \\mid 1104$)'], highlight: true },
      ],
      footer: 'Wait before testing $a = 5$ on $1105$: $\\gcd(5, 1105) = 5 > 1$, so $5^{1104} \\equiv 885 \\not\\equiv 1 \\pmod{1105}$ does not contradict the Carmichael property.',
    },
    example: {
      heading: 'Verify a base-$3$ pseudoprime that fails base $2$:',
      setupMath: 'n = 91 = 7 \\cdot 13 \\qquad (n - 1 = 90)',
      branches: [
        {
          pillMath: '3^6 = 729 = 8(91) + 1 \\equiv 1 \\pmod{91} \\implies 3^{90} = (3^6)^{15} \\equiv 1 \\pmod{91}',
          pillTone: 'blue',
          label: 'since $\\gcd(3, 91) = 1$, $91$ is a pseudoprime to base $3$',
        },
        {
          pillMath: '2^6 = 64 \\equiv -27,\\; 2^{12} \\equiv 1 \\pmod{91} \\implies 2^{90} = (2^{12})^7 \\cdot 2^6 \\equiv 64 \\not\\equiv 1',
          pillTone: 'red',
          label: 'base $2$ exposes compositeness, so $91$ is not a Carmichael number',
        },
      ],
      conclusion: {
        connector: 'classify',
        pillMath: '91 \\text{ is base-}3\\text{ psp, not Carmichael}',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'For the third Carmichael number $n = 1729 = 7 \\cdot 13 \\cdot 19$ ($n - 1 = 1728$), check $(p - 1) \\mid 1728$ at the largest prime factor $p = 19$ by computing the exact quotient $1728 / (19 - 1)$:',
        inputPrefix: 'quotient $=$',
        acceptedAnswers: ['96'],
        correctFeedback: 'Correct: $1728 = 96 \\cdot 18$ (and $1728 = 288 \\cdot 6 = 144 \\cdot 12$), so Fermat’s Little Theorem at $7, 13, 19$ merges by CRT into $a^{1728} \\equiv 1 \\pmod{1729}$ for every coprime base $a$.',
        wrongFeedback: 'Divide $1728$ by $19 - 1 = 18$ (note $1800 - 72 = 1728$).',
        revealAnswer: 'Answer: $96$. Since $1728 = 18 \\cdot 96 = 12 \\cdot 144 = 6 \\cdot 288$, every coprime base satisfies $a^{1728} \\equiv 1$ modulo $7, 13,$ and $19$, hence modulo $1729$.',
      },
    },
    proof: {
      eyebrow: 'Mersenne Lifting + FLT (Thm 5.1) + CRT (Thm 4.7)',
      title: 'Infinitely Many Base-2 Pseudoprimes & Direct Verification of $561$',
      tone: 'violet',
      steps: [
        {
          heading: '1. Construct a larger odd base-$2$ pseudoprime $2^n - 1$ from any odd base-$2$ pseudoprime $n$',
          whyMove: 'Use the seed $n = 341 = 11 \\cdot 31$ ($2^{10} = 1024 = 3 \\cdot 341 + 1 \\implies 2^{340} \\equiv 1 \\pmod{341}$) and lift it via $2^n - 1$ so the process repeats forever.',
          lines: [
            {
              math: '1 < d < n,\\; d \\mid n \\implies (2^d - 1) \\mid (2^n - 1) \\;\\land\\; 1 < 2^d - 1 < 2^n - 1',
              reason: 'Factoring $2^n - 1 = (2^d - 1)(1 + 2^d + \\dots + 2^{n - d})$ shows that $2^n - 1$ is odd and composite.',
            },
            {
              math: '2^{n-1} \\equiv 1 \\pmod{n} \\implies n \\mid (2^n - 2) \\implies (2^n - 1) - 1 = kn \\; (k \\ge 1)',
              reason: 'Because $n$ is an odd base-$2$ pseudoprime, $n$ divides $2(2^{n-1} - 1) = (2^n - 1) - 1$.',
            },
            {
              math: '2^n \\equiv 1 \\pmod{2^n - 1} \\implies 2^{(2^n - 1) - 1} = (2^n)^k \\equiv 1^k = 1 \\pmod{2^n - 1}',
              reason: 'Hence $2^n - 1 > n$ is again an odd base-$2$ pseudoprime, producing an infinite chain from $341$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Verify directly that $561 = 3 \\cdot 11 \\cdot 17$ is a Carmichael number',
          whyMove: 'Factor $561 = 3 \\cdot 11 \\cdot 17$ into three distinct primes so Fermat’s Little Theorem and CRT verify $a^{560} \\equiv 1 \\pmod{561}$ directly from first principles.',
          lines: [
            {
              math: '\\gcd(a, 561) = 1 \\implies 3 \\nmid a,\\; 11 \\nmid a,\\; 17 \\nmid a',
              reason: 'A base coprime to $561 = 3 \\cdot 11 \\cdot 17$ is coprime to each of its three prime divisors.',
            },
            {
              math: 'a^{560} = (a^2)^{280} \\equiv 1 \\pmod{3}, \\quad (a^{10})^{56} \\equiv 1 \\pmod{11}, \\quad (a^{16})^{35} \\equiv 1 \\pmod{17}',
              reason: 'Because $2, 10,$ and $16$ divide $560$, Thm 5.1(a) reduces $a^{560}$ to $1$ modulo each prime.',
            },
            {
              math: '\\text{Pairwise coprime } 3, 11, 17 \\xrightarrow{\\text{Thm 4.7}} a^{560} \\equiv 1 \\pmod{561}',
              reason: 'CRT combines the three congruences into $a^{560} \\equiv 1 \\pmod{561}$ for every coprime $a$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def52-base2',
        label: 'Check the Mersenne lift:',
        prompt: 'Why did the Mersenne construction $2^n - 1$ require $n$ to be odd, and does $2^{341} - 1$ need to be a Carmichael number?',
        answer: 'Oddness of $n$ guarantees $\\gcd(2, n) = 1$, so $2^{n-1} \\equiv 1 \\pmod{n}$ is equivalent to $n \\mid (2^n - 2)$. The lift $2^{341} - 1$ is only proved to be a base-$2$ pseudoprime, not a Carmichael number.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Definition 5.2 restrict a Carmichael number to bases with $\\gcd(a, n) = 1$ instead of requiring $a^{n-1} \\equiv 1 \\pmod{n}$ for every $1 \\le a \\le n - 1$?',
      answer: 'If $n$ is composite with prime divisor $p \\mid n$, then setting $a = p$ gives $p^{n-1} \\equiv 0 \\not\\equiv 1 \\pmod{p}$, hence $p^{n-1} \\not\\equiv 1 \\pmod{n}$. Thus no composite integer can ever satisfy $a^{n-1} \\equiv 1 \\pmod{n}$ for non-coprime bases.',
    },
  },

  '5/thm-5.20': {
    intuition: {
      kind: 'key-tip',
      text: 'Jumping straight to $a^{n-1} \\bmod n$ misses what happens right before the power hits $1$. Factoring $n - 1 = 2^h m$ and watching the squaring chain $a^m, a^{2m}, \\dots, a^{n-1} \\pmod{n}$ exposes composites whenever a residue other than $\\pm 1$ squares to $1$, splitting even Carmichael numbers.',
    },
    statementFlow: {
      label: 'Strong Fermat Test:',
      subtitle: 'for odd $n > 1$ with $n - 1 = 2^h m$ ($h \\ge 1$, $m$ odd) and $1 \\le a \\le n - 1$ ($\\gcd(a, n) = 1$ for a strong pseudoprime; $n \\nmid a$ for prime $n$)',
      rows: [
        {
          badge: 'Prime $n$',
          title: 'Necessary Chain Rule',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a^m \\equiv 1 \\pmod{n}', tone: 'green' },
            { type: 'connector', text: 'or' },
            { type: 'pill', math: '\\exists\\, 0 \\le j \\le h - 1:\\; a^{2^j m} \\equiv -1 \\pmod{n}', tone: 'green' },
          ],
        },
        {
          badge: 'Failure',
          title: 'Miller-Rabin Witness',
          parts: [
            { type: 'pill', math: '\\text{chain fails both clauses}', tone: 'red' },
            { type: 'connector', text: 'certifies', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ is composite}', tone: 'gold' },
          ],
        },
        {
          badge: 'Rabin',
          title: 'No Strong Carmichaels',
          parts: [
            { type: 'pill', math: 'n \\text{ odd composite}', tone: 'blue' },
            { type: 'connector', text: 'has', tone: 'accent' },
            { type: 'pill', math: '\\ge \\frac{3}{4}(n - 1) \\text{ strong witnesses in } [1, n - 1]', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Splitting Carmichael number $n = 1729 = 7 \\cdot 13 \\cdot 19$ with base $a = 2$ ($1728 = 2^6 \\cdot 27$)',
      caption: 'Even though $1729$ passes $a^{1728} \\equiv 1 \\pmod{1729}$ for every coprime base, the squaring chain reaches $1$ from $1065 \\not\\equiv \\pm 1$.',
      arrowLabel: 'sq mod $1729$',
      nodes: [
        { math: '2^{27} \\equiv 645', sublabel: '$j = 0$: not $\\pm 1$', tone: 'blue' },
        { math: '2^{54} \\equiv 1065', sublabel: '$j = 1$: nontrivial $\\sqrt{1}$', tone: 'red' },
        { math: '2^{108} \\equiv 1', sublabel: '$j = 2$: jumped past $-1$', tone: 'gold' },
        { math: '\\gcd(1065 - 1, 1729) = 133', sublabel: 'splits $1729 = 133 \\cdot 13$', tone: 'green' },
      ],
      footer: 'Because $1065^2 \\equiv 1 \\pmod{1729}$ with $1065 \\not\\equiv \\pm 1$, we get $1729 \\mid (1065 - 1)(1065 + 1)$ and $\\gcd(1064, 1729) = 133 = 7 \\cdot 19$ factors $1729$ nontrivially.',
    },
    example: {
      heading: 'Catch Carmichael number $1105$ with Miller-Rabin at base $a = 2$:',
      setupMath: 'n = 1105 = 5 \\cdot 13 \\cdot 17, \\qquad n - 1 = 1104 = 2^4 \\cdot 69 \\; (h = 4,\\; m = 69)',
      branches: [
        {
          pillMath: '2^{69} \\equiv 967 \\to 2^{138} \\equiv 259 \\to 2^{276} \\equiv 781 \\to 2^{552} \\equiv 1 \\pmod{1105}',
          pillTone: 'red',
          label: 'chain reaches $1$ directly from $781 \\not\\equiv \\pm 1 \\pmod{1105}$',
        },
        {
          pillMath: '\\gcd(781 - 1, 1105) = \\gcd(780, 1105) = 65, \\qquad \\gcd(782, 1105) = 17',
          pillTone: 'gold',
          label: 'nontrivial square root $781$ separates $1105 = 65 \\cdot 17$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: 'a = 2 \\text{ proves } 1105 \\text{ composite}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For the base-$2$ Fermat pseudoprime $n = 341$ ($340 = 2^2 \\cdot 85$), the Miller-Rabin chain at $a = 2$ gives $2^{85} \\equiv 32 \\pmod{341}$ and $32^2 = 1024 \\equiv 1 \\pmod{341}$. What nontrivial prime factor of $341$ equals $\\gcd(32 - 1, 341)$?',
        inputPrefix: '$p =$',
        acceptedAnswers: ['31'],
        correctFeedback: 'Correct: $\\gcd(31, 341) = 31$ (since $341 = 11 \\cdot 31$). Even though $341$ passes Fermat’s test at base $2$, Miller-Rabin catches and factors $341$ at base $2$.',
        wrongFeedback: 'Compute $\\gcd(31, 341)$ by dividing $341$ by $31$.',
        revealAnswer: 'Answer: $31$. Since $32 \\not\\equiv \\pm 1 \\pmod{341}$ yet $32^2 \\equiv 1 \\pmod{341}$, we obtain $\\gcd(32 - 1, 341) = \\gcd(31, 341) = 31$, splitting $341 = 11 \\cdot 31$.',
      },
    },
    proof: {
      eyebrow: 'Fermat’s Little Theorem (Thm 5.1) + Zero-Product Law (Lem 4.15)',
      title: 'Proof of the Strong Fermat Condition & Factor Extraction',
      tone: 'red',
      steps: [
        {
          heading: '1. Form the repeated-squaring chain from $n - 1 = 2^h m$',
          whyMove: 'Factor out all powers of $2$ from $n - 1$ so squaring $h$ times walks step-by-step from $a^m$ up to $a^{n-1}$.',
          lines: [
            {
              math: 'n - 1 = 2^h m \\quad (h \\ge 1,\\; m \\text{ odd}), \\qquad a^m,\\; a^{2m},\\; \\dots,\\; a^{2^h m} = a^{n-1} \\pmod{n}',
              reason: 'Because $n > 1$ is odd, $n - 1$ is even and factors uniquely as $2^h m$ with $h \\ge 1$ and $m$ odd.',
            },
            {
              math: '\\bigl(a^{2^j m}\\bigr)^2 = a^{2^{j+1} m} \\quad (0 \\le j \\le h - 1), \\qquad a^{2^h m} = a^{n-1}',
              reason: 'Each entry in the chain is the square of its predecessor, ending at the Fermat residue $a^{n-1}$.',
            },
          ],
        },
        {
          heading: '2. Prove the strong Fermat necessary condition when $n$ is prime',
          whyMove: 'If the chain does not begin at $1$, locate the last non-$1$ term before $a^{n-1} \\equiv 1$; modulo prime $n$, that square root of $1$ must be $-1$.',
          lines: [
            {
              math: 'n \\text{ prime},\\; n \\nmid a \\xrightarrow{\\text{Thm 5.1(a)}} a^{2^h m} = a^{n-1} \\equiv 1 \\pmod{n}',
              reason: 'Fermat’s Little Theorem guarantees the chain terminates at $1 \\pmod{n}$.',
            },
            {
              math: 'a^m \\not\\equiv 1 \\pmod{n} \\implies \\text{take the largest } 0 \\le j \\le h - 1 \\text{ with } a^{2^j m} \\not\\equiv 1 \\pmod{n}',
              reason: 'The condition holds at $j = 0$ and fails at $h$, so maximality of $j$ gives $a^{2^{j+1} m} \\equiv 1 \\pmod{n}$.',
            },
            {
              math: '\\bigl(a^{2^j m}\\bigr)^2 \\equiv 1 \\pmod{n} \\implies n \\mid \\bigl(a^{2^j m} - 1\\bigr)\\bigl(a^{2^j m} + 1\\bigr) \\xrightarrow{\\text{Lem 4.15}} a^{2^j m} \\equiv -1 \\pmod{n}',
              reason: 'Since $n$ is prime and $n \\nmid (a^{2^j m} - 1)$, Lemma 4.15 forces $n$ to divide $a^{2^j m} + 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Show how any nontrivial square root of $1$ splits composite $n$',
          whyMove: 'Whenever a chain produces $x^2 \\equiv 1 \\pmod{n}$ with $x \\not\\equiv \\pm 1 \\pmod{n}$, turn $n \\mid (x - 1)(x + 1)$ into a nontrivial divisor via Euclid’s Lemma.',
          lines: [
            {
              math: 'x^2 \\equiv 1 \\pmod{n},\\; x \\not\\equiv \\pm 1 \\pmod{n} \\implies n \\mid (x - 1)(x + 1),\\; n \\nmid (x - 1),\\; n \\nmid (x + 1)',
              reason: 'The modulus $n$ divides the product of two integers without dividing either factor individually.',
            },
            {
              math: '1 < \\gcd(x - 1, n) < n',
              reason: 'If $\\gcd(x - 1, n) = 1$, then Thm 1.8(d) would force $n \\mid (x + 1)$, contradiction; $\\gcd = n$ contradicts $n \\nmid (x - 1)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm520-index',
        label: 'Check the upper bound on $j$:',
        prompt: 'Why does the strong Fermat condition require $a^{2^j m} \\equiv -1 \\pmod{n}$ for some $0 \\le j \\le h - 1$, excluding $j = h$?',
        answer: 'At $j = h$, we have $2^h m = n - 1$, so $a^{2^h m} = a^{n-1} \\equiv -1 \\pmod{n}$ already contradicts Fermat’s Little Theorem $a^{n-1} \\equiv 1 \\pmod{n}$ for every odd prime $n$. The $-1$ must appear strictly before the final exponent $n - 1$ so its square reaches $+1$ by step $h$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: $2047 = 23 \\cdot 89$ satisfies $2^{1023} \\equiv 1 \\pmod{2047}$ ($2046 = 2^1 \\cdot 1023$). Does passing base $2$ mean Miller-Rabin cannot detect $2047$?',
      answer: 'No. Base $2$ happens to be a strong liar for $2047$ because $2^{11} = 2048 \\equiv 1 \\pmod{2047}$ and $11 \\mid 1023$. Testing base $3$ gives $3^{1023} \\equiv 1565 \\not\\equiv \\pm 1 \\pmod{2047}$, immediately exposing compositeness; Rabin’s theorem guarantees at least $3/4$ of all bases in $\\{1, \\dots, 2046\\}$ are witnesses.',
    },
  },

  '5/thm-5.5': {
    intuition: {
      kind: 'basic',
      text: 'Raising a root of $x^2 \\equiv -1 \\pmod{p}$ to the $(p - 1)/2$-th power uses Fermat’s Little Theorem to force $(-1)^{(p-1)/2} \\equiv 1 \\pmod{p}$, blocking all $p \\equiv 3 \\pmod{4}$. Conversely, when $p \\equiv 1 \\pmod{4}$, folding Wilson’s factorial $(p - 1)!$ in half by pairing each factor below the midpoint with its negated reflection hands us the explicit root $x = ((p - 1)/2)!$.',
    },
    statementFlow: {
      label: 'Quadratic Character of $-1$:',
      subtitle: 'for an odd prime $p$',
      rows: [
        {
          badge: 'Criterion',
          title: 'Exact Equivalence',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\exists\\, x:\\; x^2 \\equiv -1 \\pmod{p}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'p \\equiv 1 \\pmod{4}', tone: 'green' },
          ],
        },
        {
          badge: 'Explicit',
          title: 'Two Roots When $p \\equiv 1 \\pmod{4}$',
          parts: [
            { type: 'pill', math: 'x \\equiv \\pm \\left(\\frac{p - 1}{2}\\right)! \\pmod{p}', tone: 'gold' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Half-factorial $H_p = ((p - 1)/2)! \\bmod p$ and its square across odd primes',
      caption: 'Watch the sign flip: $H_p^2 \\equiv -1 \\pmod{p}$ for $p \\equiv 1 \\pmod{4}$, whereas $H_p^2 \\equiv +1 \\pmod{p}$ for $p \\equiv 3 \\pmod{4}$.',
      headers: ['Odd prime $p$', '$p \\bmod 4$', '$(-1)^{(p-1)/2}$', '$H_p = ((p - 1)/2)! \\bmod p$', '$H_p^2 \\bmod p$'],
      rows: [
        { cells: ['$5$', '$1$', '$+1$', '$2! = 2$', '$4 \\equiv -1$ (root of $-1$)'], highlight: true },
        { cells: ['$7$', '$3$', '$-1$', '$3! = 6 \\equiv -1$', '$1$ (no root of $-1$)'] },
        { cells: ['$11$', '$3$', '$-1$', '$5! = 120 \\equiv 10 \\equiv -1$', '$1$ (no root of $-1$)'] },
        { cells: ['$17$', '$1$', '$+1$', '$8! = 40320 \\equiv 13 \\equiv -4$', '$16 \\equiv -1$ (root of $-1$)'], highlight: true },
        { cells: ['$19$', '$3$', '$-1$', '$9! \\equiv 18 \\equiv -1$', '$1$ (no root of $-1$)'] },
      ],
      footer: 'Folding $(p - 1)!$ always satisfies $(-1)^{(p-1)/2} H_p^2 \\equiv -1 \\pmod{p}$, so $H_p^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}$ switches sign cleanly with $p \\bmod 4$.',
    },
    example: {
      heading: 'Construct both square roots of $-1$ modulo $p = 17$:',
      setupMath: 'p = 17 \\equiv 1 \\pmod{4}, \\qquad \\frac{p - 1}{2} = 8',
      branches: [
        {
          pillMath: '8! = 40320 = 2371(17) + 13 \\equiv 13 \\equiv -4 \\pmod{17}',
          pillTone: 'blue',
          label: 'compute the half-factorial $8!$ modulo $17$',
        },
        {
          pillMath: '13^2 = 169 = 10(17) - 1 \\equiv -1, \\qquad 4^2 = 16 \\equiv -1 \\pmod{17}',
          pillTone: 'gold',
          label: 'both $4$ and $13 = 17 - 4$ square to $-1$ modulo $17$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'x \\equiv \\pm 4 \\pmod{17} \\quad (4 \\text{ and } 13)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Since $29 \\equiv 1 \\pmod{4}$, the congruence $x^2 \\equiv -1 \\pmod{29}$ has two solutions in $\\{1, \\dots, 28\\}$ summing to $29$. Find the smaller positive solution $x < 15$ (check squares near multiples of $29$, such as $5 \\cdot 29 - 1$):',
        inputPrefix: '$x =$',
        acceptedAnswers: ['12'],
        correctFeedback: 'Correct: $12^2 = 144 = 5(29) - 1 \\equiv -1 \\pmod{29}$ (and indeed $14! \\equiv 12 \\pmod{29}$); the other root is $29 - 12 = 17$.',
        wrongFeedback: 'Look at $5 \\cdot 29 - 1 = 144$ and take its integer square root.',
        revealAnswer: 'Answer: $12$. Since $12^2 = 144 = 5(29) - 1 \\equiv -1 \\pmod{29}$, the two roots modulo $29$ are $12$ and $17$.',
      },
    },
    proof: {
      eyebrow: 'Fermat’s Little Theorem (Thm 5.1) + Wilson’s Theorem (Thm 5.4)',
      title: 'Proof of the Solubility Criterion for $x^2 \\equiv -1 \\pmod{p}$',
      tone: 'green',
      steps: [
        {
          heading: '1. Necessity ($\\Rightarrow$): apply Fermat’s Little Theorem to $x_0^2 \\equiv -1 \\pmod{p}$',
          whyMove: 'Raise $x_0^2 \\equiv -1$ to the $(p - 1)/2$-th power so the left side collapses to $1$ via Thm 5.1(a), forcing the sign $(-1)^{(p-1)/2}$ to be $+1$.',
          lines: [
            {
              math: 'x_0^2 \\equiv -1 \\not\\equiv 0 \\pmod{p} \\implies p \\nmid x_0',
              reason: 'An odd prime $p$ cannot divide $-1$, so any solution $x_0$ is coprime to $p$.',
            },
            {
              math: '1 \\equiv x_0^{p-1} = (x_0^2)^{(p-1)/2} \\equiv (-1)^{(p-1)/2} \\pmod{p}',
              reason: 'Thm 5.1(a) gives $x_0^{p-1} \\equiv 1 \\pmod{p}$, and substituting $x_0^2 \\equiv -1$ evaluates the power.',
            },
            {
              math: 'p \\ge 3 \\implies 1 \\not\\equiv -1 \\pmod{p} \\implies 2 \\mid \\frac{p - 1}{2} \\implies p \\equiv 1 \\pmod{4}',
              reason: 'Since $p \\nmid 2$, $(-1)^{(p-1)/2}$ must equal $+1$, making $(p - 1)/2$ even.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Sufficiency ($\\Leftarrow$): fold $(p - 1)!$ at the midpoint and invoke Wilson’s Theorem',
          whyMove: 'Pair each lower factor $k$ with its reflection $p - k \\equiv -k \\pmod{p}$ so $(p - 1)!$ becomes a signed square.',
          lines: [
            {
              math: '(p - 1)! = \\prod_{k=1}^{(p-1)/2} k(p - k) \\equiv \\prod_{k=1}^{(p-1)/2} k(-k) = (-1)^{(p-1)/2} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}',
              reason: 'Replacing each upper factor $p - k$ by $-k$ extracts $(p - 1)/2$ minus signs and squares $((p - 1)/2)!$.',
            },
            {
              math: 'p \\equiv 1 \\pmod{4} \\implies (-1)^{(p-1)/2} = +1 \\xrightarrow{\\text{Thm 5.4}} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv (p - 1)! \\equiv -1 \\pmod{p}',
              reason: 'Because $(p - 1)/2$ is even, the sign is $+1$ and Wilson’s Theorem supplies $-1$ on the right.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Confirm that $\\pm x_0$ are the only two incongruent solutions modulo $p$',
          lines: [
            {
              math: 'x^2 \\equiv x_0^2 \\pmod{p} \\iff p \\mid (x - x_0)(x + x_0) \\xrightarrow{\\text{Lem 2.6}} x \\equiv \\pm x_0 \\pmod{p}',
              reason: 'Primality of $p$ prevents any third root modulo $p$.',
            },
            {
              math: 'x_0 \\equiv -x_0 \\pmod{p} \\iff p \\mid 2x_0 \\quad (\\text{false since } p \\ge 3 \\text{ and } p \\nmid x_0)',
              reason: 'Hence $x_0$ and $-x_0$ lie in distinct residue classes modulo $p$, giving two solutions.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm55-3mod4',
        label: 'What does the half-factorial give for $p \\equiv 3 \\pmod{4}$?',
        prompt: 'If $p \\equiv 3 \\pmod{4}$, what congruence does $x_0 = ((p - 1)/2)!$ satisfy modulo $p$?',
        answer: 'Step 2 still gives $(-1)^{(p-1)/2} x_0^2 \\equiv -1 \\pmod{p}$, and now $(p - 1)/2$ is odd, so $-x_0^2 \\equiv -1 \\pmod{p}$, giving $x_0^2 \\equiv +1 \\pmod{p}$. Thus $((p - 1)/2)! \\equiv \\pm 1 \\pmod{p}$ whenever $p \\equiv 3 \\pmod{4}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Theorem 5.5 explicitly require $p$ to be an odd prime, and what breaks at $p = 2$?',
      answer: 'At $p = 2$, $x = 1$ solves $1^2 = 1 \\equiv -1 \\pmod{2}$ even though $2 \\not\\equiv 1 \\pmod{4}$. Step 1 relied on $1 \\not\\equiv -1 \\pmod{p}$ (which fails at $p = 2$), and Step 3 relied on $x_0 \\not\\equiv -x_0 \\pmod{p}$ (at $p = 2$ there is just one root, $x \\equiv 1$).',
    },
  },

  '5/thm-5.18': {
    intuition: {
      kind: 'basic',
      text: 'Euclid’s linear product (four times the product of known primes, plus $1$) can fail to produce a prime $p \\equiv 1 \\pmod{4}$ because two primes congruent to $3 \\pmod{4}$ multiply to $1 \\pmod{4}$. Squaring twice that product and adding $1$ instead forces $-1$ to be a square modulo every prime factor $p$ of the resulting odd integer, so Theorem 5.5 locks every single prime divisor into $p \\equiv 1 \\pmod{4}$.',
    },
    statementFlow: {
      label: 'Quadratic Euclid Construction:',
      subtitle: 'infinitely many primes $p \\equiv 1 \\pmod{4}$ via Theorem 5.5',
      rows: [
        {
          badge: 'Claim',
          title: 'Infinitude in $1 \\pmod{4}$',
          parts: [
            { type: 'pill', math: '\\#\\{p \\text{ prime} : p \\equiv 1 \\pmod{4}\\} = \\infty', tone: 'blue' },
          ],
        },
        {
          badge: 'Filter',
          title: 'Quadratic Prime-Divisor Trap',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\text{ odd prime divides } (\\text{even})^2 + 1', tone: 'violet' },
            { type: 'connector', text: 'via Thm 5.5', tone: 'accent' },
            { type: 'pill', math: 'p \\equiv 1 \\pmod{4}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Why linear $4P + 1$ fails while quadratic $(2P)^2 + 1$ forces $4k + 1$ prime factors',
      caption: 'Notice $P = 17$: $M = 1157$ is composite, yet both of its prime factors ($13$ and $89$) are forced to be $1 \\pmod{4}$.',
      headers: ['Seed list $S$', 'Linear $4P + 1$', 'Quadratic $M = (2P)^2 + 1$', 'New $4k + 1$ prime(s) dividing $M$'],
      rows: [
        { cells: ['$\\{5\\}$ ($P = 5$)', '$21 = 3 \\cdot 7$ (all $3 \\bmod 4$)', '$10^2 + 1 = 101$', '$101$ ($101 = 4 \\cdot 25 + 1$)'] },
        { cells: ['$\\{17\\}$ ($P = 17$)', '$69 = 3 \\cdot 23$ (all $3 \\bmod 4$)', '$34^2 + 1 = 1157 = 13 \\cdot 89$', '$13$ and $89$ (both $1 \\bmod 4$)'], highlight: true },
        { cells: ['$\\{5, 17\\}$ ($P = 85$)', '$341 = 11 \\cdot 31$ (all $3 \\bmod 4$)', '$170^2 + 1 = 28901$ (prime)', '$28901$ ($28901 = 4 \\cdot 7225 + 1$)'] },
        { cells: ['$\\{5, 29\\}$ ($P = 145$)', '$581 = 7 \\cdot 83$ (all $3 \\bmod 4$)', '$290^2 + 1 = 84101 = 37 \\cdot 2273$', '$37$ and $2273$ (both $1 \\bmod 4$)'] },
      ],
      footer: 'The proof never needs $M = (2P)^2 + 1$ itself to be prime: even when $M$ factors, every prime divisor $q \\mid M$ is an odd prime outside $S$ satisfying $q \\equiv 1 \\pmod{4}$.',
    },
    example: {
      heading: 'Watch a composite $M = (2P)^2 + 1$ still produce new $4k + 1$ primes:',
      setupMath: 'S = \\{17\\}, \\qquad P = 17, \\qquad M = (2 \\cdot 17)^2 + 1 = 34^2 + 1 = 1157',
      branches: [
        {
          pillMath: '1157 = 13 \\cdot 89, \\qquad \\gcd(1157, 17) = 1',
          pillTone: 'blue',
          label: '$M$ is composite and coprime to the seed prime $17$',
        },
        {
          pillMath: '34^2 \\equiv -1 \\pmod{13} \\;\\land\\; 34^2 \\equiv -1 \\pmod{89}',
          pillTone: 'gold',
          label: 'Thm 5.5 forces both $13 = 4(3) + 1$ and $89 = 4(22) + 1$ into $1 \\pmod{4}$',
        },
      ],
      conclusion: {
        connector: 'deliver',
        pillMath: '\\text{new primes } 13, 89 \\equiv 1 \\pmod{4}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For the odd number $M = (2 \\cdot 9)^2 + 1 = 325$, its prime divisors must all satisfy $q \\equiv 1 \\pmod{4}$. One prime divisor is $5$; what is the other prime divisor of $325$?',
        inputPrefix: '$q =$',
        acceptedAnswers: ['13'],
        correctFeedback: 'Correct: $325 = 5^2 \\cdot 13$, and indeed $18^2 = 324 \\equiv -1 \\pmod{13}$ forces $13 \\equiv 1 \\pmod{4}$.',
        wrongFeedback: 'Factor $325 = 25 \\cdot ?$ to find the remaining prime factor.',
        revealAnswer: 'Answer: $13$. Factoring $325 = 5^2 \\cdot 13$ gives prime divisors $5$ and $13$, both congruent to $1 \\pmod{4}$.',
      },
    },
    proof: {
      eyebrow: 'Proof by Contradiction + Theorem 5.5',
      title: 'Infinitude of Primes Congruent to $1 \\pmod{4}$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Assume finitely many $1 \\pmod{4}$ primes and form $(2P)^2 + 1$',
          whyMove: 'Include the factor $2$ inside $(2P)^2 + 1$ so it is guaranteed odd, preventing $q = 2$ from appearing as a prime divisor.',
          lines: [
            {
              math: '\\text{Suppose } p_1, \\dots, p_r \\; (r \\ge 1) \\text{ exhaust all primes } \\equiv 1 \\pmod{4}; \\qquad P := p_1 \\cdots p_r',
              reason: 'The list is nonempty because $5 \\equiv 1 \\pmod{4}$ is prime.',
            },
            {
              math: '(2P)^2 + 1 = 4P^2 + 1 > 1, \\qquad (2P)^2 + 1 \\equiv 1 \\pmod{2}',
              reason: 'Since $2P$ is even, $(2P)^2 + 1$ is odd and exceeds $1$, so it has at least one prime divisor $q$ (Thm 2.7).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Force every prime divisor $q \\mid ((2P)^2 + 1)$ into $q \\equiv 1 \\pmod{4}$',
          whyMove: 'Turn $q \\mid ((2P)^2 + 1)$ straight into a square congruent to $-1 \\pmod{q}$ so Theorem 5.5 classifies $q \\bmod 4$.',
          lines: [
            {
              math: 'q \\mid \\bigl((2P)^2 + 1\\bigr) \\;\\land\\; 2 \\nmid \\bigl((2P)^2 + 1\\bigr) \\implies q \\text{ is an odd prime}',
              reason: 'An odd integer cannot have $2$ as a prime factor.',
            },
            {
              math: 'q \\mid \\bigl((2P)^2 + 1\\bigr) \\implies (2P)^2 \\equiv -1 \\pmod{q} \\xrightarrow{\\text{Thm 5.5}} q \\equiv 1 \\pmod{4}',
              reason: 'By Theorem 5.5, an odd prime $q$ modulo which $-1$ is a square must satisfy $q \\equiv 1 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Show $q$ is absent from $\\{p_1, \\dots, p_r\\}$ to reach contradiction',
          lines: [
            {
              math: 'q \\in \\{p_1, \\dots, p_r\\} \\implies q \\mid 2P \\;\\land\\; q \\mid \\bigl((2P)^2 + 1\\bigr) \\implies q \\mid 1',
              reason: 'Linearity (Thm 1.5(g)) gives $q \\mid ((2P)^2 + 1) - (2P)^2 = 1$, impossible for any prime $q \\ge 5$ (Thm 1.5(b)), so $q \\notin \\{p_1, \\dots, p_r\\}$.',
            },
            {
              math: 'q \\equiv 1 \\pmod{4} \\;\\land\\; q \\notin \\{p_1, \\dots, p_r\\} \\implies \\text{contradiction}',
              reason: 'Therefore infinitely many primes are congruent to $1 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm518-factor2',
        label: 'Why the factor $2$ inside $(2P)^2 + 1$?',
        prompt: 'What could go wrong if we defined $M = P^2 + 1$ instead of $M = (2P)^2 + 1$?',
        answer: 'Since every $p_i \\equiv 1 \\pmod{4}$ is odd, $P$ is odd, so $P^2 + 1 \\equiv 2 \\pmod{4}$ is always even. Choosing the prime divisor $q = 2$ of $P^2 + 1$ would fail Theorem 5.5 because $2$ is not an odd prime (we would have to divide out $2$ first and show $(P^2 + 1)/2 > 1$ has an odd prime factor). Putting $2$ inside $(2P)^2 + 1$ rules out $q = 2$ cleanly from the start.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did $4P - 1$ suffice to prove infinitely many $4k + 3$ primes (without squares), whereas $4P + 1$ failed for $4k + 1$ primes?',
      answer: 'The set of integers congruent to $1 \\pmod{4}$ is closed under multiplication, so a product of $1 \\pmod{4}$ primes can never equal $3 \\pmod{4}$ (forcing $4P - 1$ to contain a $4k + 3$ prime). By contrast, $3 \\cdot 3 \\equiv 1 \\pmod{4}$, so $4P + 1$ can be built entirely out of $4k + 3$ primes (as in $4(5) + 1 = 3 \\cdot 7$).',
    },
  },

  '5/def-5.6': {
    intuition: {
      kind: 'basic',
      text: 'Euler’s totient $\\varphi(n)$ counts how many classes in $\\{1, 2, \\dots, n\\}$ are coprime to $n$, which are precisely the invertible classes forming the unit group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$. Picking one representative from each invertible class produces a reduced residue system (RRS) modulo $n$.',
    },
    statementFlow: {
      label: 'Totient & RRS:',
      subtitle: 'for a positive integer $n \\ge 1$',
      rows: [
        {
          badge: 'Totient',
          title: 'Count of Units',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\varphi(n) := \\#\\{1 \\le k \\le n : \\gcd(k, n) = 1\\}', tone: 'blue' },
            { type: 'connector', text: '=' },
            { type: 'pill', math: '\\bigl|(\\mathbb{Z}/n\\mathbb{Z})^\\times\\bigr|', tone: 'green' },
          ],
        },
        {
          badge: 'RRS',
          title: 'Reduced Residue System',
          parts: [
            { type: 'pill', math: 'R = \\{r_1, \\dots, r_{\\varphi(n)}\\}', tone: 'gold' },
            { type: 'connector', text: 'with' },
            { type: 'pill', math: '\\gcd(r_i, n) = 1 \\text{ and pairwise incongruent mod } n', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Comparing canonical RRS and $\\varphi(n)$ across five moduli',
      caption: 'Notice the base case $\\varphi(1) = 1$, and how composite moduli drop every integer sharing a prime factor with $n$.',
      headers: ['Modulus $n$', 'Canonical RRS in $\\{1, \\dots, n\\}$', '$\\varphi(n)$', 'Excluded non-units in $\\{1, \\dots, n\\}$'],
      rows: [
        { cells: ['$1$', '$\\{1\\}$ (since $\\gcd(1, 1) = 1$)', '$1$', 'none'] },
        { cells: ['$6$', '$\\{1, 5\\}$', '$2$', '$\\{2, 3, 4, 6\\}$ (multiples of $2$ or $3$)'] },
        { cells: ['$9$', '$\\{1, 2, 4, 5, 7, 8\\}$', '$6$', '$\\{3, 6, 9\\}$ (multiples of $3$)'] },
        { cells: ['$10$', '$\\{1, 3, 7, 9\\}$', '$4$', '$\\{2, 4, 5, 6, 8, 10\\}$ (multiples of $2$ or $5$)'] },
        { cells: ['$15$', '$\\{1, 2, 4, 7, 8, 11, 13, 14\\}$', '$8$', '$\\{3, 5, 6, 9, 10, 12, 15\\}$ (multiples of $3$ or $5$)'], highlight: true },
      ],
      footer: 'Every element of an RRS has a unique modular inverse modulo $n$ (Thm 4.5), so the canonical RRS is closed under multiplication modulo $n$.',
    },
    example: {
      heading: 'Test scaling invariance of an RRS modulo $n = 15$:',
      setupMath: 'R = \\{1, 2, 4, 7, 8, 11, 13, 14\\} \\text{ modulo } 15 \\qquad (\\varphi(15) = 8)',
      branches: [
        {
          pillMath: 'a = 4 \\; (\\gcd(4, 15) = 1): \\quad 4R \\equiv \\{4, 8, 1, 13, 2, 14, 7, 11\\} = R',
          pillTone: 'green',
          label: 'coprime multiplier $4$ permutes all $8$ units without collision',
        },
        {
          pillMath: 'a = 3 \\; (\\gcd(3, 15) = 3): \\quad 3R \\equiv \\{3, 6, 12, 6, 9, 3, 9, 12\\}',
          pillTone: 'red',
          label: 'non-coprime multiplier $3$ collapses $R$ onto $4$ non-units',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'aR \\text{ is an RRS mod } 15 \\iff \\gcd(a, 15) = 1',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Count the integers $k \\in \\{1, 2, \\dots, 18\\}$ satisfying $\\gcd(k, 18) = 1$ to find $\\varphi(18)$:',
        inputPrefix: '$\\varphi(18) =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: the integers in $\\{1, \\dots, 18\\}$ divisible by neither $2$ nor $3$ are $\\{1, 5, 7, 11, 13, 17\\}$, giving $\\varphi(18) = 6$.',
        wrongFeedback: 'List the odd numbers from $1$ to $17$ and cross out the multiples of $3$ ($3, 9, 15$).',
        revealAnswer: 'Answer: $6$. Among the $9$ odd integers in $\\{1, \\dots, 18\\}$, three ($3, 9, 15$) are divisible by $3$, leaving $6$ units: $\\{1, 5, 7, 11, 13, 17\\}$.',
      },
    },
    proof: {
      eyebrow: 'Linear Congruences (Thm 4.5) + Equal Sets Lemma (Lem 4.9)',
      title: 'Invertibility & Coprime Scaling Invariance of Reduced Residue Systems',
      tone: 'blue',
      steps: [
        {
          heading: '1. Identify the classes counted by $\\varphi(n)$ with invertible units in $\\mathbb{Z}/n\\mathbb{Z}$',
          whyMove: 'Use Theorem 4.5 to show that $\\gcd(r, n) = 1$ depends only on the residue class of $r \\bmod n$ and matches multiplicative invertibility.',
          lines: [
            {
              math: 'r_1 \\equiv r_2 \\pmod{n} \\implies r_1 = r_2 + kn \\implies \\gcd(r_1, n) = \\gcd(r_2, n)',
              reason: 'Adding a multiple of $n$ preserves the GCD with $n$ (Lem 1.9), so coprimality is a class property.',
            },
            {
              math: '\\gcd(r, n) = 1 \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, r\' \\bmod n:\\; r r\' \\equiv 1 \\pmod{n}',
              reason: 'A residue class is invertible modulo $n$ iff it is coprime to $n$, so $|(\\mathbb{Z}/n\\mathbb{Z})^\\times| = \\varphi(n)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Verify base values $\\varphi(1) = 1$ and $\\varphi(p) = p - 1$ for prime $p$',
          lines: [
            {
              math: 'n = 1:\\; \\{1 \\le k \\le 1 : \\gcd(k, 1) = 1\\} = \\{1\\} \\implies \\varphi(1) = 1',
              reason: 'Since $\\gcd(1, 1) = 1$, the single integer $k = 1$ qualifies.',
            },
            {
              math: 'n = p \\text{ prime}:\\; \\gcd(k, p) = 1 \\; (1 \\le k \\le p - 1),\\; \\gcd(p, p) = p > 1 \\implies \\varphi(p) = p - 1',
              reason: 'Only $k = p$ fails coprimality with a prime $p$, leaving $p - 1$ units.',
            },
          ],
        },
        {
          heading: '3. Confirm that coprime scaling $aR$ permutes any RRS $R$',
          whyMove: 'Apply Lemma 4.9(2) directly to establish the scaling symmetry that drives modular exponent laws.',
          lines: [
            {
              math: '\\gcd(a, n) = 1 \\;\\land\\; \\gcd(r_i, n) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(ar_i, n) = 1',
              reason: 'Products of integers coprime to $n$ remain coprime to $n$.',
            },
            {
              math: 'ar_{i_1} \\equiv ar_{i_2} \\pmod{n} \\xrightarrow{\\text{Thm 4.3}} r_{i_1} \\equiv r_{i_2} \\pmod{n} \\implies i_1 = i_2',
              reason: 'Modular cancellation keeps all $\\varphi(n)$ scaled residues distinct modulo $n$, so $aR$ is an RRS (Lem 4.9(2)).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def56-neg',
        label: 'Non-canonical RRS:',
        prompt: 'Is the set $\\{-3, -1, 1, 3\\}$ a valid reduced residue system modulo $8$?',
        answer: 'Yes. Its size is $4 = \\varphi(8)$, every element is odd (hence coprime to $8$), and its residues modulo $8$ are $5, 7, 1, 3$, which are pairwise incongruent modulo $8$. An RRS need not consist of positive integers.',
      },
    ],
    thinkPrompt: {
      question: 'Think: if $R = \\{r_1, \\dots, r_{\\varphi(n)}\\}$ is an RRS modulo $n$, why does the set $\\{-r_1, \\dots, -r_{\\varphi(n)}\\}$ also form an RRS, and what does that say about the parity of $\\varphi(n)$ for $n \\ge 3$?',
      answer: 'Since $\\gcd(-1, n) = 1$, scaling $R$ by $-1$ permutes $R$. For $n \\ge 3$, no unit satisfies $r \\equiv -r \\pmod{n}$ (otherwise $n \\mid 2r$ with $\\gcd(r, n) = 1$ forces $n \\mid 2$, contradicting $n \\ge 3$). Hence the units split into disjoint pairs $\\{r, -r\\}$, proving $\\varphi(n)$ is even for all $n \\ge 3$.',
    },
  },

  '5/lem-5.7': {
    intuition: {
      kind: 'basic',
      text: 'A prime power $p^k$ has only one prime divisor, namely $p$. Therefore an integer between $1$ and $p^k$ fails to be coprime to $p^k$ precisely when it is a multiple of $p$, and counting the complement removes $p^{k-1}$ multiples from $p^k$.',
    },
    statementFlow: {
      label: 'Prime-Power Totient:',
      subtitle: 'for any prime $p$ and integer $k \\ge 1$',
      parts: [
        { type: 'pill', math: '\\varphi(p^k)', tone: 'blue' },
        { type: 'connector', text: '=' },
        { type: 'pill', math: 'p^k - p^{k-1}', tone: 'gold' },
        { type: 'connector', text: '=' },
        { type: 'pill', math: 'p^{k-1}(p - 1)', tone: 'green' },
        { type: 'connector', text: '=' },
        { type: 'pill', math: 'p^k\\left(1 - \\frac{1}{p}\\right)', tone: 'violet' },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Sifting multiples of $p = 5$ out of $\\{1, 2, \\dots, 25\\}$ ($p^k = 5^2$)',
      caption: 'Every fifth integer is divisible by $5$ (red) and shares a factor with $25$; all remaining $20$ integers (green) are coprime to $25$.',
      rows: [
        {
          label: 'Block $1$–$5$:',
          items: [
            { math: '1', tone: 'green', highlight: true },
            { math: '2', tone: 'green', highlight: true },
            { math: '3', tone: 'green', highlight: true },
            { math: '4', tone: 'green', highlight: true },
            { math: '5', tone: 'red' },
          ],
          note: '$4$ units, $1$ multiple of $5$',
        },
        {
          label: 'Block $6$–$10$:',
          items: [
            { math: '6', tone: 'green', highlight: true },
            { math: '7', tone: 'green', highlight: true },
            { math: '8', tone: 'green', highlight: true },
            { math: '9', tone: 'green', highlight: true },
            { math: '10', tone: 'red' },
          ],
          note: '$4$ units, $1$ multiple of $5$',
        },
        {
          label: 'Blocks $11$–$25$:',
          items: [
            { math: '3 \\text{ more blocks of } 4 \\text{ units}', tone: 'green', highlight: true },
            { math: '15,\\; 20,\\; 25', tone: 'red' },
          ],
          note: '$12$ more units, $3$ more multiples of $5$',
        },
      ],
      takeawayMath: '\\varphi(5^2) = 25 - 5 = 5(5 - 1) = 20',
      takeawayNote: 'Each block of $p$ consecutive integers contributes $p - 1$ units and $1$ multiple of $p$; across $p^{k-1}$ blocks that totals $p^{k-1}(p - 1)$ units.',
    },
    example: {
      heading: 'Evaluate two prime-power totients directly:',
      setupMath: 'n_1 = 16 = 2^4, \\qquad n_2 = 49 = 7^2',
      branches: [
        {
          pillMath: '\\varphi(2^4) = 2^4 - 2^3 = 16 - 8 = 8 = 2^3(2 - 1)',
          pillTone: 'blue',
          label: 'half of $\\{1, \\dots, 16\\}$ are even; the $8$ odd integers survive',
        },
        {
          pillMath: '\\varphi(7^2) = 7^2 - 7^1 = 49 - 7 = 42 = 7(7 - 1)',
          pillTone: 'gold',
          label: 'the $7$ excluded multiples are $7, 14, 21, 28, 35, 42, 49$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '\\varphi(16) = 8, \\qquad \\varphi(49) = 42',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $\\varphi(81)$ using $81 = 3^4$ and Lemma 5.7:',
        inputPrefix: '$\\varphi(81) =$',
        acceptedAnswers: ['54'],
        correctFeedback: 'Correct: $\\varphi(3^4) = 3^4 - 3^3 = 81 - 27 = 54 = 3^3(3 - 1)$.',
        wrongFeedback: 'Subtract the $3^3 = 27$ multiples of $3$ from $3^4 = 81$.',
        revealAnswer: 'Answer: $54$. Using $81 = 3^4$, Lemma 5.7 gives $\\varphi(3^4) = 3^4 - 3^3 = 81 - 27 = 54$.',
      },
    },
    proof: {
      eyebrow: 'Complement Counting + Unique Factorization (Thm 2.7)',
      title: 'Proof of the Prime-Power Totient Formula',
      tone: 'gold',
      steps: [
        {
          heading: '1. Characterize non-units inside $\\{1, 2, \\dots, p^k\\}$',
          whyMove: 'Because $p^k$ has only one prime divisor $p$, testing $\\gcd(m, p^k) > 1$ simplifies to testing divisibility by $p$.',
          lines: [
            {
              math: '\\text{Positive divisors of } p^k:\\quad \\{1, p, p^2, \\dots, p^k\\}',
              reason: 'By Unique Factorization (Thm 2.7), every divisor greater than $1$ of $p^k$ is divisible by $p$.',
            },
            {
              math: '1 \\le m \\le p^k:\\quad \\gcd(m, p^k) > 1 \\iff p \\mid m',
              reason: 'A common divisor greater than $1$ of $m$ and $p^k$ exists iff $p$ itself divides $m$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Count the excluded multiples of $p$ and subtract from $p^k$',
          whyMove: 'List every multiple $jp \\le p^k$ explicitly so the complement count is immediate.',
          lines: [
            {
              math: '\\{m \\in [1, p^k] : p \\mid m\\} = \\{1 \\cdot p,\\; 2 \\cdot p,\\; \\dots,\\; p^{k-1} \\cdot p\\}',
              reason: 'Writing $m = jp$ translates $1 \\le jp \\le p^k$ into $1 \\le j \\le p^{k-1}$, giving $p^{k-1}$ multiples.',
            },
            {
              math: '\\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1) = p^k\\left(1 - \\frac{1}{p}\\right)',
              reason: 'Subtracting the $p^{k-1}$ non-units from all $p^k$ integers yields all three equivalent forms.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem57-divp',
        label: 'Divisibility consequence:',
        prompt: 'Why does $p \\mid \\varphi(p^k)$ hold for $k \\ge 2$ but fail for $k = 1$?',
        answer: 'In $\\varphi(p^k) = p^{k-1}(p - 1)$, the exponent $k - 1$ is at least $1$ when $k \\ge 2$, supplying a factor of $p$. At $k = 1$, $p^{0} = 1$ and $\\gcd(p, p - 1) = 1$, so $p \\nmid \\varphi(p)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can we not plug $k = 0$ into $\\varphi(p^k) = p^{k-1}(p - 1)$ to compute $\\varphi(1)$?',
      answer: 'Plugging $k = 0$ produces $p^{-1}(p - 1) = 1 - 1/p$, which is not even an integer. In the proof, listing multiples $1 \\cdot p, \\dots, p^{k-1} \\cdot p$ requires $k \\ge 1$ so that $p^{k-1}$ is a positive integer; at $n = 1$, Definition 5.6 gives $\\varphi(1) = 1$ directly.',
    },
  },

  '5/thm-5.8': {
    intuition: {
      kind: 'key-tip',
      text: 'When $\\gcd(m, n) = 1$, the Chinese Remainder Theorem pairs every residue modulo $mn$ with its projections modulo $m$ and modulo $n$, and coprimality splits cleanly across the two coordinates. Thus the unit group modulo $mn$ is the Cartesian product of the unit groups modulo $m$ and modulo $n$, multiplying their sizes.',
    },
    statementFlow: {
      label: 'Multiplicativity & Product Formula:',
      subtitle: 'for coprime $m, n \\ge 1$ and canonical factorization $n = \\prod_{i=1}^r p_i^{e_i}$',
      rows: [
        {
          badge: 'Split',
          title: 'Multiplicative Law',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(m, n) = 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\varphi(mn) = \\varphi(m)\\varphi(n)', tone: 'green' },
          ],
        },
        {
          badge: 'Formula',
          title: 'Prime Factorization',
          parts: [
            { type: 'pill', math: '\\varphi(n) = \\prod_{i=1}^{r} p_i^{e_i - 1}(p_i - 1) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)', tone: 'gold' },
          ],
        },
        {
          badge: 'Parity',
          title: 'Even Totients',
          parts: [
            { type: 'pill', math: 'n \\ge 3', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '2 \\mid \\varphi(n)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Explicit CRT unit bijection $(\\mathbb{Z}/15\\mathbb{Z})^\\times \\xrightarrow{\\sim} (\\mathbb{Z}/3\\mathbb{Z})^\\times \\times (\\mathbb{Z}/5\\mathbb{Z})^\\times$',
      caption: 'Each of the $\\varphi(3) = 2$ rows pairs with each of the $\\varphi(5) = 4$ columns to yield $\\varphi(15) = 2 \\cdot 4 = 8$ units.',
      headers: ['$(x \\bmod 3) \\setminus (x \\bmod 5)$', '$1 \\pmod{5}$', '$2 \\pmod{5}$', '$3 \\pmod{5}$', '$4 \\pmod{5}$'],
      rows: [
        { cells: ['$1 \\pmod{3}$', '$1$', '$7$', '$13$', '$4$'], highlight: true },
        { cells: ['$2 \\pmod{3}$', '$11$', '$2$', '$8$', '$14$'] },
      ],
      footer: 'Every entry in the $2 \\times 4$ grid is a unique unit in $\\{1, 2, 4, 7, 8, 11, 13, 14\\}$ modulo $15$, illustrating $\\varphi(3 \\cdot 5) = \\varphi(3)\\varphi(5)$.',
    },
    example: {
      heading: 'Compute $\\varphi(180)$ two equivalent ways:',
      setupMath: 'n = 180 = 2^2 \\cdot 3^2 \\cdot 5',
      branches: [
        {
          pillMath: '\\varphi(180) = \\varphi(4)\\varphi(9)\\varphi(5) = 2 \\cdot 6 \\cdot 4 = 48',
          pillTone: 'blue',
          label: 'split into pairwise coprime prime powers and use Lem 5.7',
        },
        {
          pillMath: '\\varphi(180) = 180\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{5}\\right) = 180 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 48',
          pillTone: 'gold',
          label: 'Euler product depends only on the distinct prime divisors $2, 3, 5$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\varphi(180) = 48',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using $300 = 2^2 \\cdot 3 \\cdot 5^2$, compute $\\varphi(300)$:',
        inputPrefix: '$\\varphi(300) =$',
        acceptedAnswers: ['80'],
        correctFeedback: 'Correct: $\\varphi(300) = \\varphi(4)\\varphi(3)\\varphi(25) = 2 \\cdot 2 \\cdot 20 = 80$ (equivalently $300 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 80$).',
        wrongFeedback: 'Apply $\\varphi(2^2)\\varphi(3)\\varphi(5^2) = 2 \\cdot 2 \\cdot 20$, or multiply $300$ by $(1 - 1/2)(1 - 1/3)(1 - 1/5)$.',
        revealAnswer: 'Answer: $80$. Factoring $300 = 2^2 \\cdot 3 \\cdot 5^2$ gives $\\varphi(300) = 2 \\cdot 2 \\cdot 20 = 80$.',
      },
    },
    proof: {
      eyebrow: 'Coprime Split (Lem 1.16) + CRT Bijection (Thm 4.7) + Lem 5.7',
      title: 'Proof of Multiplicativity, Product Formula & Parity of $\\varphi(n)$',
      tone: 'green',
      steps: [
        {
          heading: '1. Restrict the CRT bijection to units when $\\gcd(m, n) = 1$',
          whyMove: 'Check that the CRT map $x \\bmod mn \\mapsto (x \\bmod m, x \\bmod n)$ sends units to pairs of units and nothing else, so counting both sides equates $\\varphi(mn)$ with $\\varphi(m)\\varphi(n)$.',
          lines: [
            {
              math: '\\gcd(m, n) = 1 \\xrightarrow{\\text{Lem 1.16}} \\bigl(\\gcd(x, mn) = 1 \\iff \\gcd(x, m) = 1 \\;\\land\\; \\gcd(x, n) = 1\\bigr)',
              reason: 'A prime divides $\\gcd(x, mn)$ iff it divides $x$ and at least one of $m$ or $n$.',
            },
            {
              math: '\\Psi: (\\mathbb{Z}/mn\\mathbb{Z})^\\times \\xrightarrow{\\;\\sim\\;} (\\mathbb{Z}/m\\mathbb{Z})^\\times \\times (\\mathbb{Z}/n\\mathbb{Z})^\\times, \\quad x \\bmod mn \\longmapsto (x \\bmod m, x \\bmod n)',
              reason: 'By Thm 4.7, $\\Psi$ is a bijection on full rings, and the equivalence above restricts it bijectively to units.',
            },
            {
              math: '\\varphi(mn) = \\bigl|(\\mathbb{Z}/mn\\mathbb{Z})^\\times\\bigr| = \\bigl|(\\mathbb{Z}/m\\mathbb{Z})^\\times\\bigr| \\cdot \\bigl|(\\mathbb{Z}/n\\mathbb{Z})^\\times\\bigr| = \\varphi(m)\\varphi(n)',
              reason: 'Taking cardinalities of the bijection establishes multiplicativity.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Induct across the prime factorization using Lemma 5.7',
          whyMove: 'Split any $n > 1$ into pairwise coprime prime powers and plug in Lemma 5.7 on each factor.',
          lines: [
            {
              math: 'n = p_1^{e_1} \\cdots p_r^{e_r} \\implies \\varphi(n) = \\prod_{i=1}^{r} \\varphi(p_i^{e_i})',
              reason: 'Distinct prime powers are pairwise coprime, so Step 1 extends by induction on $r$.',
            },
            {
              math: '\\varphi(n) = \\prod_{i=1}^{r} p_i^{e_i - 1}(p_i - 1) = \\prod_{i=1}^{r} p_i^{e_i}\\left(1 - \\frac{1}{p_i}\\right) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)',
              reason: 'Substituting Lemma 5.7 for each $\\varphi(p_i^{e_i})$ yields both product forms.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce that $\\varphi(n)$ is even for every $n \\ge 3$',
          lines: [
            {
              math: 'p \\ge 3,\\; p \\mid n \\implies 2 \\mid (p - 1) \\mid \\varphi(p^e) \\mid \\varphi(n)',
              reason: 'Any odd prime factor $p \\mid n$ contributes the even factor $p - 1$ to $\\varphi(n)$.',
            },
            {
              math: 'n = 2^e \\; (e \\ge 2) \\implies \\varphi(2^e) = 2^{e-1} \\text{ is even}',
              reason: 'Every integer $n \\ge 3$ either has an odd prime factor or is a power $2^e$ with $e \\ge 2$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm58-noncoprime',
        label: 'When $\\gcd(m, n) = d > 1$:',
        prompt: 'Using the Euler product formula, how is $\\varphi(mn)$ related to $\\varphi(m)\\varphi(n)$ when $d = \\gcd(m, n) > 1$?',
        answer: 'Every prime dividing both $m$ and $n$ is counted twice in $\\varphi(m)\\varphi(n)$ (with factor $(1 - 1/p)^2$) but once in $\\varphi(mn)$ (with factor $(1 - 1/p)$). Dividing out the duplicate factors gives $\\varphi(mn) = \\varphi(m)\\varphi(n) \\cdot \\frac{d}{\\varphi(d)}$, which strictly exceeds $\\varphi(m)\\varphi(n)$ whenever $d > 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the equation $\\varphi(n) = 14$ have no integer solution $n$, even though $14$ is even?',
      answer: 'If $n = \\prod p_i^{e_i}$ satisfied $\\varphi(n) = 14 = 2 \\cdot 7$, then every prime factor $p_i$ would need $(p_i - 1) \\mid 14$, restricting odd primes to $p_i - 1 \\in \\{2, 14\\}$, namely $p_i = 3$ (since $15$ is composite). Yet $7$ never divides $\\varphi(2^a 3^b)$, so $14$ is an even non-totient.',
    },
  },

  '5/thm-5.9': {
    intuition: {
      kind: 'basic',
      text: 'Group the $n$ fractions $1/n, 2/n, \\dots, n/n$ by their reduced denominators $d \\mid n$. Each divisor $d$ owns $\\varphi(d)$ reduced fractions with denominator $d$, and because every fraction reduces uniquely, those counts $\\varphi(d)$ sum back to $n$.',
    },
    statementFlow: {
      label: 'Gauss’s Divisor Identity:',
      subtitle: 'for every positive integer $n \\ge 1$',
      parts: [
        { type: 'pill', math: '\\sum_{d \\mid n} \\varphi(d)', tone: 'blue' },
        { type: 'connector', text: '=' },
        { type: 'pill', math: 'n', tone: 'green' },
      ],
      caption: 'The sum runs over all positive divisors $d$ of $n$, including both endpoints $d = 1$ (where $\\varphi(1) = 1$) and $d = n$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Partitioning $\\{1, 2, \\dots, 15\\}$ into GCD fibers $S_d = \\{k : \\gcd(k, 15) = d\\}$',
      caption: 'Reducing each fraction $k/15$ to lowest terms maps fiber $S_d$ bijectively onto the $\\varphi(15/d)$ reduced fractions with denominator $15/d$.',
      headers: ['Divisor $d \\mid 15$', 'Fiber $S_d = \\{1 \\le k \\le 15 : \\gcd(k, 15) = d\\}$', 'Reduced fractions $k/15$', 'Fiber size $\\varphi(15/d)$'],
      rows: [
        { cells: ['$d = 1$', '$\\{1, 2, 4, 7, 8, 11, 13, 14\\}$', '$\\frac{1}{15}, \\frac{2}{15}, \\frac{4}{15}, \\frac{7}{15}, \\frac{8}{15}, \\frac{11}{15}, \\frac{13}{15}, \\frac{14}{15}$', '$\\varphi(15) = 8$'], highlight: true },
        { cells: ['$d = 3$', '$\\{3, 6, 9, 12\\}$', '$\\frac{1}{5}, \\frac{2}{5}, \\frac{3}{5}, \\frac{4}{5}$', '$\\varphi(5) = 4$'] },
        { cells: ['$d = 5$', '$\\{5, 10\\}$', '$\\frac{1}{3}, \\frac{2}{3}$', '$\\varphi(3) = 2$'] },
        { cells: ['$d = 15$', '$\\{15\\}$', '$\\frac{1}{1}$', '$\\varphi(1) = 1$'] },
      ],
      footer: 'Summing the four disjoint fibers recovers $8 + 4 + 2 + 1 = 15$, matching $\\sum_{d \\mid 15} \\varphi(d) = 15$.',
    },
    example: {
      heading: 'Check Gauss’s Divisor Identity on $n = 18$:',
      setupMath: 'n = 18, \\qquad \\text{divisors } d \\in \\{1, 2, 3, 6, 9, 18\\}',
      branches: [
        {
          pillMath: '\\varphi(1) = 1,\\; \\varphi(2) = 1,\\; \\varphi(3) = 2,\\; \\varphi(6) = 2,\\; \\varphi(9) = 6,\\; \\varphi(18) = 6',
          pillTone: 'blue',
          label: 'evaluate $\\varphi(d)$ on all six positive divisors of $18$',
        },
        {
          pillMath: '1 + 1 + 2 + 2 + 6 + 6 = 18',
          pillTone: 'gold',
          label: 'the six disjoint GCD fibers partition $\\{1, \\dots, 18\\}$ cleanly',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\sum_{d \\mid 18} \\varphi(d) = 18',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Use Theorem 5.9 to evaluate the sum of $\\varphi(d)$ over all proper divisors $d < 24$ of $n = 24$ (hint: subtract $\\varphi(24) = 8$ from $24$):',
        inputPrefix: 'sum $=$',
        acceptedAnswers: ['16'],
        correctFeedback: 'Correct: $\\sum_{d \\mid 24,\\; d < 24} \\varphi(d) = 24 - \\varphi(24) = 24 - 8 = 16$ (check: $1 + 1 + 2 + 2 + 2 + 4 + 4 = 16$).',
        wrongFeedback: 'By Theorem 5.9, the full sum over all divisors of $24$ equals $24$; remove only the $d = 24$ term $\\varphi(24) = 8$.',
        revealAnswer: 'Answer: $16$. Since $\\sum_{d \\mid 24} \\varphi(d) = 24$ and $\\varphi(24) = 8$, the proper divisors sum to $24 - 8 = 16$.',
      },
    },
    proof: {
      eyebrow: 'GCD Fiber Partition + Theorem 1.11',
      title: 'Combinatorial Proof of Gauss’s Divisor Identity',
      tone: 'blue',
      steps: [
        {
          heading: '1. Partition $\\{1, 2, \\dots, n\\}$ by the value of $d = \\gcd(k, n)$',
          whyMove: 'Sort the $n$ integers into buckets labeled by their greatest common divisor with $n$ so every integer falls into a unique bucket.',
          lines: [
            {
              math: 'S_d := \\{k \\in \\mathbb{Z} : 1 \\le k \\le n \\;\\land\\; \\gcd(k, n) = d\\} \\qquad (d \\mid n)',
              reason: 'For every $k \\in \\{1, \\dots, n\\}$, $\\gcd(k, n)$ is a unique positive divisor $d$ of $n$.',
            },
            {
              math: '\\{1, 2, \\dots, n\\} = \\bigsqcup_{d \\mid n} S_d \\implies n = \\sum_{d \\mid n} |S_d|',
              reason: 'Disjointness and coverage equate $n$ with the sum of the bucket sizes.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Biject each fiber $S_d$ with units modulo $n/d$ via dividing by $d$',
          whyMove: 'Factor $d$ out of both $k$ and $n$ using Theorem 1.11 so the condition $\\gcd(k, n) = d$ turns into coprimality with $n/d$.',
          lines: [
            {
              math: 'k \\in S_d \\implies d \\mid k \\;\\land\\; 1 \\le \\frac{k}{d} \\le \\frac{n}{d}',
              reason: 'Dividing $1 \\le k \\le n$ by $d > 0$ places the integer quotient $k/d$ in $\\{1, \\dots, n/d\\}$.',
            },
            {
              math: '\\gcd(k, n) = d \\cdot \\gcd\\!\\left(\\frac{k}{d}, \\frac{n}{d}\\right) = d \\iff \\gcd\\!\\left(\\frac{k}{d}, \\frac{n}{d}\\right) = 1',
              reason: 'By Theorem 1.11, pulling out $d$ identifies $S_d$ bijectively with integers in $[1, n/d]$ coprime to $n/d$.',
            },
            {
              math: '|S_d| = \\varphi\\!\\left(\\frac{n}{d}\\right)',
              reason: 'Definition 5.6 counts the size of that coprime set as $\\varphi(n/d)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Reindex complementary divisors $d \\mapsto n/d$',
          lines: [
            {
              math: 'n = \\sum_{d \\mid n} |S_d| = \\sum_{d \\mid n} \\varphi\\!\\left(\\frac{n}{d}\\right) = \\sum_{d \\mid n} \\varphi(d)',
              reason: 'As $d$ runs over all positive divisors of $n$, $d\' = n/d$ traverses the exact same divisor set in reverse order.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm59-primepow',
        label: 'Check a prime power:',
        prompt: 'What does $\\sum_{d \\mid p^k} \\varphi(d) = p^k$ look like when you substitute Lemma 5.7 for each term?',
        answer: 'The divisors of $p^k$ are $1, p, p^2, \\dots, p^k$, so the sum becomes $1 + (p - 1) + (p^2 - p) + \\dots + (p^k - p^{k-1})$, which telescopes term by term to $p^k$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must the divisor $d = 1$ always be included in $\\sum_{d \\mid n} \\varphi(d) = n$?',
      answer: 'The term $\\varphi(1) = 1$ counts the fiber $S_n = \\{n\\}$ (corresponding to the reduced fraction $n/n = 1/1$). Omitting $d = 1$ drops the integer $k = n$ from $\\{1, \\dots, n\\}$ and leaves $n - 1$ instead of $n$.',
    },
  },

  '5/thm-5.10': {
    intuition: {
      kind: 'basic',
      text: 'Euler’s Theorem generalizes Fermat’s Little Theorem to any modulus $n \\ge 1$ by restricting attention to the $\\varphi(n)$ residue classes coprime to $n$. Multiplying those unit classes by a coprime base $a$ permutes them without collisions, so taking the product of all units before and after scaling pulls out $a^{\\varphi(n)}$ and cancels the common unit product, leaving $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.',
    },
    statementFlow: {
      label: 'Euler’s Theorem:',
      subtitle: 'for any modulus $n \\ge 1$ and integer $a \\in \\mathbb{Z}$',
      parts: [
        { type: 'pill', math: '\\gcd(a, n) = 1', tone: 'blue' },
        { type: 'connector', text: 'implies', tone: 'accent' },
        { type: 'pill', math: 'a^{\\varphi(n)} \\equiv 1 \\pmod{n}', tone: 'green' },
      ],
      caption: 'When $n$ is prime, $\\varphi(n) = n - 1$ and this reduces directly to Fermat’s Little Theorem (Thm 5.1(a)).',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Scaling the RRS $R = \\{1, 2, 4, 5, 7, 8\\}$ modulo $n = 9$ by $a = 2$',
      caption: 'Because $\\gcd(2, 9) = 1$, multiplying by $2$ permutes the $6$ units modulo $9$ and leaves their product unchanged.',
      headers: ['Unit $r_i \\in R$', 'Scaled $2r_i$', 'Residue $2r_i \\bmod 9$', 'Role in product'],
      rows: [
        { cells: ['$1$', '$2$', '$2$', 'factor of $2$'] },
        { cells: ['$2$', '$4$', '$4$', 'factor of $2$'] },
        { cells: ['$4$', '$8$', '$8$', 'factor of $2$'] },
        { cells: ['$5$', '$10$', '$1$', 'factor of $2$'] },
        { cells: ['$7$', '$14$', '$5$', 'factor of $2$'] },
        { cells: ['$8$', '$16$', '$7$', 'factor of $2$'] },
        { cells: ['Product $= 2240 \\equiv 8$', '$2^6 \\cdot 2240$', 'Same $6$ units $\\Rightarrow 8$', 'Cancel $8$ ($\\gcd(8, 9) = 1$) $\\Rightarrow 2^6 \\equiv 1 \\pmod{9}$'], highlight: true },
      ],
      footer: 'Notice why non-units $\\{3, 6, 9\\}$ had to be excluded: including $3$ would make the product divisible by $9$ and block cancellation.',
    },
    example: {
      heading: 'Reduce a power modulo a composite prime power $n = 16$:',
      setupMath: '3^{55} \\bmod 16 \\qquad (\\gcd(3, 16) = 1)',
      branches: [
        {
          pillMath: '\\varphi(16) = \\varphi(2^4) = 8 \\implies 3^8 \\equiv 1 \\pmod{16}',
          pillTone: 'blue',
          label: 'verify $\\gcd(3, 16) = 1$ first, then reduce $55 = 6(8) + 7$',
        },
        {
          pillMath: '3^{55} \\equiv 3^7 = 3^4 \\cdot 3^3 = 81 \\cdot 27 \\equiv 1 \\cdot 11 = 11 \\pmod{16}',
          pillTone: 'gold',
          label: 'spotting $3^4 = 81 \\equiv 1 \\pmod{16}$ shortens the final step further',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '3^{55} \\equiv 11 \\pmod{16}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the least nonnegative residue of $3^{100}$ modulo $14$ (note $\\gcd(3, 14) = 1$ and $\\varphi(14) = 6$):',
        inputPrefix: '$r =$',
        acceptedAnswers: ['11'],
        correctFeedback: 'Correct: $100 = 16(6) + 4$, so $3^{100} \\equiv 3^4 = 81 = 5(14) + 11 \\equiv 11 \\pmod{14}$.',
        wrongFeedback: 'Divide the exponent $100$ by $\\varphi(14) = 6$ to get remainder $4$, then evaluate $3^4 \\bmod 14$.',
        revealAnswer: 'Answer: $11$. Since $\\gcd(3, 14) = 1$ and $\\varphi(14) = 6$, $100 = 16(6) + 4$ gives $3^{100} \\equiv 3^4 = 81 \\equiv 11 \\pmod{14}$.',
      },
    },
    proof: {
      eyebrow: 'RRS Scaling Bijection (Lem 4.9) + Cancellation (Thm 4.3)',
      title: 'Proof of Euler’s Theorem',
      tone: 'green',
      steps: [
        {
          heading: '1. Scale a reduced residue system $R$ by $a$ and verify it stays an RRS',
          whyMove: 'Choose any RRS $R$ of size $\\varphi(n)$ so every element is coprime to $n$, guaranteeing both bijectivity and safe cancellation of the product.',
          lines: [
            {
              math: 'R = \\{r_1, r_2, \\dots, r_{\\varphi(n)}\\}, \\qquad aR = \\{ar_1, ar_2, \\dots, ar_{\\varphi(n)}\\}',
              reason: 'Let $R$ be any reduced residue system modulo $n$ (Def 5.6).',
            },
            {
              math: '\\gcd(a, n) = 1 \\;\\land\\; \\gcd(r_i, n) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(ar_i, n) = 1',
              reason: 'Every scaled element $ar_i$ remains coprime to $n$.',
            },
            {
              math: 'ar_{i_1} \\equiv ar_{i_2} \\pmod{n} \\xrightarrow{\\text{Thm 4.3}} r_{i_1} \\equiv r_{i_2} \\pmod{n} \\implies i_1 = i_2',
              reason: 'Coprime cancellation keeps all $\\varphi(n)$ elements pairwise incongruent, so $aR$ permutes $R$ modulo $n$ (Lem 4.9(2)).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Multiply both systems and cancel $\\prod_{i=1}^{\\varphi(n)} r_i$',
          whyMove: 'Multiplying the entire permuted set collapses the permutation into the single scalar factor $a^{\\varphi(n)}$.',
          lines: [
            {
              math: 'a^{\\varphi(n)} \\prod_{i=1}^{\\varphi(n)} r_i = \\prod_{i=1}^{\\varphi(n)} (ar_i) \\equiv \\prod_{i=1}^{\\varphi(n)} r_i \\pmod{n}',
              reason: 'Because $aR$ matches $R$ modulo $n$ up to order, their products are congruent modulo $n$.',
            },
            {
              math: '\\forall i,\\; \\gcd(r_i, n) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd\\!\\left(\\prod_{i=1}^{\\varphi(n)} r_i,\\; n\\right) = 1',
              reason: 'A finite product of integers coprime to $n$ is itself coprime to $n$.',
            },
            {
              math: 'a^{\\varphi(n)} \\prod_{i=1}^{\\varphi(n)} r_i \\equiv 1 \\cdot \\prod_{i=1}^{\\varphi(n)} r_i \\pmod{n} \\xrightarrow{\\text{Thm 4.3}} a^{\\varphi(n)} \\equiv 1 \\pmod{n}',
              reason: 'Modular cancellation removes the common product cleanly without changing the modulus $n$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm510-inv',
        label: 'Explicit modular inverse:',
        prompt: 'How does Euler’s Theorem give a closed formula for the modular inverse $a^{-1} \\pmod{n}$ when $\\gcd(a, n) = 1$ and $n \\ge 2$?',
        answer: 'Since $\\varphi(n) \\ge 1$, factoring $a^{\\varphi(n)} = a \\cdot a^{\\varphi(n) - 1} \\equiv 1 \\pmod{n}$ shows that $a^{-1} \\equiv a^{\\varphi(n) - 1} \\pmod{n}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can $2^{\\varphi(12)} \\equiv 1 \\pmod{12}$ never hold, and what is the actual value of $2^{\\varphi(12)} \\bmod 12$?',
      answer: 'Because $\\gcd(2, 12) = 2 > 1$, every positive power $2^k$ is even and cannot be congruent to $1$ modulo an even modulus. Here $\\varphi(12) = 4$ and $2^4 = 16 \\equiv 4 \\pmod{12}$.',
    },
  },

  '5/lem-5.11': {
    intuition: {
      kind: 'key-tip',
      text: 'Modulo a prime $p$, cancelling $k!$ pins down row $p$ and row $p - 1$ of Pascal’s triangle, while the absorption identity extracts $\\frac{1}{p}\\binom{p}{k}$. Because every interior coefficient in row $p$ vanishes modulo $p$, polynomial coefficient matching collapses $\\binom{ap}{bp}$ to $\\binom{a}{b}$ and $\\binom{k}{p}$ to $\\lfloor k/p \\rfloor$.',
    },
    statementFlow: {
      label: 'Five Binomial Laws mod $p$:',
      subtitle: 'for any prime $p$',
      rows: [
        {
          badge: '(1)',
          title: 'Interior Row $p$',
          parts: [
            { type: 'pill', math: '1 \\le k \\le p - 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'p \\mid \\binom{p}{k}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Row $p - 1$',
          parts: [
            { type: 'pill', math: '0 \\le k \\le p - 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\binom{p - 1}{k} \\equiv (-1)^k \\pmod{p}', tone: 'gold' },
          ],
        },
        {
          badge: '(3)–(4)',
          title: 'Multiples & Floors',
          parts: [
            { type: 'pill', math: '\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\binom{k}{p} \\equiv \\left\\lfloor \\frac{k}{p} \\right\\rfloor \\pmod{p}', tone: 'violet' },
          ],
        },
        {
          badge: '(5)',
          title: 'Exact $p$-Quotient',
          highlight: true,
          parts: [
            { type: 'pill', math: '1 \\le k \\le p - 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\frac{1}{p}\\binom{p}{k} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}', tone: 'gold' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Verifying all five binomial congruences at $p = 5$',
      cards: [
        {
          math: '\\binom{5}{2} = 10 \\equiv 0 \\pmod{5}',
          label: 'Part (1): prime $5$ survives in the numerator because $2! = 2$ has no factor of $5$.',
          tone: 'blue',
        },
        {
          math: '\\binom{4}{3} = 4 \\equiv (-1)^3 = -1 \\pmod{5}',
          label: 'Part (2): row $4$ is $(1, 4, 6, 4, 1) \\equiv (1, -1, 1, -1, 1) \\pmod{5}$.',
          tone: 'gold',
        },
        {
          math: '\\binom{15}{5} = 3003 \\equiv 3 = \\binom{3}{1},\\; \\binom{12}{5} = 792 \\equiv 2 = \\lfloor 12/5 \\rfloor',
          label: 'Parts (3) & (4): both match $(1 + X)^5 \\equiv 1 + X^5 \\pmod{5}$ coefficient extraction.',
          tone: 'green',
        },
        {
          math: '\\frac{1}{5}\\binom{5}{2} = 2 \\equiv \\frac{(-1)^1}{2} = -3 \\equiv 2 \\pmod{5}',
          label: 'Part (5): absorption gives $\\frac{1}{5}\\binom{5}{2} = \\frac{1}{2}\\binom{4}{1} = 2$, matching $-2^{-1} \\pmod{5}$.',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Evaluate two binomial expressions modulo $p = 11$ without expanding factorials:',
      setupMath: '\\binom{22}{11} \\bmod 11 \\qquad \\text{and} \\qquad \\frac{1}{11}\\binom{11}{3} \\bmod 11',
      branches: [
        {
          pillMath: '\\binom{2 \\cdot 11}{1 \\cdot 11} \\equiv \\binom{2}{1} = 2 \\pmod{11}',
          pillTone: 'blue',
          label: 'Part (3) matches $\\binom{22}{11} = 705432 = 64130(11) + 2$',
        },
        {
          pillMath: '\\frac{1}{11}\\binom{11}{3} \\equiv \\frac{(-1)^2}{3} = 3^{-1} \\equiv 4 \\pmod{11}',
          pillTone: 'gold',
          label: 'Part (5) matches $\\frac{1}{11} \\cdot 165 = 15 \\equiv 4 \\pmod{11}$ ($3 \\cdot 4 = 12 \\equiv 1$)',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '\\binom{22}{11} \\equiv 2, \\qquad \\frac{1}{11}\\binom{11}{3} \\equiv 4 \\pmod{11}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using Part (4) of Lemma 5.11, compute the least nonnegative residue of $\\binom{37}{11}$ modulo $11$:',
        inputPrefix: '$r =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: by Part (4), $\\binom{37}{11} \\equiv \\lfloor 37 / 11 \\rfloor = 3 \\pmod{11}$.',
        wrongFeedback: 'Apply $\\binom{k}{p} \\equiv \\lfloor k / p \\rfloor \\pmod{p}$ with $k = 37$ and $p = 11$.',
        revealAnswer: 'Answer: $3$. Writing $37 = 3(11) + 4$ gives $\\lfloor 37/11 \\rfloor = 3$, so $\\binom{37}{11} \\equiv 3 \\pmod{11}$.',
      },
    },
    proof: {
      eyebrow: 'Modular Cancellation (Thm 4.3) + Polynomial Algebra in $\\mathbb{Z}[X]$',
      title: 'Proof of All Five Fundamental Binomial Congruences',
      tone: 'blue',
      steps: [
        {
          heading: '1. Parts (1) and (2): factorial cancellation modulo prime $p$',
          whyMove: 'Clear denominators by multiplying by $k!$, whose factors are all strictly below $p$ and hence coprime to $p$.',
          lines: [
            {
              math: 'k!\\binom{p}{k} = p(p - 1)\\cdots(p - k + 1), \\qquad \\gcd(k!, p) = 1 \\xrightarrow{\\text{Lem 2.6}} p \\mid \\binom{p}{k}',
              reason: 'For $1 \\le k \\le p - 1$, every factor of $k!$ is strictly less than prime $p$, so $\\gcd(k!, p) = 1$ and Lem 2.6 forces $p \\mid \\binom{p}{k}$, proving (1).',
            },
            {
              math: 'k!\\binom{p - 1}{k} = (p - 1)(p - 2)\\cdots(p - k) \\equiv (-1)(-2)\\cdots(-k) = (-1)^k k! \\pmod{p}',
              reason: 'Replacing $p - 1, p - 2, \\dots, p - k$ by $-1, -2, \\dots, -k \\pmod{p}$ pulls out $(-1)^k$; cancelling $k!$ (Thm 4.3) proves (2) (and $k = 0$ is $1 = 1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Parts (3) and (4): compare coefficients inside $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$',
          whyMove: 'Part (1) eliminates every middle coefficient of $(1 + X)^p$ modulo $p$, turning binomial identities into one-line coefficient matches.',
          lines: [
            {
              math: '(1 + X)^p = 1 + \\sum_{k=1}^{p-1} \\binom{p}{k} X^k + X^p \\equiv 1 + X^p \\pmod{p}',
              reason: 'Every interior coefficient is divisible by $p$ by Part (1).',
            },
            {
              math: '(1 + X)^{ap} = \\bigl((1 + X)^p\\bigr)^a \\equiv (1 + X^p)^a \\pmod{p} \\implies \\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}',
              reason: 'Equating the coefficient of $X^{bp}$ on both sides gives $\\binom{ap}{bp}$ on the left and $\\binom{a}{b}$ on the right, proving (3).',
            },
            {
              math: 'k = ap + r \\; (a = \\lfloor k/p \\rfloor,\\; 0 \\le r < p) \\implies (1 + X)^k \\equiv (1 + X^p)^a (1 + X)^r \\pmod{p} \\implies \\binom{k}{p} \\equiv \\binom{a}{1}\\binom{r}{0} = a \\pmod{p}',
              reason: 'Because $\\deg (1 + X)^r = r < p$, the only term of degree $p$ comes from $X^p$ in $(1 + X^p)^a$ times $1$ in $(1 + X)^r$, proving (4).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (5): cancel $p$ by the absorption identity and reuse Part (2)',
          whyMove: 'Rewrite $\\frac{1}{p}\\binom{p}{k}$ algebraically so $p$ vanishes before reducing modulo $p$.',
          lines: [
            {
              math: '\\frac{1}{p}\\binom{p}{k} = \\frac{1}{p} \\cdot \\frac{p!}{k!(p - k)!} = \\frac{1}{k} \\cdot \\frac{(p - 1)!}{(k - 1)!(p - k)!} = \\frac{1}{k}\\binom{p - 1}{k - 1}',
              reason: 'Part (1) guarantees $\\frac{1}{p}\\binom{p}{k} \\in \\mathbb{Z}$; cancelling $p$ from $p!$ and $k$ from $k!$ rewrites it as $\\frac{1}{k}\\binom{p - 1}{k - 1}$.',
            },
            {
              math: 'k \\cdot \\left(\\frac{1}{p}\\binom{p}{k}\\right) = \\binom{p - 1}{k - 1} \\equiv (-1)^{k-1} \\pmod{p} \\implies \\frac{1}{p}\\binom{p}{k} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}',
              reason: 'Part (2) evaluates $\\binom{p - 1}{k - 1} \\equiv (-1)^{k-1}$, and $1 \\le k \\le p - 1$ ensures $k$ is invertible modulo $p$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem511-part4',
        label: 'Edge case of Part (4):',
        prompt: 'Does $\\binom{k}{p} \\equiv \\lfloor k/p \\rfloor \\pmod{p}$ still hold when $0 \\le k < p$?',
        answer: 'Yes. When $0 \\le k < p$, we have $\\lfloor k/p \\rfloor = 0$ and $\\binom{k}{p} = 0$ (since $k < p$), so both sides equal $0 \\pmod{p}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Part (1) fail for composite $n$, such as $n = 6$ and $k = 2$?',
      answer: 'For $n = 6$ and $k = 2$, $\\binom{6}{2} = 15$ is not divisible by $6$ because $2! = 2$ shares the factor $2$ with $6$ and cancels it out of the numerator. Primality of $p$ ensures $\\gcd(k!, p) = 1$ for every $1 \\le k \\le p - 1$.',
    },
  },

  '5/thm-5.12': {
    intuition: {
      kind: 'key-tip',
      text: 'Vandermonde’s identity writes $\\binom{2p}{p} - 2 = \\sum_{k=1}^{p-1} \\binom{p}{k}^2$, immediately supplying $p^2$ (Babbage). Climbing to $p^3$ (Wolstenholme) pairs $1/k + 1/(p - k)$ inside $\\mathbb{Z}_{(p)}$ to show $p^2$ divides the harmonic numerator $H_{p-1}$, where $p \\ge 5$ enters solely so $6$ is invertible modulo $p$.',
    },
    statementFlow: {
      label: 'Two Prime-Power Upgrades:',
      subtitle: 'for a prime $p$',
      rows: [
        {
          badge: 'Babbage',
          title: 'Prime $p \\ge 3$ (mod $p^2$)',
          parts: [
            { type: 'pill', math: '\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^2}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\binom{2p}{p} \\equiv 2 \\pmod{p^2}', tone: 'gold' },
          ],
        },
        {
          badge: 'Wolstenholme',
          title: 'Prime $p \\ge 5$ (mod $p^3$)',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^3}', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'p^2 \\mid \\operatorname{num}(H_{p-1})', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Tracking the exact threshold $p = 2$ vs. $p = 3$ vs. $p \\ge 5$',
      caption: 'Notice how $p = 3$ satisfies Babbage (mod $9$) yet misses Wolstenholme (mod $27$) because $6$ is not invertible modulo $3$.',
      headers: ['Prime $p$', '$\\binom{2p - 1}{p - 1}$', '$\\bmod p^2$ (Babbage)', '$\\bmod p^3$ (Wolstenholme)', 'Harmonic sum $H_{p-1}$'],
      rows: [
        { cells: ['$2$', '$3$', '$3 \\not\\equiv 1 \\pmod{4}$', '$3 \\not\\equiv 1 \\pmod{8}$', '$H_1 = 1$ ($2 \\nmid 1$)'] },
        { cells: ['$3$', '$10$', '$1 \\pmod{9}$ (holds)', '$10 \\not\\equiv 1 \\pmod{27}$ (fails)', '$H_2 = \\frac{3}{2}$ ($3 \\mid 3$, $9 \\nmid 3$)'] },
        { cells: ['$5$', '$126$', '$1 \\pmod{25}$', '$1 \\pmod{125}$ ($126 = 125 + 1$)', '$H_4 = \\frac{25}{12}$ ($5^2 \\mid 25$)'] },
        { cells: ['$7$', '$1716$', '$1 \\pmod{49}$', '$1 \\pmod{343}$ ($1716 = 5 \\cdot 343 + 1$)', '$H_6 = \\frac{49}{20}$ ($7^2 \\mid 49$)'], highlight: true },
      ],
      footer: 'At $p = 7$, both $\\binom{13}{6} = 1716 \\equiv 1 \\pmod{343}$ and $\\operatorname{num}(H_6) = 49 = 7^2$ hit the Wolstenholme modulus cleanly.',
    },
    example: {
      heading: 'Verify Wolstenholme’s Theorem directly at $p = 7$:',
      setupMath: 'p = 7 \\ge 5, \\qquad p^2 = 49, \\qquad p^3 = 343',
      branches: [
        {
          pillMath: '\\binom{13}{6} = 1716 = 5(343) + 1 \\equiv 1 \\pmod{7^3}',
          pillTone: 'blue',
          label: 'and doubling gives $\\binom{14}{7} = 3432 = 10(343) + 2 \\equiv 2 \\pmod{7^3}$',
        },
        {
          pillMath: 'H_6 = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} + \\frac{1}{6} = \\frac{147}{60} = \\frac{49}{20}',
          pillTone: 'gold',
          label: 'reduced numerator is $49 = 7^2$, divisible by $p^2$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\binom{13}{6} \\equiv 1 \\pmod{343} \\;\\land\\; 7^2 \\mid \\operatorname{num}(H_6)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'By Wolstenholme’s Theorem, what is the least nonnegative remainder of $\\binom{22}{11}$ modulo $11^3 = 1331$?',
        inputPrefix: '$r =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: since $p = 11 \\ge 5$ is prime, Theorem 5.12(2) guarantees $\\binom{2 \\cdot 11}{11} \\equiv 2 \\pmod{11^3}$.',
        wrongFeedback: 'Check the two equivalent forms of Wolstenholme’s congruence: $\\binom{2p - 1}{p - 1} \\equiv 1$ and $\\binom{2p}{p} = 2\\binom{2p - 1}{p - 1} \\equiv ? \\pmod{p^3}$.',
        revealAnswer: 'Answer: $2$. Since $p = 11 \\ge 5$, Wolstenholme’s Theorem gives $\\binom{2p}{p} = \\binom{22}{11} \\equiv 2 \\pmod{11^3}$.',
      },
    },
    proof: {
      eyebrow: 'Vandermonde + Modular Localization $\\mathbb{Z}_{(p)}$ (Lem 4.12)',
      title: 'Proof of Babbage’s Congruence and Wolstenholme’s Theorem',
      tone: 'violet',
      steps: [
        {
          heading: '1. Prove Babbage’s congruence modulo $p^2$ ($p \\ge 3$) via Vandermonde',
          whyMove: 'Expand $\\binom{2p}{p}$ as a sum of squares of row-$p$ binomial coefficients so Lemma 5.11(1) sends every interior term to $0 \\pmod{p^2}$.',
          lines: [
            {
              math: '\\binom{2p}{p} = \\sum_{k=0}^{p} \\binom{p}{k}\\binom{p}{p - k} = 2 + \\sum_{k=1}^{p-1} \\binom{p}{k}^2',
              reason: 'Comparing the coefficient of $X^p$ in $(1 + X)^{2p} = (1 + X)^p (1 + X)^p$ yields Vandermonde’s identity.',
            },
            {
              math: '1 \\le k \\le p - 1 \\xrightarrow{\\text{Lem 5.11(1)}} p \\mid \\binom{p}{k} \\implies p^2 \\mid \\binom{p}{k}^2 \\implies \\binom{2p}{p} \\equiv 2 \\pmod{p^2}',
              reason: 'Every interior square vanishes modulo $p^2$, leaving only the two endpoint terms $1^2 + 1^2 = 2$.',
            },
            {
              math: '\\binom{2p}{p} = 2\\binom{2p - 1}{p - 1} \\xrightarrow{\\gcd(2, p^2) = 1} \\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^2}',
              reason: 'Since $p \\ge 3$ is odd, Thm 4.3 cancels $2$ modulo $p^2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $H_{p-1} \\equiv 0 \\pmod{p^2}$ in $\\mathbb{Z}_{(p)}$ for $p \\ge 5$',
          whyMove: 'Pair each $1/k$ with $1/(p - k)$ to pull out one explicit factor of $p$, then show the remaining inverse-square sum vanishes modulo $p$.',
          lines: [
            {
              math: '2H_{p-1} = \\sum_{k=1}^{p-1} \\left(\\frac{1}{k} + \\frac{1}{p - k}\\right) = p \\sum_{k=1}^{p-1} \\frac{1}{k(p - k)} \\qquad (\\text{in } \\mathbb{Z}_{(p)})',
              reason: 'Every denominator $k \\in \\{1, \\dots, p - 1\\}$ is coprime to $p$, so fractions compute cleanly in $\\mathbb{Z}_{(p)}$ (Lem 4.12).',
            },
            {
              math: 'k(p - k) \\equiv -k^2 \\pmod{p} \\xrightarrow{\\times p} \\frac{p}{k(p - k)} \\equiv -\\frac{p}{k^2} \\pmod{p^2}',
              reason: 'Two fractions in $\\mathbb{Z}_{(p)}$ congruent modulo $p$ become congruent modulo $p^2$ upon multiplying by $p$.',
            },
            {
              math: '\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p} \\quad (p \\ge 5)',
              reason: 'Since $k \\mapsto k^{-1}$ permutes $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ and $\\gcd(6, p) = 1$ for $p \\ge 5$, the sum vanishes mod $p$; cancelling $2$ (as $p$ is odd) yields $H_{p-1} \\equiv 0 \\pmod{p^2}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Expand $\\binom{2p - 1}{p - 1} = \\prod_{k=1}^{p-1}(1 + p/k)$ modulo $p^3$',
          whyMove: 'Discard all terms carrying $p^3$ or higher and relate the $p^2$ elementary symmetric sum back to $H_{p-1}^2$ and $\\sum 1/k^2$.',
          lines: [
            {
              math: '\\binom{2p - 1}{p - 1} = \\prod_{k=1}^{p-1} \\frac{p + k}{k} = \\prod_{k=1}^{p-1} \\left(1 + \\frac{p}{k}\\right) \\equiv 1 + p H_{p-1} + p^2 \\sum_{1 \\le i < j \\le p - 1} \\frac{1}{ij} \\pmod{p^3}',
              reason: 'Every triple or higher product of terms $p/k$ carries a factor of $p^3$ and drops out modulo $p^3$.',
            },
            {
              math: '2\\sum_{1 \\le i < j \\le p - 1} \\frac{1}{ij} = H_{p-1}^2 - \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv 0^2 - 0 = 0 \\pmod{p}',
              reason: 'Step 2 shows both $H_{p-1} \\equiv 0 \\pmod{p^2}$ and $\\sum 1/k^2 \\equiv 0 \\pmod{p}$; cancelling $2$ eliminates the $p^2$ coefficient mod $p$.',
            },
            {
              math: 'p H_{p-1} \\equiv 0 \\pmod{p^3} \\;\\land\\; p^2 \\sum_{i < j} \\frac{1}{ij} \\equiv 0 \\pmod{p^3} \\implies \\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^3}',
              reason: 'Multiplying by $2$ gives $\\binom{2p}{p} \\equiv 2 \\pmod{p^3}$ as well.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm512-p3',
        label: 'Locate the $p = 3$ breakdown:',
        prompt: 'Which exact line in Step 2 fails when $p = 3$?',
        answer: 'The evaluation $\\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p}$ fails at $p = 3$ because $3$ divides the denominator $6$ and cancels the factor $p = 3$ in the numerator: $1^2 + 2^2 = 5 \\not\\equiv 0 \\pmod{3}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did we only need $\\sum_{1 \\le i < j \\le p - 1} \\frac{1}{ij} \\equiv 0 \\pmod{p}$ (modulo $p$, not $p^2$) to make the $p^2$ term vanish modulo $p^3$?',
      answer: 'Because the elementary symmetric sum is already multiplied by $p^2$. Any integer multiple of $p$ in $\\mathbb{Z}_{(p)}$ becomes a multiple of $p^3$ once multiplied by $p^2$.',
    },
  },

  '5/lem-5.14': {
    intuition: {
      kind: 'basic',
      text: 'Over the field $\\mathbb{F}_p$, Fermat’s Little Theorem gives $X^{p-1} - 1$ all $p - 1$ nonzero roots, so it splits completely into $\\prod_{a=1}^{p-1}(X - a)$. For any exponent $k$ not divisible by $p - 1$, scaling every term of $S_k$ by a unit whose $k$-th power is not $1 \\pmod{p}$ permutes the sum unchanged and forces $S_k \\equiv 0 \\pmod{p}$ without needing primitive roots.',
    },
    statementFlow: {
      label: 'Splitting & Power Sums over $\\mathbb{F}_p$:',
      subtitle: 'for a prime $p$ and integer $k \\ge 1$',
      rows: [
        {
          badge: 'Split',
          title: 'Identical Polynomials',
          parts: [
            { type: 'pill', math: 'X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'X^p - X \\equiv \\prod_{a=0}^{p-1}(X - a) \\pmod{p}', tone: 'gold' },
          ],
        },
        {
          badge: 'Sum $S_k$',
          title: 'Dichotomy for $\\sum_{a=1}^{p-1} a^k$',
          highlight: true,
          parts: [
            { type: 'pill', math: '(p - 1) \\mid k \\implies S_k \\equiv -1 \\pmod{p}', tone: 'violet' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '(p - 1) \\nmid k \\implies S_k \\equiv 0 \\pmod{p}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Power sums $S_k = \\sum_{a=1}^{6} a^k \\bmod 7$ with scaling multiplier $c = 3$',
      caption: 'Whenever $6 \\nmid k$, we have $3^k \\not\\equiv 1 \\pmod{7}$, so $(3^k - 1)S_k \\equiv 0 \\pmod{7}$ locks $S_k \\equiv 0 \\pmod{7}$.',
      headers: ['Exponent $k$', '$6 \\mid k$?', '$3^k \\bmod 7$', 'Factor $(3^k - 1) \\bmod 7$', 'Value $S_k \\bmod 7$'],
      rows: [
        { cells: ['$1$', 'no', '$3$', '$2 \\not\\equiv 0$', '$0$ ($1 + 2 + 3 + 4 + 5 + 6 = 21$)'] },
        { cells: ['$2$', 'no', '$2$', '$1 \\not\\equiv 0$', '$0$ ($1 + 4 + 9 + 16 + 25 + 36 = 91$)'] },
        { cells: ['$3$', 'no', '$6$', '$5 \\not\\equiv 0$', '$0$ ($441 = 63 \\cdot 7$)'] },
        { cells: ['$4$', 'no', '$4$', '$3 \\not\\equiv 0$', '$0$'] },
        { cells: ['$5$', 'no', '$5$', '$4 \\not\\equiv 0$', '$0$'] },
        { cells: ['$6$', 'yes', '$1$', '$0$ (no cancellation)', '$6 \\equiv -1$ ($1 + 1 + 1 + 1 + 1 + 1 = 6$)'], highlight: true },
      ],
      footer: 'Notice that the proof does not need $c = 3$ to be a primitive root: it only needs some $c$ with $c^r \\not\\equiv 1 \\pmod{p}$, guaranteed because $X^r - 1$ has at most $r < p - 1$ roots.',
    },
    example: {
      heading: 'Evaluate two power sums modulo $p = 11$ instantly:',
      setupMath: 'S_k = \\sum_{a=1}^{10} a^k \\pmod{11} \\qquad (p - 1 = 10)',
      branches: [
        {
          pillMath: 'k = 7:\\; 10 \\nmid 7 \\implies S_7 \\equiv 0 \\pmod{11}',
          pillTone: 'blue',
          label: 'scaling by $c = 2$ gives $2^7 = 128 \\equiv 7 \\not\\equiv 1 \\pmod{11}$, forcing $6 S_7 \\equiv 0$',
        },
        {
          pillMath: 'k = 10:\\; 10 \\mid 10 \\implies S_{10} \\equiv \\sum_{a=1}^{10} 1 = 10 \\equiv -1 \\pmod{11}',
          pillTone: 'gold',
          label: 'every term reduces to $1$ by Fermat’s Little Theorem, summing to $10 \\equiv -1$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'S_7 \\equiv 0, \\qquad S_{10} \\equiv 10 \\equiv -1 \\pmod{11}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'What is the least nonnegative residue of $1^{12} + 2^{12} + 3^{12} + \\dots + 12^{12}$ modulo $13$?',
        inputPrefix: '$r =$',
        acceptedAnswers: ['12', '-1'],
        correctFeedback: 'Correct: since $p - 1 = 12$ divides $k = 12$, every term is $1 \\pmod{13}$ and the $12$ terms sum to $12 \\equiv -1 \\pmod{13}$.',
        wrongFeedback: 'Check whether $p - 1 = 12$ divides the exponent $k = 12$, then apply Lemma 5.14.',
        revealAnswer: 'Answer: $12$ (i.e., $-1 \\pmod{13}$). Since $(13 - 1) \\mid 12$, Fermat’s Little Theorem turns each of the $12$ summands into $1 \\pmod{13}$, giving sum $12$.',
      },
    },
    proof: {
      eyebrow: 'Root Cap (Lem 4.15) + FLT (Thm 5.1) + Scaling Bijection (Lem 4.9)',
      title: 'Proof of Polynomial Splitting and the Power Sum Dichotomy',
      tone: 'blue',
      steps: [
        {
          heading: '1. Split $X^{p-1} - 1$ and $X^p - X$ identically in $\\mathbb{F}_p[X]$',
          whyMove: 'Subtract two monic degree-$(p - 1)$ polynomials that share all $p - 1$ nonzero roots so the degree drops below the root count, forcing the difference to vanish identically.',
          lines: [
            {
              math: '\\deg\\!\\left((X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a)\\right) \\le p - 2 \\quad \\text{in } \\mathbb{F}_p[X]',
              reason: 'Both polynomials are monic of degree $p - 1$, so their leading $X^{p-1}$ terms cancel.',
            },
            {
              math: '\\forall\\, a \\in \\{1, \\dots, p - 1\\}:\\; (a^{p-1} - 1) - \\prod_{a\'=1}^{p-1}(a - a\') \\equiv 0 - 0 = 0 \\pmod{p}',
              reason: 'Thm 5.1(a) makes every $a \\in \\{1, \\dots, p - 1\\}$ a root of both $X^{p-1} - 1$ and the product.',
            },
            {
              math: 'p - 1 > p - 2 \\xrightarrow{\\text{Lem 4.15}} X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}',
              reason: 'Any nonzero polynomial of degree $\\le p - 2$ mod $p$ has at most $p - 2$ roots (Lem 4.15); multiplying by $X$ gives $X^p - X$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Evaluate $S_k = \\sum_{a=1}^{p-1} a^k \\pmod{p}$ when $(p - 1) \\mid k$',
          lines: [
            {
              math: '(p - 1) \\mid k \\implies \\forall\\, 1 \\le a \\le p - 1,\\; a^k = \\bigl(a^{p-1}\\bigr)^{k/(p-1)} \\equiv 1 \\pmod{p}',
              reason: 'Fermat’s Little Theorem sends every nonzero base to $1$ modulo $p$.',
            },
            {
              math: 'S_k = \\sum_{a=1}^{p-1} a^k \\equiv \\sum_{a=1}^{p-1} 1 = p - 1 \\equiv -1 \\pmod{p}',
              reason: 'Summing $p - 1$ copies of $1$ produces $p - 1 \\equiv -1 \\pmod{p}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove $S_k \\equiv 0 \\pmod{p}$ when $(p - 1) \\nmid k$ via the scaling trick',
          whyMove: 'Apply Lemma 4.15 to $X^r - 1$ to guarantee a unit $c \\in \\mathbb{F}_p^\\times$ with $c^k \\not\\equiv 1 \\pmod{p}$, then scale the sum $S_k$ by $c^k$ to permute its terms.',
          lines: [
            {
              math: 'r := k \\bmod (p - 1) \\in \\{1, \\dots, p - 2\\} \\implies X^r - 1 \\text{ has } \\le r < p - 1 \\text{ roots in } \\mathbb{F}_p^\\times',
              reason: 'By Lemma 4.15, at least one unit $c \\in \\{1, \\dots, p - 1\\}$ satisfies $c^k \\equiv c^r \\not\\equiv 1 \\pmod{p}$.',
            },
            {
              math: 'c^k S_k = \\sum_{a=1}^{p-1} (ca)^k \\equiv \\sum_{a=1}^{p-1} a^k = S_k \\pmod{p}',
              reason: 'Since $p \\nmid c$, multiplication by $c$ permutes $\\{1, \\dots, p - 1\\}$ modulo $p$ (Lem 4.9(2)).',
            },
            {
              math: '(c^k - 1)S_k \\equiv 0 \\pmod{p} \\;\\land\\; p \\nmid (c^k - 1) \\xrightarrow{\\text{Lem 2.6}} S_k \\equiv 0 \\pmod{p}',
              reason: 'Because $c^k - 1 \\not\\equiv 0 \\pmod{p}$, Euclid’s Lemma forces $S_k \\equiv 0 \\pmod{p}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem514-wilson',
        label: 'Recovering Wilson’s Theorem:',
        prompt: 'How does setting $X = 0$ in $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$ immediately recover Wilson’s Theorem?',
        answer: 'Evaluating at $X = 0$ yields $-1 \\equiv (-1)^{p-1}(p - 1)! \\pmod{p}$. For every odd prime $p$, $(-1)^{p-1} = +1$ gives $(p - 1)! \\equiv -1 \\pmod{p}$, while $p = 2$ gives $1! = 1 \\equiv -1 \\pmod{2}$ directly.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what happens if we sum $S_k$ modulo $p$ over $k = 0$ (where $0^0$ is excluded and $a^0 = 1$ for $1 \\le a \\le p - 1$)?',
      answer: 'Since $(p - 1) \\mid 0$ and every $a^0 = 1$, we still get $\\sum_{a=1}^{p-1} a^0 = p - 1 \\equiv -1 \\pmod{p}$, agreeing cleanly with the $(p - 1) \\mid k$ branch of Lemma 5.14.',
    },
  },

  '5/lem-5.16': {
    intuition: {
      kind: 'basic',
      text: 'Just as in Wilson’s Theorem, pairing every unit $a$ with its modular inverse cancels all elements of order greater than $2$ from $P_n$, leaving only the product of the self-inverse roots of $a^2 \\equiv 1 \\pmod{n}$. Whenever only the two roots $\\pm 1$ exist, their product is $-1$; as soon as four or more self-inverse roots exist, pairing each root with its negative multiplies out to $(-1)^{\\text{even}} = +1$.',
    },
    statementFlow: {
      label: 'Gauss–Wilson Classification:',
      subtitle: 'for $n \\ge 2$ and $P_n := \\prod_{1 \\le a \\le n,\\; \\gcd(a, n) = 1} a$',
      rows: [
        {
          badge: '$-1$',
          title: 'Cyclic Unit Groups',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\in \\{2, 4, p^k, 2p^k\\} \\; (p \\text{ odd prime},\\; k \\ge 1)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'P_n \\equiv -1 \\pmod{n}', tone: 'green' },
          ],
        },
        {
          badge: '$+1$',
          title: 'All Other Moduli $n \\ge 2$',
          parts: [
            { type: 'pill', math: 'n \\notin \\{2, 4, p^k, 2p^k\\}', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'P_n \\equiv +1 \\pmod{n}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How the $2$-torsion subgroup $S_n = \\{a : a^2 \\equiv 1 \\pmod{n}\\}$ determines $P_n \\bmod n$',
      caption: 'Every pair $\\{a, -a\\} \\subset S_n$ multiplies to $-a^2 \\equiv -1$, so $P_n \\equiv (-1)^{|S_n|/2} \\pmod{n}$ for $n \\ge 3$.',
      headers: ['Modulus $n$', 'Factorization', 'Self-inverses $S_n$', '$|S_n|$', 'Unit product $P_n \\bmod n$'],
      rows: [
        { cells: ['$4$', '$2^2$', '$\\{1, 3\\}$', '$2$', '$1 \\cdot 3 = 3 \\equiv -1$'] },
        { cells: ['$9$', '$3^2$', '$\\{1, 8\\}$', '$2$', '$1 \\cdot 2 \\cdot 4 \\cdot 5 \\cdot 7 \\cdot 8 \\equiv 8 \\equiv -1$'] },
        { cells: ['$14$', '$2 \\cdot 7$', '$\\{1, 13\\}$', '$2$', '$1 \\cdot 3 \\cdot 5 \\cdot 9 \\cdot 11 \\cdot 13 \\equiv 13 \\equiv -1$'], highlight: true },
        { cells: ['$8$', '$2^3$', '$\\{1, 3, 5, 7\\}$', '$4$', '$105 \\equiv +1$'] },
        { cells: ['$12$', '$2^2 \\cdot 3$', '$\\{1, 5, 7, 11\\}$', '$4$', '$385 \\equiv +1$'], highlight: true },
        { cells: ['$16$', '$2^4$', '$\\{1, 7, 9, 15\\}$', '$4$', '$2027025 \\equiv +1$'] },
      ],
      footer: 'Observe that the moduli with $P_n \\equiv -1 \\pmod{n}$ are precisely $\\{2, 4, p^k, 2p^k\\}$, the exact list of moduli whose unit group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ is cyclic.',
    },
    example: {
      heading: 'Contrast $n = 14$ ($2p$) with $n = 12$ ($4 \\cdot 3$) directly:',
      setupMath: 'P_{14} \\bmod 14 \\qquad \\text{vs.} \\qquad P_{12} \\bmod 12',
      branches: [
        {
          pillMath: 'U_{14} = \\{1, 3, 5, 9, 11, 13\\}:\\; (3 \\cdot 5)(9 \\cdot 11) \\equiv 1 \\cdot 1 \\implies P_{14} \\equiv 1 \\cdot 13 \\equiv -1 \\pmod{14}',
          pillTone: 'blue',
          label: 'only $1$ and $13$ are self-inverse modulo $14 = 2 \\cdot 7$',
        },
        {
          pillMath: 'U_{12} = \\{1, 5, 7, 11\\} = S_{12}:\\; (1 \\cdot 11)(5 \\cdot 7) \\equiv (-1)(-1) = +1 \\pmod{12}',
          pillTone: 'gold',
          label: 'all four units square to $1$ mod $12$, forming two $(-1)$ pairs',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: 'P_{14} \\equiv -1 \\pmod{14}, \\qquad P_{12} \\equiv +1 \\pmod{12}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $P_{18} \\bmod 18$ using Gauss’s classification (note $18 = 2 \\cdot 3^2$). Enter the least nonnegative residue in $\\{0, \\dots, 17\\}$:',
        inputPrefix: '$P_{18} \\equiv$',
        acceptedAnswers: ['17', '-1'],
        correctFeedback: 'Correct: $18 = 2 \\cdot 3^2$ has the form $2p^k$ ($p = 3$), so $P_{18} \\equiv -1 \\equiv 17 \\pmod{18}$ (check: $1 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 \\cdot 17 = 85085 = 4726(18) + 17$).',
        wrongFeedback: 'Check whether $18 = 2 \\cdot 3^2$ belongs to $\\{2, 4, p^k, 2p^k\\}$, then convert $-1$ to its least nonnegative residue modulo $18$.',
        revealAnswer: 'Answer: $17$ (i.e., $-1 \\pmod{18}$). Because $18 = 2 \\cdot 3^2$ is of the form $2p^k$, Lemma 5.16 gives $P_{18} \\equiv -1 \\equiv 17 \\pmod{18}$.',
      },
    },
    proof: {
      eyebrow: 'Inverse Pairing + Prime-Power $2$-Torsion + CRT (Thm 4.7)',
      title: 'Proof of Gauss’s Generalization of Wilson’s Theorem',
      tone: 'violet',
      steps: [
        {
          heading: '1. Cancel non-self-inverse pairs so $P_n \\equiv \\prod_{a \\in S_n} a \\pmod{n}$',
          whyMove: 'Pair each unit $a$ with $a^{-1}$ (Thm 4.5); every pair with $a \\not\\equiv a^{-1}$ multiplies to $1$, isolating the $2$-torsion subgroup $S_n$.',
          lines: [
            {
              math: 'S_n := \\{a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : a^2 \\equiv 1 \\pmod{n}\\}',
              reason: 'These are the units equal to their own multiplicative inverse modulo $n$.',
            },
            {
              math: 'P_n = \\prod_{a \\in S_n} a \\cdot \\prod_{\\{a, a^{-1}\\},\\; a \\not\\equiv a^{-1}} (a a^{-1}) \\equiv \\prod_{a \\in S_n} a \\pmod{n}',
              reason: 'Every non-self-inverse pair contributes $1 \\pmod{n}$ to the product.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Classify $S_{p^k}$ and $P_{p^k}$ on prime powers $p^k$',
          whyMove: 'Separate odd prime powers (where $a - 1$ and $a + 1$ cannot both be divisible by $p$) from powers of $2$ (where $2$ divides both).',
          lines: [
            {
              math: 'p \\text{ odd}:\\; p^k \\mid (a - 1)(a + 1),\\; \\gcd(a - 1, a + 1) \\mid 2 \\implies p^k \\mid (a - 1) \\text{ or } p^k \\mid (a + 1)',
              reason: 'Since $p$ is odd, $p$ cannot divide both factors, so $S_{p^k} = \\{1, -1\\}$ and $P_{p^k} \\equiv -1 \\pmod{p^k}$.',
            },
            {
              math: 'n = 2:\\; P_2 = 1 \\equiv -1 \\pmod{2}; \\qquad n = 4:\\; P_4 = 1 \\cdot 3 \\equiv -1 \\pmod{4}',
              reason: 'Check $2^1$ and $2^2$ directly.',
            },
            {
              math: 'k \\ge 3,\\; a \\text{ odd}:\\; \\gcd(a - 1, a + 1) = 2 \\implies 2^{k-1} \\mid (a - 1) \\text{ or } 2^{k-1} \\mid (a + 1) \\implies S_{2^k} = \\{\\pm 1,\\; 2^{k-1} \\pm 1\\}',
              reason: 'Four distinct roots multiply to $(-1)\\bigl(2^{2k-2} - 1\\bigr) \\equiv +1 \\pmod{2^k}$ because $2k - 2 \\ge k$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Combine prime powers via CRT (Theorem 4.7)',
          whyMove: 'Factor $S_n \\cong S_{p^k} \\times S_{n/p^k}$ for each prime power $p^k \\parallel n$ so each component contributes its product raised to the size of the complementary $2$-torsion group.',
          lines: [
            {
              math: 'n = 2p^k:\\; S_{2p^k} \\cong S_2 \\times S_{p^k} \\implies |S_{2p^k}| = 1 \\cdot 2 = 2 \\implies S_{2p^k} = \\{1, -1\\} \\implies P_{2p^k} \\equiv -1 \\pmod{2p^k}',
              reason: 'Because $S_2 = \\{1\\}$ has size $1$, adding a single factor of $2$ creates no new square roots of $1$.',
            },
            {
              math: 'p^k \\parallel n:\\; P_n \\equiv \\bigl(P_{p^k}\\bigr)^{|S_{n/p^k}|} \\pmod{p^k}',
              reason: 'By CRT, each element of $S_{p^k}$ pairs with every element of $S_{n/p^k}$, appearing $|S_{n/p^k}|$ times modulo $p^k$.',
            },
            {
              math: 'n \\notin \\{2, 4, p^k, 2p^k\\} \\implies \\text{either } n = 2^k \\; (k \\ge 3) \\text{ or } \\forall\\, p^k \\parallel n,\\; 2 \\mid |S_{n/p^k}| \\implies P_n \\equiv +1 \\pmod{n}',
              reason: 'Whenever $n$ has at least two prime powers $\\ge 3$, every complementary group $S_{n/p^k}$ has even order $\\ge 2$, forcing $(\\pm 1)^{\\text{even}} = +1$ at every prime power $p^k \\parallel n$ and hence modulo $n$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem516-2pk',
        label: 'Why $2p^k$ behaves differently from $4p^k$:',
        prompt: 'Why does $P_{2p^k} \\equiv -1 \\pmod{2p^k}$ hold while $P_{4p^k} \\equiv +1 \\pmod{4p^k}$ for every odd prime $p$?',
        answer: 'Because $|S_2| = 1$, CRT gives $|S_{2p^k}| = |S_2| \\cdot |S_{p^k}| = 1 \\cdot 2 = 2$, leaving only $\\pm 1$. By contrast, $|S_4| = 2$, so $|S_{4p^k}| = 2 \\cdot 2 = 4$, pairing the four involutions into $(-1)(-1) = +1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for $n = 2$, we have $+1 \\equiv -1 \\pmod{2}$. Why does Lemma 5.16 list $n = 2$ inside the $-1$ case $\\{2, 4, p^k, 2p^k\\}$?',
      answer: 'At $n = 2$, $P_2 = 1 \\equiv -1 \\pmod{2}$ holds literally, and placing $n = 2$ in $\\{2, 4, p^k, 2p^k\\}$ makes the $-1$ list coincide identically with the classification of moduli admitting primitive roots (cyclic unit groups $(\\mathbb{Z}/n\\mathbb{Z})^\\times$).',
    },
  },

  '5/thm-5.17': {
    intuition: {
      kind: 'key-tip',
      text: 'Euler’s $\\varphi(n)$ multiplies prime-power periods, whereas CRT synchronizes simultaneous congruences $a^m \\equiv 1 \\pmod{p_i^{e_i}}$ at their least common multiple $\\operatorname{lcm}$. Taking $\\lambda(2^k) = 2^{k-2}$ for $k \\ge 3$ and taking the $\\operatorname{lcm}$ across prime powers yields the exact smallest universal exponent of $(\\mathbb{Z}/n\\mathbb{Z})^\\times$.',
    },
    statementFlow: {
      label: 'Carmichael’s Function $\\lambda(n)$:',
      subtitle: 'smallest $m \\ge 1$ with $a^m \\equiv 1 \\pmod{n}$ for every $\\gcd(a, n) = 1$',
      rows: [
        {
          badge: 'Powers of $2$',
          title: 'Halving at $k \\ge 3$',
          parts: [
            { type: 'pill', math: '\\lambda(1) = \\lambda(2) = 1,\\; \\lambda(4) = 2', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\lambda(2^k) = 2^{k-2} \\quad (k \\ge 3)', tone: 'gold' },
          ],
        },
        {
          badge: 'Odd $p^k$',
          title: 'Matches Totient',
          parts: [
            { type: 'pill', math: '\\lambda(p^k) = \\varphi(p^k) = p^{k-1}(p - 1)', tone: 'blue' },
          ],
        },
        {
          badge: 'General $n$',
          title: 'LCM-Multiplicative',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\lambda\\!\\left(\\prod_{i=1}^{r} p_i^{e_i}\\right) = \\operatorname{lcm}\\!\\bigl(\\lambda(p_1^{e_1}), \\dots, \\lambda(p_r^{e_r})\\bigr)', tone: 'green' },
            { type: 'connector', text: 'with' },
            { type: 'pill', math: '\\lambda(n) \\mid \\varphi(n)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Comparing Euler’s $\\varphi(n)$ against Carmichael’s exact exponent $\\lambda(n)$',
      caption: 'Unlike $\\varphi(n)$, Carmichael’s exponent $\\lambda(n)$ is always attained by an explicit witness unit $g \\bmod n$.',
      headers: ['Modulus $n$', 'Prime powers', '$\\varphi(n)$', '$\\lambda(n) = \\operatorname{lcm}_i \\lambda(p_i^{e_i})$', 'Witness achieving order $\\lambda(n)$'],
      rows: [
        { cells: ['$8$', '$2^3$', '$4$', '$2^{3-2} = 2$', '$g = 3$ ($3^2 = 9 \\equiv 1 \\pmod{8}$)'] },
        { cells: ['$15$', '$3 \\cdot 5$', '$8$', '$\\operatorname{lcm}(2, 4) = 4$', '$g = 2$ ($2^4 = 16 \\equiv 1 \\pmod{15}$)'] },
        { cells: ['$16$', '$2^4$', '$8$', '$2^{4-2} = 4$', '$g = 5$ ($5^2 = 25 \\equiv 9,\\; 5^4 \\equiv 1 \\pmod{16}$)'] },
        { cells: ['$40$', '$2^3 \\cdot 5$', '$16$', '$\\operatorname{lcm}(2, 4) = 4$', '$g = 3$ ($3^2 = 9,\\; 3^4 = 81 \\equiv 1 \\pmod{40}$)'], highlight: true },
        { cells: ['$100$', '$2^2 \\cdot 5^2$', '$40$', '$\\operatorname{lcm}(2, 20) = 20$', '$g = 3$ ($\\operatorname{ord}_{100}(3) = 20$)'] },
      ],
      footer: 'Notice $n = 40$: $\\lambda(40) = 4$ cuts Euler’s exponent $\\varphi(40) = 16$ by a factor of $4$, and $a^4 \\equiv 1 \\pmod{40}$ holds for every coprime $a$.',
    },
    example: {
      heading: 'Accelerate modular exponentiation using $\\lambda(40) = 4$:',
      setupMath: '7^{50} \\bmod 40 \\qquad (40 = 2^3 \\cdot 5,\\; \\gcd(7, 40) = 1)',
      branches: [
        {
          pillMath: '\\lambda(40) = \\operatorname{lcm}(\\lambda(8), \\lambda(5)) = \\operatorname{lcm}(2, 4) = 4',
          pillTone: 'blue',
          label: 'four times tighter than Euler’s $\\varphi(40) = 16$',
        },
        {
          pillMath: '50 = 12(4) + 2 \\implies 7^{50} = (7^4)^{12} \\cdot 7^2 \\equiv 1 \\cdot 49 \\equiv 9 \\pmod{40}',
          pillTone: 'gold',
          label: 'direct check: $7^2 = 49 \\equiv 9$, $7^4 \\equiv 81 \\equiv 1 \\pmod{40}$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '7^{50} \\equiv 9 \\pmod{40}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute Carmichael’s reduced totient $\\lambda(72)$ using $72 = 2^3 \\cdot 3^2$:',
        inputPrefix: '$\\lambda(72) =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $\\lambda(8) = 2^{3-2} = 2$ and $\\lambda(9) = \\varphi(9) = 6$, so $\\lambda(72) = \\operatorname{lcm}(2, 6) = 6$ (compared to $\\varphi(72) = 24$).',
        wrongFeedback: 'Compute $\\lambda(2^3) = 2$ and $\\lambda(3^2) = 6$, then take their least common multiple (not their product).',
        revealAnswer: 'Answer: $6$. Since $72 = 2^3 \\cdot 3^2$, Theorem 5.17 gives $\\lambda(72) = \\operatorname{lcm}(\\lambda(8), \\lambda(9)) = \\operatorname{lcm}(2, 6) = 6$.',
      },
    },
    proof: {
      eyebrow: 'Binary Lifting Induction + CRT Synchronization (Thm 4.7)',
      title: 'Proof of the Formula & Minimality of $\\lambda(n)$',
      tone: 'gold',
      steps: [
        {
          heading: '1. Prove $\\lambda(2^k) = 2^{k-2}$ for $k \\ge 3$ by induction and the witness $5$',
          whyMove: 'First show every odd square is $1 \\pmod{8}$ and double the exponent by squaring; then track the exact power of $2$ dividing $5^{2^{k-3}} - 1$ to prove no smaller exponent works.',
          lines: [
            {
              math: 'a \\text{ odd} \\implies a \\equiv \\pm 1, \\pm 3 \\pmod{8} \\implies a^2 \\equiv 1 \\pmod{8}',
              reason: 'Squaring the four odd residue classes modulo $8$ gives $1$ and $9 \\equiv 1$, establishing the base case $k = 3$.',
            },
            {
              math: 'a^{2^{k-2}} = 1 + 2^k t \\implies a^{2^{k-1}} = 1 + 2^{k+1} t + 2^{2k} t^2 \\equiv 1 \\pmod{2^{k+1}}',
              reason: 'For $k \\ge 3$, $2k \\ge k + 3 > k + 1$, closing the upper-bound induction.',
            },
            {
              math: '5^{2^0} = 1 + 2^2,\\quad 5^{2^{k-3}} = 1 + 2^{k-1} t \\; (t \\text{ odd}) \\implies 5^{2^{k-2}} = 1 + 2^k t(1 + 2^{k-2} t)',
              reason: 'Since $1 + 2^{k-2}t$ is odd for $k \\ge 3$, induction gives $5^{2^{k-3}} \\equiv 1 + 2^{k-1} \\not\\equiv 1 \\pmod{2^k}$, so the least positive period of $5$ mod $2^k$ is $2^{k-2}$, forcing $\\lambda(2^k) = 2^{k-2}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Combine prime powers via CRT into $\\lambda(n) = \\operatorname{lcm}_{p^k \\parallel n} \\lambda(p^k)$',
          whyMove: 'By CRT, a universal exponent modulo $n$ is a common multiple of the prime-power universal exponents; gluing maximal-order witnesses via CRT proves the least common multiple is minimal.',
          lines: [
            {
              math: '\\bigl(\\forall\\, \\gcd(a, n) = 1:\\; a^m \\equiv 1 \\pmod{n}\\bigr) \\iff \\forall\\, p^k \\parallel n,\\; \\bigl(\\forall\\, p \\nmid a:\\; a^m \\equiv 1 \\pmod{p^k}\\bigr)',
              reason: 'Theorem 4.7 identifies units modulo $n$ bijectively with tuples of units modulo each prime power $p^k \\parallel n$.',
            },
            {
              math: '\\forall\\, p^k \\parallel n,\\; \\lambda(p^k) \\mid m \\iff \\operatorname{lcm}_{p^k \\parallel n} \\lambda(p^k) \\mid m',
              reason: 'For odd $p^k$, a witness of exact order $\\varphi(p^k)$ exists (proved independently later in Ch. 9, Thm 9.9), so $\\lambda(p^k) = \\varphi(p^k)$, and maximal-order witnesses force $\\operatorname{lcm}_{p^k \\parallel n} \\lambda(p^k)$ as the exact minimum.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Establish $\\lambda(n) \\mid \\varphi(n)$ and classify when $\\lambda(n) = \\varphi(n)$',
          lines: [
            {
              math: '\\forall\\, p^k \\parallel n:\\; \\lambda(p^k) \\mid \\varphi(p^k) \\mid \\varphi(n) \\implies \\lambda(n) = \\operatorname{lcm}_{p^k \\parallel n} \\lambda(p^k) \\mid \\varphi(n)',
              reason: 'Since $\\varphi(n) = \\prod_{p^k \\parallel n} \\varphi(p^k)$ is a common multiple of every $\\lambda(p^k)$, it is a multiple of their $\\operatorname{lcm}$.',
            },
            {
              math: '8 \\mid n \\implies \\lambda(2^k) = \\frac{1}{2}\\varphi(2^k); \\qquad p_1^{k_1}, p_2^{k_2} \\ge 3 \\implies 2 \\mid \\gcd\\!\\bigl(\\lambda(p_1^{k_1}), \\lambda(p_2^{k_2})\\bigr)',
              reason: 'Either $8 \\mid n$ or two prime powers $\\ge 3$ forces $\\lambda(n) < \\varphi(n)$, leaving $\\lambda(n) = \\varphi(n) \\iff n \\in \\{1, 2, 4, p^k, 2p^k\\}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm517-carm',
        label: 'Link back to Carmichael numbers:',
        prompt: 'How does $\\lambda(n)$ restate the definition of a Carmichael number in one divisibility relation?',
        answer: 'A composite integer $n > 1$ satisfies $a^{n-1} \\equiv 1 \\pmod{n}$ for every coprime base $a$ if and only if the universal exponent $\\lambda(n)$ divides $n - 1$. For instance, $\\lambda(561) = \\operatorname{lcm}(2, 10, 16) = 80 \\mid 560$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $\\lambda(15) = 4$ strictly smaller than $\\lambda(3)\\lambda(5) = 2 \\cdot 4 = 8$, even though $\\gcd(3, 5) = 1$?',
      answer: 'Because $\\lambda$ is $\\operatorname{lcm}$-multiplicative rather than product-multiplicative: $\\lambda(3) = 2$ and $\\lambda(5) = 4$ share the common factor $2$, so by the time $a^4$ reaches $1 \\pmod{5}$ it has already cycled twice through $a^2 \\equiv 1 \\pmod{3}$.',
    },
  },

  '5/thm-5.19': {
    intuition: {
      kind: 'key-tip',
      text: 'Fermat’s congruence $a^{n-1} \\equiv 1 \\pmod{n}$ alone cannot rule out Carmichael numbers because the actual order of $a$ could be a proper divisor of $n - 1$. Adding checks at $(n - 1)/q$ forces the order of $a$ to equal $n - 1$ (Lucas) or to exceed $\\sqrt{n}$ modulo every prime factor $p \\mid n$ (Pocklington and Proth), leaving no room for a proper factor.',
    },
    statementFlow: {
      label: 'Three Primality Certificates:',
      subtitle: 'for an integer $n > 1$',
      rows: [
        {
          badge: 'Lucas',
          title: 'Full Factorization of $n - 1$',
          parts: [
            { type: 'pill', math: 'a^{n-1} \\equiv 1 \\pmod{n}', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\forall q \\mid (n - 1):\\; a^{(n-1)/q} \\not\\equiv 1 \\pmod{n}', tone: 'gold' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ prime}', tone: 'green' },
          ],
        },
        {
          badge: 'Pocklington',
          title: 'Partial $n - 1 = FR$ with $F > \\sqrt{n}$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a^{n-1} \\equiv 1 \\pmod{n}', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\forall q \\mid F:\\; \\gcd(a^{(n-1)/q} - 1, n) = 1', tone: 'violet' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ prime}', tone: 'green' },
          ],
        },
        {
          badge: 'Proth',
          title: '$n = k \\cdot 2^m + 1$ ($k$ odd, $0 < k < 2^m$)',
          parts: [
            { type: 'pill', math: 'a^{(n-1)/2} \\equiv -1 \\pmod{n}', tone: 'gold' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ prime}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Three concrete certificates in action (Lucas, Pocklington, Proth)',
      cards: [
        {
          math: '\\text{Lucas on } n = 19:\\; 2^{18} \\equiv 1,\\; 2^9 \\equiv 18,\\; 2^6 \\equiv 7 \\pmod{19}',
          label: 'Prime factors of $18$ are $2, 3$; failing both $2^9$ and $2^6$ locks $\\operatorname{ord}_{19}(2) = 18$, proving $19$ prime.',
          tone: 'blue',
        },
        {
          math: '\\text{Pocklington on } n = 37:\\; F = 9 > \\sqrt{37},\\; 2^{36} \\equiv 1,\\; \\gcd(2^{12} - 1, 37) = 1',
          label: 'Using only $q = 3 \\mid F = 9$ (with $2^{12} \\equiv 26 \\pmod{37}$), every prime $p \\mid 37$ satisfies $p \\equiv 1 \\pmod{9}$, forcing $p \\ge 10 > \\sqrt{37}$.',
          tone: 'violet',
        },
        {
          math: '\\text{Proth on } n = 41 = 5 \\cdot 2^3 + 1:\\; 3^{20} \\equiv -1 \\pmod{41}',
          label: 'Since $k = 5 < 2^3 = 8$, the single check $3^5 \\equiv 38 \\to 3^{10} \\equiv 9 \\to 3^{20} \\equiv -1$ certifies $41$ prime.',
          tone: 'green',
        },
        {
          math: '\\text{Why } \\gcd \\text{ matters in Pocklington: } a^{(n-1)/q} \\not\\equiv 1 \\pmod{n} \\text{ is too weak}',
          label: 'Requiring $\\gcd(a^{(n-1)/q} - 1, n) = 1$ rules out $a^{(n-1)/q} \\equiv 1 \\pmod{p}$ at every prime divisor $p \\mid n$ simultaneously.',
          tone: 'red',
        },
      ],
    },
    example: {
      heading: 'Certify $n = 29$ by Lucas’s Converse and $n = 41$ by Proth’s Test:',
      setupMath: 'n_1 = 29 \\; (28 = 2^2 \\cdot 7,\\; a = 2), \\qquad n_2 = 41 = 5 \\cdot 2^3 + 1 \\; (a = 3)',
      branches: [
        {
          pillMath: '2^{28} \\equiv 1,\\; 2^{14} \\equiv 28 \\not\\equiv 1,\\; 2^4 = 16 \\not\\equiv 1 \\pmod{29}',
          pillTone: 'blue',
          label: 'Lucas: prime divisors of $28$ are $q \\in \\{2, 7\\}$; both $(n - 1)/q$ checks fail $\\equiv 1$',
        },
        {
          pillMath: 'k = 5 < 2^3 = 8,\\; 3^5 \\equiv 38,\\; 3^{10} \\equiv 9,\\; 3^{20} \\equiv 81 \\equiv -1 \\pmod{41}',
          pillTone: 'gold',
          label: 'Proth: one squaring chain hits $-1$ at $(41 - 1)/2 = 20$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: '29 \\text{ and } 41 \\text{ are both prime}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'To certify $n = 13$ prime via Lucas’s Converse with witness $a = 2$ ($n - 1 = 12 = 2^2 \\cdot 3$), we verify $2^{12} \\equiv 1$, $2^6 \\equiv 12 \\not\\equiv 1$, and $2^4 \\not\\equiv 1 \\pmod{13}$. What is the least nonnegative residue of $2^4$ modulo $13$?',
        inputPrefix: '$2^4 \\equiv$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $2^4 = 16 \\equiv 3 \\not\\equiv 1 \\pmod{13}$. Since neither $2^{12/2}$ nor $2^{12/3}$ is $1 \\pmod{13}$, $\\operatorname{ord}_{13}(2) = 12$ and $13$ is certified prime.',
        wrongFeedback: 'Compute $2^4 = 16$ and take its remainder upon division by $13$.',
        revealAnswer: 'Answer: $3$. Since $2^4 = 16 \\equiv 3 \\not\\equiv 1 \\pmod{13}$ and $2^6 = 64 \\equiv 12 \\not\\equiv 1 \\pmod{13}$, we have $\\operatorname{ord}_{13}(2) = 12$, certifying $13$ prime.',
      },
    },
    proof: {
      eyebrow: 'Order Divisibility + Euler’s Theorem (Thm 5.10) + Trial Factor Bound (Thm 2.4)',
      title: 'Proof of Lucas, Pocklington, and Proth Primality Certificates',
      tone: 'green',
      steps: [
        {
          heading: '1. Lucas’s Converse: force the minimal period $d := \\operatorname{ord}_n(a)$ to equal $n - 1$',
          whyMove: 'By the Well-Ordering Principle, let $d$ be the least positive exponent with $a^d \\equiv 1 \\pmod{n}$. If $d < n - 1$, some prime divisor $q$ of $(n - 1)/d$ forces $d \\mid (n - 1)/q$, contradicting the hypothesis.',
          lines: [
            {
              math: 'a^{n-1} \\equiv 1 \\pmod{n} \\implies \\gcd(a, n) = 1',
              reason: 'Any common factor of $a$ and $n$ would divide $a^{n-1}$ and $n$, hence $1$, so $a$ is a unit modulo $n$.',
            },
            {
              math: 'd := \\min\\{m \\ge 1 : a^m \\equiv 1 \\pmod{n}\\} \\implies d \\mid (n - 1),\\; d \\mid \\varphi(n)',
              reason: 'Dividing $n - 1$ and $\\varphi(n)$ (Thm 5.10) by the minimal positive exponent $d = \\operatorname{ord}_n(a)$ leaves remainder $0$ (otherwise a smaller positive exponent would give $1$).',
            },
            {
              math: 'd < n - 1 \\implies \\exists\\, q \\text{ prime}:\\; q \\mid \\frac{n - 1}{d} \\implies d \\mid \\frac{n - 1}{q} \\implies a^{(n-1)/q} \\equiv 1 \\pmod{n}',
              reason: 'This contradicts the hypothesis $a^{(n-1)/q} \\not\\equiv 1 \\pmod{n}$, forcing $d = n - 1$.',
            },
            {
              math: 'n - 1 = d \\le \\varphi(n) \\le n - 1 \\implies \\varphi(n) = n - 1 \\implies n \\text{ is prime}',
              reason: 'Every composite $n > 1$ has a prime divisor $p < n$ with $\\gcd(p, n) > 1$, forcing $\\varphi(n) \\le n - 2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Pocklington’s Theorem: force $F \\mid (p - 1)$ for every prime factor $p \\mid n$',
          whyMove: 'Work modulo an arbitrary prime divisor $p \\mid n$ and let $d_p = \\operatorname{ord}_p(a)$ be the least positive period of $a$ mod $p$; the $\\gcd$ condition keeps $a^{(n-1)/q} \\not\\equiv 1 \\pmod{p}$, forcing $d_p$ to absorb the full $q$-power part of $F$.',
          lines: [
            {
              math: 'd_p := \\operatorname{ord}_p(a); \\qquad p \\mid n \\;\\land\\; a^{n-1} \\equiv 1 \\pmod{n} \\implies p \\nmid a,\\; d_p \\mid (n - 1),\\; d_p \\mid (p - 1)',
              reason: 'Modulo prime $p$, $a^{n-1} \\equiv 1$ gives $p \\nmid a$, and combining it with Thm 5.1(a) ($a^{p-1} \\equiv 1$) forces the minimal positive exponent $d_p$ to divide both $n - 1$ and $p - 1$.',
            },
            {
              math: '\\forall q \\mid F:\\; \\gcd\\!\\bigl(a^{(n-1)/q} - 1, n\\bigr) = 1 \\implies p \\nmid \\bigl(a^{(n-1)/q} - 1\\bigr) \\implies d_p \\nmid \\frac{n - 1}{q}',
              reason: 'Since $d_p \\mid (n - 1)$ yet $d_p \\nmid (n - 1)/q$, we get $v_q(d_p) = v_q(n - 1) \\ge v_q(F)$ for every prime $q \\mid F$.',
            },
            {
              math: 'F \\mid d_p \\mid (p - 1) \\implies p \\ge F + 1 > \\sqrt{n} \\quad (\\forall\\, p \\mid n) \\implies n \\text{ is prime}',
              reason: 'By Thm 2.4, any composite $n$ has a prime divisor $p \\le \\sqrt{n}$, which is impossible here.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Proth’s Test as the $F = 2^m$ specialization of Pocklington',
          whyMove: 'Check the three Pocklington conditions with $F = 2^m$, whose sole prime factor is $q = 2$.',
          lines: [
            {
              math: '0 < k < 2^m \\; (m \\ge 1) \\implies k \\le 2^m - 1 \\implies F^2 = (2^m)^2 \\ge (k + 1)2^m > k \\cdot 2^m + 1 = n \\implies F > \\sqrt{n}',
              reason: 'The bound $k < 2^m$ guarantees the known $2$-power part $F = 2^m$ strictly exceeds $\\sqrt{n}$.',
            },
            {
              math: 'a^{(n-1)/2} \\equiv -1 \\pmod{n} \\implies a^{n-1} \\equiv (-1)^2 = 1 \\pmod{n}',
              reason: 'Squaring verifies the Fermat congruence $a^{n-1} \\equiv 1 \\pmod{n}$.',
            },
            {
              math: '\\gcd\\!\\bigl(a^{(n-1)/2} - 1, n\\bigr) = \\gcd(-2, n) = 1 \\xrightarrow{\\text{Step 2}} n \\text{ is prime}',
              reason: 'Since $n = k \\cdot 2^m + 1$ is odd ($m \\ge 1$), $\\gcd(-2, n) = 1$ satisfies Pocklington at $q = 2$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm519-proth-bound',
        label: 'Why $k < 2^m$ is essential in Proth’s Test:',
        prompt: 'Why does $13^{42} \\equiv -1 \\pmod{85}$ fail to prove $n = 85 = 21 \\cdot 2^2 + 1$ prime?',
        answer: 'Here $k = 21 > 2^2 = 4$, violating $k < 2^m$ so $F = 4 < \\sqrt{85} \\approx 9.22$. Pocklington still forces every prime factor $p \\mid 85$ to satisfy $p \\equiv 1 \\pmod{4}$, which $85 = 5 \\cdot 17$ obeys easily ($13^{42} \\equiv -1$ modulo both $5$ and $17$). Without $F > \\sqrt{n}$, composite factorizations survive.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did we never need to assume $n$ is prime before writing $\\operatorname{ord}_n(a)$ in Step 1 of Lucas’s Converse?',
      answer: 'Because $a^{n-1} \\equiv 1 \\pmod{n}$ immediately gives $\\gcd(a, n) = 1$ (any common divisor $g$ of $a$ and $n$ would divide $a^{n-1}$ and hence $1$), so the set $\\{m \\ge 1 : a^m \\equiv 1 \\pmod{n}\\}$ is nonempty and has a least positive element $d = \\operatorname{ord}_n(a)$ by the Well-Ordering Principle, without assuming primality.',
    },
  },
};
