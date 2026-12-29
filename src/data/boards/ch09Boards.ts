import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 18 non-LIVE theory items in Chapter 9.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch09.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH09_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '9/def-9.1': {
    intuition: {
      kind: 'basic',
      text: 'Euler’s Theorem guarantees that multiplying by a unit $a \\bmod n$ returns to $1$ after $\\varphi(n)$ steps, yet many units close their cycle much sooner. The multiplicative order $\\operatorname{ord}_n(a)$ records the shortest positive return time to $1$, pinning down the true period of the powers $a^1, a^2, a^3, \\dots \\pmod{n}$.',
    },
    statementFlow: {
      label: 'Definition 9.1:',
      subtitle: 'for $n \\ge 1$ and $a \\in \\mathbb{Z}$ with $\\gcd(a, n) = 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Minimal Exponent',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(a, n) = 1', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_n(a) := \\min\\{k \\in \\mathbb{Z}_{>0} : a^k \\equiv 1 \\pmod{n}\\}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Universal Range',
          parts: [
            { type: 'pill', math: 'a^{\\varphi(n)} \\equiv 1 \\pmod{n}', tone: 'violet' },
            { type: 'connector', text: 'guarantees', tone: 'accent' },
            { type: 'pill', math: '1 \\le \\operatorname{ord}_n(a) \\le \\varphi(n)', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Trivial Modulus',
          parts: [
            { type: 'pill', math: 'n = 1', tone: 'blue' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_1(a) = 1 \\quad (\\forall\\, a \\in \\mathbb{Z})', tone: 'violet' },
          ],
        },
      ],
      caption: 'The Well-Ordering Principle (Def 1.1) applied to the nonempty set $S = \\{m \\ge 1 : a^m \\equiv 1 \\pmod{n}\\}$ guarantees that $\\operatorname{ord}_n(a)$ exists and is unique.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Power orbits modulo $n = 9$ ($\\varphi(9) = 6$): units vs. a non-coprime base',
      caption: 'Every unit $a \\in (\\mathbb{Z}/9\\mathbb{Z})^\\times$ returns to $1$ within at most $\\varphi(9) = 6$ steps, while $a = 3$ shares a factor with $9$ and can never reach $1$.',
      headers: ['Base $a$', '$\\gcd(a, 9)$', 'Powers $a^1, a^2, \\dots \\bmod 9$', '$\\operatorname{ord}_9(a)$'],
      rows: [
        { cells: ['$1$', '$1$', '$1$', '$1$'] },
        { cells: ['$8 \\equiv -1$', '$1$', '$8, 1$', '$2$'] },
        { cells: ['$4$', '$1$', '$4, 7, 1$', '$3$'] },
        { cells: ['$7$', '$1$', '$7, 4, 1$', '$3$'] },
        { cells: ['$2$', '$1$', '$2, 4, 8, 7, 5, 1$', '$6 = \\varphi(9)$'], highlight: true },
        { cells: ['$3$', '$3 > 1$', '$3, 0, 0, 0, \\dots$', 'undefined (never hits $1$)'] },
      ],
      footer: 'Notice that all unit orders modulo $9$ ($1, 2, 3, 6$) divide $\\varphi(9) = 6$, whereas $3$ collapses to $0 \\pmod{9}$ because $\\gcd(3, 9) = 3$.',
    },
    example: {
      heading: 'Find the exact order $\\operatorname{ord}_{21}(2)$ and compare it with $\\varphi(21) = 12$:',
      setupMath: 'n = 21 = 3 \\cdot 7, \\qquad a = 2, \\qquad \\gcd(2, 21) = 1, \\qquad \\varphi(21) = 12',
      branches: [
        {
          pillMath: '2^1\\!=\\!2,\\; 2^2\\!=\\!4,\\; 2^3\\!=\\!8,\\; 2^4\\!=\\!16,\\; 2^5\\!\\equiv\\!11,\\; 2^6\\!=\\!64 \\equiv 1 \\pmod{21}',
          pillTone: 'blue',
          label: 'none of the exponents $1, 2, 3, 4, 5$ lands on $1 \\pmod{21}$, and $k = 6$ is the first hit',
        },
        {
          pillMath: '\\operatorname{ord}_3(2) = 2,\\quad \\operatorname{ord}_7(2) = 3 \\implies \\operatorname{lcm}(2, 3) = 6 < 12 = \\varphi(21)',
          pillTone: 'gold',
          label: 'by CRT, $2^k \\equiv 1 \\pmod{21}$ holds iff $2 \\mid k$ and $3 \\mid k$, capping the order at $6$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\operatorname{ord}_{21}(2) = 6',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the exact multiplicative order $\\operatorname{ord}_{11}(3)$ by listing powers of $3$ modulo $11$ until the first $1$:',
        inputPrefix: '$\\operatorname{ord}_{11}(3) =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $3^1 = 3$, $3^2 = 9$, $3^3 = 27 \\equiv 5$, $3^4 \\equiv 15 \\equiv 4$, and $3^5 \\equiv 12 \\equiv 1 \\pmod{11}$, so $\\operatorname{ord}_{11}(3) = 5$.',
        wrongFeedback: 'Multiply by $3$ step by step modulo $11$: $3, 9, 5, 4, \\dots$ and stop at the first exponent giving $1 \\pmod{11}$.',
        revealAnswer: 'Answer: $5$. The successive powers of $3$ modulo $11$ are $3, 9, 5, 4, 1$, so the least positive exponent giving $1$ is $5$.',
      },
    },
    proof: {
      eyebrow: 'Euler’s Theorem (Thm 5.10) + Well-Ordering Principle (Def 1.1)',
      title: 'Existence, Bounds, and Coprimality Requirement of $\\operatorname{ord}_n(a)$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show the set of returning exponents is nonempty and bounded above by $\\varphi(n)$',
          whyMove: 'To apply the Well-Ordering Principle to the positive integers $m$ with $a^m \\equiv 1 \\pmod{n}$, we exhibit one explicit witness $m = \\varphi(n)$.',
          lines: [
            {
              math: 'S := \\{m \\in \\mathbb{Z}_{>0} : a^m \\equiv 1 \\pmod{n}\\}',
              reason: 'Collect every positive exponent $m$ that sends $a^m$ back to the identity class $1 \\pmod{n}$.',
            },
            {
              math: '\\gcd(a, n) = 1 \\xRightarrow{\\text{Thm 5.10}} a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\implies \\varphi(n) \\in S',
              reason: 'Euler’s Theorem places the positive integer $\\varphi(n)$ inside $S$, proving $S \\neq \\emptyset$.',
              highlight: true,
            },
            {
              math: 'k := \\min S \\text{ exists and is unique} \\implies 1 \\le \\operatorname{ord}_n(a) = k \\le \\varphi(n)',
              reason: 'Every nonempty subset of $\\mathbb{Z}_{>0}$ has a unique least element by the Well-Ordering Principle (Def 1.1), and $k \\le \\varphi(n)$ since $\\varphi(n) \\in S$.',
            },
          ],
        },
        {
          heading: '2. Verify the boundary case $n = 1$ and why $\\gcd(a, n) > 1$ has no order',
          whyMove: 'Check why coprimality is not optional: a common divisor $\\gcd(a, n) > 1$ persists in every positive power $a^k$ and blocks $a^k - 1$ from being divisible by $n$.',
          lines: [
            {
              math: 'n = 1 \\implies 1 \\mid (a^1 - 1) \\implies a^1 \\equiv 1 \\pmod{1} \\implies \\operatorname{ord}_1(a) = 1',
              reason: 'Modulo $1$, every integer is congruent to $1$, so the minimal positive exponent is $1$ for all $a \\in \\mathbb{Z}$.',
            },
            {
              math: '\\gcd(a, n) > 1,\\; k \\ge 1,\\; a^k \\equiv 1 \\pmod{n} \\implies \\gcd(a, n) \\mid a^k \\;\\land\\; \\gcd(a, n) \\mid (a^k - 1) \\implies \\gcd(a, n) \\mid 1 \\; (\\bot)',
              reason: 'If $\\gcd(a, n) > 1$, then it divides both $a^k$ and $a^k - 1$, forcing the contradiction $\\gcd(a, n) \\mid 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Record the distinction between a witness $a^m \\equiv 1$ and the minimal order',
          lines: [
            {
              math: 'a^m \\equiv 1 \\pmod{n} \\; (m \\ge 1) \\iff m \\in S \\implies \\operatorname{ord}_n(a) \\le m',
              reason: 'Finding one exponent $m$ with $a^m \\equiv 1 \\pmod{n}$ only places $m$ inside $S$; minimality still requires ruling out smaller positive exponents.',
            },
            {
              math: '\\operatorname{ord}_n(a) = k \\iff a^k \\equiv 1 \\pmod{n} \\;\\land\\; \\bigl(\\forall\\, 1 \\le m < k:\\; a^m \\not\\equiv 1 \\pmod{n}\\bigr)',
              reason: 'The minimal element $k = \\min S$ is characterized jointly by membership $k \\in S$ and exclusion of every strictly smaller positive integer $m$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def91-witness',
        label: 'Witness vs. exact order:',
        prompt: 'Knowing $2^{12} \\equiv 1 \\pmod{21}$ from Euler’s Theorem, why can you not conclude $\\operatorname{ord}_{21}(2) = 12$ without further work?',
        answer: 'Euler’s Theorem only guarantees $12 \\in S = \\{m \\ge 1 : 2^m \\equiv 1 \\pmod{21}\\}$. It does not rule out smaller positive exponents in $S$; indeed $2^6 = 64 = 3(21) + 1 \\equiv 1 \\pmod{21}$ already lies in $S$, making $\\operatorname{ord}_{21}(2) = 6 < 12$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: modulo $12$, the powers of $6$ settle into a repeating sequence ($6^1 = 6$, $6^2 = 36 \\equiv 0$, $6^3 \\equiv 0, \\dots$). Why is $\\operatorname{ord}_{12}(6)$ still undefined?',
      answer: 'Multiplicative order requires $a^k \\equiv 1 \\pmod{n}$, not merely that the sequence repeats. Because $\\gcd(6, 12) = 6 > 1$, every positive power $6^k$ is divisible by $6$, so $6^k - 1 \\equiv -1 \\pmod{6}$ can never be divisible by $12$.',
    },
  },

  '9/thm-9.2': {
    intuition: {
      kind: 'basic',
      text: 'The powers of $a$ modulo $n$ behave like a clock with exactly $k = \\operatorname{ord}_n(a)$ ticks: two powers match modulo $n$ precisely when their exponents match modulo $k$. Dividing any exponent by $k$ turns exponent congruences into divisibility, which then controls both powers $a^m$ and products $ab$ of coprime orders.',
    },
    statementFlow: {
      label: 'Four Order Laws:',
      subtitle: 'for $\\gcd(a, n) = 1$ with $k = \\operatorname{ord}_n(a)$',
      rows: [
        {
          badge: '(1)',
          title: 'Divisibility Criterion',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a^m \\equiv 1 \\pmod{n}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'k \\mid m', tone: 'green' },
            { type: 'connector', text: 'in particular' },
            { type: 'pill', math: 'k \\mid \\varphi(n),\\; \\operatorname{ord}_n(a^{-1}) = k', tone: 'violet' },
          ],
        },
        {
          badge: '(2)',
          title: 'Exact Periodicity',
          parts: [
            { type: 'pill', math: 'a^i \\equiv a^j \\pmod{n}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'i \\equiv j \\pmod{k}', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Order of a Power',
          highlight: true,
          parts: [
            { type: 'pill', math: 'm \\ge 1', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_n(a^m) = \\frac{k}{\\gcd(m, k)}', tone: 'gold' },
          ],
        },
        {
          badge: '(4)',
          title: 'Coprime-Order Product',
          parts: [
            { type: 'pill', math: '\\ell = \\operatorname{ord}_n(b),\\; \\gcd(k, \\ell) = 1', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_n(ab) = k\\ell', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Power-order formula on $\\operatorname{ord}_{19}(2) = 18$: stepping by $m$ divides $18$ by $\\gcd(m, 18)$',
      caption: 'Walking around an $18$-step cycle in jumps of size $m$ visits $18 / \\gcd(m, 18)$ distinct residues before returning to $1$.',
      headers: ['Exponent $m$', 'Power $2^m \\bmod 19$', '$\\gcd(m, 18)$', '$18 / \\gcd(m, 18)$', 'Observed $\\operatorname{ord}_{19}(2^m)$'],
      rows: [
        { cells: ['$1$', '$2$', '$1$', '$18$', '$18$'] },
        { cells: ['$2$', '$4$', '$2$', '$9$', '$9$'] },
        { cells: ['$3$', '$8$', '$3$', '$6$', '$6$'] },
        { cells: ['$6$', '$7$', '$6$', '$3$', '$3$ ($7^3 = 343 \\equiv 1$)'], highlight: true },
        { cells: ['$9$', '$18 \\equiv -1$', '$9$', '$2$', '$2$ ($18^2 \\equiv 1$)'], highlight: true },
        { cells: ['$12$', '$11$', '$6$', '$3$', '$3$ ($11 \\equiv 7^{-1}$)'] },
      ],
      footer: 'Notice part (4) in the highlighted rows: $7$ has order $3$ and $18$ has order $2$, with $\\gcd(3, 2) = 1$, and their product $7 \\cdot 18 \\equiv 12 \\pmod{19}$ has order $3 \\cdot 2 = 6$.',
    },
    example: {
      heading: 'Apply parts (3) and (4) inside $(\\mathbb{Z}/19\\mathbb{Z})^\\times$ using $\\operatorname{ord}_{19}(2) = 18$:',
      setupMath: '\\operatorname{ord}_{19}(2) = 18 \\qquad \\text{find } \\operatorname{ord}_{19}(7) \\text{ and } \\operatorname{ord}_{19}(12)',
      branches: [
        {
          pillMath: '2^6 = 64 \\equiv 7 \\pmod{19} \\implies \\operatorname{ord}_{19}(7) = \\frac{18}{\\gcd(6, 18)} = \\frac{18}{6} = 3',
          pillTone: 'blue',
          label: 'part (3) computes $\\operatorname{ord}_{19}(7) = 3$ directly from $7 \\equiv 2^6$ (checked by $7^3 = 343 = 18 \\cdot 19 + 1$)',
        },
        {
          pillMath: '\\operatorname{ord}_{19}(18) = 2,\\; \\gcd(3, 2) = 1 \\implies \\operatorname{ord}_{19}(7 \\cdot 18) = \\operatorname{ord}_{19}(12) = 3 \\cdot 2 = 6',
          pillTone: 'gold',
          label: 'because $\\gcd(3, 2) = 1$, part (4) multiplies the orders of $7$ and $18 \\equiv -1$ to get $\\operatorname{ord}_{19}(12) = 6$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '\\operatorname{ord}_{19}(7) = 3, \\qquad \\operatorname{ord}_{19}(12) = 6',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Given $\\operatorname{ord}_{19}(2) = 18$, use part (3) to compute $\\operatorname{ord}_{19}(2^{15})$ without expanding $2^{15}$:',
        inputPrefix: '$\\operatorname{ord}_{19}(2^{15}) =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $\\gcd(15, 18) = 3$, so $\\operatorname{ord}_{19}(2^{15}) = 18 / 3 = 6$ (and indeed $2^{15} \\equiv 12 \\pmod{19}$ has order $6$).',
        wrongFeedback: 'Apply part (3): divide $k = 18$ by $\\gcd(15, 18)$.',
        revealAnswer: 'Answer: $6$. Since $\\gcd(15, 18) = 3$, part (3) gives $\\operatorname{ord}_{19}(2^{15}) = 18 / 3 = 6$.',
      },
    },
    proof: {
      eyebrow: 'Division Algorithm (Thm 1.3) + Cancellation (Thm 4.3) + Euclid’s Lemma (Thm 1.8)',
      title: 'Proof of the Fundamental Order Divisibility Theorem',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove the Divisibility Criterion $a^m \\equiv 1 \\pmod{n} \\iff k \\mid m$ for all $m \\in \\mathbb{Z}$',
          whyMove: 'Divide $m$ by the minimal period $k$ with remainder $0 \\le (m \\bmod k) < k$; minimality of $k$ forces any returning remainder to collapse to $0$.',
          lines: [
            {
              math: 'm = k\\left\\lfloor \\frac{m}{k} \\right\\rfloor + (m \\bmod k) \\implies a^m = (a^k)^{\\lfloor m/k \\rfloor} a^{m \\bmod k} \\equiv 1^{\\lfloor m/k \\rfloor} \\cdot a^{m \\bmod k} = a^{m \\bmod k} \\pmod{n}',
              reason: 'Write $m \\ge 0$ by the Division Algorithm (Thm 1.3) with $0 \\le (m \\bmod k) < k$ and substitute $a^k \\equiv 1 \\pmod{n}$.',
            },
            {
              math: 'a^m \\equiv 1 \\pmod{n} \\implies a^{m \\bmod k} \\equiv 1 \\pmod{n} \\; (0 \\le m \\bmod k < k) \\implies (m \\bmod k) = 0 \\implies k \\mid m',
              reason: 'If $1 \\le (m \\bmod k) < k$, then $m \\bmod k$ would be a smaller positive exponent with $a^{m \\bmod k} \\equiv 1 \\pmod{n}$, contradicting $k = \\operatorname{ord}_n(a)$.',
              highlight: true,
            },
            {
              math: 'k \\mid m \\implies a^m = (a^k)^{m/k} \\equiv 1^{m/k} = 1 \\pmod{n}; \\qquad m = \\varphi(n) \\implies k \\mid \\varphi(n)',
              reason: 'The converse is immediate, and taking $m = \\varphi(n)$ in Euler’s Theorem (Thm 5.10) forces $k \\mid \\varphi(n)$.',
            },
            {
              math: 'a^{-|m|} := (a^{-1})^{|m|}:\\quad (a^{-1})^{|m|} \\equiv 1 \\pmod{n} \\iff a^{|m|} \\equiv 1 \\pmod{n} \\iff k \\mid |m|',
              reason: 'Multiplying by the unit $a^{|m|}$ shows $\\operatorname{ord}_n(a^{-1}) = k$ and extends $a^m \\equiv 1 \\iff k \\mid m$ to all $m \\in \\mathbb{Z}$.',
            },
          ],
        },
        {
          heading: '2. Deduce exact periodicity and distinctness of $1, a, \\dots, a^{k-1}$',
          lines: [
            {
              math: 'i \\ge j \\ge 0:\\quad a^i \\equiv a^j \\pmod{n} \\xLeftrightarrow{\\text{Thm 4.3}} a^{i-j} \\equiv 1 \\pmod{n} \\xLeftrightarrow{\\text{Part (1)}} k \\mid (i - j)',
              reason: 'Since $\\gcd(a^j, n) = 1$, modular cancellation divides both sides by $a^j$ cleanly, turning $a^i \\equiv a^j$ into $i \\equiv j \\pmod{k}$.',
              highlight: true,
            },
            {
              math: '0 \\le j < i \\le k - 1 \\implies 0 < i - j < k \\implies k \\nmid (i - j) \\implies a^i \\not\\equiv a^j \\pmod{n}',
              reason: 'No two exponents in $\\{0, 1, \\dots, k - 1\\}$ differ by a multiple of $k$, so the $k$ powers are pairwise incongruent modulo $n$.',
            },
          ],
        },
        {
          heading: '3. Prove $\\operatorname{ord}_n(a^m) = k / \\gcd(m, k)$ by mutual divisibility',
          whyMove: 'Prove $\\operatorname{ord}_n(a^m) = k/\\gcd(m, k)$ by showing divisibility in both directions, using $\\gcd(k/\\gcd(m, k), m/\\gcd(m, k)) = 1$ to invoke Euclid’s Lemma.',
          lines: [
            {
              math: '(a^m)^{k/\\gcd(m, k)} = (a^k)^{m/\\gcd(m, k)} \\equiv 1^{m/\\gcd(m, k)} = 1 \\pmod{n} \\implies \\operatorname{ord}_n(a^m) \\mid \\frac{k}{\\gcd(m, k)}',
              reason: 'Both $k/\\gcd(m, k)$ and $m/\\gcd(m, k)$ are positive integers, so part (1) applied to base $a^m$ forces $\\operatorname{ord}_n(a^m) \\mid (k/\\gcd(m, k))$.',
            },
            {
              math: 'a^{m\\operatorname{ord}_n(a^m)} = (a^m)^{\\operatorname{ord}_n(a^m)} \\equiv 1 \\pmod{n} \\implies k \\mid m\\operatorname{ord}_n(a^m) \\implies \\frac{k}{\\gcd(m, k)} \\mid \\frac{m}{\\gcd(m, k)}\\operatorname{ord}_n(a^m) \\xRightarrow{\\text{Thm 1.8}} \\frac{k}{\\gcd(m, k)} \\mid \\operatorname{ord}_n(a^m)',
              reason: 'Dividing $k \\mid m\\operatorname{ord}_n(a^m)$ by $\\gcd(m, k)$ makes the two quotients coprime, so Euclid’s Lemma forces $(k/\\gcd(m, k)) \\mid \\operatorname{ord}_n(a^m)$ and hence equality.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Prove $\\operatorname{ord}_n(ab) = k\\ell$ when $\\gcd(k, \\ell) = 1$',
          whyMove: 'Raise $(ab)^{\\operatorname{ord}_n(ab)} \\equiv 1$ to the $\\ell$-th power to annihilate $b^\\ell \\equiv 1$ and isolate $a^{\\ell\\operatorname{ord}_n(ab)} \\equiv 1$, then apply coprimality $\\gcd(k, \\ell) = 1$.',
          lines: [
            {
              math: '(ab)^{k\\ell} = (a^k)^\\ell (b^\\ell)^k \\equiv 1^\\ell \\cdot 1^k = 1 \\pmod{n} \\implies \\operatorname{ord}_n(ab) \\mid k\\ell',
              reason: 'Since $k\\ell$ annihilates both $a$ and $b$, part (1) gives the upper divisibility $\\operatorname{ord}_n(ab) \\mid k\\ell$.',
            },
            {
              math: '1 \\equiv \\bigl((ab)^{\\operatorname{ord}_n(ab)}\\bigr)^\\ell = a^{\\ell\\operatorname{ord}_n(ab)}(b^\\ell)^{\\operatorname{ord}_n(ab)} \\equiv a^{\\ell\\operatorname{ord}_n(ab)} \\pmod{n} \\implies k \\mid \\ell\\operatorname{ord}_n(ab) \\xRightarrow{\\gcd(k, \\ell) = 1} k \\mid \\operatorname{ord}_n(ab)',
              reason: 'Raising $(ab)^{\\operatorname{ord}_n(ab)} \\equiv 1$ to the $\\ell$-th power removes $b$, and Euclid’s Lemma cancels $\\ell$ to give $k \\mid \\operatorname{ord}_n(ab)$.',
            },
            {
              math: '\\text{Symmetrically } \\ell \\mid \\operatorname{ord}_n(ab); \\quad \\gcd(k, \\ell) = 1 \\implies k\\ell \\mid \\operatorname{ord}_n(ab) \\implies \\operatorname{ord}_n(ab) = k\\ell',
              reason: 'Two coprime divisors of $\\operatorname{ord}_n(ab)$ divide it through their product $k\\ell$ (Cor 1.9), pinning down $\\operatorname{ord}_n(ab) = k\\ell$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm92-euclid',
        label: 'Role of dividing by $\\gcd(m, k)$:',
        prompt: 'In Step 3, we had $k \\mid m\\operatorname{ord}_n(a^m)$ and divided both sides by $\\gcd(m, k)$ before invoking Euclid’s Lemma. Why was dividing out $\\gcd(m, k)$ essential?',
        answer: 'Euclid’s Lemma requires coprimality between the divisor and the factor being canceled. Before dividing by $\\gcd(m, k)$, $k$ and $m$ may share common factors, so $k \\mid m\\operatorname{ord}_n(a^m)$ does not imply $k \\mid \\operatorname{ord}_n(a^m)$; after dividing out $\\gcd(m, k)$, we have $\\gcd(k/\\gcd(m, k), m/\\gcd(m, k)) = 1$, allowing $m/\\gcd(m, k)$ to be canceled cleanly.',
      },
    ],
    thinkPrompt: {
      question: 'Think: modulo $19$, we have $\\operatorname{ord}_{19}(7) = 3$ and $\\operatorname{ord}_{19}(11) = 3$, yet what is $\\operatorname{ord}_{19}(7 \\cdot 11)$ and why does it fail to equal $3 \\cdot 3 = 9$?',
      answer: 'Because $7 \\cdot 11 = 77 = 4(19) + 1 \\equiv 1 \\pmod{19}$, we have $\\operatorname{ord}_{19}(7 \\cdot 11) = 1 \\neq 9$. Here $\\gcd(3, 3) = 3 > 1$, so the coprimality hypothesis $\\gcd(k, \\ell) = 1$ in part (4) fails and Step 4 cannot cancel $\\ell = 3$ from $3 \\mid 3\\operatorname{ord}_{19}(7 \\cdot 11)$.',
    },
  },

  '9/def-9.3': {
    intuition: {
      kind: 'basic',
      text: 'The polynomial $X^n - 1$ collects all $n$-th roots of unity together regardless of their true period. Factoring $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$ sorts those roots by their exact multiplicative order $d$, and the $n$-th cyclotomic polynomial $\\Phi_n(X)$ isolates the $\\varphi(n)$ primitive roots of exact order $n$ inside a monic polynomial with integer coefficients.',
    },
    statementFlow: {
      label: 'Definition 9.3:',
      subtitle: 'for each integer $n \\ge 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Root Definition',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\Phi_n(X) := \\prod_{\\substack{1 \\le k \\le n \\\\ \\gcd(k, n) = 1}} \\!\\bigl(X - e^{2\\pi i k / n}\\bigr)', tone: 'blue' },
            { type: 'connector', text: 'of degree', tone: 'accent' },
            { type: 'pill', math: '\\deg \\Phi_n = \\varphi(n)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Order Partition',
          highlight: true,
          parts: [
            { type: 'pill', math: 'X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\Phi_n(X) \\in \\mathbb{Z}[X] \\text{ monic}', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Möbius Form & Constant Term',
          parts: [
            { type: 'pill', math: '\\Phi_n(X) = \\prod_{d \\mid n} (X^d - 1)^{\\mu(n/d)}', tone: 'violet' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\Phi_1(0) = -1,\\; \\Phi_n(0) = +1 \\; (n \\ge 2)', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Cyclotomic polynomials $\\Phi_n(X)$ for $n \\in \\{1, 2, 3, 4, 5, 8, 10, 12\\}$',
      caption: 'Every $\\Phi_n(X)$ is monic in $\\mathbb{Z}[X]$ of degree $\\varphi(n)$, and for $n \\ge 2$ its constant term is $+1$, forcing $\\gcd(a, \\Phi_n(a)) = 1$.',
      headers: ['$n$', '$\\varphi(n)$', '$\\Phi_n(X)$', '$\\Phi_n(0)$', 'Factoring identity'],
      rows: [
        { cells: ['$1$', '$1$', '$X - 1$', '$-1$', '$X - 1 = \\Phi_1(X)$'] },
        { cells: ['$2$', '$1$', '$X + 1$', '$+1$', '$X^2 - 1 = \\Phi_1\\Phi_2$'] },
        { cells: ['$3$', '$2$', '$X^2 + X + 1$', '$+1$', '$(X^3 - 1)/(X - 1)$'] },
        { cells: ['$4$', '$2$', '$X^2 + 1$', '$+1$', '$(X^4 - 1)/(X^2 - 1)$'] },
        { cells: ['$5$', '$4$', '$X^4 + X^3 + X^2 + X + 1$', '$+1$', '$(X^5 - 1)/(X - 1)$'] },
        { cells: ['$8$', '$4$', '$X^4 + 1$', '$+1$', '$(X^8 - 1)/(X^4 - 1)$'], highlight: true },
        { cells: ['$10$', '$4$', '$X^4 - X^3 + X^2 - X + 1$', '$+1$', '$(X^5 + 1)/(X + 1)$'], highlight: true },
        { cells: ['$12$', '$4$', '$X^4 - X^2 + 1$', '$+1$', '$(X^6 + 1)/(X^2 + 1)$'], highlight: true },
      ],
      footer: 'Notice that $\\Phi_8$, $\\Phi_{10}$, and $\\Phi_{12}$ all have degree $4 = \\varphi(8) = \\varphi(10) = \\varphi(12)$, yet carry distinct primitive root sets.',
    },
    example: {
      heading: 'Construct $\\Phi_{12}(X)$ by two independent methods and test at $X = 2$:',
      setupMath: 'n = 12, \\qquad \\text{proper divisors: } \\{1, 2, 3, 4, 6\\}, \\qquad \\varphi(12) = 4',
      branches: [
        {
          pillMath: '\\Phi_{12}(X) = \\frac{X^{12} - 1}{\\Phi_1\\Phi_2\\Phi_3\\Phi_4\\Phi_6} = \\frac{(X^6 - 1)(X^6 + 1)}{(X^6 - 1)(X^2 + 1)} = \\frac{X^6 + 1}{X^2 + 1} = X^4 - X^2 + 1',
          pillTone: 'blue',
          label: 'group $\\Phi_1\\Phi_2\\Phi_3\\Phi_6 = X^6 - 1$ and divide $X^6 + 1$ by $\\Phi_4(X) = X^2 + 1$',
        },
        {
          pillMath: '\\prod_{d \\mid 12} (X^d - 1)^{\\mu(12/d)} = \\frac{(X^{12} - 1)(X^2 - 1)}{(X^6 - 1)(X^4 - 1)} = \\frac{X^6 + 1}{X^2 + 1} = X^4 - X^2 + 1',
          pillTone: 'gold',
          label: 'Möbius formula uses $\\mu(1) = \\mu(6) = +1$, $\\mu(2) = \\mu(3) = -1$, and $\\mu(4) = \\mu(12) = 0$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '\\Phi_{12}(X) = X^4 - X^2 + 1, \\qquad \\Phi_{12}(2) = 16 - 4 + 1 = 13 \\equiv 1 \\pmod{12}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using $\\Phi_{10}(X) = X^4 - X^3 + X^2 - X + 1 = \\frac{X^5 + 1}{X + 1}$, evaluate $\\Phi_{10}(2)$:',
        inputPrefix: '$\\Phi_{10}(2) =$',
        acceptedAnswers: ['11'],
        correctFeedback: 'Correct: $\\Phi_{10}(2) = 16 - 8 + 4 - 2 + 1 = 11$ (equivalently $(2^5 + 1)/(2 + 1) = 33/3 = 11$, which is prime and $\\equiv 1 \\pmod{10}$).',
        wrongFeedback: 'Substitute $X = 2$ into $X^4 - X^3 + X^2 - X + 1$, or evaluate $(2^5 + 1)/(2 + 1)$.',
        revealAnswer: 'Answer: $11$. Either $16 - 8 + 4 - 2 + 1 = 11$ or $(32 + 1)/(2 + 1) = 33/3 = 11$.',
      },
    },
    proof: {
      eyebrow: 'Root-Order Partition + Strong Induction + Möbius Inversion (Thm 6.15)',
      title: 'Integrality, Möbius Product, and Constant Term of $\\Phi_n(X)$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Partition the roots of $X^n - 1$ by exact multiplicative order',
          whyMove: 'Every $n$-th root of unity $\\zeta_n^j = e^{2\\pi i j/n}$ has a unique exact order $d \\mid n$, grouping the $n$ linear factors of $X^n - 1$ into disjoint blocks $\\Phi_d(X)$.',
          lines: [
            {
              math: '\\zeta := e^{2\\pi i j / n} \\; (1 \\le j \\le n) \\implies \\text{exact order of } \\zeta \\text{ is } d = \\frac{n}{\\gcd(j, n)} \\mid n',
              reason: 'Writing $j/n = k/d$ in lowest terms with $\\gcd(k, d) = 1$ identifies $\\zeta = e^{2\\pi i k/d}$ as a primitive $d$-th root of unity.',
            },
            {
              math: 'X^n - 1 = \\prod_{j=1}^n \\bigl(X - e^{2\\pi i j/n}\\bigr) = \\prod_{d \\mid n} \\prod_{\\substack{1 \\le k \\le d \\\\ \\gcd(k, d) = 1}} \\bigl(X - e^{2\\pi i k/d}\\bigr) = \\prod_{d \\mid n} \\Phi_d(X)',
              reason: 'Because each $n$-th root of unity belongs to $\\Phi_d(X)$ for a single divisor $d \\mid n$, the factorization holds identically in $\\mathbb{C}[X]$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $\\Phi_n(X) \\in \\mathbb{Z}[X]$ is monic of degree $\\varphi(n)$ by strong induction',
          whyMove: 'Dividing $X^n - 1 \\in \\mathbb{Z}[X]$ by the monic product $\\prod_{d \\mid n,\\; d < n} \\Phi_d(X) \\in \\mathbb{Z}[X]$ never introduces fractions, forcing the quotient $\\Phi_n(X)$ to stay in $\\mathbb{Z}[X]$.',
          lines: [
            {
              math: '\\Phi_1(X) = X - 1 \\in \\mathbb{Z}[X]; \\qquad \\prod_{d \\mid n,\\; d < n} \\Phi_d(X) \\in \\mathbb{Z}[X] \\text{ is monic}',
              reason: 'The base case $n = 1$ holds, and by strong induction every proper divisor factor $\\Phi_d(X)$ ($d < n$) is monic in $\\mathbb{Z}[X]$, so their product is monic in $\\mathbb{Z}[X]$.',
            },
            {
              math: 'X^n - 1 = \\Phi_n(X)\\!\\prod_{d \\mid n,\\; d < n} \\Phi_d(X) \\; \\text{in } \\mathbb{C}[X]',
              reason: 'Step 1 gives exact division with remainder $0$ in $\\mathbb{C}[X]$, while monic polynomial division in $\\mathbb{Z}[X]$ yields an integer quotient and integer remainder of strictly smaller degree.',
            },
            {
              math: '\\text{Uniqueness in } \\mathbb{C}[X] \\implies \\text{remainder } = 0,\\quad \\Phi_n(X) \\in \\mathbb{Z}[X] \\text{ monic},\\quad \\deg \\Phi_n = \\varphi(n)',
              reason: 'Because quotient and remainder are unique in $\\mathbb{C}[X]$, the integer remainder vanishes and the monic integer quotient equals $\\Phi_n(X)$, counting the $\\varphi(n)$ residues $k$ coprime to $n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Derive the Möbius product formula and constant term $\\Phi_n(0)$',
          whyMove: 'Apply multiplicative Möbius inversion to $X^n - 1 = \\prod_{d \\mid n} \\Phi_d(X)$ and evaluate at $X = 0$ by strong induction.',
          lines: [
            {
              math: '\\prod_{d \\mid n} (X^d - 1)^{\\mu(n/d)} = \\prod_{d \\mid n} \\prod_{j \\mid d} \\Phi_j(X)^{\\mu(n/d)} = \\prod_{j \\mid n} \\Phi_j(X)^{\\sum_{k \\mid (n/j)} \\mu(k)} = \\Phi_n(X)',
              reason: 'Swapping the product order and writing $k = n/d$ puts $\\sum_{k \\mid (n/j)} \\mu(k)$ in the exponent, which equals $1$ iff $j = n$ (Thm 6.13) and leaves only $\\Phi_n(X)$.',
            },
            {
              math: 'n \\ge 2:\\quad -1 = 0^n - 1 = \\Phi_1(0) \\cdot \\Phi_n(0) \\prod_{\\substack{d \\mid n \\\\ 1 < d < n}} \\Phi_d(0) = (-1) \\cdot \\Phi_n(0) \\cdot (+1) \\implies \\Phi_n(0) = +1',
              reason: 'Inducting on $n \\ge 2$ with $\\Phi_1(0) = -1$ forces $\\Phi_n(0) = +1$, so $\\Phi_n(X) - 1$ is divisible by $X$ in $\\mathbb{Z}[X]$ and every integer evaluation $\\Phi_n(k)$ is coprime to $k$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def93-coprime',
        label: 'Constant term consequence:',
        prompt: 'Why does $\\Phi_n(0) = +1$ for every $n \\ge 2$ imply $\\gcd(k, \\Phi_n(k)) = 1$ for every integer $k$?',
        answer: 'Because $\\Phi_n(X) \\in \\mathbb{Z}[X]$ has constant term $+1$, every nonconstant term is divisible by $X$, so $k \\mid (\\Phi_n(k) - 1)$. Any common divisor of $k$ and $\\Phi_n(k)$ therefore divides $1$, giving $\\gcd(k, \\Phi_n(k)) = 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: every $\\Phi_n(X)$ for $1 \\le n \\le 104$ has all coefficients in $\\{-1, 0, +1\\}$. Why does this pattern break at $n = 105$, and what structural property of $105$ triggers it?',
      answer: 'Because $105 = 3 \\cdot 5 \\cdot 7$ is the smallest integer divisible by three distinct odd primes, the alternating cancellations in the Möbius product can constructively align, producing coefficient $-2$ on $X^7$ and $X^{41}$ in $\\Phi_{105}(X)$. In fact, cyclotomic coefficients are unbounded as the number of distinct odd prime factors grows.',
    },
  },

  '9/thm-9.4': {
    intuition: {
      kind: 'key-tip',
      text: 'When a prime $q$ divides $\\Phi_n(a)$, it also divides $a^n - 1$, so $\\operatorname{ord}_q(a)$ divides $n$. If $q \\nmid n$, no strictly smaller divisor of $n$ can occur without forcing $q$ to divide the quotient $n/\\operatorname{ord}_q(a)$ and hence $n$, which pins $\\operatorname{ord}_q(a) = n$ and forces $q \\equiv 1 \\pmod{n}$; if $q \\mid n$, stripping $q$-powers from $n = q^r m$ reduces the order cleanly to $m$.',
    },
    statementFlow: {
      label: 'Prime Divisors of $\\Phi_n(a)$:',
      subtitle: 'for $n \\ge 1$, $a \\in \\mathbb{Z}$, and any prime $q \\mid \\Phi_n(a)$',
      rows: [
        {
          badge: '(1)',
          title: 'Prime Index $n = p$',
          parts: [
            { type: 'pill', math: 'q \\mid \\frac{a^p - 1}{a - 1} = \\Phi_p(a)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'q \\equiv 1 \\pmod{p} \\;\\lor\\; q = p', tone: 'green' },
          ],
        },
        {
          badge: '(2a)',
          title: 'Coprime Prime $q \\nmid n$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'q \\mid \\Phi_n(a) \\;\\land\\; q \\nmid n', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_q(a) = n', tone: 'gold' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: 'q \\equiv 1 \\pmod{n}', tone: 'green' },
          ],
        },
        {
          badge: '(2b)',
          title: 'General $n = q^r m$ ($q \\nmid m$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'q \\mid \\Phi_{q^r m}(a)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_q(a) = m \\;\\land\\; q \\equiv 1 \\pmod{m}', tone: 'violet' },
          ],
        },
      ],
      caption: 'Consequently, every prime divisor $q$ of $\\Phi_n(a)$ satisfies either $q \\equiv 1 \\pmod{n}$ or $q \\mid n$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Inspecting both branches ($q \\nmid n$ vs. $q \\mid n$) across five cyclotomic values',
      caption: 'Writing $n = q^r m$ with $q \\nmid m$ predicts the exact multiplicative order $\\operatorname{ord}_q(a) = m$ for every prime factor $q$.',
      headers: ['Value $\\Phi_n(a)$', 'Prime $q \\mid \\Phi_n(a)$', '$n = q^r m$', 'Exact $\\operatorname{ord}_q(a)$', 'Congruence class of $q$'],
      rows: [
        { cells: ['$\\Phi_7(2) = 127$', '$127$', '$7 = 127^0 \\cdot 7$', '$7$', '$127 = 18(7) + 1 \\equiv 1 \\pmod{7}$'] },
        { cells: ['$\\Phi_5(6) = 1555 = 5 \\cdot 311$', '$5$ and $311$', '$5^1 \\cdot 1$ and $311^0 \\cdot 5$', '$1$ and $5$', '$5 \\mid 5$; $311 \\equiv 1 \\pmod{5}$'], highlight: true },
        { cells: ['$\\Phi_6(5) = 21 = 3 \\cdot 7$', '$3$ and $7$', '$3^1 \\cdot 2$ and $7^0 \\cdot 6$', '$2$ and $6$', '$3 \\equiv 1 \\pmod{2}$; $7 \\equiv 1 \\pmod{6}$'], highlight: true },
        { cells: ['$\\Phi_{12}(3) = 73$', '$73$', '$12 = 73^0 \\cdot 12$', '$12$', '$73 = 6(12) + 1 \\equiv 1 \\pmod{12}$'] },
        { cells: ['$\\Phi_9(2) = 73$', '$73$', '$9 = 73^0 \\cdot 9$', '$9$', '$73 = 8(9) + 1 \\equiv 1 \\pmod{9}$'] },
      ],
      footer: 'Look at $\\Phi_6(5) = 21 = 3 \\cdot 7$: the prime $q = 3$ divides $n = 6$, so $r = 1$ drops the order from $6$ down to $m = 2$, matching $\\operatorname{ord}_3(5) = \\operatorname{ord}_3(2) = 2$.',
    },
    example: {
      heading: 'Classify every prime divisor of $\\Phi_6(5) = 5^2 - 5 + 1 = 21$:',
      setupMath: 'n = 6,\\; a = 5 \\implies \\Phi_6(5) = 21 = 3 \\cdot 7',
      branches: [
        {
          pillMath: 'q = 7:\\; 7 \\nmid 6 \\implies r = 0,\\; m = 6 \\implies \\operatorname{ord}_7(5) = 6,\\; 7 \\equiv 1 \\pmod{6}',
          pillTone: 'blue',
          label: 'verified: $5^1\\!=\\!5,\\; 5^2\\!\\equiv\\!4,\\; 5^3\\!\\equiv\\!6,\\; 5^4\\!\\equiv\\!2,\\; 5^5\\!\\equiv\\!3,\\; 5^6\\!\\equiv\\!1 \\pmod{7}$',
        },
        {
          pillMath: 'q = 3:\\; 6 = 3^1 \\cdot 2 \\implies r = 1,\\; m = 2 \\implies \\operatorname{ord}_3(5) = 2,\\; 3 \\equiv 1 \\pmod{2}',
          pillTone: 'gold',
          label: 'verified: $5 \\equiv 2 \\pmod{3}$ has order $2$ (not $6$), because $q = 3$ divides $n = 6$',
        },
      ],
      conclusion: {
        connector: 'verify',
        pillMath: 'q = 7 \\equiv 1 \\pmod{6}, \\qquad q = 3 \\mid 6 \\; (\\operatorname{ord}_3(5) = 2)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $\\Phi_5(3) = \\frac{3^5 - 1}{3 - 1}$ and enter its unique prime divisor $q$ (confirming $q \\equiv 1 \\pmod{5}$):',
        inputPrefix: '$q =$',
        acceptedAnswers: ['11'],
        correctFeedback: 'Correct: $\\Phi_5(3) = (243 - 1)/2 = 121 = 11^2$, whose unique prime divisor is $q = 11 \\equiv 1 \\pmod{5}$ with $\\operatorname{ord}_{11}(3) = 5$.',
        wrongFeedback: 'Evaluate $(3^5 - 1)/(3 - 1) = 242 / 2 = 121$ and factor it into primes.',
        revealAnswer: 'Answer: $11$. Since $\\Phi_5(3) = (243 - 1)/2 = 121 = 11^2$, its only prime divisor is $q = 11 = 2(5) + 1 \\equiv 1 \\pmod{5}$.',
      },
    },
    proof: {
      eyebrow: 'Quotient-Polynomial Evaluation + Frobenius Modulo $q$',
      title: 'Proof of the Cyclotomic Prime Divisor Theorem',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prime-index case $q \\mid \\Phi_p(a) = (a^p - 1)/(a - 1)$',
          whyMove: 'Since $p$ is prime, the order $\\operatorname{ord}_q(a) \\mid p$ has only two candidates: $p$ or $1$.',
          lines: [
            {
              math: 'q \\mid \\Phi_p(a) = a^{p-1} + a^{p-2} + \\dots + a + 1 \\implies \\gcd(a, q) = 1 \\;\\land\\; q \\mid (a^p - 1) \\implies \\operatorname{ord}_q(a) \\in \\{1, p\\}',
              reason: 'Because $\\Phi_p(0) = 1$, $q \\nmid a$, and $a^p \\equiv 1 \\pmod{q}$ forces $\\operatorname{ord}_q(a) \\mid p$ by Thm 9.2(1).',
            },
            {
              math: '\\operatorname{ord}_q(a) = p \\xRightarrow{\\text{Thm 9.2(1)}} p \\mid (q - 1) \\iff q \\equiv 1 \\pmod{p}',
              reason: 'When $a$ has full order $p$ modulo $q$, dividing $\\varphi(q) = q - 1$ places $q$ in $1 \\pmod{p}$.',
            },
            {
              math: '\\operatorname{ord}_q(a) = 1 \\implies a \\equiv 1 \\pmod{q} \\implies 0 \\equiv a^{p-1} + \\dots + a + 1 \\equiv \\underbrace{1 + \\dots + 1}_{p \\text{ terms}} = p \\pmod{q} \\implies q = p',
              reason: 'When $a \\equiv 1 \\pmod{q}$, all $p$ terms equal $1 \\pmod{q}$, so $q \\mid p$ forces $q = p$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. General coprime case $r = 0$ ($q \\nmid n$): force $\\operatorname{ord}_q(a) = n$',
          whyMove: 'Assume for contradiction that $\\operatorname{ord}_q(a) < n$; because $\\Phi_n(X)$ divides the geometric sum $(X^n - 1)/(X^{\\operatorname{ord}_q(a)} - 1)$ in $\\mathbb{Z}[X]$, evaluating at $X = a$ turns all $n/\\operatorname{ord}_q(a)$ terms into $1 \\pmod{q}$.',
          lines: [
            {
              math: 'q \\mid \\Phi_n(a) \\mid (a^n - 1) \\;\\land\\; \\Phi_n(0) = \\pm 1 \\implies \\gcd(a, q) = 1 \\;\\land\\; \\operatorname{ord}_q(a) \\mid n',
              reason: 'Divisibility of $a^n - 1$ gives $\\operatorname{ord}_q(a) \\mid n$, while $\\Phi_n(0) = \\pm 1$ guarantees $q \\nmid a$.',
            },
            {
              math: '\\operatorname{ord}_q(a) < n \\implies \\Phi_n(X) \\mid \\frac{X^n - 1}{X^{\\operatorname{ord}_q(a)} - 1} = 1 + X^{\\operatorname{ord}_q(a)} + X^{2\\operatorname{ord}_q(a)} + \\dots + X^{n - \\operatorname{ord}_q(a)} \\; \\text{in } \\mathbb{Z}[X]',
              reason: 'Every cyclotomic factor of $X^{\\operatorname{ord}_q(a)} - 1$ has index dividing $\\operatorname{ord}_q(a) < n$, so $\\Phi_n(X)$ remains in the monic quotient polynomial in $\\mathbb{Z}[X]$.',
            },
            {
              math: 'a^{\\operatorname{ord}_q(a)} \\equiv 1 \\pmod{q} \\implies 0 \\equiv \\underbrace{1 + 1 + \\dots + 1}_{n/\\operatorname{ord}_q(a) \\text{ terms}} = \\frac{n}{\\operatorname{ord}_q(a)} \\pmod{q} \\implies q \\mid n \\; (\\bot)',
              reason: 'This contradicts $q \\nmid n$; therefore $\\operatorname{ord}_q(a) = n$, and $n \\mid (q - 1)$ yields $q \\equiv 1 \\pmod{n}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. General ramified case $n = q^r m$ ($r \\ge 1$, $q \\nmid m$): reduce via Frobenius mod $q$',
          whyMove: 'Relate $\\Phi_n(X)$ to $\\Phi_m(X)$ using $\\Phi_m(X^{q^r}) = \\Phi_n(X)\\,\\Phi_m(X^{q^{r-1}})$, then apply Frobenius modulo $q$ to drop the $q$-power.',
          lines: [
            {
              math: 'q \\nmid m \\implies \\Phi_m(X^{q^r}) = \\Phi_m(X)\\,\\Phi_{qm}(X)\\cdots\\Phi_{q^r m}(X) = \\Phi_n(X)\\,\\Phi_m(X^{q^{r-1}})',
              reason: 'The roots of $\\Phi_m(X^{q^r})$ are precisely the roots of unity of exact order $m, qm, \\dots, q^r m$, while $\\Phi_m(X^{q^{r-1}})$ collects all orders up to $q^{r-1}m$, leaving $\\Phi_{q^r m}(X) = \\Phi_n(X)$.',
            },
            {
              math: '\\Phi_m(X)^{q^r} \\equiv \\Phi_m(X^{q^r}) = \\Phi_n(X)\\,\\Phi_m(X^{q^{r-1}}) \\equiv \\Phi_n(X)\\,\\Phi_m(X)^{q^{r-1}} \\pmod{q}',
              reason: 'Because $q$ is prime, the Freshman’s Dream applies term by term to any integer polynomial modulo $q$, turning $\\Phi_m(X^{q^r})$ into $\\Phi_m(X)^{q^r}$ and $\\Phi_m(X^{q^{r-1}})$ into $\\Phi_m(X)^{q^{r-1}}$ in $\\mathbb{F}_q[X]$.',
            },
            {
              math: '\\Phi_n(X) \\equiv \\Phi_m(X)^{\\varphi(q^r)} \\pmod{q} \\implies q \\mid \\Phi_n(a) \\implies q \\mid \\Phi_m(a) \\xRightarrow{\\text{Step 2}} \\operatorname{ord}_q(a) = m',
              reason: 'Canceling the nonzero monic polynomial $\\Phi_m(X)^{q^{r-1}}$ in $\\mathbb{F}_q[X]$ (or noting $q \\mid \\Phi_m(a)^{q^r}$) forces $q \\mid \\Phi_m(a)$ with $q \\nmid m$, returning to Step 2.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm94-ramified',
        label: 'Where $q \\nmid n$ enters Step 2:',
        prompt: 'In Step 2, assuming $\\operatorname{ord}_q(a) < n$ produced $q \\mid (n/\\operatorname{ord}_q(a))$. Why does that finish the proof when $q \\nmid n$, yet allow $\\operatorname{ord}_q(a) < n$ when $q \\mid n$?',
        answer: 'When $q \\nmid n$, dividing $n/\\operatorname{ord}_q(a)$ contradicts $q \\nmid n$, so $\\operatorname{ord}_q(a) < n$ is ruled out completely. When $q \\mid n$, we can legitimately have $q \\mid (n/\\operatorname{ord}_q(a))$: indeed for $n = q^r m$, the exact order is $m$ and $n/m = q^r$ is divisible by $q$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: at $n = 6$ and $a = 2$, we have $\\Phi_6(2) = 2^2 - 2 + 1 = 3$, whose sole prime divisor is $q = 3 \\not\\equiv 1 \\pmod{6}$. Why does this agree with Theorem 9.4?',
      answer: 'Because $q = 3$ divides $n = 6$, we are in the ramified branch $n = 3^1 \\cdot 2$ ($r = 1$, $m = 2$). Theorem 9.4 predicts $\\operatorname{ord}_3(2) = 2$ and $3 \\equiv 1 \\pmod{2}$, both of which hold exactly.',
    },
  },

  '9/thm-9.5': {
    intuition: {
      kind: 'basic',
      text: 'You do not need a prime modulus to apply multiplicative order. Working directly modulo the composite integer $a^n - 1$, every smaller positive power of $a$ minus $1$ is strictly positive and strictly smaller than $a^n - 1$, which locks $\\operatorname{ord}_{a^n - 1}(a) = n$ on sight and forces $n \\mid \\varphi(a^n - 1)$ without factoring $a^n - 1$.',
    },
    statementFlow: {
      label: 'Theorem 9.5:',
      subtitle: 'for all integers $a > 1$ and $n \\ge 1$',
      parts: [
        { type: 'pill', math: 'a > 1,\\; n \\ge 1', tone: 'blue' },
        { type: 'connector', text: 'implies', tone: 'accent' },
        { type: 'pill', math: '\\operatorname{ord}_{a^n - 1}(a) = n', tone: 'gold' },
        { type: 'connector', text: 'hence', tone: 'accent' },
        { type: 'pill', math: 'n \\mid \\varphi(a^n - 1)', tone: 'green' },
      ],
      caption: 'The proof compares the sizes of smaller positive powers of $a$ against $a^n - 1$ and applies Euler’s divisibility law $\\operatorname{ord}_{a^n - 1}(a) \\mid \\varphi(a^n - 1)$ (Thm 9.2(1)).',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Verifying $n \\mid \\varphi(a^n - 1)$ across prime, composite, and Zsigmondy-exception values',
      caption: 'Notice the first row ($2^6 - 1 = 63 = 3^2 \\cdot 7$): neither prime factor achieves order $6$ ($\\operatorname{ord}_3(2) = 2$, $\\operatorname{ord}_7(2) = 3$), yet working modulo $63$ directly still proves $6 \\mid \\varphi(63) = 36$.',
      headers: ['$(a, n)$', '$a^n - 1$', 'Factorization of $a^n - 1$', '$\\varphi(a^n - 1)$', 'Quotient $\\varphi(a^n - 1) / n$'],
      rows: [
        { cells: ['$(2, 6)$', '$63$', '$3^2 \\cdot 7$', '$6 \\cdot 6 = 36$', '$36 / 6 = 6$'], highlight: true },
        { cells: ['$(4, 3)$', '$63$', '$3^2 \\cdot 7$', '$36$', '$36 / 3 = 12$'] },
        { cells: ['$(5, 3)$', '$124$', '$2^2 \\cdot 31$', '$2 \\cdot 30 = 60$', '$60 / 3 = 20$'] },
        { cells: ['$(2, 8)$', '$255$', '$3 \\cdot 5 \\cdot 17$', '$2 \\cdot 4 \\cdot 16 = 128$', '$128 / 8 = 16$'] },
        { cells: ['$(3, 5)$', '$242$', '$2 \\cdot 11^2$', '$1 \\cdot 110 = 110$', '$110 / 5 = 22$'], highlight: true },
      ],
      footer: 'Even when $a^n - 1$ splits into many small primes, the single composite-modulus calculation $\\operatorname{ord}_{a^n - 1}(a) = n$ guarantees $n \\mid \\varphi(a^n - 1)$ in three lines.',
    },
    example: {
      heading: 'Prove $6 \\mid \\varphi(2^6 - 1)$ directly without factoring $63$, then cross-check:',
      setupMath: 'a = 2,\\; n = 6 \\implies a^n - 1 = 2^6 - 1 = 63',
      branches: [
        {
          pillMath: '2 \\cdot 2^5 - 63 = 1 \\implies \\gcd(2, 63) = 1; \\qquad 1 \\le k \\le 5 \\implies 0 < 2^k - 1 \\le 31 < 63',
          pillTone: 'blue',
          label: 'none of $2^1 - 1, \\dots, 2^5 - 1$ is divisible by $63$, while $2^6 - 1 = 63$, so $\\operatorname{ord}_{63}(2) = 6$',
        },
        {
          pillMath: '6 = \\operatorname{ord}_{63}(2) \\mid \\varphi(63); \\qquad \\text{check: } \\varphi(3^2 \\cdot 7) = 6 \\cdot 6 = 36 = 6 \\cdot 6',
          pillTone: 'gold',
          label: 'works even though neither prime factor of $63 = 3^2 \\cdot 7$ satisfies $\\operatorname{ord}_p(2) = 6$',
        },
      ],
      conclusion: {
        connector: 'prove',
        pillMath: '6 \\mid \\varphi(2^6 - 1) = 36',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $a = 3$ and $n = 5$, we have $3^5 - 1 = 242 = 2 \\cdot 11^2$. Compute the exact integer quotient $\\varphi(242) / 5$:',
        inputPrefix: '$\\varphi(242) / 5 =$',
        acceptedAnswers: ['22'],
        correctFeedback: 'Correct: $\\varphi(2 \\cdot 11^2) = \\varphi(2)\\varphi(11^2) = 1 \\cdot (11^2 - 11) = 110$, and $110 / 5 = 22$.',
        wrongFeedback: 'Compute $\\varphi(242) = \\varphi(2)\\varphi(11^2) = 1 \\cdot 11(11 - 1) = 110$, then divide by $5$.',
        revealAnswer: 'Answer: $22$. Using multiplicativity of $\\varphi$, $\\varphi(242) = \\varphi(2)\\varphi(121) = 1 \\cdot 110 = 110 = 5 \\cdot 22$.',
      },
    },
    proof: {
      eyebrow: 'Composite Modulus $a^n - 1$ + Size Inequality + Thm 9.2(1)',
      title: 'Proof of $n \\mid \\varphi(a^n - 1)$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify $a^n - 1 \\ge 1$ and $\\gcd(a, a^n - 1) = 1$',
          whyMove: 'To speak of $\\operatorname{ord}_{a^n - 1}(a)$, we check $a^n - 1 \\ge 1$ and $\\gcd(a, a^n - 1) = 1$ using a single Bézout identity.',
          lines: [
            {
              math: 'a \\ge 2,\\; n \\ge 1 \\implies a^n - 1 \\ge 2^1 - 1 = 1',
              reason: 'The hypothesis $a > 1$ guarantees $a^n - 1$ is a positive integer modulus.',
            },
            {
              math: 'a \\cdot a^{n-1} - 1 \\cdot (a^n - 1) = 1 \\implies \\gcd(a, a^n - 1) = 1',
              reason: 'Writing $1$ as an integer combination of $a$ and $a^n - 1$ shows $\\gcd(a, a^n - 1) = 1$, so $\\operatorname{ord}_{a^n - 1}(a)$ is well defined (Def 9.1).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Lock the exact order $\\operatorname{ord}_{a^n - 1}(a) = n$ via size bounds',
          whyMove: 'Since $a \\ge 2$, the powers $a^k - 1$ grow strictly with $k$, making every earlier difference $a^k - 1$ too small to be a positive multiple of $a^n - 1$.',
          lines: [
            {
              math: 'a^n - 1 \\equiv 0 \\pmod{a^n - 1} \\implies a^n \\equiv 1 \\pmod{a^n - 1}',
              reason: 'The exponent $n$ returns $a$ to $1$ modulo $a^n - 1$.',
            },
            {
              math: '1 \\le k < n \\;\\land\\; a \\ge 2 \\implies 0 < a^k - 1 < a^n - 1 \\implies (a^n - 1) \\nmid (a^k - 1)',
              reason: 'No positive integer strictly smaller than $a^n - 1$ can be divisible by $a^n - 1$, ruling out every exponent $1 \\le k < n$.',
            },
            {
              math: '\\therefore\\; \\operatorname{ord}_{a^n - 1}(a) = n',
              reason: 'For $n = 1$ no $k$ satisfies $1 \\le k < 1$ and $a^1 \\equiv 1 \\pmod{a - 1}$ gives $\\operatorname{ord}_{a - 1}(a) = 1$; for all $n \\ge 1$, the least returning exponent is $n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Invoke Theorem 9.2(1) to conclude $n \\mid \\varphi(a^n - 1)$',
          lines: [
            {
              math: 'n = \\operatorname{ord}_{a^n - 1}(a) \\xRightarrow{\\text{Thm 9.2(1)}} n \\mid \\varphi(a^n - 1)',
              reason: 'Because the multiplicative order of any unit modulo $a^n - 1$ divides $\\varphi(a^n - 1)$, we obtain $n \\mid \\varphi(a^n - 1)$ uniformly for all $a > 1, n \\ge 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm95-zsigmondy',
        label: 'Composite modulus advantage:',
        prompt: 'Why did choosing the composite modulus $a^n - 1$ succeed on $(a, n) = (2, 6)$ ($2^6 - 1 = 63 = 3^2 \\cdot 7$), whereas looking for a single prime factor $p \\mid 63$ with $\\operatorname{ord}_p(2) = 6$ fails?',
        answer: 'For $63 = 3^2 \\cdot 7$, we have $\\operatorname{ord}_3(2) = 2$ and $\\operatorname{ord}_7(2) = 3$, so no prime divisor of $63$ gives base-$2$ order $6$ on its own. Modulo the composite $63$, CRT combines $\\operatorname{ord}_9(2) = 6$ and $\\operatorname{ord}_7(2) = 3$ into $\\operatorname{ord}_{63}(2) = 6$, delivering $6 \\mid \\varphi(63) = 36$ without factoring $63$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Theorem 9.5 insist on $a > 1$? Check what breaks at $a = 1$ and at $a = 0$.',
      answer: 'At $a = 1$, $a^n - 1 = 0$, so modulo $0$ is not a finite modulus and $\\varphi(0)$ is undefined in this theorem. At $a = 0$, $a^n - 1 = -1$ is negative; restricting to $a > 1$ ensures $a^n - 1 \\ge 1$ and strictly increasing powers $1 < a^1 < a^2 < \\dots < a^n$.',
    },
  },

  '9/def-9.6': {
    intuition: {
      kind: 'basic',
      text: 'A primitive root $g$ modulo $n$ is a single unit whose powers sweep through the entire reduced residue system $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ without repeating early. Whenever such a generator exists, the multiplicative group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ is cyclic of size $\\varphi(n)$, allowing every unit to be written uniquely as a power of $g$.',
    },
    statementFlow: {
      label: 'Definition 9.6:',
      subtitle: 'for $n \\ge 1$ and $g \\in \\mathbb{Z}$ with $\\gcd(g, n) = 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Maximal Order',
          highlight: true,
          parts: [
            { type: 'pill', math: 'g \\text{ primitive root mod } n', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{ord}_n(g) = \\varphi(n)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Cyclic Generation',
          parts: [
            { type: 'pill', math: '(\\mathbb{Z}/n\\mathbb{Z})^\\times = \\{g^1, g^2, \\dots, g^{\\varphi(n)}\\}', tone: 'violet' },
            { type: 'connector', text: '=', tone: 'accent' },
            { type: 'pill', math: '\\langle g \\bmod n \\rangle', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Certification Test',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\operatorname{ord}_n(g) = \\varphi(n)', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\text{no prime divisor of } \\varphi(n) \\text{ lowers the return exponent}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Full cyclic orbit of the primitive root $g = 2$ modulo $n = 9$ ($\\varphi(9) = 6$)',
      caption: 'Each arrow multiplies by $2$ modulo $9$; all $\\varphi(9) = 6$ units $\\{1, 2, 4, 5, 7, 8\\}$ appear once before returning to $1$ at step $6$.',
      arrowLabel: '$\\times 2$',
      nodes: [
        { math: '2^1 \\equiv 2', sublabel: 'step 1', tone: 'blue' },
        { math: '2^2 \\equiv 4', sublabel: 'step 2', tone: 'blue' },
        { math: '2^3 \\equiv 8', sublabel: 'step 3 ($-1$)', tone: 'gold' },
        { math: '2^4 \\equiv 7', sublabel: 'step 4', tone: 'violet' },
        { math: '2^5 \\equiv 5', sublabel: 'step 5', tone: 'violet' },
        { math: '2^6 \\equiv 1', sublabel: 'step 6 ($\\varphi(9)$)', tone: 'green' },
      ],
      footer: 'Because $2^3 \\equiv 8 \\not\\equiv 1$ ($q = 2$) and $2^2 = 4 \\not\\equiv 1$ ($q = 3$), just two checks certify that $g = 2$ generates $(\\mathbb{Z}/9\\mathbb{Z})^\\times$.',
    },
    example: {
      heading: 'Use the prime-quotient test modulo $n = 14$ ($\\varphi(14) = 6 = 2 \\cdot 3$) on $g = 3$ vs. $a = 13$:',
      setupMath: 'n = 14, \\qquad \\varphi(14) = 6 = 2 \\cdot 3 \\implies \\text{test exponents } \\frac{6}{2} = 3 \\text{ and } \\frac{6}{3} = 2',
      branches: [
        {
          pillMath: '3^3 = 27 \\equiv 13 \\not\\equiv 1, \\qquad 3^2 = 9 \\not\\equiv 1 \\pmod{14}',
          pillTone: 'green',
          label: 'both prime-quotient checks avoid $1 \\pmod{14}$, certifying $\\operatorname{ord}_{14}(3) = 6$ (orbit: $3, 9, 13, 11, 5, 1$)',
        },
        {
          pillMath: '13^3 \\equiv (-1)^3 = 13 \\not\\equiv 1, \\qquad 13^2 \\equiv (-1)^2 = 1 \\pmod{14}',
          pillTone: 'red',
          label: '$a = 13$ passes the $q = 2$ check yet fails at $q = 3$, proving $\\operatorname{ord}_{14}(13) = 2 < 6$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: '3 \\text{ is a primitive root mod } 14, \\qquad 13 \\text{ is not}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Modulo $p = 11$ ($\\varphi(11) = 10 = 2 \\cdot 5$), we already know $6^2 = 36 \\equiv 3 \\not\\equiv 1 \\pmod{11}$. Compute the least nonnegative residue of $6^5 \\pmod{11}$ to verify that $6$ is a primitive root modulo $11$:',
        inputPrefix: '$6^5 \\bmod 11 =$',
        acceptedAnswers: ['10'],
        correctFeedback: 'Correct: $6^5 = (6^2)^2 \\cdot 6 \\equiv 3^2 \\cdot 6 = 54 = 4(11) + 10 \\equiv 10 \\not\\equiv 1 \\pmod{11}$, so both $q = 5$ and $q = 2$ pass and $\\operatorname{ord}_{11}(6) = 10$.',
        wrongFeedback: 'Use $6^2 \\equiv 3 \\pmod{11}$ to write $6^5 = (6^2)^2 \\cdot 6 \\equiv 9 \\cdot 6 \\pmod{11}$ and reduce modulo $11$.',
        revealAnswer: 'Answer: $10$. Writing $6^5 = (6^2)^2 \\cdot 6 \\equiv 3^2 \\cdot 6 = 54 \\equiv 10 \\pmod{11}$ confirms $6^5 \\not\\equiv 1 \\pmod{11}$.',
      },
    },
    proof: {
      eyebrow: 'Exact Periodicity (Thm 9.2(2)) + Prime Divisors of $\\varphi(n)$',
      title: 'Cyclic Generation and the Prime-Quotient Certification Test',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show $\\operatorname{ord}_n(g) = \\varphi(n)$ iff $\\{g^1, \\dots, g^{\\varphi(n)}\\}$ is a reduced residue system',
          whyMove: 'Compare the size of the power set $\\{g^1, \\dots, g^{\\operatorname{ord}_n(g)}\\}$ against the exact size $\\varphi(n)$ of $(\\mathbb{Z}/n\\mathbb{Z})^\\times$.',
          lines: [
            {
              math: '\\{g^1, g^2, \\dots, g^{\\operatorname{ord}_n(g)}\\} \\text{ consists of } \\operatorname{ord}_n(g) \\text{ distinct units mod } n',
              reason: 'Every power of $g$ is coprime to $n$, and exact periodicity (Thm 9.2(2)) ensures the first $\\operatorname{ord}_n(g)$ powers are pairwise incongruent modulo $n$.',
            },
            {
              math: '\\operatorname{ord}_n(g) = \\varphi(n) \\iff \\#\\{g^1, \\dots, g^{\\varphi(n)}\\} = \\varphi(n) = \\bigl|(\\mathbb{Z}/n\\mathbb{Z})^\\times\\bigr| \\iff \\langle g \\rangle = (\\mathbb{Z}/n\\mathbb{Z})^\\times',
              reason: 'A subset of a finite set of size $\\varphi(n)$ equals the whole set precisely when its cardinality is $\\varphi(n)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the prime-quotient test $\\operatorname{ord}_n(g) = \\varphi(n) \\iff \\forall q \\mid \\varphi(n),\\; g^{\\varphi(n)/q} \\not\\equiv 1$',
          whyMove: 'Any proper divisor $\\operatorname{ord}_n(g) < \\varphi(n)$ leaves a quotient $\\varphi(n)/\\operatorname{ord}_n(g) > 1$, which must have a prime factor $q$, placing $\\operatorname{ord}_n(g)$ inside $\\varphi(n)/q$.',
          lines: [
            {
              math: '\\operatorname{ord}_n(g) = \\varphi(n) \\implies \\forall\\text{ prime } q \\mid \\varphi(n),\\; 1 \\le \\frac{\\varphi(n)}{q} < \\varphi(n) \\implies g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}',
              reason: 'By minimality of the order $\\varphi(n)$, no strictly smaller positive exponent can yield $1 \\pmod{n}$.',
            },
            {
              math: '\\operatorname{ord}_n(g) < \\varphi(n) \\xRightarrow{\\text{Thm 9.2(1)}} \\operatorname{ord}_n(g) \\mid \\varphi(n) \\implies \\frac{\\varphi(n)}{\\operatorname{ord}_n(g)} > 1 \\implies \\exists\\text{ prime } q \\mid \\frac{\\varphi(n)}{\\operatorname{ord}_n(g)}',
              reason: 'Every integer greater than $1$ has a prime divisor $q$ (Thm 2.1), so $q\\operatorname{ord}_n(g) \\mid \\varphi(n)$, i.e., $\\operatorname{ord}_n(g) \\mid \\frac{\\varphi(n)}{q}$.',
            },
            {
              math: '\\operatorname{ord}_n(g) \\mid \\frac{\\varphi(n)}{q} \\xRightarrow{\\text{Thm 9.2(1)}} g^{\\varphi(n)/q} \\equiv 1 \\pmod{n}',
              reason: 'Contrapositively, if $g^{\\varphi(n)/q} \\not\\equiv 1 \\pmod{n}$ for every prime $q \\mid \\varphi(n)$, then $\\operatorname{ord}_n(g) < \\varphi(n)$ is ruled out, forcing $\\operatorname{ord}_n(g) = \\varphi(n)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Verify why composite moduli can lack primitive roots ($n = 8$)',
          lines: [
            {
              math: '(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{1, 3, 5, 7\\}, \\qquad 1^2 \\equiv 3^2 \\equiv 5^2 \\equiv 7^2 \\equiv 1 \\pmod{8}',
              reason: 'Direct checking on all four reduced residues modulo $8$ shows that every odd unit squares to $1 \\pmod{8}$.',
            },
            {
              math: '\\forall\\, g \\in (\\mathbb{Z}/8\\mathbb{Z})^\\times:\\quad \\operatorname{ord}_8(g) \\mid 2 < 4 = \\varphi(8)',
              reason: 'No unit modulo $8$ can reach order $4$, showing that $(\\mathbb{Z}/8\\mathbb{Z})^\\times$ has no primitive root.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def96-primes',
        label: 'Why prime quotients suffice:',
        prompt: 'For $n = 19$ ($\\varphi(19) = 18$), the proper divisors of $18$ are $1, 2, 3, 6, 9$. Why do we only test $g^9$ and $g^6$, skipping $g^1, g^2, g^3$?',
        answer: 'Every proper divisor of $18$ divides at least one of the two maximal proper divisors $18/2 = 9$ and $18/3 = 6$ (specifically $1, 3 \\mid 9$ and $1, 2, 3 \\mid 6$). If $g^d \\equiv 1 \\pmod{19}$ held for $d \\in \\{1, 2, 3\\}$, then raising to an integer power would force $g^6 \\equiv 1$ or $g^9 \\equiv 1$ as well.',
      },
    ],
    thinkPrompt: {
      question: 'Think: modulo $19$ ($\\varphi(19) = 18$), $a = 18 \\equiv -1$ satisfies $18^{18/2} = 18^9 \\equiv -1 \\not\\equiv 1 \\pmod{19}$. Why is $18$ still not a primitive root modulo $19$?',
      answer: 'Checking only the prime factor $q = 2$ omits $q = 3 \\mid 18$. Testing $18^{18/3} = 18^6 \\equiv (-1)^6 = 1 \\pmod{19}$ immediately exposes that $\\operatorname{ord}_{19}(18) = 2 < 18$.',
    },
  },

  '9/lem-9.7': {
    intuition: {
      kind: 'basic',
      text: 'Over a prime modulus $p$, the ring $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors: a product vanishes modulo $p$ only when one of its factors does. Each root $x_0$ therefore splits off a linear factor $(X - x_0)$ and lowers the remaining degree by $1$, capping the total number of incongruent roots at $\\deg f$.',
    },
    statementFlow: {
      label: 'Lemma 9.7:',
      subtitle: 'for a prime $p$ and $f(X) = c_d X^d + \\dots + c_0 \\in \\mathbb{Z}[X]$',
      parts: [
        { type: 'pill', math: 'p \\text{ prime},\\; d \\ge 0,\\; p \\nmid c_d', tone: 'blue' },
        { type: 'connector', text: 'implies', tone: 'accent' },
        { type: 'pill', math: '\\#\\{x \\in \\mathbb{F}_p : f(x) \\equiv 0 \\pmod{p}\\} \\le d', tone: 'green' },
      ],
      caption: 'This lean root bound in $\\mathbb{F}_p[X]$ is the exact tool needed to prove primitive roots exist modulo $p$ (Thm 9.8); Chapter 10 develops the full polynomial theory in Thm 10.7 and Thm 10.24.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How primality and $p \\nmid c_d$ enforce the degree bound on root counts',
      caption: 'Dropping either primality of the modulus or the non-vanishing leading coefficient $p \\nmid c_d$ allows root counts to exceed $\\deg f$.',
      headers: ['Congruence', 'Degree $d$', 'Hypotheses met?', 'All solutions modulo $m$', 'Root count vs. $d$'],
      rows: [
        { cells: ['$X^2 - 1 \\equiv 0 \\pmod{7}$', '$2$', 'Yes ($7$ prime, $7 \\nmid 1$)', '$\\{1, 6\\}$', '$2 \\le 2$'] },
        { cells: ['$X^2 - 1 \\equiv 0 \\pmod{15}$', '$2$', 'No ($15 = 3 \\cdot 5$ composite)', '$\\{1, 4, 11, 14\\}$', '$4 > 2$ (fails)'], highlight: true },
        { cells: ['$X^3 - X \\equiv 0 \\pmod{11}$', '$3$', 'Yes ($11$ prime, $11 \\nmid 1$)', '$\\{0, 1, 10\\}$', '$3 \\le 3$'] },
        { cells: ['$X^3 - X \\equiv 0 \\pmod{6}$', '$3$', 'No ($6 = 2 \\cdot 3$ composite)', '$\\{0, 1, 2, 3, 4, 5\\}$', '$6 > 3$ (fails)'], highlight: true },
        { cells: ['$7X^2 + 14X \\equiv 0 \\pmod{7}$', '$2$', 'No ($7 \\mid c_2$)', '$\\{0, 1, 2, 3, 4, 5, 6\\}$', '$7 > 2$ (fails)'] },
      ],
      footer: 'Modulo $15$, $(4 - 1)(4 + 1) = 3 \\cdot 5 = 15$ vanishes even though neither factor is $0 \\pmod{15}$; Euclid’s Lemma prevents such cross-factoring when the modulus is prime.',
    },
    example: {
      heading: 'Factor roots inductively modulo prime $13$ vs. root explosion modulo composite $15$:',
      setupMath: 'f(X) = X^3 - 1 \\pmod{13} \\qquad \\text{vs.} \\qquad g(X) = X^2 - 4 \\pmod{15}',
      branches: [
        {
          pillMath: 'X^3 - 1 = (X - 1)(X^2 + X + 1) \\equiv (X - 1)(X - 3)(X - 9) \\pmod{13}',
          pillTone: 'green',
          label: 'each root strips off one degree in $\\mathbb{F}_{13}[X]$, yielding $3 \\le 3$ roots $\\{1, 3, 9\\}$',
        },
        {
          pillMath: 'g(x) = (x - 2)(x + 2) \\equiv 0 \\pmod{15} \\implies x \\in \\{2, 7, 8, 13\\}',
          pillTone: 'red',
          label: 'at $x = 7$, $(7 - 2)(7 + 2) = 5 \\cdot 9 = 45 \\equiv 0 \\pmod{15}$ splits $3$ and $5$ across the factors, creating $4 > 2$ roots',
        },
      ],
      conclusion: {
        connector: 'contrast',
        pillMath: '3 \\le \\deg f \\; (p = 13) \\qquad \\text{vs.} \\qquad 4 > \\deg g \\; (m = 15)',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'The cubic $f(X) = X^3 - 1 \\equiv 0 \\pmod{13}$ has roots $x \\equiv 1$ and $x \\equiv 3$. Enter its third incongruent root $r \\in \\{0, 1, \\dots, 12\\}$ modulo $13$:',
        inputPrefix: '$r =$',
        acceptedAnswers: ['9'],
        correctFeedback: 'Correct: factoring $X^3 - 1 = (X - 1)(X^2 + X + 1)$ gives $r + 3 \\equiv -1 \\pmod{13}$, so $r = 9$, and indeed $9^3 = 729 = 56(13) + 1 \\equiv 1 \\pmod{13}$.',
        wrongFeedback: 'After dividing out $(X - 1)$, solve $X^2 + X + 1 \\equiv 0 \\pmod{13}$; since $3$ is one root, the sum of its two roots is $-1 \\equiv 12 \\pmod{13}$.',
        revealAnswer: 'Answer: $9$. Since $X^2 + X + 1 \\equiv (X - 3)(X - 9) \\pmod{13}$ (check: $9^2 + 9 + 1 = 91 = 7 \\cdot 13$), the third root is $r = 9$.',
      },
    },
    proof: {
      eyebrow: 'Induction on Degree $d$ + Monic Division in $\\mathbb{Z}[X]$ + Euclid’s Lemma (Lem 2.6)',
      title: 'Proof of Lagrange’s Polynomial Root Theorem in $\\mathbb{F}_p[X]$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Settle the base case $d = 0$ and the zero-root branch for $d \\ge 1$',
          whyMove: 'To induct on the degree $d$, check $d = 0$ directly and note that any polynomial with no roots modulo $p$ automatically satisfies $0 \\le d$.',
          lines: [
            {
              math: 'd = 0:\\quad f(X) = c_0 \\text{ with } p \\nmid c_0 \\implies f(x) = c_0 \\not\\equiv 0 \\pmod{p} \\; (\\forall\\, x)',
              reason: 'A constant polynomial whose constant term is not divisible by $p$ has $0 \\le 0$ roots modulo $p$.',
            },
            {
              math: 'd \\ge 1:\\quad \\text{if } f(x) \\equiv 0 \\pmod{p} \\text{ has no solution, then } \\#\\text{roots} = 0 \\le d',
              reason: 'Only the case where at least one root $x_0 \\in \\mathbb{Z}$ exists remains to be proved.',
            },
          ],
        },
        {
          heading: '2. Divide $f(X)$ by the monic linear polynomial $(X - x_0)$ inside $\\mathbb{Z}[X]$',
          whyMove: 'Dividing by a monic divisor $(X - x_0)$ keeps every quotient coefficient an integer and leaves the leading coefficient $c_d$ untouched, so the induction hypothesis applies cleanly to $f_1(X)$.',
          lines: [
            {
              math: 'f(x_0) \\equiv 0 \\pmod{p}:\\quad f(X) = (X - x_0)f_1(X) + f(x_0), \\qquad f_1(X) \\in \\mathbb{Z}[X]',
              reason: 'Because $(X - x_0)$ divides $X^2 - x_0^2, \\dots, X^d - x_0^d$ in $\\mathbb{Z}[X]$, factoring $(X - x_0)$ out of $f(X) - f(x_0)$ produces an explicit polynomial $f_1(X) \\in \\mathbb{Z}[X]$.',
            },
            {
              math: '\\deg f_1 = d - 1, \\qquad \\operatorname{lc}(f_1) = c_d \\implies p \\nmid \\operatorname{lc}(f_1)',
              reason: 'Comparing leading terms $c_d X^d = X \\cdot \\operatorname{lc}(f_1) X^{d-1}$ shows $f_1(X)$ inherits the exact leading coefficient $c_d$, so $p \\nmid \\operatorname{lc}(f_1)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Split roots via Euclid’s Lemma for prime $p$ and close the induction',
          whyMove: 'Apply primality of $p$ to force every root $x \\not\\equiv x_0 \\pmod{p}$ of $f$ to be a root of the lower-degree quotient $f_1$.',
          lines: [
            {
              math: 'f(x) \\equiv 0 \\pmod{p} \\implies (x - x_0)f_1(x) \\equiv f(x) - f(x_0) \\equiv 0 \\pmod{p}',
              reason: 'Because $f(x_0) \\equiv 0 \\pmod{p}$, substituting $X = x$ leaves $(x - x_0)f_1(x)$ divisible by $p$.',
            },
            {
              math: 'p \\mid (x - x_0)f_1(x) \\xRightarrow{\\text{Lem 2.6}} p \\mid (x - x_0) \\;\\lor\\; p \\mid f_1(x) \\iff x \\equiv x_0 \\;\\lor\\; f_1(x) \\equiv 0 \\pmod{p}',
              reason: 'Euclid’s Lemma for primes forbids zero divisors modulo $p$, so every root of $f$ either matches $x_0$ or solves $f_1(x) \\equiv 0 \\pmod{p}$.',
              highlight: true,
            },
            {
              math: '\\#\\{x \\in \\mathbb{F}_p : f(x) \\equiv 0\\} \\le 1 + \\#\\{x \\in \\mathbb{F}_p : f_1(x) \\equiv 0\\} \\le 1 + (d - 1) = d',
              reason: 'The induction hypothesis bounds the incongruent roots of $f_1(X)$ by $d - 1$, giving at most $d$ incongruent roots for $f(X)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem97-monic',
        label: 'Why $(X - x_0)$ stays in $\\mathbb{Z}[X]$:',
        prompt: 'In Step 2, why did we factor $(X - x_0)$ directly out of $f(X) - f(x_0)$ in $\\mathbb{Z}[X]$ to obtain $f_1(X) \\in \\mathbb{Z}[X]$ rather than performing polynomial division over $\\mathbb{Q}[X]$?',
        answer: 'To evaluate $f_1(x) \\pmod{p}$, its coefficients must be integers (or at least have denominators coprime to $p$). Because $X - x_0$ is monic with integer coefficients, factoring $(X - x_0)$ out of each power difference in $f(X) - f(x_0)$ produces $f_1(X) \\in \\mathbb{Z}[X]$ directly with zero denominators to clear.',
      },
    ],
    thinkPrompt: {
      question: 'Think: does Lemma 9.7 guarantee that $f(X) = X^2 + 1 \\equiv 0 \\pmod{7}$ has $2$ roots, and why does $7X^2 + 7 \\equiv 0 \\pmod{7}$ break the bound $\\le 2$?',
      answer: 'Lemma 9.7 gives an upper bound (at most $d$ roots), not existence: $X^2 + 1 \\equiv 0 \\pmod{7}$ actually has $0 \\le 2$ roots because $-1$ is a non-square modulo $7$. Meanwhile $7X^2 + 7 \\equiv 0 \\pmod{7}$ violates $p \\nmid c_d$ ($7 \\mid 7$), so it collapses to the zero polynomial in $\\mathbb{F}_7[X]$ and vanishes at all $7$ residues.',
    },
  },

  '9/thm-9.9': {
    intuition: {
      kind: 'key-tip',
      text: 'A modulus $n$ admits a primitive root precisely when $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ does not split into independent even-order cycles. Two obstructions create extra square roots of $1$ and cap every unit’s order below $\\varphi(n)$: powers $2^k$ ($k \\ge 3$) satisfy the exponent cap $2^{k-2}$ modulo $2^k$, and any product of two coprime factors $\\ge 3$ splits via CRT with the lcm of their even totients at most $\\varphi(n)/2$. Every remaining modulus $\\{1, 2, 4, p^k, 2p^k\\}$ lifts cleanly from a primitive root modulo $p$.',
    },
    statementFlow: {
      label: 'Primitive Root Classification:',
      subtitle: 'complete answer for all integers $n \\ge 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Cyclic Moduli',
          highlight: true,
          parts: [
            { type: 'pill', math: '(\\mathbb{Z}/n\\mathbb{Z})^\\times \\text{ cyclic}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'n \\in \\{1, 2, 4, p^k, 2p^k\\} \\; (p \\text{ odd prime},\\; k \\ge 1)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Exact Count',
          parts: [
            { type: 'pill', math: 'n \\text{ cyclic}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\#\\text{primitive roots mod } n = \\varphi(\\varphi(n))', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Lifting Criterion ($p$ odd)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\to p^2 \\to p^k', tone: 'violet' },
            { type: 'connector', text: 'lifts once', tone: 'accent' },
            { type: 'pill', math: '\\text{the } (p - 1)\\text{-th power avoids } 1 \\pmod{p^2}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Classifying six fresh moduli against $\\{1, 2, 4, p^k, 2p^k\\}$',
      caption: 'Whenever $n$ falls outside Gauss’s list, the maximum achievable order $\\lambda(n)$ sits strictly below $\\varphi(n)$; inside the list, exactly $\\varphi(\\varphi(n))$ primitive roots exist.',
      headers: ['Modulus $n$', 'Form', '$\\varphi(n)$', 'Max order', 'Cyclic? / Count & witness'],
      rows: [
        { cells: ['$16 = 2^4$', '$2^k$ ($k \\ge 3$)', '$8$', '$4$', 'No ($a^4 \\equiv 1 \\pmod{16}$ for all odd $a$)'] },
        { cells: ['$20 = 4 \\cdot 5$', '$uv$ ($u, v \\ge 3$)', '$8$', '$\\operatorname{lcm}(2, 4) = 4$', 'No (CRT caps order at $4 < 8$)'] },
        { cells: ['$22 = 2 \\cdot 11$', '$2p$', '$10$', '$10$', 'Yes: $\\varphi(10) = 4$ roots (e.g., $g = 7$)'], highlight: true },
        { cells: ['$27 = 3^3$', '$p^3$', '$18$', '$18$', 'Yes: $\\varphi(18) = 6$ roots (e.g., $g = 2$)'], highlight: true },
        { cells: ['$49 = 7^2$', '$p^2$', '$42$', '$42$', 'Yes: $\\varphi(42) = 12$ roots ($g = 3$ lifts; $19$ fails)'] },
        { cells: ['$54 = 2 \\cdot 3^3$', '$2p^3$', '$18$', '$18$', 'Yes: $\\varphi(18) = 6$ roots (e.g., $g = 5$)'] },
      ],
      footer: 'Look at $n = 49 = 7^2$: both $19$ and $26$ are congruent to the primitive root $5 \\pmod{7}$, yet $19^6 \\equiv 1 \\pmod{49}$ fails while $26^6 \\equiv 29 \\not\\equiv 1 \\pmod{49}$ lifts to every $7^k$.',
    },
    example: {
      heading: 'Lift a primitive root from $p = 7$ to $49 = 7^2$ and $98 = 2 \\cdot 7^2$ (catching a failed lift):',
      setupMath: 'r = 19 \\equiv 5 \\pmod{7} \\; (\\operatorname{ord}_7(5) = 6), \\qquad \\varphi(49) = \\varphi(98) = 42',
      branches: [
        {
          pillMath: '19^6 \\equiv 1 \\pmod{49} \\; (\\text{fails mod } 49), \\qquad g := 19 + 7 = 26:\\; 26^6 \\equiv 29 \\not\\equiv 1 \\pmod{49}',
          pillTone: 'blue',
          label: 'shifting $r \\mapsto r + p$ fixes the $p^2$ lift: $26$ has exact order $42$ modulo $49$ (and lifts to all $7^k$)',
        },
        {
          pillMath: '26 \\text{ is even} \\implies G := 26 + 49 = 75 \\text{ (odd)}: \\quad 75^{21} \\equiv 97,\\; 75^{14} \\equiv 67,\\; 75^6 \\equiv 29 \\pmod{98}',
          pillTone: 'gold',
          label: 'adding $p^2 = 49$ makes $G = 75$ odd while keeping $G \\equiv 26 \\pmod{49}$, generating $(\\mathbb{Z}/98\\mathbb{Z})^\\times$',
        },
      ],
      conclusion: {
        connector: 'lift to',
        pillMath: '\\operatorname{ord}_{49}(26) = 42, \\qquad \\operatorname{ord}_{98}(75) = 42',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Since $27 = 3^3$ has the form $p^k$ with $\\varphi(27) = 18$, compute the exact number of primitive roots modulo $27$:',
        inputPrefix: 'count $=$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: the count of primitive roots modulo $27$ is $\\varphi(\\varphi(27)) = \\varphi(18) = 18(1 - \\tfrac{1}{2})(1 - \\tfrac{1}{3}) = 6$.',
        wrongFeedback: 'Apply the exact count formula $\\varphi(\\varphi(n))$ with $\\varphi(27) = 18$.',
        revealAnswer: 'Answer: $6$. Since $\\varphi(27) = 18$, there are $\\varphi(18) = 6$ primitive roots modulo $27$ (namely $2, 5, 11, 14, 20, 23$).',
      },
    },
    proof: {
      eyebrow: '2-Adic & CRT Obstructions + Binomial Lifting ($p \\to p^k$) + Parity Shift',
      title: 'Proof of Gauss’s Primitive Root Theorem',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify $n = 1, 2, 4$ and rule out $n = 2^k$ for all $k \\ge 3$',
          whyMove: 'Prove by induction on $k \\ge 3$ that squaring doubles the $2$-adic precision of $a^{2^{k-2}} \\equiv 1 \\pmod{2^k}$, trapping every odd unit below $\\varphi(2^k) = 2^{k-1}$.',
          lines: [
            {
              math: 'n = 1, 2, 4:\\quad g = 1, 1, 3 \\text{ have orders } 1, 1, 2 = \\varphi(n)',
              reason: 'The three small powers of $2$ possess explicit primitive roots $1, 1,$ and $3$.',
            },
            {
              math: 'k = 3:\\quad a \\equiv 1, 3, 5, 7 \\pmod{8} \\implies a^2 \\equiv 1 \\pmod{8}',
              reason: 'Checking all four odd residue classes shows the base case $a^{2^{3-2}} = a^2 \\equiv 1 \\pmod{2^3}$ holds for every odd integer $a$.',
            },
            {
              math: 'a^{2^{k-2}} = 1 + 2^k t \\implies a^{2^{k-1}} = (1 + 2^k t)^2 = 1 + 2^{k+1}t + 2^{2k}t^2 \\equiv 1 \\pmod{2^{k+1}}',
              reason: 'Since $2k \\ge k + 1$, induction gives $\\operatorname{ord}_{2^k}(a) \\le 2^{k-2} < 2^{k-1} = \\varphi(2^k)$, ruling out all $2^k$ ($k \\ge 3$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Rule out every coprime product $n = n_1 n_2$ with $n_1, n_2 \\ge 3$ via CRT',
          whyMove: 'Whenever $n \\notin \\{1, 2, 4, p^k, 2p^k\\}$ is not a power of $2$, factor $n = n_1 n_2$ with $\\gcd(n_1, n_2) = 1$ and $n_1, n_2 \\ge 3$ so both $\\varphi(n_1)$ and $\\varphi(n_2)$ are even, forcing a shared factor of $2$ in their lcm.',
          lines: [
            {
              math: 'n_1, n_2 \\ge 3,\\; \\gcd(n_1, n_2) = 1 \\implies 2 \\mid \\varphi(n_1) \\;\\land\\; 2 \\mid \\varphi(n_2) \\implies 2 \\mid \\gcd(\\varphi(n_1), \\varphi(n_2))',
              reason: 'Euler’s totient is even for every integer $\\ge 3$ (since either $4$ or an odd prime divides it, contributing an even factor).',
            },
            {
              math: '\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) = \\frac{\\varphi(n_1)\\varphi(n_2)}{\\gcd(\\varphi(n_1), \\varphi(n_2))} \\le \\frac{\\varphi(n)}{2} < \\varphi(n)',
              reason: 'Because $\\gcd(n_1, n_2) = 1$, $\\varphi(n_1)\\varphi(n_2) = \\varphi(n)$, and dividing by an even gcd cuts the exponent at least in half.',
            },
            {
              math: 'a^{\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2))} \\equiv 1 \\pmod{n_1} \\;\\land\\; \\pmod{n_2} \\xRightarrow{\\text{CRT}} \\operatorname{ord}_n(a) \\le \\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) < \\varphi(n)',
              reason: 'Every unit $a$ modulo $n$ returns to $1$ by step $\\operatorname{lcm}(\\varphi(n_1), \\varphi(n_2)) < \\varphi(n)$, eliminating all remaining non-list moduli.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Lift a primitive root from odd prime $p$ to $p^2$ and all $p^k$ ($k \\ge 2$)',
          whyMove: 'Choose $g \\in \\{g_0, g_0 + p\\}$ so that $g^{p-1} = 1 + p t_1$ with $p \\nmid t_1$, then raise to the $p$-th power repeatedly using the binomial theorem for odd $p$.',
          lines: [
            {
              math: 'g_0^{p-1} \\equiv 1 \\pmod{p^2} \\implies (g_0 + p)^{p-1} \\equiv g_0^{p-1} + (p - 1)g_0^{p-2}p \\equiv 1 - p g_0^{p-2} \\not\\equiv 1 \\pmod{p^2}',
              reason: 'Start with a primitive root $g_0 \\bmod p$ (Thm 9.8); since $p \\nmid g_0$, at least one of $g_0$ or $g_0 + p$ satisfies $g^{p-1} \\not\\equiv 1 \\pmod{p^2}$.',
            },
            {
              math: 'g^{p^{k-1}(p-1)} = 1 + p^k t_k \\; (p \\nmid t_k) \\implies (1 + p^k t_k)^p = 1 + p^{k+1} t_k + \\binom{p}{2} p^{2k} t_k^2 + \\dots + p^{pk} t_k^p \\equiv 1 + p^{k+1} t_k \\pmod{p^{k+2}}',
              reason: 'For odd $p \\ge 3$, every intermediate binomial coefficient is divisible by $p$, so its term is divisible by $p^{1 + 2k}$ ($1 + 2k \\ge k + 2$), and the final term carries $p^{pk}$ ($pk \\ge 3k \\ge k + 2$), advancing $p \\nmid t_{k+1}$ by induction.',
              highlight: true,
            },
            {
              math: '(p - 1) \\mid \\operatorname{ord}_{p^k}(g) \\mid p^{k-1}(p - 1) \\implies \\operatorname{ord}_{p^k}(g) = p^{k_0}(p - 1) \\quad (0 \\le k_0 \\le k - 1)',
              reason: 'Since $g^{\\operatorname{ord}_{p^k}(g)} \\equiv 1 \\pmod{p}$ forces $(p - 1) \\mid \\operatorname{ord}_{p^k}(g)$ while $\\operatorname{ord}_{p^k}(g) \\mid \\varphi(p^k) = p^{k-1}(p - 1)$, only powers $p^{k_0}(p - 1)$ are possible.',
            },
            {
              math: 'k \\ge 2:\\quad g^{p^{k-2}(p-1)} = 1 + p^{k-1} t_{k-1} \\not\\equiv 1 \\pmod{p^k} \\implies k_0 = k - 1 \\implies \\operatorname{ord}_{p^k}(g) = \\varphi(p^k)',
              reason: 'Because $p \\nmid t_{k-1}$, the exponent $p^{k-2}(p - 1)$ fails to yield $1 \\pmod{p^k}$, ruling out every $k_0 \\le k - 2$ and proving $g$ is primitive modulo $p^k$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Adjust parity for $2p^k$ and count all $\\varphi(\\varphi(n))$ primitive roots',
          lines: [
            {
              math: 'g_1 := \\begin{cases} g & g \\text{ odd,} \\\\ g + p^k & g \\text{ even} \\end{cases} \\implies g_1 \\text{ odd},\\; g_1 \\equiv g \\pmod{p^k} \\implies \\operatorname{ord}_{2p^k}(g_1) = \\operatorname{ord}_{p^k}(g) = \\varphi(2p^k)',
              reason: 'Since $p^k$ is odd, $g_1$ is odd so every power of $g_1$ is $1 \\pmod{2}$, and CRT equates orders modulo $2p^k$ and $p^k$ while $\\varphi(2p^k) = \\varphi(p^k)$.',
            },
            {
              math: '\\operatorname{ord}_n(g^t) = \\frac{\\varphi(n)}{\\gcd(t, \\varphi(n))} = \\varphi(n) \\iff \\gcd(t, \\varphi(n)) = 1 \\implies \\#\\text{prim. roots} = \\varphi(\\varphi(n))',
              reason: 'Once one generator $g$ exists, Theorem 9.2(3) identifies all primitive roots as the powers $g^t$ ($1 \\le t \\le \\varphi(n)$) with $\\gcd(t, \\varphi(n)) = 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm99-odd-lift',
        label: 'Why Step 3 needed odd $p$:',
        prompt: 'In Step 3, we used $pk \\ge k + 2$ and $1 + 2k \\ge k + 2$ to absorb every higher binomial term into $p^{k+2}$. Where does that fail at $p = 2, k = 1$?',
        answer: 'For $p = 2$ and $k = 1$, the last binomial term has exponent $pk = 2 < k + 2 = 3$. Explicitly, with $g = 3 = 1 + 2(1)$ ($t_1 = 1$), squaring gives $(1 + 2)^2 = 1 + 4 + 4 = 1 + 8 \\equiv 1 \\pmod{8}$: the two $2^2$ terms cancel modulo $8$, destroying $2 \\nmid t_2$ and blocking any lift from $4$ to $8$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: modulo $24 = 8 \\cdot 3$, we have $\\varphi(24) = 8$, yet every unit satisfies $a^2 \\equiv 1 \\pmod{24}$. Which two obstructions from Theorem 9.9 combine to compress the maximum order down to $2$?',
      answer: 'First, the factor $8 = 2^3$ caps every odd unit at $a^2 \\equiv 1 \\pmod{8}$ by Step 1. Second, the coprime factor $3$ has $\\varphi(3) = 2$, so $a^2 \\equiv 1 \\pmod{3}$ as well. CRT (Step 2) combines both into $a^{\\operatorname{lcm}(2, 2)} = a^2 \\equiv 1 \\pmod{24}$, capping every unit at order $\\le 2$.',
    },
  },

  '9/def-9.10': {
    intuition: {
      kind: 'basic',
      text: 'Once a modulus $n \\in \\{2, 4, p^k, 2p^k\\}$ has a primitive root $g$, every unit $a \\bmod n$ can be labeled uniquely by the exponent $t = \\operatorname{ind}_g a \\in \\{0, 1, \\dots, \\varphi(n) - 1\\}$ satisfying $g^t \\equiv a \\pmod{n}$. That index acts as a modular logarithm: it turns modular multiplication into addition modulo $\\varphi(n)$ and modular powers $a^k$ into linear multiples $k\\operatorname{ind}_g a \\pmod{\\varphi(n)}$.',
    },
    statementFlow: {
      label: 'Definition 9.10:',
      subtitle: 'for a primitive root $g$ modulo $n \\in \\{2, 4, p^k, 2p^k\\}$ and $\\gcd(a, n) = 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Unique Index',
          highlight: true,
          parts: [
            { type: 'pill', math: 't = \\operatorname{ind}_g a \\in \\{0, 1, \\dots, \\varphi(n) - 1\\}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'g^t \\equiv a \\pmod{n}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Logarithm Laws (mod $\\varphi(n)$)',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\operatorname{ind}_g(ab) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b \\pmod{\\varphi(n)}', tone: 'gold' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Anchor Values',
          parts: [
            { type: 'pill', math: '\\operatorname{ind}_g 1 = 0,\\quad \\operatorname{ind}_g g = 1', tone: 'blue' },
            { type: 'connector', text: 'and ($n \\ge 3$)' },
            { type: 'pill', math: '\\operatorname{ind}_g(-1) = \\frac{\\varphi(n)}{2}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Complete base-$2$ index table modulo $p = 11$ ($\\varphi(11) = 10$), paired by negation $a \\leftrightarrow 11 - a$',
      caption: 'Because $\\operatorname{ind}_2(-1) = \\varphi(11)/2 = 5$, every negated pair $a$ and $11 - a \\equiv -a \\pmod{11}$ differs by exactly $5 \\pmod{10}$ in its index.',
      headers: ['Unit $a$', '$\\operatorname{ind}_2 a$', 'Negated $11 - a$', '$\\operatorname{ind}_2(11 - a)$', 'Difference mod $10$'],
      rows: [
        { cells: ['$1$', '$0$ ($2^0 = 1$)', '$10 \\equiv -1$', '$5$ ($2^5 = 32 \\equiv 10$)', '$5 - 0 = 5$'], highlight: true },
        { cells: ['$2$', '$1$ ($2^1 = 2$)', '$9 \\equiv -2$', '$6$ ($2^6 = 64 \\equiv 9$)', '$6 - 1 = 5$'] },
        { cells: ['$3$', '$8$ ($2^8 = 256 \\equiv 3$)', '$8 \\equiv -3$', '$3$ ($2^3 = 8$)', '$3 - 8 \\equiv 5$'] },
        { cells: ['$4$', '$2$ ($2^2 = 4$)', '$7 \\equiv -4$', '$7$ ($2^7 = 128 \\equiv 7$)', '$7 - 2 = 5$'] },
        { cells: ['$5$', '$4$ ($2^4 = 16 \\equiv 5$)', '$6 \\equiv -5$', '$9$ ($2^9 = 512 \\equiv 6$)', '$9 - 4 = 5$'] },
      ],
      footer: 'Check the product law directly: $3 \\cdot 4 = 12 \\equiv 1 \\pmod{11}$ matches $\\operatorname{ind}_2 3 + \\operatorname{ind}_2 4 = 8 + 2 = 10 \\equiv 0 = \\operatorname{ind}_2 1 \\pmod{10}$.',
    },
    example: {
      heading: 'Linearize and solve $5x^3 \\equiv 4 \\pmod{11}$ using base-$2$ indices modulo $\\varphi(11) = 10$:',
      setupMath: '5x^3 \\equiv 4 \\pmod{11} \\qquad (g = 2,\\; \\varphi(11) = 10,\\; \\operatorname{ind}_2 5 = 4,\\; \\operatorname{ind}_2 4 = 2)',
      branches: [
        {
          pillMath: '\\operatorname{ind}_2(5x^3) \\equiv \\operatorname{ind}_2 4 \\pmod{10} \\iff 4 + 3\\operatorname{ind}_2 x \\equiv 2 \\pmod{10} \\iff 3\\operatorname{ind}_2 x \\equiv 8 \\pmod{10}',
          pillTone: 'blue',
          label: 'applying $\\operatorname{ind}_2$ turns the cubic congruence modulo $11$ into a linear congruence modulo $10$',
        },
        {
          pillMath: '7 \\cdot 3 = 21 \\equiv 1 \\pmod{10} \\implies \\operatorname{ind}_2 x \\equiv 7 \\cdot 8 = 56 \\equiv 6 \\pmod{10} \\implies x \\equiv 2^6 \\equiv 9 \\pmod{11}',
          pillTone: 'gold',
          label: 'check directly: $5 \\cdot 9^3 = 5 \\cdot 729 = 3645 = 331(11) + 4 \\equiv 4 \\pmod{11}$',
        },
      ],
      conclusion: {
        connector: 'solve',
        pillMath: 'x \\equiv 9 \\pmod{11} \\quad (\\text{unique solution})',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'From the base-$2$ table modulo $11$, we have $\\operatorname{ind}_2 3 = 8$ and $\\operatorname{ind}_2 7 = 7$. Use the product law modulo $\\varphi(11) = 10$ to compute $\\operatorname{ind}_2(10)$ (since $3 \\cdot 7 = 21 \\equiv 10 \\pmod{11}$):',
        inputPrefix: '$\\operatorname{ind}_2(10) =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $\\operatorname{ind}_2(10) = \\operatorname{ind}_2(3 \\cdot 7) \\equiv 8 + 7 = 15 \\equiv 5 \\pmod{10}$, matching $\\operatorname{ind}_2(-1) = \\varphi(11)/2 = 5$.',
        wrongFeedback: 'Add $\\operatorname{ind}_2 3 + \\operatorname{ind}_2 7 = 8 + 7$ and reduce modulo $\\varphi(11) = 10$ (not modulo $11$).',
        revealAnswer: 'Answer: $5$. Adding $8 + 7 = 15$ and reducing modulo $\\varphi(11) = 10$ yields $\\operatorname{ind}_2(10) = 5$.',
      },
    },
    proof: {
      eyebrow: 'Primitive Root Bijection (Def 9.6) + Exact Periodicity (Thm 9.2(2))',
      title: 'Well-Definedness and Logarithm Laws of $\\operatorname{ind}_g$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify $\\operatorname{ind}_g : (\\mathbb{Z}/n\\mathbb{Z})^\\times \\to \\{0, 1, \\dots, \\varphi(n) - 1\\}$ is a bijection',
          whyMove: 'Combine cyclic generation from Definition 9.6 with pairwise distinctness from Theorem 9.2(2) so every unit corresponds to a unique exponent.',
          lines: [
            {
              math: '\\operatorname{ord}_n(g) = \\varphi(n) \\xRightarrow{\\text{Thm 9.2(2)}} \\{g^0, g^1, \\dots, g^{\\varphi(n)-1}\\} \\text{ is a reduced residue system mod } n',
              reason: 'The $\\varphi(n)$ powers are pairwise incongruent units, so every $a$ with $\\gcd(a, n) = 1$ matches $g^t \\pmod{n}$ for a unique $t \\in \\{0, \\dots, \\varphi(n) - 1\\}$.',
            },
            {
              math: 'g^0 = 1 \\implies \\operatorname{ind}_g 1 = 0; \\qquad g^1 = g \\implies \\operatorname{ind}_g g = 1 \\; (\\text{for } \\varphi(n) \\ge 2)',
              reason: 'For $n = 2$, $\\varphi(2) = 1$ gives $g \\equiv 1$ and $\\operatorname{ind}_1 1 = 0$; for all $n \\ge 3$, $\\varphi(n) \\ge 2$ puts $0$ and $1$ in range.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the product and power laws modulo $\\varphi(n)$',
          whyMove: 'Translate congruences of powers of $g$ modulo $n$ directly into congruences of exponents modulo $\\operatorname{ord}_n(g) = \\varphi(n)$ via Theorem 9.2(2).',
          lines: [
            {
              math: 'g^{\\operatorname{ind}_g(ab)} \\equiv ab \\equiv g^{\\operatorname{ind}_g a} \\cdot g^{\\operatorname{ind}_g b} = g^{\\operatorname{ind}_g a + \\operatorname{ind}_g b} \\pmod{n}',
              reason: 'Both sides represent the product $ab$ as a power of the primitive root $g$ modulo $n$.',
            },
            {
              math: '\\xRightarrow{\\text{Thm 9.2(2)}} \\operatorname{ind}_g(ab) \\equiv \\operatorname{ind}_g a + \\operatorname{ind}_g b \\pmod{\\varphi(n)}',
              reason: 'Exact periodicity equates two powers of $g$ modulo $n$ if and only if their exponents agree modulo $\\operatorname{ord}_n(g) = \\varphi(n)$.',
              highlight: true,
            },
            {
              math: 'g^{\\operatorname{ind}_g(a^k)} \\equiv a^k \\equiv (g^{\\operatorname{ind}_g a})^k = g^{k\\operatorname{ind}_g a} \\pmod{n} \\implies \\operatorname{ind}_g(a^k) \\equiv k\\operatorname{ind}_g a \\pmod{\\varphi(n)}',
              reason: 'Repeated application of the product law (or direct induction on $k \\ge 1$) establishes the power law modulo $\\varphi(n)$.',
            },
          ],
        },
        {
          heading: '3. Pin down $\\operatorname{ind}_g(-1) = \\varphi(n)/2$ for every cyclic modulus $n \\ge 3$',
          whyMove: 'Since $-1$ has exact order $2$ modulo $n \\ge 3$, its index $t$ satisfies $2t \\equiv 0 \\pmod{\\varphi(n)}$ with $t \\neq 0$, leaving a unique value in $\\{1, \\dots, \\varphi(n) - 1\\}$.',
          lines: [
            {
              math: 'n \\ge 3 \\implies -1 \\not\\equiv 1 \\pmod{n} \\;\\land\\; (-1)^2 \\equiv 1 \\pmod{n} \\implies t := \\operatorname{ind}_g(-1) \\in \\{1, \\dots, \\varphi(n) - 1\\}',
              reason: 'Because $n \\ge 3$, $-1$ is distinct from $1$, so its index $t$ cannot be $0$.',
            },
            {
              math: '2t \\equiv \\operatorname{ind}_g((-1)^2) = \\operatorname{ind}_g 1 = 0 \\pmod{\\varphi(n)} \\;\\land\\; 0 < 2t < 2\\varphi(n) \\implies 2t = \\varphi(n) \\implies t = \\frac{\\varphi(n)}{2}',
              reason: 'The only multiple of $\\varphi(n)$ strictly between $0$ and $2\\varphi(n)$ is $\\varphi(n)$ itself, pinning $\\operatorname{ind}_g(-1) = \\varphi(n)/2$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def910-basechange',
        label: 'Change-of-base formula:',
        prompt: 'Modulo $p = 11$, $g_2 = 6 \\equiv 2^9 \\pmod{11}$ is also a primitive root. How is $\\operatorname{ind}_6 a$ related to $\\operatorname{ind}_2 a$ modulo $10$?',
        answer: 'Writing $a \\equiv g_2^t \\equiv (2^9)^t = 2^{9t} \\pmod{11}$ gives $\\operatorname{ind}_2 a \\equiv 9\\operatorname{ind}_6 a \\equiv -\\operatorname{ind}_6 a \\pmod{10}$, so $\\operatorname{ind}_6 a \\equiv (\\operatorname{ind}_2 6)^{-1} \\operatorname{ind}_2 a \\equiv -\\operatorname{ind}_2 a \\pmod{10}$. In general, $\\operatorname{ind}_{g_2} a \\equiv (\\operatorname{ind}_g g_2)^{-1} \\operatorname{ind}_g a \\pmod{\\varphi(n)}$ mirrors the real change-of-base rule for logarithms.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can we not define a single index table $\\operatorname{ind}_g$ for $(\\mathbb{Z}/15\\mathbb{Z})^\\times$, and why is $\\operatorname{ind}_2(a + b) \\equiv \\operatorname{ind}_2 a + \\operatorname{ind}_2 b \\pmod{10}$ false modulo $11$?',
      answer: 'First, $15 = 3 \\cdot 5 \\notin \\{2, 4, p^k, 2p^k\\}$ has no primitive root (Thm 9.9), so no single base $g$ generates all $8$ units modulo $15$. Second, indices turn multiplication into addition, not addition into addition: modulo $11$, $\\operatorname{ind}_2(2 + 2) = \\operatorname{ind}_2 4 = 2$, whereas $\\operatorname{ind}_2 2 + \\operatorname{ind}_2 2 = 1 + 1 = 2$ happens by coincidence while $\\operatorname{ind}_2(1 + 1) = \\operatorname{ind}_2 2 = 1 \\neq 0 + 0$.',
    },
  },

  '9/thm-9.22': {
    intuition: {
      kind: 'key-tip',
      text: 'Over any cyclic modulus $n \\in \\{2, 4, p^e, 2p^e\\}$, choosing a primitive root $g$ turns the nonlinear power equation $x^k \\equiv a \\pmod{n}$ into the linear congruence $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$. Linear congruence theory then solves everything at once through $d = \\gcd(k, \\varphi(n))$, and rewriting $d \\mid \\operatorname{ind}_g a$ as $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$ removes the need to ever find $g$.',
    },
    statementFlow: {
      label: 'Theorem 9.22 ($k$-th Power Criterion):',
      subtitle: 'for cyclic $n \\in \\{2, 4, p^e, 2p^e\\}$, $k \\ge 1$, $\\gcd(a, n) = 1$, and $d := \\gcd(k, \\varphi(n))$',
      rows: [
        {
          badge: '(1)',
          title: 'Two Equivalent Tests',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^k \\equiv a \\pmod{n} \\text{ solvable}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'd \\mid \\operatorname{ind}_g a', tone: 'violet' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Solution Count',
          parts: [
            { type: 'pill', math: 'a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}', tone: 'blue' },
            { type: 'connector', text: 'yields', tone: 'accent' },
            { type: 'pill', math: '\\text{exactly } d = \\gcd(k, \\varphi(n)) \\text{ incongruent roots mod } n', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Power-Residue Count',
          parts: [
            { type: 'pill', math: '\\#\\{k\\text{-th power residues in } (\\mathbb{Z}/n\\mathbb{Z})^\\times\\} = \\frac{\\varphi(n)}{d}', tone: 'green' },
          ],
        },
      ],
      caption: 'Setting $k = 2$ and $n = p$ (odd prime) gives $d = 2$ and recovers Euler’s Criterion $a^{(p-1)/2} \\equiv 1 \\pmod{p}$ (Thm 9.12).',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Testing $x^k \\equiv a \\pmod{19}$ ($\\varphi(19) = 18$) across four exponents $k$ without any index table',
      caption: 'Only $d = \\gcd(k, 18)$ matters: $k = 4$ behaves identically to $k = 2$ modulo $19$ because $\\gcd(4, 18) = 2$.',
      headers: ['Exponent $k$', '$d = \\gcd(k, 18)$', 'Test $a^{18/d} \\bmod 19$', '$\\#$ of $k$-th residues', 'Solvable vs. unsolvable test'],
      rows: [
        { cells: ['$k = 3$', '$3$', '$a^6 \\equiv 1$', '$18/3 = 6$', '$a = 8$: $8^6 \\equiv 1$ ($3$ roots); $a = 5$: $5^6 \\equiv 7$ ($0$ roots)'] },
        { cells: ['$k = 4$', '$2$', '$a^9 \\equiv 1$', '$18/2 = 9$', '$a = 5$: $5^9 \\equiv 1$ ($2$ roots); $a = 2$: $2^9 \\equiv 18$ ($0$ roots)'], highlight: true },
        { cells: ['$k = 6$', '$6$', '$a^3 \\equiv 1$', '$18/6 = 3$', '$a = 11$: $11^3 \\equiv 1$ ($6$ roots); $a = 2$: $2^3 = 8$ ($0$ roots)'] },
        { cells: ['$k = 9$', '$9$', '$a^2 \\equiv 1$', '$18/9 = 2$', '$a = 18$: $18^2 \\equiv 1$ ($9$ roots); $a = 7$: $7^2 \\equiv 11$ ($0$ roots)'], highlight: true },
      ],
      footer: 'Look at $k = 9$: the only two $9$-th power residues modulo $19$ are $1$ and $18 \\equiv -1$, and each of them has $9$ distinct $9$-th roots.',
    },
    example: {
      heading: 'Test quartic solvability $x^4 \\equiv 13 \\pmod{17}$ vs. $x^4 \\equiv 9 \\pmod{17}$:',
      setupMath: 'n = 17,\\; \\varphi(17) = 16,\\; k = 4 \\implies d = \\gcd(4, 16) = 4,\\; \\frac{\\varphi(17)}{d} = 4',
      branches: [
        {
          pillMath: 'a = 13:\\quad 13^4 \\equiv (-4)^4 = 256 = 15(17) + 1 \\equiv 1 \\pmod{17} \\implies 4 \\text{ roots}',
          pillTone: 'green',
          label: 'solvable with $d = 4$ roots: $x \\in \\{3, 5, 12, 14\\}$ (check: $3^4 = 81 = 4(17) + 13$, $5^4 = 625 = 36(17) + 13$)',
        },
        {
          pillMath: 'a = 9:\\quad 9^4 = 3^8 \\equiv 13^2 = 169 = 10(17) - 1 \\equiv 16 \\not\\equiv 1 \\pmod{17} \\implies 0 \\text{ roots}',
          pillTone: 'red',
          label: 'even though $9 = 3^2$ is a square modulo $17$, it fails $a^4 \\equiv 1 \\pmod{17}$, so $x^4 \\equiv 9 \\pmod{17}$ has no solution',
        },
      ],
      conclusion: {
        connector: 'classify',
        pillMath: 'x^4 \\equiv 13 \\text{ has } 4 \\text{ roots}; \\qquad x^4 \\equiv 9 \\text{ has } 0 \\text{ roots mod } 17',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Modulo $p = 17$ ($\\varphi(17) = 16$), how many distinct $6$-th power residues exist among the $16$ units in $(\\mathbb{Z}/17\\mathbb{Z})^\\times$?',
        inputPrefix: 'count $=$',
        acceptedAnswers: ['8'],
        correctFeedback: 'Correct: $d = \\gcd(6, 16) = 2$, so there are $\\varphi(17) / d = 16 / 2 = 8$ distinct $6$-th power residues modulo $17$ (identical to the $8$ quadratic residues).',
        wrongFeedback: 'Compute $d = \\gcd(6, 16)$ first, then divide $\\varphi(17) = 16$ by $d$.',
        revealAnswer: 'Answer: $8$. Since $d = \\gcd(6, 16) = 2$, Theorem 9.22 gives $\\varphi(17)/d = 16/2 = 8$ distinct $6$-th power residues modulo $17$.',
      },
    },
    proof: {
      eyebrow: 'Modular Indices (Def 9.10) + Linear Congruence Solvability (Thm 4.5)',
      title: 'Proof of the $k$-th Power Residue Criterion',
      tone: 'blue',
      steps: [
        {
          heading: '1. Linearize $x^k \\equiv a \\pmod{n}$ into $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$ via a primitive root $g$',
          whyMove: 'Because $n$ admits a primitive root $g$ (Thm 9.9), rewriting every unit as a power of $g$ turns the degree-$k$ congruence into a linear congruence on indices.',
          lines: [
            {
              math: 'x^k \\equiv a \\pmod{n} \\;\\land\\; \\gcd(a, n) = 1 \\implies \\gcd(x, n) = 1 \\implies x \\equiv g^{\\operatorname{ind}_g x},\\; a \\equiv g^{\\operatorname{ind}_g a} \\pmod{n}',
              reason: 'Any divisor shared by $x$ and $n$ would divide $x^k - a$ and $x^k$, hence $a$, contradicting $\\gcd(a, n) = 1$; thus $x$ is a unit with unique index $\\operatorname{ind}_g x \\in \\{0, \\dots, \\varphi(n) - 1\\}$.',
            },
            {
              math: 'x^k \\equiv a \\pmod{n} \\iff g^{k\\operatorname{ind}_g x} \\equiv g^{\\operatorname{ind}_g a} \\pmod{n} \\xLeftrightarrow{\\text{Thm 9.2(2)}} k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}',
              reason: 'Exact periodicity modulo $\\operatorname{ord}_n(g) = \\varphi(n)$ yields a bijection between incongruent solutions $x \\bmod n$ and incongruent indices $\\operatorname{ind}_g x \\bmod \\varphi(n)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Apply Linear Congruence theory (Thm 4.5) to count all $d$ roots',
          whyMove: 'Invoke Theorem 4.5 directly on $k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)}$ with $d = \\gcd(k, \\varphi(n))$.',
          lines: [
            {
              math: 'd = \\gcd(k, \\varphi(n)):\\quad k\\operatorname{ind}_g x \\equiv \\operatorname{ind}_g a \\pmod{\\varphi(n)} \\text{ solvable} \\xLeftrightarrow{\\text{Thm 4.5}} d \\mid \\operatorname{ind}_g a',
              reason: 'A linear congruence modulo $\\varphi(n)$ has solutions if and only if the gcd of the coefficient and modulus divides the right-hand side.',
            },
            {
              math: 'd \\mid \\operatorname{ind}_g a \\implies \\operatorname{ind}_g x \\equiv \\operatorname{ind}_g x_0,\\; \\operatorname{ind}_g x_0 + \\frac{\\varphi(n)}{d},\\; \\dots,\\; \\operatorname{ind}_g x_0 + (d - 1)\\frac{\\varphi(n)}{d} \\pmod{\\varphi(n)} \\implies \\text{exactly } d \\text{ roots } x \\pmod{n}',
              reason: 'The $d$ distinct indices modulo $\\varphi(n)$ (spaced by $\\varphi(n)/d$ from one root $x_0$) map via $g^{\\operatorname{ind}_g x} \\bmod n$ to exactly $d$ incongruent solutions modulo $n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Eliminate the primitive root $g$ to obtain $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$',
          whyMove: 'Scale the divisibility condition $d \\mid \\operatorname{ind}_g a$ by $\\varphi(n)/d$ so the divisor becomes $\\varphi(n)$ itself, which Theorem 9.2(1) recognizes without needing $g$.',
          lines: [
            {
              math: 'd \\mid \\operatorname{ind}_g a \\iff \\varphi(n) = d \\cdot \\frac{\\varphi(n)}{d} \\;\\Big|\\; (\\operatorname{ind}_g a) \\cdot \\frac{\\varphi(n)}{d}',
              reason: 'Multiplying both divisor and dividend by the positive integer $\\varphi(n)/d$ preserves exact divisibility.',
            },
            {
              math: '\\iff g^{(\\operatorname{ind}_g a)\\,\\varphi(n)/d} \\equiv 1 \\pmod{n} \\iff \\bigl(g^{\\operatorname{ind}_g a}\\bigr)^{\\varphi(n)/d} \\equiv 1 \\pmod{n} \\iff a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}',
              reason: 'Since $\\operatorname{ord}_n(g) = \\varphi(n)$, Theorem 9.2(1) converts $\\varphi(n) \\mid (\\operatorname{ind}_g a)\\,\\varphi(n)/d$ into $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$, completely independent of $g$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Count all $k$-th power residues and recover Euler’s Criterion',
          lines: [
            {
              math: '\\#\\{a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : d \\mid \\operatorname{ind}_g a\\} = \\#\\left\\{0, d, 2d, \\dots, \\left(\\frac{\\varphi(n)}{d} - 1\\right)d\\right\\} = \\frac{\\varphi(n)}{d}',
              reason: 'Each multiple of $d$ in $\\{0, \\dots, \\varphi(n) - 1\\}$ corresponds bijectively to one unit $a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times$ that is a $k$-th power residue.',
              highlight: true,
            },
            {
              math: 'n = p \\text{ odd prime},\\; k = 2 \\implies d = \\gcd(2, p - 1) = 2 \\implies x^2 \\equiv a \\pmod{p} \\text{ solvable} \\iff a^{(p-1)/2} \\equiv 1 \\pmod{p}',
              reason: 'Specializing to $k = 2$ and prime $n = p$ recovers Euler’s Criterion (Thm 9.12) and the count $(p - 1)/2$ of quadratic residues.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm922-gfree',
        label: 'Why the criterion needs no $g$:',
        prompt: 'Our proof used a primitive root $g$ in Steps 1–3, yet the final solvability test $a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$ does not mention $g$ at all. Why does this test work without ever computing $g$?',
        answer: 'Knowing that a primitive root $g$ exists (Thm 9.9) guarantees that $\\operatorname{ind}_g a$ is well defined and satisfies $d \\mid \\operatorname{ind}_g a \\iff \\varphi(n) \\mid (\\operatorname{ind}_g a)\\,\\varphi(n)/d \\iff a^{\\varphi(n)/d} \\equiv 1 \\pmod{n}$. Because the right-hand congruence involves only $a$, $n$, $\\varphi(n)$, and $d$, you only need existence of $g$, not its numerical value.',
      },
    ],
    thinkPrompt: {
      question: 'Think: modulo $n = 12$ ($\\varphi(12) = 4$), set $k = 2$ ($d = \\gcd(2, 4) = 2$) and $a = 5$. We have $5^{4/2} = 25 \\equiv 1 \\pmod{12}$, yet $x^2 \\equiv 5 \\pmod{12}$ has no solution. Why does this not contradict Theorem 9.22?',
      answer: 'Theorem 9.22 applies only to cyclic moduli $n \\in \\{2, 4, p^e, 2p^e\\}$. Because $12 = 4 \\cdot 3$ is not in that list, $(\\mathbb{Z}/12\\mathbb{Z})^\\times$ has no primitive root and every unit squares to $1 \\pmod{12}$ even though $5 \\equiv 2 \\pmod{3}$ is a non-square modulo $3$.',
    },
  },

  '9/def-9.11': {
    intuition: {
      kind: 'basic',
      text: 'Modulo an odd prime $p$, squaring pairs every nonzero residue $x$ with its distinct mirror partner $p - x \\equiv -x \\pmod{p}$, sending two inputs to each nonzero square and leaving half of $\\mathbb{F}_p^\\times$ untouched. The Legendre symbol $\\left(\\frac{a}{p}\\right) \\in \\{-1, 0, +1\\}$ encodes this dichotomy so cleanly that $1 + \\left(\\frac{a}{p}\\right)$ gives the exact number of solutions to $x^2 \\equiv a \\pmod{p}$ for every integer $a$.',
    },
    statementFlow: {
      label: 'Definition 9.11:',
      subtitle: 'for an odd prime $p$ and any integer $a \\in \\mathbb{Z}$',
      rows: [
        {
          badge: '(1)',
          title: 'Three-Valued Symbol',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\left(\\frac{a}{p}\\right) := \\begin{cases} +1 & p \\nmid a,\\; x^2 \\equiv a \\text{ solvable (QR)}, \\\\ -1 & p \\nmid a,\\; x^2 \\equiv a \\text{ unsolvable (QNR)}, \\\\ 0 & p \\mid a \\end{cases}', tone: 'blue' },
          ],
        },
        {
          badge: '(2)',
          title: 'Exact Root-Count Law',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\#\\{x \\in \\mathbb{F}_p : x^2 \\equiv a \\pmod{p}\\}', tone: 'violet' },
            { type: 'connector', text: '=', tone: 'accent' },
            { type: 'pill', math: '1 + \\left(\\frac{a}{p}\\right) \\in \\{0, 1, 2\\}', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Zero Character Sum',
          parts: [
            { type: 'pill', math: '\\sum_{a=0}^{p-1} \\left(\\frac{a}{p}\\right) = 0', tone: 'gold' },
          ],
        },
      ],
      caption: 'The denominator $p$ must be an odd prime; $a \\equiv 0 \\pmod{p}$ is assigned $0$ and is neither a QR nor a QNR.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Two-to-one squaring map $x \\mapsto x^2 \\bmod 13$ and its root-count indicator $1 + \\left(\\frac{a}{13}\\right)$',
      caption: 'Each nonzero pair $\\{x, 13 - x\\}$ collides onto one of the $6$ quadratic residues $\\{1, 3, 4, 9, 10, 12\\}$, leaving the $6$ non-residues $\\{2, 5, 6, 7, 8, 11\\}$ with $0$ roots.',
      headers: ['Input pair $\\pm x \\bmod 13$', 'Square $a = x^2 \\bmod 13$', '$\\left(\\frac{a}{13}\\right)$', 'Root count $1 + \\left(\\frac{a}{13}\\right)$'],
      rows: [
        { cells: ['$0$ (self-paired)', '$0$', '$0$', '$1$ root ($x \\equiv 0$)'] },
        { cells: ['$1$ and $12$', '$1$', '$+1$', '$2$ roots'] },
        { cells: ['$2$ and $11$', '$4$', '$+1$', '$2$ roots'] },
        { cells: ['$3$ and $10$', '$9$', '$+1$', '$2$ roots'] },
        { cells: ['$4$ and $9$', '$3$', '$+1$', '$2$ roots'] },
        { cells: ['$5$ and $8$', '$12$', '$+1$', '$2$ roots'] },
        { cells: ['$6$ and $7$', '$10$', '$+1$', '$2$ roots'], highlight: true },
        { cells: ['None (missed)', '$2, 5, 6, 7, 8, 11$', '$-1$', '$0$ roots each'], highlight: true },
      ],
      footer: 'Summing the root counts across all $13$ classes gives $1 + 6(2) + 6(0) = 13$, which immediately forces $\\sum_{a=0}^{12} \\left(\\frac{a}{13}\\right) = 0 + 6(+1) + 6(-1) = 0$.',
    },
    example: {
      heading: 'Evaluate $\\left(\\frac{a}{13}\\right)$ and the exact root count $1 + \\left(\\frac{a}{13}\\right)$ across all three regimes:',
      setupMath: 'p = 13, \\qquad \\text{QRs mod } 13 = \\{1, 3, 4, 9, 10, 12\\}, \\qquad \\text{test } a = 10,\\; 26,\\; 5',
      branches: [
        {
          pillMath: '6^2 = 36 \\equiv 10,\\; 7^2 = 49 \\equiv 10 \\implies \\left(\\frac{10}{13}\\right) = +1 \\; (2 \\text{ roots}); \\qquad 13 \\mid 26 \\implies \\left(\\frac{26}{13}\\right) = 0 \\; (1 \\text{ root})',
          pillTone: 'green',
          label: 'both $x = 6$ and $x = 7$ solve $x^2 \\equiv 10$, while only $x = 0$ solves $x^2 \\equiv 26 \\equiv 0 \\pmod{13}$',
        },
        {
          pillMath: '5 \\notin \\{1, 3, 4, 9, 10, 12\\} \\implies \\left(\\frac{5}{13}\\right) = -1 \\implies 1 + \\left(\\frac{5}{13}\\right) = 0 \\text{ roots}',
          pillTone: 'red',
          label: 'since $5$ never appears as $x^2 \\bmod 13$, $x^2 \\equiv 5 \\pmod{13}$ has no solution in $\\mathbb{F}_{13}$',
        },
      ],
      conclusion: {
        connector: 'match',
        pillMath: '1 + \\left(\\frac{10}{13}\\right) = 2, \\qquad 1 + \\left(\\frac{26}{13}\\right) = 1, \\qquad 1 + \\left(\\frac{5}{13}\\right) = 0',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Using the square list $\\{1, 3, 4, 9, 10, 12\\}$ modulo $13$, enter the smallest positive integer $a$ satisfying $\\left(\\frac{a}{13}\\right) = -1$:',
        inputPrefix: '$a =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: $1 = 1^2$ is a QR modulo $13$, whereas $2$ does not appear among $\\{1, 3, 4, 9, 10, 12\\}$, so $\\left(\\frac{2}{13}\\right) = -1$.',
        wrongFeedback: 'Test $a = 1, 2, 3, \\dots$ in order and pick the first one missing from the quadratic residues $\\{1, 3, 4, 9, 10, 12\\}$.',
        revealAnswer: 'Answer: $2$. Since $1 = 1^2$ is a square while $2 \\notin \\{1, 3, 4, 9, 10, 12\\}$, $a = 2$ is the smallest positive QNR modulo $13$.',
      },
    },
    proof: {
      eyebrow: 'Difference of Squares in $\\mathbb{F}_p$ + Double Counting Pairs $(x, a)$',
      title: 'Exact Square-Root Count $1 + \\left(\\frac{a}{p}\\right)$ and Zero Sum Identity',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove $x^2 \\equiv a \\pmod{p}$ has exactly $1 + \\left(\\frac{a}{p}\\right)$ solutions in $\\mathbb{F}_p$',
          whyMove: 'Factor $x^2 - x_0^2 = (x - x_0)(x + x_0)$ modulo odd prime $p$ to show that any single nonzero root $x_0$ spawns exactly two distinct roots $\\pm x_0$.',
          lines: [
            {
              math: 'p \\mid a:\\quad x^2 \\equiv 0 \\pmod{p} \\xLeftrightarrow{\\text{Lem 2.6}} p \\mid x \\implies 1 = 1 + 0 = 1 + \\left(\\frac{a}{p}\\right) \\text{ root}',
              reason: 'By Euclid’s Lemma for prime $p$, $x \\equiv 0 \\pmod{p}$ is the unique solution when $p \\mid a$.',
            },
            {
              math: 'p \\nmid a \\text{ QNR}:\\quad \\#\\{x \\in \\mathbb{F}_p : x^2 \\equiv a\\} = 0 = 1 + (-1) = 1 + \\left(\\frac{a}{p}\\right)',
              reason: 'By Definition 9.11, a quadratic non-residue has zero solutions modulo $p$, matching $1 + (-1) = 0$.',
            },
            {
              math: 'x_0^2 \\equiv a \\; (p \\nmid a):\\quad x^2 \\equiv x_0^2 \\pmod{p} \\iff p \\mid (x - x_0)(x + x_0) \\iff x \\equiv \\pm x_0 \\pmod{p}',
              reason: 'Euclid’s Lemma restricts every solution to $x_0$ or $-x_0$.',
            },
            {
              math: 'x_0 \\equiv -x_0 \\pmod{p} \\implies p \\mid 2x_0 \\implies p \\mid x_0 \\; (\\bot \\text{ since } p \\text{ odd, } p \\nmid a) \\implies 2 = 1 + \\left(\\frac{a}{p}\\right) \\text{ roots}',
              reason: 'Because $p$ is odd and $p \\nmid x_0$, the two roots $x_0$ and $-x_0$ are distinct modulo $p$, giving exactly $2$ solutions.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Deduce $\\sum_{a=0}^{p-1} \\left(\\frac{a}{p}\\right) = 0$ and the equal QR/QNR count',
          whyMove: 'Sum the root count $1 + \\left(\\frac{a}{p}\\right)$ over all $a \\in \\mathbb{F}_p$: every $x \\in \\mathbb{F}_p$ has a unique square $a = x^2 \\bmod p$, so the total count is $p$.',
          lines: [
            {
              math: 'p = \\#\\{(x, a) \\in \\mathbb{F}_p^2 : x^2 \\equiv a \\pmod{p}\\} = \\sum_{a=0}^{p-1} \\left(1 + \\left(\\frac{a}{p}\\right)\\right) = p + \\sum_{a=0}^{p-1} \\left(\\frac{a}{p}\\right)',
              reason: 'Counting pairs $(x, x^2 \\bmod p)$ by $x$ gives $p$, while counting by $a$ sums $1 + (a/p)$ over all $a \\in \\mathbb{F}_p$.',
            },
            {
              math: '\\therefore\\; \\sum_{a=0}^{p-1} \\left(\\frac{a}{p}\\right) = 0 \\implies \\#\\text{QRs} = \\#\\text{QNRs} = \\frac{p - 1}{2}',
              reason: 'Subtracting $p$ gives $\\sum (a/p) = 0$; since $(0/p) = 0$ and the remaining $p - 1$ terms are $\\pm 1$, there must be $(p - 1)/2$ of each sign.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def911-odd',
        label: 'Why $p$ must be odd:',
        prompt: 'In Step 1, where did we use that $p$ is odd, and how does the root-count formula $1 + \\left(\\frac{a}{p}\\right)$ break down at $p = 2$?',
        answer: 'Step 1 deduced $x_0 \\not\\equiv -x_0 \\pmod{p}$ from $p \\nmid 2$. At $p = 2$, $1 \\equiv -1 \\pmod{2}$, so $x^2 \\equiv 1 \\pmod{2}$ has only $1$ root ($x \\equiv 1$) rather than $2$, and every residue ($0$ and $1$) is a square modulo $2$ with a unique square root.',
      },
    ],
    thinkPrompt: {
      question: 'Think: $x^2 \\equiv 0 \\pmod{p}$ clearly has the solution $x = 0$, so why does Definition 9.11 exclude $a \\equiv 0 \\pmod{p}$ from the quadratic residues and assign $\\left(\\frac{0}{p}\\right) = 0$ instead of $+1$?',
      answer: 'Two essential laws would break if $(0/p)$ were $+1$: first, $x^2 \\equiv 0 \\pmod{p}$ has $1$ solution instead of $2$, so $1 + (a/p)$ requires $(0/p) = 0$; second, complete multiplicativity $(0 \\cdot b / p) = (0/p)(b/p)$ forces $(0/p) = 0$ because choosing a QNR $b$ gives $(0/p) = -(0/p)$.',
    },
  },

  '9/thm-9.14': {
    intuition: {
      kind: 'key-tip',
      text: 'Quadratic Reciprocity flips pairs of odd primes, leaving $-1$ and $2$ as the two base factors that cannot be inverted by reciprocity. The First and Second Supplements resolve both from $p \\bmod 4$ and $p \\bmod 8$ alone: $-1$ is a square iff $p \\equiv 1 \\pmod{4}$, and $2$ is a square iff $p \\equiv \\pm 1 \\pmod{8}$.',
    },
    statementFlow: {
      label: 'The Two Supplements:',
      subtitle: 'for every odd prime $p$',
      rows: [
        {
          badge: '(1)',
          title: 'First Supplement',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}', tone: 'blue' },
            { type: 'connector', text: '=', tone: 'accent' },
            { type: 'pill', math: '\\begin{cases} +1 & p \\equiv 1 \\pmod{4}, \\\\ -1 & p \\equiv 3 \\pmod{4} \\end{cases}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Second Supplement',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\left(\\frac{2}{p}\\right) = (-1)^{(p^2 - 1)/8}', tone: 'violet' },
            { type: 'connector', text: '=', tone: 'accent' },
            { type: 'pill', math: '\\begin{cases} +1 & p \\equiv 1, 7 \\pmod{8}, \\\\ -1 & p \\equiv 3, 5 \\pmod{8} \\end{cases}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Together, $p \\bmod 8$ determines $\\left(\\frac{-1}{p}\\right)$, $\\left(\\frac{2}{p}\\right)$, and their product $\\left(\\frac{-2}{p}\\right)$ immediately.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'All four odd classes modulo $8$, with Gauss overshoot count $n = \\frac{p-1}{2} - \\lfloor p/4 \\rfloor$ and explicit roots',
      caption: 'Notice how the parity of Gauss’s overshoot count $n$ matches the parity of $(p^2 - 1)/8$ across all four residue classes modulo $8$.',
      headers: ['Class $p \\bmod 8$', 'Prime $p$', '$\\left(\\frac{-1}{p}\\right)$', 'Gauss $n$', '$(p^2 - 1)/8$', '$\\left(\\frac{2}{p}\\right)$ & explicit witnesses'],
      rows: [
        { cells: ['$1 \\pmod{8}$', '$41$', '$+1$', '$20 - 10 = 10$ (even)', '$210$ (even)', '$+1$: $9^2 \\equiv -1$, $17^2 = 289 \\equiv 2 \\pmod{41}$'], highlight: true },
        { cells: ['$3 \\pmod{8}$', '$11$', '$-1$', '$5 - 2 = 3$ (odd)', '$15$ (odd)', '$-1$: neither $-1$ nor $2$ is a square ($3^2 \\equiv -2$)'] },
        { cells: ['$5 \\pmod{8}$', '$29$', '$+1$', '$14 - 7 = 7$ (odd)', '$105$ (odd)', '$-1$: $12^2 = 144 \\equiv -1 \\pmod{29}$; $2$ is QNR'] },
        { cells: ['$7 \\pmod{8}$', '$23$', '$-1$', '$11 - 5 = 6$ (even)', '$66$ (even)', '$+1$: $5^2 = 25 \\equiv 2 \\pmod{23}$; $-1$ is QNR'], highlight: true },
      ],
      footer: 'Multiplying the two columns predicts $\\left(\\frac{-2}{p}\\right) = +1$ precisely when $p \\equiv 1$ or $3 \\pmod{8}$ (e.g., $11^2 \\equiv -2 \\pmod{41}$ and $3^2 \\equiv -2 \\pmod{11}$).',
    },
    example: {
      heading: 'Combine both supplements to evaluate $\\left(\\frac{-2}{p}\\right)$ for $p = 43$ and $p = 29$:',
      setupMath: '\\left(\\frac{-2}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) \\qquad \\text{at } p = 43 \\equiv 3 \\pmod{8} \\text{ vs. } p = 29 \\equiv 5 \\pmod{8}',
      branches: [
        {
          pillMath: 'p = 43 \\equiv 3 \\pmod{8}:\\quad \\left(\\frac{-1}{43}\\right) = -1,\\; \\left(\\frac{2}{43}\\right) = -1 \\implies \\left(\\frac{-2}{43}\\right) = (-1)(-1) = +1',
          pillTone: 'green',
          label: 'product of two non-residues is a square: check $16^2 = 256 = 6(43) - 2 \\equiv -2 \\pmod{43}$',
        },
        {
          pillMath: 'p = 29 \\equiv 5 \\pmod{8}:\\quad \\left(\\frac{-1}{29}\\right) = +1,\\; \\left(\\frac{2}{29}\\right) = -1 \\implies \\left(\\frac{-2}{29}\\right) = (+1)(-1) = -1',
          pillTone: 'red',
          label: 'one $+1$ and one $-1$ multiply to $-1$, so $x^2 \\equiv -2 \\pmod{29}$ has no solution',
        },
      ],
      conclusion: {
        connector: 'determine',
        pillMath: '\\left(\\frac{-2}{43}\\right) = +1 \\; (16^2 \\equiv -2), \\qquad \\left(\\frac{-2}{29}\\right) = -1',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Evaluate $\\left(\\frac{-2}{31}\\right)$ by combining the First and Second Supplements for $p = 31$ (enter `+1` or `-1`):',
        inputPrefix: '$\\left(\\frac{-2}{31}\\right) =$',
        acceptedAnswers: ['-1'],
        correctFeedback: 'Correct: $31 \\equiv 7 \\pmod{8}$ gives $\\left(\\frac{-1}{31}\\right) = -1$ ($31 \\equiv 3 \\pmod{4}$) and $\\left(\\frac{2}{31}\\right) = +1$ ($31 \\equiv 7 \\pmod{8}$), so $\\left(\\frac{-2}{31}\\right) = (-1)(+1) = -1$.',
        wrongFeedback: 'Find $31 \\bmod 8 = 7$, evaluate $\\left(\\frac{-1}{31}\\right)$ from $31 \\bmod 4$ and $\\left(\\frac{2}{31}\\right)$ from $31 \\bmod 8$, and multiply.',
        revealAnswer: 'Answer: $-1$. Since $31 \\equiv 7 \\pmod{8}$ (and $3 \\pmod{4}$), we have $\\left(\\frac{-1}{31}\\right) = -1$ and $\\left(\\frac{2}{31}\\right) = +1$, whose product is $-1$.',
      },
    },
    proof: {
      eyebrow: 'Euler’s Criterion (Thm 9.12(1)) + Gauss’s Lemma (Lem 9.13)',
      title: 'Proof of the First and Second Supplements',
      tone: 'blue',
      steps: [
        {
          heading: '1. Deduce the First Supplement $\\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}$ from Euler’s Criterion',
          whyMove: 'Apply Euler’s Criterion directly to $-1$ and use $p \\ge 3$ ($p \\nmid 2$) to upgrade congruence modulo $p$ to exact equality.',
          lines: [
            {
              math: '\\left(\\frac{-1}{p}\\right) \\equiv (-1)^{(p-1)/2} \\pmod{p}',
              reason: 'Apply Euler’s Criterion (Thm 9.12(1)) directly to $-1$ (valid since $p \\nmid (-1)$).',
            },
            {
              math: '\\left(\\frac{-1}{p}\\right),\\; (-1)^{(p-1)/2} \\in \\{+1, -1\\} \\;\\land\\; p \\ge 3 \\implies \\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2}',
              reason: 'Because $p$ is odd, $+1 - (-1) = 2$ is not divisible by $p$, so congruence forces exact equality: $+1$ when $4 \\mid (p - 1)$ and $-1$ when $p \\equiv 3 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Count Gauss overshoots $n$ for $2$ via Lemma 9.13',
          whyMove: 'Every multiple $2j$ for $1 \\le j \\le (p - 1)/2$ already lies in $[2, p - 1]$, so it requires no modular reduction before comparing against $p/2$.',
          lines: [
            {
              math: '1 \\le j \\le \\frac{p - 1}{2} \\implies 2 \\le 2j \\le p - 1 \\implies (2j \\bmod p) = 2j',
              reason: 'Each multiple $2j$ is already its own least positive residue modulo $p$.',
            },
            {
              math: '2j > \\frac{p}{2} \\iff j > \\frac{p}{4} \\iff j \\ge \\left\\lfloor \\frac{p}{4} \\right\\rfloor + 1 \\implies n = \\frac{p - 1}{2} - \\left\\lfloor \\frac{p}{4} \\right\\rfloor',
              reason: 'Since $p$ is odd, $p/4$ is not an integer, so the overshooting indices are precisely $\\lfloor p/4 \\rfloor + 1, \\dots, (p - 1)/2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Match the parity of $n$ with $(p^2 - 1)/8$ across all four odd classes modulo $8$',
          whyMove: 'Evaluate both $n = \\frac{p - 1}{2} - \\lfloor p/4 \\rfloor$ and $(p^2 - 1)/8$ modulo $2$ on each odd class $p \\equiv 1, 3, 5, 7 \\pmod{8}$.',
          lines: [
            {
              math: 'p = 8k + 1:\\; n = 4k - 2k = 2k \\equiv 0,\\quad \\frac{p^2 - 1}{8} = 8k^2 + 2k \\equiv 0 \\pmod{2}',
              reason: 'Both exponents are even when $p \\equiv 1 \\pmod{8}$, yielding $\\left(\\frac{2}{p}\\right) = +1$.',
            },
            {
              math: 'p = 8k + 3:\\; n = (4k + 1) - 2k = 2k + 1 \\equiv 1,\\quad \\frac{p^2 - 1}{8} = 8k^2 + 6k + 1 \\equiv 1 \\pmod{2}',
              reason: 'Both exponents are odd when $p \\equiv 3 \\pmod{8}$, yielding $\\left(\\frac{2}{p}\\right) = -1$.',
            },
            {
              math: 'p = 8k + 5:\\; n = (4k + 2) - (2k + 1) = 2k + 1 \\equiv 1,\\quad \\frac{p^2 - 1}{8} = 8k^2 + 10k + 3 \\equiv 1 \\pmod{2}',
              reason: 'Both exponents are odd when $p \\equiv 5 \\pmod{8}$, yielding $\\left(\\frac{2}{p}\\right) = -1$.',
            },
            {
              math: 'p = 8k + 7:\\; n = (4k + 3) - (2k + 1) = 2k + 2 \\equiv 0,\\quad \\frac{p^2 - 1}{8} = 8k^2 + 14k + 6 \\equiv 0 \\pmod{2}',
              reason: 'Both exponents are even when $p \\equiv 7 \\pmod{8}$, so Gauss’s Lemma gives $\\left(\\frac{2}{p}\\right) = (-1)^n = (-1)^{(p^2 - 1)/8}$ in every case.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm914-noreduce',
        label: 'Why $a = 2$ simplifies Gauss’s Lemma:',
        prompt: 'In Step 2, why did the multiples $2 \\cdot 1, 2 \\cdot 2, \\dots, 2 \\cdot \\frac{p-1}{2}$ require zero modular reduction modulo $p$, unlike $a = 3$ or $a = 5$?',
        answer: 'The largest multiple is $2 \\cdot \\frac{p - 1}{2} = p - 1 < p$, so every $2j$ already sits inside $\\{1, 2, \\dots, p - 1\\}$. For $a \\ge 3$, multiples exceed $p$ and wrap around modulo $p$, which is why Eisenstein’s Parity Lemma is needed for odd $a$ in Quadratic Reciprocity.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for which residue classes $p \\bmod 8$ is $\\left(\\frac{-2}{p}\\right) = +1$, and why does $p \\equiv 3 \\pmod{8}$ make $-2$ a square even though neither $-1$ nor $2$ is a square modulo $p$?',
      answer: 'By complete multiplicativity (Thm 9.12(4)), $\\left(\\frac{-2}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right)$ equals $+1$ precisely when both factors share the same sign, namely $p \\equiv 1 \\pmod{8}$ (both $+1$) or $p \\equiv 3 \\pmod{8}$ (both $-1$). In a cyclic group $(\\mathbb{Z}/p\\mathbb{Z})^\\times$, multiplying two odd-index elements yields an even-index element, i.e., a square.',
    },
  },

  '9/thm-9.20': {
    intuition: {
      kind: 'key-tip',
      text: 'Evaluating a Legendre symbol by prime-only Quadratic Reciprocity forces you to factor every odd intermediate numerator into primes, which grows painful for large integers. Extending the Legendre symbol multiplicatively to any positive odd denominator $n$ preserves both supplements and the same reciprocity flip rule, letting you reduce and invert odd integers at Euclidean speed without factoring, while keeping in mind that $\\left(\\frac{a}{n}\\right) = +1$ no longer guarantees a square root when $n$ is composite.',
    },
    statementFlow: {
      label: 'Theorem 9.20 (Jacobi Symbol):',
      subtitle: 'for $a \\in \\mathbb{Z}$ and positive odd $n = p_1^{e_1} \\cdots p_r^{e_r}$ (with $\\left(\\frac{a}{1}\\right) := 1$)',
      rows: [
        {
          badge: '(1)',
          title: 'Bimultiplicative Definition',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\left(\\frac{a}{n}\\right) := \\prod_{i=1}^r \\left(\\frac{a}{p_i}\\right)^{e_i}', tone: 'blue' },
            { type: 'connector', text: 'obeys', tone: 'accent' },
            { type: 'pill', math: '\\left(\\frac{a_1 a_2}{n}\\right) = \\left(\\frac{a_1}{n}\\right)\\left(\\frac{a_2}{n}\\right),\\quad \\left(\\frac{a}{mn}\\right) = \\left(\\frac{a}{m}\\right)\\left(\\frac{a}{n}\\right)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Both Supplements',
          parts: [
            { type: 'pill', math: '\\left(\\frac{-1}{n}\\right) = (-1)^{(n-1)/2}', tone: 'violet' },
            { type: 'connector', text: 'and', tone: 'accent' },
            { type: 'pill', math: '\\left(\\frac{2}{n}\\right) = (-1)^{(n^2 - 1)/8}', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Extended Reciprocity',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(m, n) = 1 \\; (\\text{odd } m, n > 0)', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = (-1)^{\\frac{m-1}{2}\\cdot\\frac{n-1}{2}}', tone: 'green' },
          ],
        },
      ],
      caption: 'Every algebraic law of the Legendre symbol carries over to odd composite denominators except solvability: for composite $n$, $\\left(\\frac{a}{n}\\right) = -1$ rules out roots, whereas $\\left(\\frac{a}{n}\\right) = +1$ is inconclusive.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Factor-free Jacobi evaluation of $\\left(\\frac{203}{311}\\right)$ ($311$ prime; odd composites $203$ and $27$ never factored)',
      caption: 'Each arrow reduces modulo the denominator, peels powers of $2$, or flips two coprime odd integers via Extended Quadratic Reciprocity.',
      arrowLabel: 'reduce / flip',
      nodes: [
        { math: '\\left(\\frac{203}{311}\\right)', sublabel: '$203 \\equiv 311 \\equiv 3 \\pmod{4}$', tone: 'blue' },
        { math: '-\\left(\\frac{108}{203}\\right)', sublabel: 'flip ($-$), $311 \\equiv 108$', tone: 'violet' },
        { math: '-\\left(\\frac{27}{203}\\right)', sublabel: 'peel $4 = 2^2$ ($+1$)', tone: 'gold' },
        { math: '+\\left(\\frac{14}{27}\\right)', sublabel: 'flip ($-$), $203 \\equiv 14$', tone: 'violet' },
        { math: '-\\left(\\frac{7}{27}\\right)', sublabel: '$27 \\equiv 3 \\pmod{8} \\Rightarrow \\left(\\frac{2}{27}\\right) = -1$', tone: 'red' },
        { math: '+\\left(\\frac{-1}{7}\\right) = -1', sublabel: 'flip ($-$), $27 \\equiv -1 \\pmod{7}$', tone: 'green' },
      ],
      footer: 'Because the initial denominator $311$ is prime, the final Jacobi value $-1$ equals the Legendre symbol, certifying that $x^2 \\equiv 203 \\pmod{311}$ has no solution without ever factoring $203 = 7 \\cdot 29$ or $27 = 3^3$.',
    },
    example: {
      heading: 'Contrast the two composite Jacobi outcomes modulo $n = 35 = 5 \\cdot 7$ for $a = 3$ vs. $a = 2$:',
      setupMath: 'n = 35 = 5 \\cdot 7, \\qquad \\text{compare } x^2 \\equiv 3 \\pmod{35} \\text{ against } x^2 \\equiv 2 \\pmod{35}',
      branches: [
        {
          pillMath: '\\left(\\frac{3}{35}\\right) = \\left(\\frac{3}{5}\\right)\\left(\\frac{3}{7}\\right) = (-1)(-1) = +1 \\quad \\Bigl(= -\\left(\\frac{35}{3}\\right) = -\\left(\\frac{2}{3}\\right)\\Bigr)',
          pillTone: 'gold',
          label: 'two $-1$ Legendre factors multiply to $+1$, yet $x^2 \\equiv 3 \\pmod{35}$ has zero solutions because $3$ is a non-square modulo both $5$ and $7$',
        },
        {
          pillMath: '\\left(\\frac{2}{35}\\right) = (-1)^{(35^2 - 1)/8} = (-1)^{153} = -1 \\quad \\Bigl(= \\left(\\frac{2}{5}\\right)\\left(\\frac{2}{7}\\right) = (-1)(+1)\\Bigr)',
          pillTone: 'red',
          label: 'a Jacobi value of $-1$ forces at least one odd prime $p \\mid 35$ to satisfy $\\left(\\frac{2}{p}\\right) = -1$ (here $p = 5$), proving $x^2 \\equiv 2 \\pmod{35}$ has zero solutions',
        },
      ],
      conclusion: {
        connector: 'separate',
        pillMath: '\\left(\\frac{a}{n}\\right) = -1 \\implies \\text{unsolvable mod } n, \\qquad \\left(\\frac{a}{n}\\right) = +1 \\not\\Rightarrow \\text{solvable for composite } n',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Evaluate $\\left(\\frac{33}{71}\\right)$ by flipping without factoring $33$ ($71$ is prime; enter `+1` or `-1`):',
        inputPrefix: '$\\left(\\frac{33}{71}\\right) =$',
        acceptedAnswers: ['-1'],
        correctFeedback: 'Correct: since $33 \\equiv 1 \\pmod{4}$, Extended QR flips with no sign change to $\\left(\\frac{71}{33}\\right) = \\left(\\frac{5}{33}\\right)$, and $5 \\equiv 1 \\pmod{4}$ flips again to $\\left(\\frac{33}{5}\\right) = \\left(\\frac{3}{5}\\right) = -1$.',
        wrongFeedback: 'Check $33 \\bmod 4 = 1$ so flipping preserves the sign, reduce $71 \\bmod 33 = 5$, then flip $\\left(\\frac{5}{33}\\right)$ once more.',
        revealAnswer: 'Answer: $-1$. Using $33 \\equiv 1 \\pmod{4}$ and $5 \\equiv 1 \\pmod{4}$, $\\left(\\frac{33}{71}\\right) = \\left(\\frac{71}{33}\\right) = \\left(\\frac{5}{33}\\right) = \\left(\\frac{33}{5}\\right) = \\left(\\frac{3}{5}\\right) = -1$.',
      },
    },
    proof: {
      eyebrow: 'Odd-Integer Mod-$2$ Homomorphisms + Prime Reciprocity (Thm 9.14–9.15)',
      title: 'Proof of Bimultiplicativity, Supplements, and Extended Quadratic Reciprocity',
      tone: 'blue',
      steps: [
        {
          heading: '1. Establish complete multiplicativity in both arguments and periodicity modulo $n$',
          whyMove: 'Group the prime factorizations in the defining product so complete multiplicativity of the Legendre symbol (Thm 9.12(4)) passes straight to the Jacobi symbol.',
          lines: [
            {
              math: '\\left(\\frac{a_1 a_2}{n}\\right) = \\prod_{i=1}^r \\left(\\frac{a_1 a_2}{p_i}\\right)^{e_i} = \\prod_{i=1}^r \\left(\\frac{a_1}{p_i}\\right)^{e_i}\\left(\\frac{a_2}{p_i}\\right)^{e_i} = \\left(\\frac{a_1}{n}\\right)\\left(\\frac{a_2}{n}\\right)',
              reason: 'Complete multiplicativity of each Legendre factor modulo $p_i$ yields complete multiplicativity in the numerator.',
            },
            {
              math: 'm = \\prod_{i=1}^r p_i^{e_i},\\; n = \\prod_{i=1}^r p_i^{e\'_i} \\implies \\left(\\frac{a}{mn}\\right) = \\prod_{i=1}^r \\left(\\frac{a}{p_i}\\right)^{e_i + e\'_i} = \\left(\\frac{a}{m}\\right)\\left(\\frac{a}{n}\\right)',
              reason: 'Writing $m$ and $n$ over their combined odd prime support with exponents $e_i, e\'_i \\ge 0$ adds prime exponents and proves complete multiplicativity in the denominator.',
            },
            {
              math: 'a_1 \\equiv a_2 \\pmod{n} \\implies \\forall i,\\; a_1 \\equiv a_2 \\pmod{p_i} \\implies \\left(\\frac{a_1}{n}\\right) = \\left(\\frac{a_2}{n}\\right); \\qquad \\left(\\frac{a}{n}\\right) = 0 \\iff \\gcd(a, n) > 1',
              reason: 'Because every prime factor $p_i$ divides $n$, congruence modulo $n$ fixes every Legendre factor modulo $p_i$, and the product vanishes iff some $p_i$ divides $a$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the two odd-integer additive homomorphisms modulo $2$',
          whyMove: 'Show that for odd integers $m, n$, the functions $\\frac{m - 1}{2}$ and $\\frac{m^2 - 1}{8}$ convert multiplication into addition modulo $2$ because their cross-error terms are even.',
          lines: [
            {
              math: '\\frac{mn - 1}{2} - \\frac{m - 1}{2} - \\frac{n - 1}{2} = \\frac{(m - 1)(n - 1)}{2} \\equiv 0 \\pmod{2} \\implies \\frac{mn - 1}{2} \\equiv \\frac{m - 1}{2} + \\frac{n - 1}{2} \\pmod{2}',
              reason: 'Since $m$ and $n$ are odd, $m - 1$ and $n - 1$ are both even, so $4 \\mid (m - 1)(n - 1)$ and the quotient by $2$ is even.',
              highlight: true,
            },
            {
              math: '\\frac{(mn)^2 - 1}{8} - \\frac{m^2 - 1}{8} - \\frac{n^2 - 1}{8} = \\frac{(m^2 - 1)(n^2 - 1)}{8} \\equiv 0 \\pmod{2} \\implies \\frac{(mn)^2 - 1}{8} \\equiv \\frac{m^2 - 1}{8} + \\frac{n^2 - 1}{8} \\pmod{2}',
              reason: 'For odd $m, n$, both $m^2 - 1$ and $n^2 - 1$ are multiples of $8$, so $(m^2 - 1)(n^2 - 1)/8$ is a multiple of $8$, hence even.',
            },
            {
              math: 'n = \\prod_{i=1}^r p_i^{e_i} \\implies \\frac{n - 1}{2} \\equiv \\sum_{i=1}^r e_i \\frac{p_i - 1}{2} \\pmod{2}, \\qquad \\frac{n^2 - 1}{8} \\equiv \\sum_{i=1}^r e_i \\frac{p_i^2 - 1}{8} \\pmod{2}',
              reason: 'Inducting on the total number of prime factors $\\sum e_i$ extends both additive congruences to any positive odd integer $n$ (holding trivially for $n = 1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce both Jacobi Supplements from Theorem 9.14',
          whyMove: 'Replace each prime factor by its Legendre supplement from Theorem 9.14 and collapse the exponent sum modulo $2$ via Step 2.',
          lines: [
            {
              math: '\\left(\\frac{-1}{n}\\right) = \\prod_{i=1}^r \\left(\\frac{-1}{p_i}\\right)^{e_i} \\stackrel{\\text{Thm 9.14(1)}}{=} (-1)^{\\sum_{i=1}^r e_i \\frac{p_i - 1}{2}} = (-1)^{(n - 1)/2}',
              reason: 'Step 2 matches the parity of the sum in the exponent with $(n - 1)/2$, proving the First Jacobi Supplement.',
            },
            {
              math: '\\left(\\frac{2}{n}\\right) = \\prod_{i=1}^r \\left(\\frac{2}{p_i}\\right)^{e_i} \\stackrel{\\text{Thm 9.14(2)}}{=} (-1)^{\\sum_{i=1}^r e_i \\frac{p_i^2 - 1}{8}} = (-1)^{(n^2 - 1)/8}',
              reason: 'Step 2 matches the parity of the second exponent sum with $(n^2 - 1)/8$, proving the Second Jacobi Supplement.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Lift Prime Quadratic Reciprocity to coprime odd integers $m, n > 0$',
          whyMove: 'Lift reciprocity one factor at a time: first pair an odd prime $p \\nmid n$ against $n = \\prod_{i=1}^r p_i^{e_i}$, then factor $m$ into odd primes coprime to $n$ and collapse each exponent sum modulo $2$ via Step 2.',
          lines: [
            {
              math: 'p \\nmid n = \\prod_{i=1}^r p_i^{e_i} \\implies \\left(\\frac{p}{n}\\right)\\left(\\frac{n}{p}\\right) = \\prod_{i=1}^r \\left[\\left(\\frac{p}{p_i}\\right)\\left(\\frac{p_i}{p}\\right)\\right]^{e_i} \\stackrel{\\text{Thm 9.15}}{=} (-1)^{\\frac{p - 1}{2}\\sum_{i=1}^r e_i \\frac{p_i - 1}{2}} = (-1)^{\\frac{p - 1}{2}\\cdot\\frac{n - 1}{2}}',
              reason: 'Because $p \\nmid n$, $p \\neq p_i$ for every $i$, so prime Quadratic Reciprocity and Step 2 lift reciprocity to any odd prime $p$ against composite odd $n$.',
            },
            {
              math: 'm = \\prod_{i=1}^r p_i^{e_i} \\;\\bigl(\\gcd(m, n) = 1\\bigr) \\implies \\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = \\prod_{i=1}^r \\left[\\left(\\frac{p_i}{n}\\right)\\left(\\frac{n}{p_i}\\right)\\right]^{e_i} = (-1)^{\\left(\\sum_{i=1}^r e_i \\frac{p_i - 1}{2}\\right)\\frac{n - 1}{2}} = (-1)^{\\frac{m - 1}{2}\\cdot\\frac{n - 1}{2}}',
              reason: 'Applying the prime-versus-$n$ identity to every odd prime factor $p_i$ of $m$ and collapsing the sum by Step 2 proves Extended Quadratic Reciprocity.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm920-coprime',
        label: 'Role of $\\gcd(m, n) = 1$:',
        prompt: 'In Step 4, why must $m$ and $n$ be coprime for $\\left(\\frac{m}{n}\\right)\\left(\\frac{n}{m}\\right) = (-1)^{\\frac{m-1}{2}\\cdot\\frac{n-1}{2}}$ to hold?',
        answer: 'If a prime $p$ divides both $m$ and $n$, then $\\gcd(m, n) > 1$ forces $\\left(\\frac{m}{n}\\right) = 0$ and $\\left(\\frac{n}{m}\\right) = 0$, so their product is $0$ rather than $\\pm 1$. In Step 4, coprimality ensures $p \\neq p_i$ everywhere so prime Quadratic Reciprocity (Thm 9.15) applies.',
      },
      {
        id: 'q2-thm920-intermediate',
        label: 'Why intermediate composites do not corrupt a Legendre symbol:',
        prompt: 'When we computed $\\left(\\frac{203}{311}\\right)$ in the Visual Lab, intermediate denominators $203$ and $27$ were composite. Why is the final output $-1$ still the exact Legendre symbol modulo the prime $311$?',
        answer: 'Every step (reducing modulo the denominator, factoring out powers of $2$, and flipping coprime odd integers) is an exact numerical equality of Jacobi symbols. Since the starting denominator $311$ is prime, the starting Jacobi symbol equals the Legendre symbol, so the unchanged final value $-1$ determines quadratic residuacity modulo $311$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for an odd prime $p$, what is the Jacobi symbol $\\left(\\frac{a}{p^2}\\right)$ whenever $p \\nmid a$, and why does that example expose why $\\left(\\frac{a}{n}\\right) = +1$ cannot certify solvability modulo composite $n$?',
      answer: 'By definition, $\\left(\\frac{a}{p^2}\\right) = \\left(\\frac{a}{p}\\right)^2 = (\\pm 1)^2 = +1$ for every $a$ coprime to $p$, including every quadratic non-residue modulo $p$ (for which $x^2 \\equiv a \\pmod{p^2}$ has no solution). Every squared prime factor hides its own sign inside $(\\pm 1)^2 = +1$.',
    },
  },

  '9/thm-9.21': {
    intuition: {
      kind: 'key-tip',
      text: 'The Chinese Remainder Theorem breaks $x^2 \\equiv a \\pmod{n}$ into independent prime-power congruences, where odd primes and the prime $2$ behave very differently. At an odd prime $p$, the derivative $2x$ is invertible modulo $p$, so each of the two roots modulo $p$ lifts uniquely to $p^k$ via Hensel’s Lemma; at $p = 2$, the derivative $2x$ is even, which tightens solvability to $a \\equiv 1 \\pmod{8}$ for $e \\ge 3$ and creates four roots modulo $2^e$ ($\\pm x_0$ and $\\pm x_0 + 2^{e-1}$).',
    },
    statementFlow: {
      label: 'Theorem 9.21 (Composite Quadratic Congruences):',
      subtitle: 'for $n = 2^e \\prod_{i=1}^r p_i^{k_i}$ (distinct odd primes $p_i$, $k_i \\ge 1$, $e \\ge 0$) and $\\gcd(a, n) = 1$',
      rows: [
        {
          badge: '(1)',
          title: 'Local Solvability',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^2 \\equiv a \\pmod{n} \\text{ solvable}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\forall i:\\; \\left(\\frac{a}{p_i}\\right) = +1', tone: 'green' },
            { type: 'connector', text: 'and', tone: 'accent' },
            { type: 'pill', math: '\\begin{cases} \\text{no extra cond.} & e \\le 1, \\\\ a \\equiv 1 \\pmod{4} & e = 2, \\\\ a \\equiv 1 \\pmod{8} & e \\ge 3 \\end{cases}', tone: 'gold' },
          ],
        },
        {
          badge: '(2)',
          title: 'Global Root Count',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\#\\text{roots mod } n = 2^{r + \\delta}', tone: 'violet' },
            { type: 'connector', text: 'where', tone: 'accent' },
            { type: 'pill', math: '\\delta = \\begin{cases} 0 & e \\le 1, \\\\ 1 & e = 2, \\\\ 2 & e \\ge 3 \\end{cases}', tone: 'blue' },
          ],
        },
        {
          badge: '(3)',
          title: 'Local Root Counts',
          parts: [
            { type: 'pill', math: '\\text{odd } p_i^{k_i} \\mapsto 2 \\text{ roots}', tone: 'green' },
            { type: 'connector', text: ';', tone: 'accent' },
            { type: 'pill', math: '2^1 \\mapsto 1,\\quad 2^2 \\mapsto 2,\\quad 2^e \\; (e \\ge 3) \\mapsto 4 \\text{ roots}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Notice that higher exponents never inflate the root count beyond the initial jump: every odd $p_i^{k_i}$ gives $2$ roots for all $k_i \\ge 1$, and every $2^e$ gives $4$ roots for all $e \\ge 3$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Local prime-power behavior across $2^e$ ($e = 1, 2, 3, 5$) and odd Hensel lifting $7 \\to 49 \\to 343$',
      caption: 'Compare how $a = 5$ passes mod $2$ and mod $4$ then fails mod $8$, while $a = 17 \\equiv 1 \\pmod{8}$ yields $4$ roots mod $32$, and $x^2 \\equiv 2$ lifts uniquely along $7 \\to 49 \\to 343$.',
      headers: ['Congruence', 'Local test', 'Solvable?', 'Root count', 'Explicit roots'],
      rows: [
        { cells: ['$x^2 \\equiv 5 \\pmod{2}$', '$e = 1$ ($5$ odd)', 'Yes', '$1 = 2^0$', '$x \\equiv 1 \\pmod{2}$'] },
        { cells: ['$x^2 \\equiv 5 \\pmod{4}$', '$e = 2$: $5 \\equiv 1 \\pmod{4}$', 'Yes', '$2 = 2^1$', '$x \\equiv 1, 3 \\pmod{4}$'] },
        { cells: ['$x^2 \\equiv 5 \\pmod{8}$', '$e = 3$: $5 \\not\\equiv 1 \\pmod{8}$', 'No', '$0$', 'None (all odd squares are $1 \\pmod{8}$)'], highlight: true },
        { cells: ['$x^2 \\equiv 17 \\pmod{32}$', '$e = 5$: $17 \\equiv 1 \\pmod{8}$', 'Yes', '$4 = 2^2$', '$x \\equiv 7, 9, 23, 25 \\pmod{32}$ ($\\pm 7$ and $\\pm 7 + 16$)'], highlight: true },
        { cells: ['$x^2 \\equiv 2 \\pmod{7^k}$', '$\\left(\\frac{2}{7}\\right) = +1$', 'Yes', '$2$ (all $k$)', '$\\pm 3 \\pmod{7} \\to \\pm 10 \\pmod{49} \\to \\pm 108 \\pmod{343}$'] },
      ],
      footer: 'Direct checks: $10^2 = 100 = 2(49) + 2$, $108^2 = 11664 = 34(343) + 2$, and $7^2 = 49 \\equiv 17 \\pmod{32}$ with $9^2 = 81 \\equiv 17$, $23^2 = 529 \\equiv 17$, $25^2 = 625 \\equiv 17 \\pmod{32}$.',
    },
    example: {
      heading: 'Compare $x^2 \\equiv 249 \\pmod{280}$ against $x^2 \\equiv 141 \\pmod{280}$ ($280 = 2^3 \\cdot 5 \\cdot 7$):',
      setupMath: 'n = 280 = 2^3 \\cdot 5 \\cdot 7 \\quad (e = 3 \\implies \\delta = 2,\\; r = 2), \\qquad \\gcd(249, 280) = \\gcd(141, 280) = 1',
      branches: [
        {
          pillMath: 'a = 249:\\quad 249 \\equiv 1 \\pmod{8} \\; (4),\\quad 249 \\equiv 4 \\pmod{5} \\; (2),\\quad 249 \\equiv 4 \\pmod{7} \\; (2) \\implies 16 \\text{ roots}',
          pillTone: 'green',
          label: 'all three local criteria hold, so CRT produces $2^{2 + 2} = 16$ incongruent roots modulo $280$ (for example, $23^2 = 529 = 280 + 249 \\equiv 249 \\pmod{280}$)',
        },
        {
          pillMath: 'a = 141:\\quad 141 \\equiv 1 \\pmod{5},\\quad 141 \\equiv 1 \\pmod{7},\\quad 141 \\equiv 1 \\pmod{4},\\quad \\text{yet } 141 \\equiv 5 \\not\\equiv 1 \\pmod{8}',
          pillTone: 'red',
          label: 'both odd primes and modulo $4$ succeed, yet the single $2$-adic obstruction modulo $8$ collapses the global solution count to $0$',
        },
      ],
      conclusion: {
        connector: 'determine',
        pillMath: 'x^2 \\equiv 249 \\pmod{280}:\\; 16 \\text{ roots}, \\qquad x^2 \\equiv 141 \\pmod{280}:\\; 0 \\text{ roots}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'How many incongruent solutions modulo $144 = 2^4 \\cdot 3^2$ does $x^2 \\equiv 73 \\pmod{144}$ have?',
        inputPrefix: 'count $=$',
        acceptedAnswers: ['8'],
        correctFeedback: 'Correct: $73 \\equiv 1 \\pmod{8}$ gives $4 = 2^2$ roots modulo $16$ ($e = 4 \\implies \\delta = 2$) and $\\left(\\frac{73}{3}\\right) = \\left(\\frac{1}{3}\\right) = +1$ gives $2$ roots modulo $9$ ($r = 1$), so CRT yields $4 \\cdot 2 = 2^{1 + 2} = 8$ roots (starting with $19^2 = 361 = 2(144) + 73$).',
        wrongFeedback: 'Factor $144 = 2^4 \\cdot 3^2$, verify $73 \\bmod 8$ and $73 \\bmod 3$, and compute $2^{r + \\delta}$ with $r = 1$ and $\\delta = 2$.',
        revealAnswer: 'Answer: $8$. Because $144 = 2^4 \\cdot 3^2$ ($e = 4 \\implies \\delta = 2$, $r = 1$), $73 \\equiv 1 \\pmod{8}$, and $\\left(\\frac{73}{3}\\right) = +1$, Theorem 9.21 gives $2^{1 + 2} = 8$ incongruent solutions modulo $144$.',
      },
    },
    proof: {
      eyebrow: 'Hensel’s Lemma (Thm 4.16) + $2$-Adic Lifting + Chinese Remainder Theorem (Thm 4.7)',
      title: 'Proof of Prime-Power Lifting and the Composite Root Count $2^{r + \\delta}$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Lift odd prime roots from $\\bmod p$ to $\\bmod p^k$ via Hensel’s Lemma ($2$ roots)',
          whyMove: 'Because $p$ is odd and $p \\nmid a$, the derivative $2x_1$ of $x^2 - a$ is invertible modulo $p$, so Hensel’s Lemma lifts each of the two roots modulo $p$ uniquely to $p^k$.',
          lines: [
            {
              math: 'x^2 \\equiv a \\pmod{p^k} \\implies x^2 \\equiv a \\pmod{p} \\implies \\left(\\frac{a}{p}\\right) = +1',
              reason: 'Reducing modulo $p$ shows $\\left(\\frac{a}{p}\\right) = +1$ is necessary for solvability modulo $p^k$.',
            },
            {
              math: 'x_1^2 \\equiv a \\pmod{p} \\implies p \\nmid x_1 \\implies 2x_1 \\not\\equiv 0 \\pmod{p}',
              reason: 'Since $p$ is odd and $p \\nmid a$, both roots $\\pm x_1 \\pmod{p}$ of $x^2 - a$ have invertible derivative $2x_1$ modulo $p$.',
            },
            {
              math: 'x_{k_0 + 1} := x_{k_0} - (2x_{k_0})^{-1}(x_{k_0}^2 - a) \\pmod{p^{k_0 + 1}} \\xRightarrow{\\text{Thm 4.16}} \\text{exactly } 2 \\text{ roots } \\pm x_k \\pmod{p^k}',
              reason: 'Hensel’s Lemma assigns a unique lift $x_{k_0 + 1} \\bmod p^{k_0 + 1}$ to each root $x_{k_0} \\bmod p^{k_0}$ (since $p^{2k_0} \\mid (x_{k_0}^2 - a)^2$ with $2k_0 \\ge k_0 + 1$), preserving the exact count of $2$ roots for every $k \\ge 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the $2$-adic solvability conditions for $e = 1$, $e = 2$, and $e \\ge 3$',
          whyMove: 'Odd squares are all congruent to $1 \\pmod{8}$, locking necessity; for $e \\ge 3$, shifting a lift by $0$ or $2^{e_0 - 1}$ places the linear correction at level $2^{e_0}$ because the derivative factor $2$ doubles the shift.',
          lines: [
            {
              math: 'x \\equiv 1, 3, 5, 7 \\pmod{8} \\implies x^2 \\equiv 1 \\pmod{8}',
              reason: 'Checking all four odd residue classes modulo $8$ shows every odd square is $1 \\pmod{8}$, forcing $a \\equiv 1 \\pmod{4}$ at $e = 2$ and $a \\equiv 1 \\pmod{8}$ for $e \\ge 3$.',
            },
            {
              math: 'e = 1:\\; x \\equiv 1 \\pmod{2}; \\qquad e = 2,\\; a \\equiv 1 \\pmod{4}:\\; x \\equiv 1, 3 \\pmod{4}; \\qquad e = 3,\\; a \\equiv 1 \\pmod{8}:\\; x_3 = 1',
              reason: 'Direct substitution settles $e = 1, 2$ and seeds the base case $e_0 = 3$ for the inductive lift modulo $2^{e_0}$.',
            },
            {
              math: 'x_{e_0}^2 \\equiv a + 2^{e_0} \\pmod{2^{e_0 + 1}} \\; (e_0 \\ge 3) \\implies (x_{e_0} + 2^{e_0 - 1})^2 = x_{e_0}^2 + x_{e_0} 2^{e_0} + 2^{2e_0 - 2} \\equiv a + (1 + x_{e_0})2^{e_0} \\equiv a \\pmod{2^{e_0 + 1}}',
              reason: 'If $x_{e_0}^2 \\equiv a \\pmod{2^{e_0 + 1}}$, set $x_{e_0 + 1} = x_{e_0}$; otherwise add $2^{e_0 - 1}$: since $e_0 \\ge 3$ gives $2e_0 - 2 \\ge e_0 + 1$ and $x_{e_0}$ is odd ($2 \\mid (1 + x_{e_0})$), this lifts $x_{e_0}$ to $2^{e_0 + 1}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Count the $4$ incongruent roots modulo $2^e$ for $e \\ge 3$',
          whyMove: 'Factor $x^2 - x_0^2 = (x - x_0)(x + x_0)$ and compare $x - x_0$ with $x + x_0$ modulo $4$: because their difference is $2x_0 \\equiv 2 \\pmod{4}$, one factor carries only a single factor of $2$, forcing $2^{e-1}$ into the other.',
          lines: [
            {
              math: 'x^2 \\equiv x_0^2 \\pmod{2^e} \\iff 2^e \\mid (x - x_0)(x + x_0), \\qquad (x + x_0) - (x - x_0) = 2x_0 \\equiv 2 \\pmod{4}',
              reason: 'Both $x - x_0$ and $x + x_0$ are even, and their difference $2x_0 \\equiv 2 \\pmod{4}$ prevents both from being multiples of $4$ at once.',
            },
            {
              math: '2 \\parallel \\gcd(x - x_0, x + x_0) \\implies 2^{e-1} \\mid (x - x_0) \\;\\lor\\; 2^{e-1} \\mid (x + x_0)',
              reason: 'Because one factor is divisible by $2$ but not by $4$, the remaining factor must absorb at least $2^{e-1}$ to make the product divisible by $2^e$.',
            },
            {
              math: 'x \\equiv \\pm x_0 \\text{ or } \\pm x_0 + 2^{e-1} \\pmod{2^e} \\qquad (e \\ge 3 \\implies 4 \\text{ pairwise distinct classes})',
              reason: 'Checking $2x_0 \\not\\equiv 0$ and $2x_0 \\not\\equiv 2^{e-1} \\pmod{2^e}$ (since $e \\ge 3$ implies $4 \\mid 2^{e-1}$ while $4 \\nmid 2x_0$) proves all $4$ roots are distinct.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Assemble the composite modulus $n = 2^e \\prod_{i=1}^r p_i^{k_i}$ via CRT',
          whyMove: 'Because the prime-power factors $2^e, p_1^{k_1}, \\dots, p_r^{k_r}$ are pairwise coprime, CRT turns global solutions modulo $n$ into independent tuples of local solutions.',
          lines: [
            {
              math: 'x^2 \\equiv a \\pmod{n} \\xLeftrightarrow{\\text{Thm 4.7}} x^2 \\equiv a \\pmod{2^e} \\;\\land\\; \\forall i,\\; x^2 \\equiv a \\pmod{p_i^{k_i}}',
              reason: 'Global solvability holds if and only if every prime-power congruence is solvable simultaneously.',
            },
            {
              math: '\\#\\text{roots mod } n = (\\#\\text{roots mod } 2^e)\\prod_{i=1}^r (\\#\\text{roots mod } p_i^{k_i}) = 2^{\\delta} \\cdot 2^r = 2^{r + \\delta}',
              reason: 'Each choice of one local root per prime power recombines via CRT into a unique residue class modulo $n$, multiplying the local counts.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm921-shift',
        label: 'Why $2$-adic lifting starts at $e_0 = 3$:',
        prompt: 'In Step 2, why did lifting modulo $2^{e_0} \\to 2^{e_0 + 1}$ add $2^{e_0 - 1}$ instead of $2^{e_0}$, and where did the proof use $e_0 \\ge 3$ rather than $e_0 = 2$?',
        answer: 'Squaring $x_{e_0} + 2^{e_0 - 1}$ produces the cross term $2 x_{e_0} \\cdot 2^{e_0 - 1} = 2^{e_0} x_{e_0}$, placing the correction at level $2^{e_0}$ because the derivative $2x_{e_0}$ introduces a factor of $2$. The quadratic error term $2^{2e_0 - 2}$ is divisible by $2^{e_0 + 1}$ if and only if $2e_0 - 2 \\ge e_0 + 1$, i.e., $e_0 \\ge 3$; at $e_0 = 2$, $2^{2e_0 - 2} = 4$ is not divisible by $8$, which is why $a \\equiv 5 \\pmod{8}$ solves mod $4$ yet fails mod $8$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: Theorem 9.21 assumes $\\gcd(a, n) = 1$. How does the count $2^{r + \\delta}$ fail when coprimality is dropped on $x^2 \\equiv 0 \\pmod{25}$ and $x^2 \\equiv 4 \\pmod{8}$?',
      answer: 'Modulo $25 = 5^2$, $x^2 \\equiv 0 \\pmod{25}$ holds iff $5 \\mid x$, giving $5$ solutions $\\{0, 5, 10, 15, 20\\}$ rather than $2$ because Hensel’s hypothesis $f\'(0) \\not\\equiv 0 \\pmod{5}$ fails. Modulo $8$, $x^2 \\equiv 4 \\pmod{8}$ has $2$ solutions ($x \\equiv 2, 6$) even though $4 \\not\\equiv 1 \\pmod{8}$. When $\\gcd(a, n) > 1$, shared prime factors must be stripped out before applying Theorem 9.21.',
    },
  },

  '9/thm-9.23': {
    intuition: {
      kind: 'basic',
      text: 'The root-count identity $1 + \\left(\\frac{a}{p}\\right)$ turns counting points on $y^2 \\equiv ax + b$ or $y^2 \\equiv x^2 + c \\pmod{p}$ into a Legendre character sum. For a linear polynomial $ax + b$, the $+1$ and $-1$ terms cancel to $0$; for a non-degenerate quadratic $x^2 + c$, factoring the hyperbola $(y - x)(y + x) \\equiv c \\pmod{p}$ gives $p - 1$ points at once, fixing the quadratic sum at $-1$ and the circle point count $x^2 + y^2 \\equiv a$ at $p - (-1)^{(p-1)/2}$.',
    },
    statementFlow: {
      label: 'Theorem 9.23 (Character Sums & Circle Points):',
      subtitle: 'for every odd prime $p$',
      rows: [
        {
          badge: '(1)',
          title: 'Linear Sum',
          parts: [
            { type: 'pill', math: 'p \\nmid a', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\sum_{x=0}^{p-1} \\left(\\frac{ax + b}{p}\\right) = 0', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Quadratic Sum',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\nmid A,\\; \\Delta := B^2 - 4AC', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\sum_{x=0}^{p-1} \\left(\\frac{Ax^2 + Bx + C}{p}\\right) = \\begin{cases} -\\left(\\frac{A}{p}\\right) & p \\nmid \\Delta, \\\\ (p - 1)\\left(\\frac{A}{p}\\right) & p \\mid \\Delta \\end{cases}', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Circle Point Count',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\nmid a', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\#\\bigl\\{(x, y) \\in \\mathbb{F}_p^2 : x^2 + y^2 \\equiv a\\bigr\\} = p - (-1)^{(p-1)/2}', tone: 'gold' },
          ],
        },
      ],
      caption: 'At $A = 1, B = 0, C = c$ ($p \\nmid c$), Part (2) specializes to the universal identity $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Character sums and conic point counts over $\\mathbb{F}_{11}$ ($3 \\pmod{4}$) vs. $\\mathbb{F}_{13}$ ($1 \\pmod{4}$)',
      caption: 'Non-degenerate quadratic sums stay fixed at $-1$ independent of $p \\bmod 4$, while the nonzero circle point count flips from $p + 1$ ($p \\equiv 3 \\pmod{4}$) to $p - 1$ ($p \\equiv 1 \\pmod{4}$).',
      headers: ['Quantity', 'Closed formula', 'Over $\\mathbb{F}_{11}$ ($3 \\pmod{4}$)', 'Over $\\mathbb{F}_{13}$ ($1 \\pmod{4}$)'],
      rows: [
        { cells: ['Linear sum ($p \\nmid a$)', '$\\sum \\left(\\frac{ax + b}{p}\\right) = 0$', '$\\sum \\left(\\frac{3x + 4}{11}\\right) = 0$', '$\\sum \\left(\\frac{5x + 1}{13}\\right) = 0$'] },
        { cells: ['Hyperbola $y^2 - x^2 \\equiv c$ ($p \\nmid c$)', '$M = p - 1$', '$10$ points ($c = 2$)', '$12$ points ($c = 2$)'] },
        { cells: ['Non-degenerate $\\sum \\left(\\frac{x^2 + c}{p}\\right)$', '$-1$', '$-1$ (from $10 - 11$)', '$-1$ (from $12 - 13$)'], highlight: true },
        { cells: ['Degenerate $\\sum \\left(\\frac{x^2}{p}\\right)$ ($\\Delta = 0$)', '$p - 1$', '$10$ ($0$ once, $+1$ ten times)', '$12$ ($0$ once, $+1$ twelve times)'] },
        { cells: ['Circle $x^2 + y^2 \\equiv a$ ($p \\nmid a$)', '$p - (-1)^{(p-1)/2}$', '$11 + 1 = 12$ ($a = 3$)', '$13 - 1 = 12$ ($a = 2$)'], highlight: true },
        { cells: ['Degenerate circle $x^2 + y^2 \\equiv 0$', '$p + (p - 1)(-1)^{(p-1)/2}$', '$1$ point: $(0, 0)$', '$25$ points: $y \\equiv \\pm 5x$'] },
      ],
      footer: 'Both $\\mathbb{F}_{11}$ ($11 + 1 = 12$) and $\\mathbb{F}_{13}$ ($13 - 1 = 12$) place $12$ points on every nonzero circle, whereas at radius $0$ the count jumps from $1$ over $\\mathbb{F}_{11}$ to $25$ over $\\mathbb{F}_{13}$.',
    },
    example: {
      heading: 'Evaluate general quadratic character sums modulo $13$ and compare two nonzero circles:',
      setupMath: 'p = 13:\\quad \\left(\\frac{2}{13}\\right) = -1; \\qquad \\text{compare } \\Delta \\not\\equiv 0 \\text{ vs. } \\Delta \\equiv 0 \\text{ and circles in } \\mathbb{F}_{11},\\; \\mathbb{F}_{13}',
      branches: [
        {
          pillMath: '\\sum_{x=0}^{12} \\left(\\frac{2x^2 + 3x + 5}{13}\\right) = -\\left(\\frac{2}{13}\\right) = +1 \\quad (\\Delta = 9 - 40 = -31 \\equiv 8 \\not\\equiv 0 \\pmod{13})',
          pillTone: 'green',
          label: 'non-degenerate $\\Delta \\not\\equiv 0$ yields $-\\left(\\frac{2}{13}\\right) = +1$; by contrast, $2x^2 + 4x + 2 = 2(x + 1)^2$ has $\\Delta = 0$ and sums to $12\\left(\\frac{2}{13}\\right) = -12$',
        },
        {
          pillMath: 'x^2 + y^2 \\equiv 3 \\pmod{11}:\\; 11 - (-1) = 12 \\text{ pts}; \\qquad x^2 + y^2 \\equiv 2 \\pmod{13}:\\; 13 - (+1) = 12 \\text{ pts}',
          pillTone: 'violet',
          label: 'sample witnesses: $(4, 3)$ gives $16 + 9 = 25 \\equiv 3 \\pmod{11}$, and $(4, 5)$ gives $16 + 25 = 41 \\equiv 2 \\pmod{13}$',
        },
      ],
      conclusion: {
        connector: 'verify',
        pillMath: 'p \\nmid \\Delta \\implies -\\left(\\frac{A}{p}\\right), \\qquad p \\mid \\Delta \\implies (p - 1)\\left(\\frac{A}{p}\\right), \\qquad N_{\\text{circle}} = p - (-1)^{(p-1)/2}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'How many solutions $(x, y) \\in \\mathbb{F}_{19}^2$ does the circle congruence $x^2 + y^2 \\equiv 5 \\pmod{19}$ have?',
        inputPrefix: '$N =$',
        acceptedAnswers: ['20'],
        correctFeedback: 'Correct: since $19 \\nmid 5$ and $19 \\equiv 3 \\pmod{4}$, Theorem 9.23(3) gives $N = 19 - (-1)^{(19 - 1)/2} = 19 - (-1)^9 = 19 + 1 = 20$ points.',
        wrongFeedback: 'Find $19 \\bmod 4$ first to evaluate $(-1)^{(19 - 1)/2}$, then substitute into $N = p - (-1)^{(p - 1)/2}$.',
        revealAnswer: 'Answer: $20$. Because $19 \\equiv 3 \\pmod{4}$ and $19 \\nmid 5$, we have $\\left(\\frac{-1}{19}\\right) = -1$, giving $N = 19 - (-1) = 20$.',
      },
    },
    proof: {
      eyebrow: 'Affine Permutation + Hyperbola Bijection + Completing the Square',
      title: 'Proof of Linear and Quadratic Character Sums and the Circle Point Count',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove $\\sum_{x=0}^{p-1} \\left(\\frac{ax + b}{p}\\right) = 0$ via affine permutation of $\\mathbb{F}_p$',
          whyMove: 'Because $p \\nmid a$, the affine map $x \\mapsto ax + b$ permutes $\\mathbb{F}_p$, reducing any linear character sum to the balanced zero sum $\\sum_{y=0}^{p-1} \\left(\\frac{y}{p}\\right) = 0$.',
          lines: [
            {
              math: 'p \\nmid a \\implies \\bigl\\{ax + b \\bmod p : x \\in \\mathbb{F}_p\\bigr\\} = \\mathbb{F}_p',
              reason: 'Since $a$ is invertible modulo $p$, every $y \\in \\mathbb{F}_p$ has a unique preimage $x \\equiv a^{-1}(y - b) \\pmod{p}$.',
            },
            {
              math: '\\sum_{x=0}^{p-1} \\left(\\frac{ax + b}{p}\\right) = \\sum_{y=0}^{p-1} \\left(\\frac{y}{p}\\right) = 0 + \\frac{p - 1}{2}(+1) + \\frac{p - 1}{2}(-1) = 0',
              reason: 'By Even Bisection (Thm 9.12(2)), the $(p - 1)/2$ quadratic residues and $(p - 1)/2$ non-residues cancel alongside $\\left(\\frac{0}{p}\\right) = 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $\\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1$ ($p \\nmid c$) via the hyperbola $y^2 - x^2 \\equiv c$',
          whyMove: 'Count points on $y^2 - x^2 \\equiv c \\pmod{p}$ two ways: by summing $1 + \\left(\\frac{x^2 + c}{p}\\right)$ over $x$, and by changing coordinates to $x_1 = y - x$, $y_1 = y + x$ so the equation becomes $x_1 y_1 \\equiv c$.',
          lines: [
            {
              math: '\\#\\bigl\\{(x, y) \\in \\mathbb{F}_p^2 : y^2 \\equiv x^2 + c \\pmod{p}\\bigr\\} = \\sum_{x=0}^{p-1} \\left(1 + \\left(\\frac{x^2 + c}{p}\\right)\\right) = p + \\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right)',
              reason: 'For each fixed $x \\in \\mathbb{F}_p$, Definition 9.11 gives exactly $1 + \\left(\\frac{x^2 + c}{p}\\right)$ solutions $y \\in \\mathbb{F}_p$.',
            },
            {
              math: 'x_1 := y - x,\\quad y_1 := y + x \\iff x \\equiv \\frac{y_1 - x_1}{2},\\quad y \\equiv \\frac{y_1 + x_1}{2} \\pmod{p}',
              reason: 'Because $p$ is odd, $2$ is invertible in $\\mathbb{F}_p$, making $(x, y) \\mapsto (x_1, y_1)$ a bijection on $\\mathbb{F}_p^2$ with $y^2 - x^2 \\equiv x_1 y_1 \\pmod{p}$.',
            },
            {
              math: 'x_1 y_1 \\equiv c \\pmod{p} \\; (p \\nmid c) \\iff x_1 \\in \\mathbb{F}_p^\\times,\\; y_1 \\equiv c x_1^{-1} \\pmod{p} \\implies p - 1 \\text{ points}',
              reason: 'Here $x_1 = 0$ is impossible since $p \\nmid c$, while each of the $p - 1$ nonzero values of $x_1$ fixes a unique $y_1 \\in \\mathbb{F}_p$.',
            },
            {
              math: 'p + \\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = p - 1 \\implies \\sum_{x=0}^{p-1} \\left(\\frac{x^2 + c}{p}\\right) = -1',
              reason: 'Equating the two hyperbola point counts pins down the quadratic character sum to $-1$ uniformly for every $p \\nmid c$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Generalize to any quadratic $Ax^2 + Bx + C$ ($p \\nmid A$) by completing the square',
          whyMove: 'Multiply by $4A$ so $4A^2$ is a nonzero square modulo $p$ and the substitution $y = 2Ax + B$ removes the linear term, reducing to Step 2.',
          lines: [
            {
              math: '4A(Ax^2 + Bx + C) = (2Ax + B)^2 - \\Delta \\qquad (\\Delta := B^2 - 4AC)',
              reason: 'Completing the square isolates the discriminant $\\Delta$.',
            },
            {
              math: '\\left(\\frac{4A}{p}\\right)\\left(\\frac{Ax^2 + Bx + C}{p}\\right) = \\left(\\frac{A}{p}\\right)\\left(\\frac{Ax^2 + Bx + C}{p}\\right) = \\left(\\frac{(2Ax + B)^2 - \\Delta}{p}\\right)',
              reason: 'Since $p$ is odd, $\\left(\\frac{4}{p}\\right) = +1$, and multiplying both sides by $\\left(\\frac{A}{p}\\right) \\in \\{\\pm 1\\}$ isolates $\\left(\\frac{Ax^2 + Bx + C}{p}\\right)$.',
            },
            {
              math: 'y := 2Ax + B \\text{ permutes } \\mathbb{F}_p \\implies \\sum_{x=0}^{p-1} \\left(\\frac{Ax^2 + Bx + C}{p}\\right) = \\left(\\frac{A}{p}\\right)\\sum_{y=0}^{p-1} \\left(\\frac{y^2 - \\Delta}{p}\\right) = \\begin{cases} -\\left(\\frac{A}{p}\\right) & p \\nmid \\Delta, \\\\ (p - 1)\\left(\\frac{A}{p}\\right) & p \\mid \\Delta \\end{cases}',
              reason: 'Since $p \\nmid 2A$, $y$ sweeps $\\mathbb{F}_p$ once; Step 2 evaluates the sum to $-1$ when $p \\nmid \\Delta$, while $p \\mid \\Delta$ leaves $\\sum_{y=0}^{p-1} \\left(\\frac{y^2}{p}\\right) = p - 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Deduce the circle count $N = p - (-1)^{(p-1)/2}$ for $x^2 + y^2 \\equiv a \\pmod{p}$ ($p \\nmid a$)',
          whyMove: 'Factor out $\\left(\\frac{-1}{p}\\right)$ from $\\left(\\frac{a - x^2}{p}\\right)$ by complete multiplicativity so the inner sum becomes Step 2 at $c = -a$.',
          lines: [
            {
              math: 'N = \\sum_{x=0}^{p-1} \\left(1 + \\left(\\frac{a - x^2}{p}\\right)\\right) = p + \\left(\\frac{-1}{p}\\right)\\sum_{x=0}^{p-1} \\left(\\frac{x^2 - a}{p}\\right)',
              reason: 'Write $a - x^2 = (-1)(x^2 - a)$ and pull out $\\left(\\frac{-1}{p}\\right)$ via Theorem 9.12(4).',
            },
            {
              math: '\\stackrel{\\text{Step 2}}{=} p + \\left(\\frac{-1}{p}\\right)(-1) = p - \\left(\\frac{-1}{p}\\right) \\stackrel{\\text{Thm 9.14(1)}}{=} p - (-1)^{(p-1)/2}',
              reason: 'Since $p \\nmid (-a)$, Step 2 evaluates the sum to $-1$, and the First Supplement yields $p - 1$ for $p \\equiv 1 \\pmod{4}$ and $p + 1$ for $p \\equiv 3 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm923-odd2',
        label: 'Where oddness of $p$ enters:',
        prompt: 'In Step 2, why does the hyperbola coordinate change $(x, y) \\mapsto (y - x, y + x)$ require $p$ to be an odd prime?',
        answer: 'Recovering $(x, y)$ from $(x_1, y_1) = (y - x, y + x)$ uses $x = (y_1 - x_1)/2$ and $y = (y_1 + x_1)/2$, which requires $2$ to be invertible modulo $p$. At $p = 2$, $y - x \\equiv y + x \\pmod{2}$, so the map is no longer a bijection.',
      },
    ],
    thinkPrompt: {
      question: 'Think: how does Theorem 9.23(3) show that every integer $a$ (including $a = -1$ when $p \\equiv 3 \\pmod{4}$) is a sum of two squares $x^2 + y^2 \\equiv a \\pmod{p}$ modulo every odd prime $p$?',
      answer: 'For $p \\mid a$, $(0, 0)$ works immediately. For $p \\nmid a$, Theorem 9.23(3) guarantees $N = p - (-1)^{(p-1)/2} \\ge p - 1 \\ge 2 > 0$ solutions in $\\mathbb{F}_p^2$ for every odd prime $p \\ge 3$. In particular, $-1 \\equiv x^2 + y^2 \\pmod{p}$ always has a solution, supplying the local congruence needed for Lagrange’s Four-Square Theorem.',
    },
  },

  '9/thm-9.16': {
    intuition: {
      kind: 'key-tip',
      text: 'When a prime $p \\equiv 3 \\pmod{4}$ divides $x^2 + y^2$, neither coordinate can escape divisibility by $p$: if $y$ were invertible modulo $p$, dividing through would produce $(xy^{-1})^2 \\equiv -1 \\pmod{p}$, contradicting the First Supplement $\\left(\\frac{-1}{p}\\right) = -1$. Consequently $p$ divides both $x$ and $y$ together, forcing $p^2$ to divide $x^2 + y^2$ and obstructing any sum of two squares with an odd exponent on $p$.',
    },
    statementFlow: {
      label: 'Theorem 9.16 ($3 \\pmod{4}$ Divisibility Obstruction):',
      subtitle: 'for any prime $p \\equiv 3 \\pmod{4}$ and integers $x, y \\in \\mathbb{Z}$',
      rows: [
        {
          badge: '(1)',
          title: 'Coordinate Lock',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\equiv 3 \\pmod{4} \\;\\land\\; p \\mid (x^2 + y^2)', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'p \\mid x \\;\\land\\; p \\mid y', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Squared Divisibility',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\mid x \\;\\land\\; p \\mid y', tone: 'violet' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'p^2 \\mid (x^2 + y^2)', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Descent Step',
          parts: [
            { type: 'pill', math: 'x = p x_1,\\; y = p y_1', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\frac{x^2 + y^2}{p^2} = x_1^2 + y_1^2', tone: 'green' },
          ],
        },
      ],
      caption: 'Equivalently, over $\\mathbb{F}_p$ with $p \\equiv 3 \\pmod{4}$, the homogeneous congruence $x^2 + y^2 \\equiv 0 \\pmod{p}$ has only the trivial zero $(0, 0)$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Solutions of $x^2 + y^2 \\equiv 0 \\pmod{p}$ across primes $p = 2, 3, 5, 7, 11, 13$',
      caption: 'Primes $p \\equiv 3 \\pmod{4}$ collapse $x^2 + y^2 \\equiv 0 \\pmod{p}$ to the origin $(0, 0)$ because $-1$ has no square root in $\\mathbb{F}_p$, whereas primes $p \\equiv 1 \\pmod{4}$ split $x^2 + y^2$ into two lines with $2p - 1$ solutions.',
      headers: ['Prime $p$', 'Class mod $4$', '$\\left(\\frac{-1}{p}\\right)$', '$\\#$ solutions in $\\mathbb{F}_p^2$', 'Nontrivial witness ($p \\nmid x, y$)?'],
      rows: [
        { cells: ['$p = 2$', '$2$', 'n/a', '$2$', 'Yes: $2 \\mid 1^2 + 1^2$'] },
        { cells: ['$p = 3$', '$3 \\pmod{4}$', '$-1$', '$1$ (only $(0, 0)$)', 'None: $3 \\mid x$ and $3 \\mid y$'], highlight: true },
        { cells: ['$p = 5$', '$1 \\pmod{4}$', '$+1$', '$9$ ($x \\equiv \\pm 2y$)', 'Yes: $5 \\mid 2^2 + 1^2$'] },
        { cells: ['$p = 7$', '$3 \\pmod{4}$', '$-1$', '$1$ (only $(0, 0)$)', 'None: $7 \\mid x$ and $7 \\mid y$'], highlight: true },
        { cells: ['$p = 11$', '$3 \\pmod{4}$', '$-1$', '$1$ (only $(0, 0)$)', 'None: $11 \\mid x$ and $11 \\mid y$'], highlight: true },
        { cells: ['$p = 13$', '$1 \\pmod{4}$', '$+1$', '$25$ ($x \\equiv \\pm 5y$)', 'Yes: $13 \\mid 2^2 + 3^2$'] },
      ],
      footer: 'Only primes $p \\equiv 3 \\pmod{4}$ force $p \\mid x, y$; for every $p \\equiv 1 \\pmod{4}$, choosing $t^2 \\equiv -1 \\pmod{p}$ produces $2p - 2$ nontrivial solutions $(ty, y)$ and $(-ty, y)$ with $p \\nmid y$.',
    },
    example: {
      heading: 'Rule out integer solutions to the Mordell equation $y^2 + 5 = x^3$ and to $x^2 + y^2 = 198$:',
      setupMath: '\\text{(A) } y^2 + 5 = x^3 \\quad (x, y \\in \\mathbb{Z}); \\qquad \\text{(B) } x^2 + y^2 = 198 = 2 \\cdot 3^2 \\cdot 11',
      branches: [
        {
          pillMath: 'x \\equiv 1 \\pmod{4} \\implies y^2 + 2^2 = (x - 1)(x^2 + x + 1), \\quad x^2 + x + 1 \\equiv 3 \\pmod{4} \\; (> 0)',
          pillTone: 'red',
          label: '$x$ even gives $y^2 \\equiv 3 \\pmod{4}$ and $x \\equiv 3 \\pmod{4}$ gives $y^2 \\equiv 2 \\pmod{4}$ (both impossible); thus $x \\equiv 1 \\pmod{4}$, so a prime $p \\equiv 3 \\pmod{4}$ divides $x^2 + x + 1 \\mid y^2 + 2^2$, forcing $p \\mid y$ and $p \\mid 2$ by Thm 9.16 (impossible for odd $p$)',
        },
        {
          pillMath: '11 \\equiv 3 \\pmod{4},\\; 11 \\mid 198 = x^2 + y^2 \\implies 11 \\mid x,\\; 11 \\mid y \\implies 121 \\mid 198 \\; (\\bot)',
          pillTone: 'gold',
          label: 'although $3^2$ enters $198$ evenly, the single factor $11^1$ triggers Theorem 9.16 and contradicts $v_{11}(198) = 1$; by contrast, $13 \\equiv 1 \\pmod{4}$ divides $2^2 + 3^2 = 13$ with $13 \\nmid 2, 3$',
        },
      ],
      conclusion: {
        connector: 'eliminate',
        pillMath: 'y^2 + 5 = x^3 \\text{ and } x^2 + y^2 = 198 \\text{ both have zero integer solutions}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Suppose integers $x, y$ satisfy $27 \\mid (x^2 + y^2)$ (so $v_3(x^2 + y^2) \\ge 3$). Applying Theorem 9.16 repeatedly, what is the largest exponent $k$ guaranteed to satisfy $3^k \\mid (x^2 + y^2)$?',
        inputPrefix: '$k =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $3 \\mid (x^2 + y^2)$ forces $x = 3x_1, y = 3y_1$, leaving $3 \\mid (x_1^2 + y_1^2)$; applying Theorem 9.16 a second time forces $3 \\mid x_1, y_1$, so $9 \\mid x, y$ and $3^4 = 81 \\mid (x^2 + y^2)$ (and $x = 9, y = 0$ shows $k = 4$ is sharp).',
        wrongFeedback: 'Apply Theorem 9.16 once to pull out $3^2 = 9$ from $27 \\mid (x^2 + y^2)$, notice one factor of $3$ still divides $(x/3)^2 + (y/3)^2$, and apply Theorem 9.16 a second time.',
        revealAnswer: 'Answer: $4$. Since $3 \\equiv 3 \\pmod{4}$, $3^3 \\mid (x^2 + y^2)$ forces $3 \\mid x, y$, leaving $3 \\mid ((x/3)^2 + (y/3)^2)$, which forces $3 \\mid (x/3), (y/3)$ and hence $3^4 = 81 \\mid (x^2 + y^2)$.',
      },
    },
    proof: {
      eyebrow: 'Modular Inversion + First Supplement to Quadratic Reciprocity (Thm 9.14(1))',
      title: 'Proof That $p \\equiv 3 \\pmod{4}$ Dividing $x^2 + y^2$ Divides Both $x$ and $y$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Assume $p \\nmid y$ for contradiction and form a square root of $-1$ modulo $p$',
          whyMove: 'Argue by contradiction: if $y$ is not divisible by $p$, we can invert $y$ in $\\mathbb{F}_p$ and divide $x^2 + y^2 \\equiv 0 \\pmod{p}$ by $y^2$ to exhibit a square root of $-1$.',
          lines: [
            {
              math: 'p \\nmid y \\implies \\gcd(y, p) = 1 \\implies \\exists\\, y^{-1} \\in \\mathbb{Z} \\text{ with } y \\cdot y^{-1} \\equiv 1 \\pmod{p}',
              reason: 'Since $p$ is prime, every residue not divisible by $p$ has a multiplicative inverse modulo $p$ (Thm 4.3).',
            },
            {
              math: 'p \\mid (x^2 + y^2) \\implies x^2 \\equiv -y^2 \\pmod{p} \\implies (x y^{-1})^2 \\equiv -y^2 (y^{-1})^2 \\equiv -1 \\pmod{p}',
              reason: 'Multiplying both sides by $(y^{-1})^2$ turns $x^2 + y^2 \\equiv 0 \\pmod{p}$ into an explicit square root $x y^{-1}$ of $-1$ modulo $p$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Contradict the First Supplement $\\left(\\frac{-1}{p}\\right) = -1$ for $p \\equiv 3 \\pmod{4}$',
          whyMove: 'Compare the constructed square root $x y^{-1}$ of $-1$ modulo $p$ against Theorem 9.14(1), which forbids $-1$ from being a square modulo $p \\equiv 3 \\pmod{4}$.',
          lines: [
            {
              math: '(x y^{-1})^2 \\equiv -1 \\pmod{p} \\implies \\left(\\frac{-1}{p}\\right) = +1',
              reason: 'By Definition 9.11, having the witness $(x y^{-1})^2 \\equiv -1 \\pmod{p}$ certifies $-1$ as a quadratic residue modulo $p$.',
            },
            {
              math: 'p \\equiv 3 \\pmod{4} \\xRightarrow{\\text{Thm 9.14(1)}} \\left(\\frac{-1}{p}\\right) = (-1)^{(p-1)/2} = -1 \\; (\\bot) \\implies p \\mid y',
              reason: 'The contradiction $+1 = -1$ refutes $p \\nmid y$, proving that $p$ must divide $y$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce $p \\mid x$, $p^2 \\mid (x^2 + y^2)$, and evenness of the $p$-exponent',
          whyMove: 'Substitute $p \\mid y$ back into $p \\mid (x^2 + y^2)$ and invoke Euclid’s Lemma to trap $x$ as well, pulling out a full factor of $p^2$.',
          lines: [
            {
              math: 'p \\mid y \\;\\land\\; p \\mid (x^2 + y^2) \\implies p \\mid x^2 \\xRightarrow{\\text{Lem 2.6}} p \\mid x',
              reason: 'Since $p$ divides both $x^2 + y^2$ and $y^2$, it divides their difference $x^2$, and primality of $p$ forces $p \\mid x$.',
            },
            {
              math: 'x = p x_1,\\; y = p y_1 \\implies x^2 + y^2 = p^2(x_1^2 + y_1^2) \\implies p^2 \\mid (x^2 + y^2)',
              reason: 'Factoring $p$ out of both coordinates pulls out $p^2$ and lowers the highest power of $p$ dividing $x^2 + y^2$ by $2$ at every step, forcing that exponent to be even whenever $x^2 + y^2 > 0$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm916-positivity',
        label: 'Why positivity matters in the Mordell step:',
        prompt: 'In the Mordell example $y^2 + 5 = x^3$, we deduced $x^2 + x + 1 \\equiv 3 \\pmod{4}$ and concluded that some prime $p \\equiv 3 \\pmod{4}$ divides $x^2 + x + 1$. Why did we explicitly verify $x^2 + x + 1 > 0$ first?',
        answer: 'A negative integer congruent to $3 \\pmod{4}$ (such as $-1$ or $-5$) need not have any prime factor congruent to $3 \\pmod{4}$ because the minus sign itself satisfies $-1 \\equiv 3 \\pmod{4}$. Completing the square $x^2 + x + 1 = (x + 1/2)^2 + 3/4 > 0$ guarantees positivity, so its prime factors cannot all be $\\equiv 1 \\pmod{4}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for which odd primes $p$ does $p \\mid (x^2 + 2y^2)$ force $p \\mid x$ and $p \\mid y$ by the same proof?',
      answer: 'Assuming $p \\nmid y$ gives $(xy^{-1})^2 \\equiv -2 \\pmod{p}$, so the contradiction holds if and only if $\\left(\\frac{-2}{p}\\right) = -1$. Combining both supplements (Thm 9.14), $\\left(\\frac{-2}{p}\\right) = \\left(\\frac{-1}{p}\\right)\\left(\\frac{2}{p}\\right) = -1$ occurs precisely when $p \\equiv 5 \\text{ or } 7 \\pmod{8}$.',
    },
  },

  '9/thm-9.18': {
    intuition: {
      kind: 'key-tip',
      text: 'Every prime $p \\equiv 1 \\pmod{4}$ admits a square root $a^2 \\equiv -1 \\pmod{p}$, placing $p$ as a divisor of $a^2 + 1^2$; Thue’s Pigeonhole Lemma shrinks $(a, 1)$ to a small pair $(x_0, y_0)$ with $0 < x_0^2 + y_0^2 < 2p$, leaving $p$ itself as the sole positive multiple in range. Pairing prime representations with Brahmagupta–Fibonacci for products and Theorem 9.16 for obstructions classifies every positive integer $n$: it is a sum of two squares precisely when every prime $q \\equiv 3 \\pmod{4}$ enters $n$ with an even exponent.',
    },
    statementFlow: {
      label: 'Theorem 9.18 (Fermat’s Two-Square Theorem):',
      subtitle: 'for primes $p$ and general $n = 2^e \\prod_i p_i^{a_i} \\prod_j q_j^{b_j}$ ($p_i \\equiv 1$, $q_j \\equiv 3 \\pmod{4}$)',
      rows: [
        {
          badge: '(1)',
          title: 'Prime Characterization',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p = x^2 + y^2', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'p = 2 \\;\\lor\\; p \\equiv 1 \\pmod{4}', tone: 'green' },
            { type: 'connector', text: 'with', tone: 'accent' },
            { type: 'pill', math: '\\text{unique } \\{|x|, |y|\\} \\text{ for } p \\equiv 1 \\pmod{4}', tone: 'gold' },
          ],
        },
        {
          badge: '(2)',
          title: 'General Criterion',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n = x^2 + y^2', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\forall\\text{ prime } q \\equiv 3 \\pmod{4}:\\; 2 \\mid v_q(n)', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Product Closure',
          parts: [
            { type: 'pill', math: '(x_1^2 + y_1^2)(x_2^2 + y_2^2) = (x_1 x_2 - y_1 y_2)^2 + (x_1 y_2 + y_1 x_2)^2', tone: 'violet' },
          ],
        },
      ],
      caption: 'The exponents $v_2(n)$ and $v_{p_i}(n)$ ($p_i \\equiv 1 \\pmod{4}$) are unrestricted (even or odd); only primes $q_j \\equiv 3 \\pmod{4}$ must carry even exponents.',
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Prime-factor parity scan across four test integers: $260$, $1170$, $294$, and $539$',
      caption: 'Green chips ($2^e$ and $p \\equiv 1 \\pmod{4}$) and blue chips (even powers of $q \\equiv 3 \\pmod{4}$) always succeed; a single highlighted red chip (odd power of $q \\equiv 3 \\pmod{4}$) blocks $x^2 + y^2$.',
      rows: [
        {
          label: '$260 =$',
          items: [
            { math: '2^2', tone: 'green' },
            { math: '5^1', tone: 'green' },
            { math: '13^1', tone: 'green' },
          ],
          note: 'Solvable: $16^2 + 2^2 = 14^2 + 8^2 = 260$ (no $3 \\pmod{4}$ primes).',
        },
        {
          label: '$1170 =$',
          items: [
            { math: '2^1', tone: 'green' },
            { math: '3^2', tone: 'blue' },
            { math: '5^1', tone: 'green' },
            { math: '13^1', tone: 'green' },
          ],
          note: 'Solvable: $33^2 + 9^2 = 27^2 + 21^2 = 1170$ (odd $2^1$ is allowed; $v_3 = 2$ is even).',
        },
        {
          label: '$294 =$',
          items: [
            { math: '2^1', tone: 'green' },
            { math: '3^1', tone: 'red', highlight: true },
            { math: '7^2', tone: 'blue' },
          ],
          note: 'Unsolvable: even $7^2$ cannot rescue the odd exponent $v_3(294) = 1$.',
        },
        {
          label: '$539 =$',
          items: [
            { math: '7^2', tone: 'blue' },
            { math: '11^1', tone: 'red', highlight: true },
          ],
          note: 'Unsolvable: $11 \\equiv 3 \\pmod{4}$ enters with odd exponent $v_{11}(539) = 1$.',
        },
      ],
      takeawayMath: 'n = x^2 + y^2 \\iff \\text{every prime } q \\equiv 3 \\pmod{4} \\text{ satisfies } 2 \\mid v_q(n)',
      takeawayNote: 'Notice $1170$ carries $2^1$ (odd exponent) yet succeeds because $2 = 1^2 + 1^2$, whereas $294$ fails at $3^1$ despite having $7^2$.',
    },
    example: {
      heading: 'Construct two representations of $585 = 3^2 \\cdot 5 \\cdot 13$ and obstruct $396 = 2^2 \\cdot 3^2 \\cdot 11$:',
      setupMath: '5 = 2^2 + 1^2, \\qquad 13 = 3^2 + 2^2, \\qquad \\text{test } 585 = 3^2 \\cdot 5 \\cdot 13 \\text{ vs. } 396 = 2^2 \\cdot 3^2 \\cdot 11',
      branches: [
        {
          pillMath: '65 = (2^2 + 1^2)(3^2 + 2^2) = (6 - 2)^2 + (4 + 3)^2 = 4^2 + 7^2 = (6 + 2)^2 + (4 - 3)^2 = 8^2 + 1^2',
          pillTone: 'green',
          label: 'scaling both pairs by $3$ absorbs $3^2$, giving $585 = 12^2 + 21^2 = 24^2 + 3^2$ (while primes $5$ and $13$ each have one representation, their product $65$ has two)',
        },
        {
          pillMath: '396 = 2^2 \\cdot 3^2 \\cdot 11^1 \\implies v_{11}(396) = 1 \\text{ (odd, } 11 \\equiv 3 \\pmod{4}\\text{)}',
          pillTone: 'red',
          label: 'even though $2^2$ and $3^2$ have even exponents, the lone factor $11^1$ violates Theorem 9.18(2), so $x^2 + y^2 = 396$ has no integer solution',
        },
      ],
      conclusion: {
        connector: 'classify',
        pillMath: '585 = 21^2 + 12^2 = 24^2 + 3^2, \\qquad 396 \\neq x^2 + y^2',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'What is the smallest positive integer $k$ such that $198k$ (where $198 = 2 \\cdot 3^2 \\cdot 11$) can be written as a sum of two integer squares $x^2 + y^2$?',
        inputPrefix: '$k =$',
        acceptedAnswers: ['11'],
        correctFeedback: 'Correct: $2^1$ needs no extra factor ($2 = 1^2 + 1^2$) and $3^2$ already has an even exponent, so only $11^1$ needs one more factor of $11$; indeed $198 \\cdot 11 = 2178 = 2 \\cdot 33^2 = 33^2 + 33^2$.',
        wrongFeedback: 'Inspect $198 = 2^1 \\cdot 3^2 \\cdot 11^1$: remember that $v_2$ may be odd, so only primes congruent to $3 \\pmod{4}$ with odd exponents must be multiplied.',
        revealAnswer: 'Answer: $11$. In $198 = 2^1 \\cdot 3^2 \\cdot 11^1$, the sole prime congruent to $3 \\pmod{4}$ with an odd exponent is $11^1$, so $k = 11$ is minimal ($198 \\cdot 11 = 33^2 + 33^2$).',
      },
    },
    proof: {
      eyebrow: 'First Supplement (Thm 9.14) + Thue’s Lemma (Lem 9.17) + Brahmagupta–Fibonacci + Thm 9.16',
      title: 'Proof of Fermat’s Two-Square Theorem, Prime Uniqueness, and the General Criterion',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove prime existence: $p = x^2 + y^2 \\iff p = 2$ or $p \\equiv 1 \\pmod{4}$',
          whyMove: 'Rule out $p \\equiv 3 \\pmod{4}$ modulo $4$; for $p \\equiv 1 \\pmod{4}$, feed a root of $a^2 \\equiv -1 \\pmod{p}$ into Thue’s Lemma to trap $x_0^2 + y_0^2$ strictly between $0$ and $2p$.',
          lines: [
            {
              math: 'x^2, y^2 \\equiv 0 \\text{ or } 1 \\pmod{4} \\implies x^2 + y^2 \\equiv 0, 1, \\text{ or } 2 \\pmod{4}; \\qquad 2 = 1^2 + 1^2',
              reason: 'No sum of two squares can be $3 \\pmod{4}$, eliminating all primes $p \\equiv 3 \\pmod{4}$, while $p = 2$ is immediate.',
            },
            {
              math: 'p \\equiv 1 \\pmod{4} \\xRightarrow{\\text{Thm 9.14(1)}} \\exists\\, a : a^2 \\equiv -1 \\pmod{p} \\xRightarrow{\\text{Lem 9.17}} \\exists\\, 1 \\le x_0, |y_0| < \\sqrt{p} : a x_0 \\equiv y_0 \\pmod{p}',
              reason: 'The First Supplement provides a root of $-1$ modulo $p$, and Thue’s Pigeonhole Lemma shrinks $(a, 1)$ into the $\\sqrt{p}$-box.',
            },
            {
              math: 'x_0^2 + y_0^2 \\equiv (1 + a^2)x_0^2 \\equiv 0 \\pmod{p} \\;\\land\\; 0 < x_0^2 + y_0^2 < p + p = 2p \\implies x_0^2 + y_0^2 = p',
              reason: 'Because $p$ is the sole positive multiple of $p$ strictly below $2p$, the sum of squares must equal $p$ itself.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove uniqueness for primes $p \\equiv 1 \\pmod{4}$ via Brahmagupta–Fibonacci',
          whyMove: 'Multiply two positive representations $p = x_1^2 + y_1^2 = x_2^2 + y_2^2$ using both sign forms of Brahmagupta–Fibonacci so divisibility by prime $p$ forces one term in $p^2$ to vanish.',
          lines: [
            {
              math: 'p = x_1^2 + y_1^2 = x_2^2 + y_2^2 \\; (x_i, y_i > 0) \\implies x_1^2 y_2^2 \\equiv (-y_1^2)(-x_2^2) = x_2^2 y_1^2 \\pmod{p}',
              reason: 'Up to signs we take all four coordinates positive (none can be $0$ since odd prime $p$ is not a square), giving $p \\mid (x_1 y_2 - x_2 y_1)(x_1 y_2 + x_2 y_1)$.',
            },
            {
              math: 'p^2 = (x_1^2 + y_1^2)(x_2^2 + y_2^2) = (x_1 y_2 - x_2 y_1)^2 + (x_1 x_2 + y_1 y_2)^2 = (x_1 y_2 + x_2 y_1)^2 + (x_1 x_2 - y_1 y_2)^2',
              reason: 'Both sign variants of Brahmagupta–Fibonacci express $p^2$ as a sum of two integer squares involving the two factors.',
            },
            {
              math: 'p \\mid (x_1 y_2 - x_2 y_1) \\;\\land\\; x_1 x_2 + y_1 y_2 > 0 \\implies (x_1 y_2 - x_2 y_1)^2 < p^2 \\implies x_1 y_2 = x_2 y_1 \\implies (x_1, y_1) = (x_2, y_2)',
              reason: 'The only multiple of $p$ whose square is strictly less than $p^2$ is $0$; matching ratios $x_1/y_1 = x_2/y_2$ with equal norms forces $(x_1, y_1) = (x_2, y_2)$.',
            },
            {
              math: 'p \\mid (x_1 y_2 + x_2 y_1) > 0 \\implies x_1 y_2 + x_2 y_1 = p \\implies x_1 x_2 - y_1 y_2 = 0 \\implies (x_1, y_1) = (y_2, x_2)',
              reason: 'Otherwise the positive multiple of $p$ cannot exceed $p$, forcing $x_1 y_2 + x_2 y_1 = p$ and $x_1 x_2 = y_1 y_2$, which swaps the coordinates.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove general sufficiency when every $b_j = v_{q_j}(n)$ is even',
          whyMove: 'Pull out the square $\\prod_j q_j^{b_j} = \\bigl(\\prod_j q_j^{b_j/2}\\bigr)^2$, write every remaining prime factor ($2$ or $p_i \\equiv 1 \\pmod{4}$) as a sum of two squares by Step 1, and multiply them via Brahmagupta–Fibonacci.',
          lines: [
            {
              math: '(x_1^2 + y_1^2)(x_2^2 + y_2^2) = (x_1 x_2 - y_1 y_2)^2 + (x_1 y_2 + y_1 x_2)^2',
              reason: 'The product of any two sums of two squares is again a sum of two squares, closing the representable integers under multiplication.',
            },
            {
              math: '2^e \\prod_i p_i^{a_i} = x_1^2 + y_1^2 \\implies n = \\Bigl(\\prod_j q_j^{b_j/2}\\Bigr)^{\\!2}(x_1^2 + y_1^2) = \\Bigl(x_1 \\prod_j q_j^{b_j/2}\\Bigr)^{\\!2} + \\Bigl(y_1 \\prod_j q_j^{b_j/2}\\Bigr)^{\\!2}',
              reason: 'Step 1 represents $2$ and every $p_i \\equiv 1 \\pmod{4}$, repeated closure gives $2^e \\prod_i p_i^{a_i} = x_1^2 + y_1^2$, and scaling by $\\prod_j q_j^{b_j/2} \\in \\mathbb{Z}$ absorbs all even powers of $q_j \\equiv 3 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Prove general necessity via Theorem 9.16',
          whyMove: 'Whenever a prime $q \\equiv 3 \\pmod{4}$ divides $n = x^2 + y^2$, Theorem 9.16 divides both $x$ and $y$ by $q$, lowering $v_q(n)$ by $2$ at every step.',
          lines: [
            {
              math: 'q \\equiv 3 \\pmod{4},\\; q \\mid (x^2 + y^2) \\xRightarrow{\\text{Thm 9.16}} x = q x_1,\\; y = q y_1 \\implies \\frac{n}{q^2} = x_1^2 + y_1^2',
              reason: 'Dividing both coordinates by $q$ produces a new representation of $n / q^2$ with $v_q(n) = 2 + v_q(n / q^2)$.',
            },
            {
              math: '\\text{Repeating } \\lfloor v_q(n)/2 \\rfloor \\text{ times cannot leave } v_q = 1 \\; (\\text{Thm 9.16 forces } q^2) \\implies 2 \\mid v_q(n)',
              reason: 'If $v_q(n)$ were odd, stripping all pairs of $q$ would leave $q \\mid (x_0^2 + y_0^2)$ with $q^2 \\nmid (x_0^2 + y_0^2)$, contradicting Theorem 9.16.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm918-unique-fail',
        label: 'Why uniqueness fails for composite $65 = 5 \\cdot 13$:',
        prompt: 'Step 2 proved uniqueness of $p = x^2 + y^2$ for primes $p \\equiv 1 \\pmod{4}$, yet $65 = 8^2 + 1^2 = 7^2 + 4^2$ has two distinct representations. Which exact step of Step 2 breaks for $65$?',
        answer: 'Step 2 used primality of $p$ (Euclid’s Lemma) to deduce from $p \\mid (x_1 y_2 - x_2 y_1)(x_1 y_2 + x_2 y_1)$ that $p$ divides one factor alone. For composite $65 = 5 \\cdot 13$, $5$ divides $8 \\cdot 4 - 7 \\cdot 1 = 25$ while $13$ divides $8 \\cdot 4 + 7 \\cdot 1 = 39$, so $65$ splits across both factors without dividing either one.',
      },
    ],
    thinkPrompt: {
      question: 'Think: which positive integers $n$ admit a primitive representation $n = x^2 + y^2$ with $\\gcd(x, y) = 1$, and how does that criterion differ from Theorem 9.18(2)?',
      answer: 'If $n = x^2 + y^2$ with $\\gcd(x, y) = 1$, no prime $q \\equiv 3 \\pmod{4}$ can divide $n$ at all (Thm 9.16 would force $q \\mid \\gcd(x, y)$), and $4 \\nmid n$ (since $x, y$ cannot both be even, and odd squares sum to $2 \\pmod{4}$). Thus $n$ has a primitive two-square representation iff $4 \\nmid n$ and no prime $q \\equiv 3 \\pmod{4}$ divides $n$.',
    },
  },

  '9/thm-9.24': {
    intuition: {
      kind: 'key-tip',
      text: 'Quadratic Reciprocity turns any prescribed quadratic character $\\left(\\frac{q_i}{p}\\right) = \\varepsilon_i$ into a linear congruence on $p \\bmod q_i$ once we lock $p \\equiv 1 \\pmod{4}$ (using $p \\equiv 1$ or $5 \\pmod{8}$ to prescribe $\\left(\\frac{2}{p}\\right)$ at the same time). Merging those congruences via CRT and Dirichlet’s Theorem supplies infinitely many primes with arbitrary splitting behavior to prove $\\mathbb{Q}$-linear independence of square roots, while expanding Binet’s formula binomially links Fibonacci divisibility straight to $\\left(\\frac{5}{p}\\right)$.',
    },
    statementFlow: {
      label: 'Theorem 9.24 (Three Applications of Quadratic Reciprocity):',
      subtitle: 'prescribed characters, square-root independence, and Fibonacci entry points',
      rows: [
        {
          badge: '(1)',
          title: 'Prescribed Characters',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\text{distinct primes } q_1, \\dots, q_k,\\; \\varepsilon_i \\in \\{\\pm 1\\}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\infty \\text{ odd primes } p : \\forall i,\\; \\left(\\frac{q_i}{p}\\right) = \\varepsilon_i', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Square-Root Independence',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\text{distinct squarefree } n_1, \\dots, n_\\ell \\in \\mathbb{Z}_{>0}', tone: 'violet' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\sqrt{n_1}, \\dots, \\sqrt{n_\\ell} \\text{ linearly independent over } \\mathbb{Q}', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Fibonacci Entry Point',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\text{ odd prime, } p \\neq 5', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'p \\mid F_{p - \\left(\\frac{5}{p}\\right)} = \\begin{cases} F_{p - 1} & p \\equiv \\pm 1 \\pmod{5}, \\\\ F_{p + 1} & p \\equiv \\pm 2 \\pmod{5} \\end{cases}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Parts (1) and (2) combine QR + CRT (Thm 4.7) + Dirichlet’s Theorem (Thm 2.17); Part (3) combines Binet’s binomial expansion with $\\left(\\frac{5}{p}\\right) = \\left(\\frac{p}{5}\\right)$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Fibonacci entry divisibility $p \\mid F_{p - (5/p)}$ across six odd primes $p \\neq 5$',
      caption: 'Because $5 \\equiv 1 \\pmod{4}$, Quadratic Reciprocity gives $\\left(\\frac{5}{p}\\right) = \\left(\\frac{p}{5}\\right)$, cleanly separating $p \\equiv \\pm 1 \\pmod{5}$ ($p \\mid F_{p-1}$) from $p \\equiv \\pm 2 \\pmod{5}$ ($p \\mid F_{p+1}$).',
      headers: ['Prime $p$', '$p \\bmod 5$', '$\\left(\\frac{5}{p}\\right)$', 'Guaranteed index $p - \\left(\\frac{5}{p}\\right)$', 'Exact divisibility witness'],
      rows: [
        { cells: ['$p = 7$', '$2$', '$-1$', '$7 - (-1) = 8$', '$F_8 = 21 = 7 \\cdot 3$'] },
        { cells: ['$p = 17$', '$2$', '$-1$', '$17 - (-1) = 18$', '$F_{18} = 2584 = 17 \\cdot 152$'], highlight: true },
        { cells: ['$p = 19$', '$4$', '$+1$', '$19 - 1 = 18$', '$F_{18} = 2584 = 19 \\cdot 136$'], highlight: true },
        { cells: ['$p = 23$', '$3$', '$-1$', '$23 - (-1) = 24$', '$F_{24} = 46368 = 23 \\cdot 2016$'] },
        { cells: ['$p = 29$', '$4$', '$+1$', '$29 - 1 = 28$', '$F_{28} = 317811 = 29 \\cdot 10959$'] },
        { cells: ['$p = 31$', '$1$', '$+1$', '$31 - 1 = 30$', '$F_{30} = 832040 = 31 \\cdot 26840$'] },
      ],
      footer: 'Look at $p = 17$ and $p = 19$: both divide the same Fibonacci number $F_{18} = 2584$ from opposite sides ($17 + 1 = 18 = 19 - 1$) because $17 \\equiv 2$ while $19 \\equiv 4 \\pmod{5}$.',
    },
    example: {
      heading: 'Witness Parts (1) and (2) simultaneously at $p = 17$: prescribed signs for $\\{2, 3, 5\\}$ and independence of $\\{1, \\sqrt{2}, \\sqrt{3}, \\sqrt{6}\\}$:',
      setupMath: '\\text{Prescribe } \\left(\\frac{2}{p}\\right) = +1,\\; \\left(\\frac{3}{p}\\right) = -1,\\; \\left(\\frac{5}{p}\\right) = -1 \\iff p \\equiv 1 \\pmod{8},\\; 2 \\pmod{3},\\; 2 \\text{ or } 3 \\pmod{5}',
      branches: [
        {
          pillMath: 'p \\equiv 17 \\pmod{120} \\; (p = 17):\\quad 6^2 = 36 \\equiv 2,\\quad \\left(\\frac{3}{17}\\right) = \\left(\\frac{2}{3}\\right) = -1,\\quad \\left(\\frac{5}{17}\\right) = \\left(\\frac{2}{5}\\right) = -1',
          pillTone: 'blue',
          label: 'CRT merges $p \\equiv 1 \\pmod{8}$, $p \\equiv 2 \\pmod{3}$, $p \\equiv 2 \\pmod{5}$ into $p \\equiv 17 \\pmod{120}$ ($\\gcd(17, 120) = 1$), and Dirichlet gives infinitely many such primes starting at $p = 17$',
        },
        {
          pillMath: 'A + B\\sqrt{3} = 0 \\;\\bigl(B = b_0 + b_1\\sqrt{2}\\bigr) \\xrightarrow{\\psi_\\pm(\\sqrt{2}) = \\pm 6} b_0 + 6b_1 \\equiv 0,\\; b_0 - 6b_1 \\equiv 0 \\pmod{17}',
          pillTone: 'green',
          label: 'since $\\left(\\frac{3}{17}\\right) = -1$, $\\psi_\\pm(A)^2 \\equiv 3\\psi_\\pm(B)^2 \\pmod{17}$ forces $\\psi_+(B) \\equiv \\psi_-(B) \\equiv 0 \\pmod{17}$; adding and subtracting gives $17 \\mid 2b_0$ and $17 \\mid 12b_1$, hence $b_0 = b_1 = 0$ for any $p > \\max(|b_0|, |b_1|)$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: 'p = 17 \\text{ splits } \\sqrt{2} \\text{ in } \\mathbb{F}_{17} \\text{ while keeping } 3, 5 \\text{ non-squares (and } 17 \\mid F_{18}\\text{)}',
        pillTone: 'violet',
      },
      interactiveCheck: {
        promptText: 'For the prime $p = 37$, compute the Fibonacci index $m = p - \\left(\\frac{5}{p}\\right)$ guaranteed by Theorem 9.24(3) to satisfy $37 \\mid F_m$:',
        inputPrefix: '$m =$',
        acceptedAnswers: ['38'],
        correctFeedback: 'Correct: $37 \\equiv 2 \\pmod{5}$ gives $\\left(\\frac{5}{37}\\right) = \\left(\\frac{37}{5}\\right) = \\left(\\frac{2}{5}\\right) = -1$, so $m = 37 - (-1) = 38$ (and indeed $F_{38} = 39{,}088{,}169 = 37 \\cdot 1{,}056{,}437$).',
        wrongFeedback: 'Compute $37 \\bmod 5$ to evaluate $\\left(\\frac{5}{37}\\right) = \\left(\\frac{37}{5}\\right)$, then substitute into $m = 37 - \\left(\\frac{5}{37}\\right)$.',
        revealAnswer: 'Answer: $38$. Since $37 \\equiv 2 \\pmod{5}$, $\\left(\\frac{5}{37}\\right) = \\left(\\frac{2}{5}\\right) = -1$, so Theorem 9.24(3) gives $m = 37 - (-1) = 38$.',
      },
    },
    proof: {
      eyebrow: 'Quadratic Reciprocity (Thm 9.15) + CRT (Thm 4.7) + Dirichlet (Thm 2.17) + Binet Binomial Expansion',
      title: 'Proof of Prescribed-Character Primes, Square-Root Independence, and Fibonacci Entry',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove Part (1): build infinitely many primes $p$ with $\\left(\\frac{q_i}{p}\\right) = \\varepsilon_i$',
          whyMove: 'Choose $p \\equiv 1$ or $5 \\pmod{8}$ so $p \\equiv 1 \\pmod{4}$ prevents any QR sign flip for odd primes $q_i$ while simultaneously setting $\\left(\\frac{2}{p}\\right) = \\pm 1$.',
          lines: [
            {
              math: 'p \\equiv 1 \\pmod{8} \\; (\\text{if } \\varepsilon_2 = +1 \\text{ or } 2 \\notin \\{q_i\\}), \\qquad p \\equiv 5 \\pmod{8} \\; (\\text{if } \\varepsilon_2 = -1) \\implies p \\equiv 1 \\pmod{4}',
              reason: 'Both $1$ and $5$ are $1 \\pmod{4}$, while Theorem 9.14(2) evaluates $\\left(\\frac{2}{p}\\right) = +1$ at $1 \\pmod{8}$ and $-1$ at $5 \\pmod{8}$.',
            },
            {
              math: '\\forall \\text{ odd } q_i:\\; \\text{fix } p \\bmod q_i \\in \\mathbb{F}_{q_i}^\\times \\text{ such that } \\left(\\frac{p}{q_i}\\right) = \\varepsilon_i',
              reason: 'Even Bisection (Thm 9.12(2)) guarantees that both $+1$ and $-1$ occur among nonzero residue classes modulo every odd prime $q_i$.',
            },
            {
              math: '\\text{CRT mod } 8\\prod_{q_i > 2} q_i \\xRightarrow{\\text{Thm 4.7, Thm 2.17}} \\infty \\text{ primes } p : \\left(\\frac{q_i}{p}\\right) = \\left(\\frac{p}{q_i}\\right) = \\varepsilon_i',
              reason: 'CRT combines the pairwise coprime congruences into one reduced class modulo $8\\prod_{q_i > 2} q_i$, Dirichlet’s Theorem supplies infinitely many primes $p$ in that class, and $p \\equiv 1 \\pmod{4}$ flips QR without sign change.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove Part (2) setup: induct on prime count $k$ and map $\\mathbb{Z}[\\sqrt{q_2}, \\dots, \\sqrt{q_k}] \\to \\mathbb{F}_p$',
          whyMove: 'Separate one prime $q_1$ from a hypothetical rational dependence as $\\alpha + \\beta\\sqrt{q_1} = 0$, then pick a large prime $p$ via Part (1) where $q_1$ remains a non-square while every other $q_i$ splits as $s_i^2 \\equiv q_i \\pmod{p}$.',
          lines: [
            {
              math: '\\alpha + \\beta\\sqrt{q_1} = 0 \\implies \\alpha^2 = q_1 \\beta^2 \\qquad \\Bigl(\\alpha = \\sum_{n \\mid q_2 \\cdots q_k} a_n \\sqrt{n},\\; \\beta = \\sum_{n \\mid q_2 \\cdots q_k} a_{q_1 n} \\sqrt{n}\\Bigr)',
              reason: 'Induct on the number $k$ of distinct primes dividing $n_1 \\cdots n_\\ell$ (base $k = 0$: $\\{1\\}$ is independent); clearing denominators and padding unused divisors of $q_1 \\cdots q_k$ with $a_n = 0$ isolates $\\sqrt{q_1}$.',
            },
            {
              math: '\\exists \\text{ prime } p > \\max\\bigl(2, q_1, \\dots, q_k, \\max_{n} |a_{q_1 n}|\\bigr) : \\left(\\frac{q_1}{p}\\right) = -1,\\; \\left(\\frac{q_i}{p}\\right) = +1 \\; (i \\ge 2)',
              reason: 'Part (1) guarantees infinitely many primes with these prescribed characters, so we can choose $p$ strictly larger than every prime $q_i$ and every coefficient $|a_{q_1 n}|$.',
            },
            {
              math: 's_i^2 \\equiv q_i \\pmod{p},\\; \\sigma \\in \\{\\pm 1\\}^{k-1} \\implies \\psi_\\sigma\\!\\left(\\sum_{n \\mid q_2 \\cdots q_k} a_n \\sqrt{n}\\right) := \\sum_{n \\mid q_2 \\cdots q_k} a_n \\prod_{q_i \\mid n} (\\sigma_i s_i) \\pmod{p}',
              reason: 'By the induction hypothesis $\\{\\sqrt{n} : n \\mid q_2 \\cdots q_k\\}$ is $\\mathbb{Q}$-linearly independent, so each $\\psi_\\sigma : \\mathbb{Z}[\\sqrt{q_2}, \\dots, \\sqrt{q_k}] \\to \\mathbb{F}_p$ is a well-defined ring homomorphism satisfying $\\psi_\\sigma(\\alpha)^2 \\equiv q_1 \\psi_\\sigma(\\beta)^2 \\pmod{p}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Finish Part (2): average over all $2^{k-1}$ sign choices to isolate every $a_{q_1 n_0} = 0$',
          whyMove: 'Because $q_1$ is a non-square modulo $p$, every $\\psi_\\sigma(\\beta)$ must vanish modulo $p$; weighting by $\\prod_{q_i \\mid n_0} \\sigma_i$ and summing over all $\\sigma$ cancels every $n \\neq n_0$ and isolates $a_{q_1 n_0}$.',
          lines: [
            {
              math: '\\left(\\frac{q_1}{p}\\right) = -1 \\;\\land\\; \\psi_\\sigma(\\alpha)^2 \\equiv q_1 \\psi_\\sigma(\\beta)^2 \\pmod{p} \\implies \\psi_\\sigma(\\beta) \\equiv 0 \\pmod{p} \\quad (\\forall\\, \\sigma \\in \\{\\pm 1\\}^{k-1})',
              reason: 'If $\\psi_\\sigma(\\beta) \\not\\equiv 0 \\pmod{p}$, inverting it would give $(\\psi_\\sigma(\\alpha)\\psi_\\sigma(\\beta)^{-1})^2 \\equiv q_1 \\pmod{p}$, contradicting $\\left(\\frac{q_1}{p}\\right) = -1$.',
            },
            {
              math: '\\sum_{\\sigma \\in \\{\\pm 1\\}^{k-1}} \\Bigl(\\prod_{q_i \\mid n_0} \\sigma_i\\Bigr)\\psi_\\sigma(\\beta) = \\sum_{n \\mid q_2 \\cdots q_k} a_{q_1 n} \\Bigl(\\prod_{q_i \\mid n} s_i\\Bigr) \\sum_\\sigma \\prod_{q_i \\mid n_0 \\triangle n} \\sigma_i = 2^{k-1} a_{q_1 n_0} \\prod_{q_i \\mid n_0} s_i \\equiv 0 \\pmod{p}',
              reason: 'For any $n \\neq n_0$, some prime $q_{i_0}$ divides exactly one of $n, n_0$, so flipping $\\sigma_{i_0} \\mapsto -\\sigma_{i_0}$ pairs terms to $0$, leaving only $n = n_0$ with weight $2^{k-1}$.',
              highlight: true,
            },
            {
              math: 'p > 2,\\; p \\nmid s_i,\\; p > |a_{q_1 n_0}| \\implies p \\mid a_{q_1 n_0} \\implies a_{q_1 n_0} = 0 \\; (\\forall n_0) \\implies \\beta = 0 \\implies \\alpha = 0 \\implies a_n = 0',
              reason: 'Euclid’s Lemma drops $2^{k-1}$ and each $s_i$, forcing $p \\mid a_{q_1 n_0}$ and hence $a_{q_1 n_0} = 0$; then $\\beta = 0$ gives $\\alpha = 0$, and the induction hypothesis forces every $a_n = 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Prove Part (3): Fibonacci entry $p \\mid F_{p - (5/p)}$ via Binet’s binomial expansion',
          whyMove: 'Expand $2^{n-1} F_n$ in integers via the Binomial Theorem so every middle binomial coefficient vanishes modulo odd prime $p \\neq 5$, exposing $5^{(p-1)/2} \\equiv \\left(\\frac{5}{p}\\right) \\pmod{p}$.',
          lines: [
            {
              math: '2^{n-1} F_n = \\frac{(1 + \\sqrt{5})^n - (1 - \\sqrt{5})^n}{2\\sqrt{5}} = \\sum_{\\substack{1 \\le k \\le n \\\\ k \\text{ odd}}} \\binom{n}{k} 5^{(k - 1)/2}',
              reason: 'Even powers of $\\sqrt{5}$ cancel in the difference and odd powers divide cleanly by $\\sqrt{5}$, giving a pure integer identity.',
            },
            {
              math: 'n = p:\\quad F_p \\equiv 2^{p-1} F_p \\equiv \\binom{p}{p} 5^{(p-1)/2} \\equiv \\left(\\frac{5}{p}\\right) \\pmod{p}',
              reason: 'For odd prime $p \\neq 5$, Fermat gives $2^{p-1} \\equiv 1 \\pmod{p}$, $p \\mid \\binom{p}{k}$ for $1 \\le k < p$, and Euler’s Criterion gives $5^{(p-1)/2} \\equiv \\left(\\frac{5}{p}\\right) \\pmod{p}$.',
            },
            {
              math: 'n = p + 1:\\quad 2 F_{p+1} \\equiv 2^p F_{p+1} \\equiv \\binom{p+1}{1} + \\binom{p+1}{p} 5^{(p-1)/2} \\equiv 1 + \\left(\\frac{5}{p}\\right) \\pmod{p}',
              reason: 'Because $p \\mid \\binom{p+1}{k}$ for $2 \\le k \\le p - 1$ and $\\binom{p+1}{1} = \\binom{p+1}{p} = p + 1 \\equiv 1 \\pmod{p}$, only $k = 1$ and $k = p$ survive modulo $p$.',
            },
            {
              math: '\\left(\\frac{5}{p}\\right) = -1 \\implies 2 F_{p+1} \\equiv 0 \\implies p \\mid F_{p+1}; \\qquad \\left(\\frac{5}{p}\\right) = +1 \\implies F_{p+1} \\equiv F_p \\equiv 1 \\implies p \\mid F_{p-1} = F_{p+1} - F_p',
              reason: 'Canceling $2$ (invertible modulo odd $p$) finishes both cases, and $\\left(\\frac{5}{p}\\right) = \\left(\\frac{p}{5}\\right)$ matches $p \\equiv \\pm 1$ vs. $\\pm 2 \\pmod{5}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm924-dirichlet',
        label: 'Why infinitely many primes are needed in Part (2):',
        prompt: 'In Step 2 of Part (2), why was it not enough to find a single prime $p$ with $\\left(\\frac{q_1}{p}\\right) = -1$ and $\\left(\\frac{q_i}{p}\\right) = +1$ ($i \\ge 2$); why did we need Dirichlet’s Theorem for infinitely many such primes?',
        answer: 'Step 3 concludes $a_{q_1 n_0} = 0$ from $p \\mid a_{q_1 n_0}$ only because we chose $p > |a_{q_1 n_0}|$. Since a hypothetical rational relation could have arbitrarily large integer coefficients $a_{q_1 n}$, we need infinitely many prescribed-character primes so that one exceeds $\\max(2, q_1, \\dots, q_k, \\max_n |a_{q_1 n}|)$.',
      },
      {
        id: 'q2-thm924-entry',
        label: 'Guaranteed multiple vs. minimal entry point:',
        prompt: 'Does $p \\mid F_{p - (5/p)}$ mean $p - \\left(\\frac{5}{p}\\right)$ is always the smallest positive index $m$ with $p \\mid F_m$?',
        answer: 'No: $p - \\left(\\frac{5}{p}\\right)$ is guaranteed to be a multiple of the minimal entry point $z(p)$, not necessarily equal to it. For example, $p = 29 \\equiv 4 \\pmod{5}$ gives $p - 1 = 28$ ($29 \\mid F_{28}$), yet $29$ already divides $F_{14} = 377 = 13 \\cdot 29$ because $14 \\mid 28$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Theorem 9.24(3) exclude $p = 2$ and $p = 5$, and which Fibonacci indices are divisible by $2$ and $5$ instead?',
      answer: 'At $p = 5$, $\\left(\\frac{5}{5}\\right) = 0$ and $5$ divides $F_5 = 5$ itself (indeed $5 \\mid F_m \\iff 5 \\mid m$), whereas $5$ divides neither $F_4 = 3$ nor $F_6 = 8$. At $p = 2$, $2$ is not odd (so the Legendre symbol mod $2$ is undefined, and dividing $2 F_{p+1}$ by $2$ fails mod $2$), and $2$ divides $F_3 = 2$ ($2 \\mid F_m \\iff 3 \\mid m$).',
    },
  },
};
