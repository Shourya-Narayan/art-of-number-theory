import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 14 non-LIVE theory items in Chapter 11.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch11.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH11_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '11/thm-11.1': {
    intuition: {
      kind: 'basic',
      text: 'Factoring $x^2 - y^2 = (x - y)(x + y)$ links the two divisors by $(x - y) + (x + y) = 2x$ and $(x + y) - (x - y) = 2y$, so $x - y$ and $x + y$ must share the same parity. Two odd factors multiply to an odd integer and two even factors multiply to a multiple of $4$, skipping $2 \\pmod{4}$ entirely; requiring strictly positive squares $a > b \\ge 1$ further excludes $1$ and $4$ because their only factorizations force $a - b = a + b$ and $b = 0$.',
    },
    statementFlow: {
      label: 'Three Parts of Thm 11.1:',
      subtitle: 'characterizing differences of two squares and completing monic quadratics',
      rows: [
        {
          badge: '(a)',
          title: 'Integer Solutions $(x, y) \\in \\mathbb{Z}^2$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^2 - y^2 = n \\text{ solvable in } \\mathbb{Z}^2', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n \\not\\equiv 2 \\pmod{4}', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Positive Solutions $(a, b) \\in (\\mathbb{Z}_{>0})^2$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a^2 - b^2 = n \\text{ solvable in } (\\mathbb{Z}_{>0})^2 \\; (n > 0)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n \\not\\equiv 2 \\pmod{4} \\;\\land\\; n \\notin \\{1, 4\\}', tone: 'gold' },
          ],
        },
        {
          badge: 'Cor',
          title: 'Monic Quadratic Square Reduction',
          parts: [
            { type: 'pill', math: 'x^2 + Bx + C = y^2', tone: 'violet' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '(2x + B - 2y)(2x + B + 2y) = B^2 - 4C', tone: 'green' },
          ],
        },
      ],
      caption: 'Multiplying $x^2 + Bx + C = y^2$ by $4$ clears all fractions and yields finitely many same-parity factor pairs whenever $B^2 - 4C \\neq 0$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Same-parity factor pairs $(x - y, x + y)$ across six integers: $\\mathbb{Z}^2$ versus $(\\mathbb{Z}_{>0})^2$',
      caption: 'For $a > b \\ge 1$, the factors $a - b$ and $a + b$ must satisfy $1 \\le a - b < a + b$ and $a - b \\equiv a + b \\pmod{2}$.',
      headers: ['Integer $n$', '$n \\bmod 4$', 'Positive same-parity pairs', 'Over $\\mathbb{Z}^2$', 'Over $(\\mathbb{Z}_{>0})^2$'],
      rows: [
        { cells: ['$1$', '$1$', '$(1, 1)$ only ($a - b = a + b$)', '$1^2 - 0^2$', 'None ($b = 0$ forbidden)'], highlight: true },
        { cells: ['$4$', '$0$', '$(2, 2)$ only ($a - b = a + b$)', '$2^2 - 0^2$', 'None ($b = 0$ forbidden)'], highlight: true },
        { cells: ['$10$', '$2$', 'None ($1 \\cdot 10,\\; 2 \\cdot 5$ mix parity)', 'None', 'None'] },
        { cells: ['$11$', '$3$', '$(1, 11)$', '$6^2 - 5^2$', '$6^2 - 5^2$'] },
        { cells: ['$20$', '$0$', '$(2, 10)$ (skips $1 \\cdot 20,\\; 4 \\cdot 5$)', '$6^2 - 4^2$', '$6^2 - 4^2$'] },
        { cells: ['$24$', '$0$', '$(2, 12)$ and $(4, 6)$', '$7^2 - 5^2,\\; 5^2 - 1^2$', '$7^2 - 5^2,\\; 5^2 - 1^2$'], highlight: true },
      ],
      footer: 'Mixed-parity divisor pairs like $3 \\cdot 8 = 24$ produce half-integers $x = 11/2$ and $y = 5/2$, so only same-parity pairs survive.',
    },
    example: {
      heading: 'Solve $x^2 + 5x + 1 = y^2$ over $\\mathbb{Z}$ by clearing fractions with $\\times 4$:',
      setupMath: 'x^2 + 5x + 1 = y^2 \\iff (2x + 5)^2 - (2y)^2 = 21 \\iff (2x + 5 - 2y)(2x + 5 + 2y) = 21',
      branches: [
        {
          pillMath: '|2x + 5| = \\frac{1 + 21}{2} = 11,\\quad |2y| = \\frac{21 - 1}{2} = 10',
          pillTone: 'blue',
          label: 'from factor magnitudes $(1, 21)$: $2x + 5 = \\pm 11$ yields $x \\in \\{3, -8\\}$ and $y = \\pm 5$ (check: $3^2 + 15 + 1 = 25 = 5^2$)',
        },
        {
          pillMath: '|2x + 5| = \\frac{3 + 7}{2} = 5,\\quad |2y| = \\frac{7 - 3}{2} = 2',
          pillTone: 'gold',
          label: 'from factor magnitudes $(3, 7)$: $2x + 5 = \\pm 5$ yields $x \\in \\{0, -5\\}$ and $y = \\pm 1$ (check: $(-5)^2 - 25 + 1 = 1 = 1^2$)',
        },
      ],
      conclusion: {
        connector: 'yields',
        pillMath: 'x \\in \\{-8,\\; -5,\\; 0,\\; 3\\} \\quad (\\text{all } 8 \\text{ integer pairs } (x, \\pm y))',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'How many positive integer pairs $(a, b) \\in (\\mathbb{Z}_{>0})^2$ satisfy $a^2 - b^2 = 32$?',
        inputPrefix: 'Number of pairs =',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: $32$ has even divisor pairs $(2, 16)$ and $(4, 8)$ with $a - b < a + b$, yielding $(a, b) = (9, 7)$ and $(6, 2)$. The mixed-parity pair $(1, 32)$ fails.',
        wrongFeedback: 'List positive factor pairs $(a - b)(a + b) = 32$ with $a - b < a + b$ and both factors even; remember $1 \\cdot 32$ mixes parities.',
        revealAnswer: 'Answer: $2$. Since $32$ is even, both $a - b$ and $a + b$ must be even with $a - b < a + b$. Only $(2, 16) \\mapsto (9, 7)$ and $(4, 8) \\mapsto (6, 2)$ work.',
      },
    },
    proof: {
      eyebrow: 'Same-Parity Factoring + Explicit Construction',
      title: 'Proof of the Difference of Two Squares Criterion',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove necessity modulo $4$ via same-parity factors',
          whyMove: 'Factor $x^2 - y^2 = (x - y)(x + y)$ and add the two factors to get $2x$, so parity equality $x - y \\equiv x + y \\pmod{2}$ falls out immediately.',
          lines: [
            {
              math: 'x^2 - y^2 = n \\implies (x - y)(x + y) = n,\\; (x + y) + (x - y) = 2x,\\; (x + y) - (x - y) = 2y',
              reason: 'The sum $(x + y) + (x - y) = 2x$ is even, so $x - y$ and $x + y$ must have the same parity.',
            },
            {
              math: 'x - y,\\; x + y \\text{ odd} \\implies n \\equiv 1 \\text{ or } 3 \\pmod{4}; \\qquad x - y,\\; x + y \\text{ even} \\implies 4 \\mid n',
              reason: 'Neither case yields $n \\equiv 2 \\pmod{4}$, so every difference of integer squares avoids $2 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Construct explicit integer solutions for every $n \\not\\equiv 2 \\pmod{4}$',
          whyMove: 'Use the simplest same-parity factorizations $(1, n)$ for odd $n$ and $(2, n/2)$ for multiples of $4$ so both $x$ and $y$ stay integral.',
          lines: [
            {
              math: 'n \\text{ odd} \\implies \\left(\\frac{n + 1}{2}\\right)^2 - \\left(\\frac{n - 1}{2}\\right)^2 = n \\qquad \\left(\\frac{n \\pm 1}{2} \\in \\mathbb{Z}\\right)',
              reason: 'Setting $(x - y, x + y) = (1, n)$ covers every odd integer $n$, positive or negative.',
            },
            {
              math: '4 \\mid n \\implies \\left(\\frac{n}{4} + 1\\right)^2 - \\left(\\frac{n}{4} - 1\\right)^2 = n \\qquad \\left(\\frac{n}{4} \\pm 1 \\in \\mathbb{Z}\\right)',
              reason: 'Setting $(x - y, x + y) = (2, n/2)$ covers every multiple of $4$, including $0 = 1^2 - 1^2$, completing Part (a).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Enforce strict positivity $a > b \\ge 1$ to isolate the exceptions $\\{1, 4\\}$',
          whyMove: 'Translate $b \\ge 1$ into the strict factor gap $a + b \\ge (a - b) + 2$, which raises the minimum achievable product for odd and even $n$.',
          lines: [
            {
              math: 'a > b \\ge 1 \\iff a - b \\ge 1,\\; a + b \\ge (a - b) + 2,\\; a - b \\equiv a + b \\pmod{2}',
              reason: 'Strict positivity requires two distinct same-parity positive factors whose difference $2b$ is at least $2$.',
            },
            {
              math: 'n = 1 \\implies a - b = a + b = 1 \\; (\\bot); \\qquad n = 4 \\implies a - b,\\; a + b \\text{ even, } a + b \\ge (a - b) + 2 \\implies (a - b)(a + b) \\ge 2 \\cdot 4 = 8 > 4 \\; (\\bot)',
              reason: 'Neither $1$ nor $4$ admits two distinct positive same-parity divisors, ruling both out over $(\\mathbb{Z}_{>0})^2$.',
            },
            {
              math: 'n \\ge 3 \\text{ odd} \\implies \\left(\\frac{n + 1}{2},\\; \\frac{n - 1}{2}\\right) \\in (\\mathbb{Z}_{>0})^2; \\qquad 4 \\mid n,\\; n \\ge 8 \\implies \\left(\\frac{n}{4} + 1,\\; \\frac{n}{4} - 1\\right) \\in (\\mathbb{Z}_{>0})^2',
              reason: 'For odd $n \\ge 3$ we have $(n - 1)/2 \\ge 1$, and for $4 \\mid n$ with $n \\ge 8$ we have $n/4 - 1 \\ge 1$, establishing Part (b).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm111-count',
        label: 'Counting positive representations of $n$:',
        prompt: 'Why does every odd prime $n \\ge 3$ have a unique representation $a^2 - b^2 = n$ in positive integers, whereas $n = 15$ has two?',
        answer: 'For an odd prime $n$, the sole factorization $(a - b)(a + b) = n$ with $1 \\le a - b < a + b$ is $(1, n)$, giving $(a, b) = ((n+1)/2, (n-1)/2)$ uniquely. By contrast, $15 = 3 \\cdot 5$ has two odd factor pairs $(1, 15)$ and $(3, 5)$ with $a - b < a + b$, producing $8^2 - 7^2$ and $4^2 - 1^2$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the completing-the-square corollary $x^2 + Bx + C = y^2 \\iff (2x + B)^2 - (2y)^2 = B^2 - 4C$ stop yielding finitely many solutions when $B^2 - 4C = 0$?',
      answer: 'When $B^2 - 4C = 0$, the quadratic $x^2 + Bx + C$ is already a perfect square $(x + B/2)^2$ (with $B$ even), so $(2x + B - 2y)(2x + B + 2y) = 0$ is satisfied by $y = \\pm(x + B/2)$ for every integer $x \\in \\mathbb{Z}$, giving infinitely many solutions.',
    },
  },

  '11/def-11.2': {
    intuition: {
      kind: 'basic',
      text: 'In a homogeneous equation of degree $d$, scaling every variable by a common factor $g$ multiplies every term by the same power $g^d$. Canceling $g^d$ reduces any nonzero solution to a primitive tuple with $\\gcd(u_1, \\dots, u_k) = 1$, so if modular arithmetic forces a prime to divide every variable, primitivity breaks immediately without constructing an explicit descent sequence.',
    },
    statementFlow: {
      label: 'Homogeneity & Coprime Reduction:',
      subtitle: 'for a polynomial $P(x_1, \\dots, x_k) \\in \\mathbb{Z}[x_1, \\dots, x_k]$',
      rows: [
        {
          badge: 'Def',
          title: 'Degree-$d$ Homogeneity',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P(t x_1, \\dots, t x_k) = t^d P(x_1, \\dots, x_k) \\; (\\forall\\, t)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\text{every monomial has total degree } d', tone: 'violet' },
          ],
        },
        {
          badge: 'Reduce',
          title: 'Strip $g = \\gcd(x_1, \\dots, x_k)$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\mathbf{x} \\neq \\mathbf{0},\\; x_i = g u_i', tone: 'gold' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'g^d P(u_1, \\dots, u_k) = 0 \\implies P(u_1, \\dots, u_k) = 0', tone: 'green' },
            { type: 'connector', text: 'with', tone: 'accent' },
            { type: 'pill', math: '\\gcd(u_1, \\dots, u_k) = 1', tone: 'blue' },
          ],
        },
      ],
      caption: 'Always test the zero tuple $(0, \\dots, 0)$ separately before dividing by $g = \\gcd(x_1, \\dots, x_k) \\ge 1$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Testing homogeneity and scaling invariance across five Diophantine equations',
      caption: 'Coprime reduction applies only when every term carries the same total degree $d$ so $g^d$ factors cleanly out of the whole equation.',
      headers: ['Equation $P = 0$', 'Monomial degrees', 'Homogeneous?', 'Effect of $x_i = g u_i$', 'Coprime reduction?'],
      rows: [
        { cells: ['$x^3 + 2y^3 - 4z^3 = 0$', '$3, 3, 3$', 'Yes ($d = 3$)', '$g^3(u^3 + 2v^3 - 4w^3) = 0$', 'Valid: assume $\\gcd(u, v, w) = 1$'], highlight: true },
        { cells: ['$x^2 + 2y^2 - 5z^2 = 0$', '$2, 2, 2$', 'Yes ($d = 2$)', '$g^2(u^2 + 2v^2 - 5w^2) = 0$', 'Valid: assume $\\gcd(u, v, w) = 1$'] },
        { cells: ['$xy + yz + zx = 0$', '$2, 2, 2$', 'Yes ($d = 2$)', '$g^2(uv + vw + wu) = 0$', 'Valid: assume $\\gcd(u, v, w) = 1$'] },
        { cells: ['$x^2 + y^2 - z^2 - 2 = 0$', '$2, 2, 2, 0$', 'No (mixed)', '$g^2(u^2 + v^2 - w^2) = 2$', 'Invalid: constant $2$ resists $g^2$'], highlight: true },
        { cells: ['$x^3 + y^2 - z^5 = 0$', '$3, 2, 5$', 'No (mixed)', '$g^3 u^3 + g^2 v^2 = g^5 w^5$', 'Invalid: mismatched $g$-powers'] },
      ],
      footer: 'Even a nonzero constant term has degree $0$, which breaks homogeneity against any positive-degree term.',
    },
    example: {
      heading: 'Prove $(0, 0, 0)$ is the sole integer solution to $x^3 + 2y^3 = 4z^3$ via coprime reduction:',
      setupMath: 'x^3 + 2y^3 = 4z^3 \\quad \\text{(homogeneous of degree } d = 3\\text{)}',
      branches: [
        {
          pillMath: 'x_i = g u_i \\implies u^3 + 2v^3 = 4w^3, \\quad \\gcd(u, v, w) = 1',
          pillTone: 'blue',
          label: 'if a nonzero solution existed, dividing by $g^3$ yields a primitive triple $(u, v, w)$',
        },
        {
          pillMath: 'u = 2u_1 \\implies 4u_1^3 + v^3 = 2w^3; \\qquad v = 2v_1 \\implies 2u_1^3 + 4v_1^3 = w^3 \\implies 2 \\mid w',
          pillTone: 'red',
          label: 'reading modulo $2$ forces $2 \\mid u$, dividing by $2$ forces $2 \\mid v$, and dividing once more forces $2 \\mid w$, contradicting $\\gcd(u, v, w) = 1$',
        },
      ],
      conclusion: {
        connector: 'forces',
        pillMath: '(x, y, z) = (0, 0, 0) \\text{ uniquely}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Suppose $(12, 18, 30)$ is scaled to a primitive triple inside a homogeneous equation of degree $d = 3$. What integer factor $g^3$ cancels out of the equation?',
        inputPrefix: '$g^3 =$',
        acceptedAnswers: ['216'],
        correctFeedback: 'Correct: $g = \\gcd(12, 18, 30) = 6$, so substituting $(12, 18, 30) = 6(2, 3, 5)$ pulls out $g^3 = 6^3 = 216$.',
        wrongFeedback: 'Compute $g = \\gcd(12, 18, 30)$ first, then raise $g$ to the homogeneity degree $d = 3$.',
        revealAnswer: 'Answer: $216$. Since $g = \\gcd(12, 18, 30) = 6$ and the equation has degree $d = 3$, homogeneity factors out $6^3 = 216$.',
      },
    },
    proof: {
      eyebrow: 'Scaling Cancellation + Local Modular Contradiction',
      title: 'Justification of Coprime Reduction and the Prototype $x_1^2 + x_2^2 = 3x_3^2$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Factor $g^d$ from any nonzero solution of a degree-$d$ homogeneous equation',
          whyMove: 'Exclude $(0, \\dots, 0)$ first so $g = \\gcd(x_1, \\dots, x_k)$ is strictly positive and invertible in $\\mathbb{Z}$-cancellation.',
          lines: [
            {
              math: '(x_1, \\dots, x_k) \\in \\mathbb{Z}^k \\setminus \\{\\mathbf{0}\\}; \\qquad g := \\gcd(x_1, \\dots, x_k) \\ge 1, \\qquad u_i := \\frac{x_i}{g} \\in \\mathbb{Z}',
              reason: 'Because the solution is nonzero, its greatest common divisor $g$ is positive, and dividing each coordinate by $g$ produces integers with $\\gcd(u_1, \\dots, u_k) = 1$.',
            },
            {
              math: '0 = P(g u_1, \\dots, g u_k) = g^d P(u_1, \\dots, u_k) \\xrightarrow{g^d \\ge 1} P(u_1, \\dots, u_k) = 0',
              reason: 'Because $g^d > 0$ and $\\mathbb{Z}$ has no zero divisors, canceling $g^d$ preserves the equation while securing primitivity.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Apply coprime reduction to $x_1^2 + x_2^2 = 3x_3^2$ modulo $3$',
          whyMove: 'Reduce the primitive equation modulo $3$, where squares lie in $\\{0, 1\\}$ and immediately lock both $u_1$ and $u_2$ to $0 \\pmod{3}$.',
          lines: [
            {
              math: 'u_1^2 + u_2^2 = 3u_3^2 \\; (\\gcd(u_1, u_2, u_3) = 1) \\implies u_1^2 + u_2^2 \\equiv 0 \\pmod{3}',
              reason: 'At $k = 3, d = 2$, dividing by $g^2$ yields a primitive triple $(u_1, u_2, u_3)$ whose right-hand side $3u_3^2$ vanishes modulo $3$.',
            },
            {
              math: 'u_1^2, u_2^2 \\bmod 3 \\in \\{0, 1\\} \\implies u_1^2 + u_2^2 \\equiv 0 \\pmod{3} \\iff u_1 \\equiv u_2 \\equiv 0 \\pmod{3}',
              reason: 'The sums $0 + 1$, $1 + 0$, and $1 + 1$ are nonzero mod $3$, forcing $3 \\mid u_1$ and $3 \\mid u_2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Close the contradiction against $\\gcd(u_1, u_2, u_3) = 1$',
          whyMove: 'Write $u_1 / 3, u_2 / 3 \\in \\mathbb{Z}$ back into the equation to expose a second factor of $3$ that forces $3 \\mid u_3$.',
          lines: [
            {
              math: '3 \\mid u_1,\\; 3 \\mid u_2 \\implies 9\\left(\\left(\\frac{u_1}{3}\\right)^2 + \\left(\\frac{u_2}{3}\\right)^2\\right) = 3u_3^2 \\implies 3 \\mid u_3^2 \\implies 3 \\mid u_3',
              reason: 'Canceling one factor of $3$ leaves $3 \\mid u_3^2$, and primality of $3$ forces $3 \\mid u_3$.',
            },
            {
              math: '3 \\mid u_1,\\; 3 \\mid u_2,\\; 3 \\mid u_3 \\implies 3 \\mid \\gcd(u_1, u_2, u_3) = 1 \\; (\\bot) \\implies (x_1, x_2, x_3) = (0, 0, 0)',
              reason: 'A prime dividing all three primitive variables contradicts $\\gcd(u_1, u_2, u_3) = 1$, leaving only the zero solution.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def112-pairwise',
        label: 'Mutually coprime vs. pairwise coprime:',
        prompt: 'After stripping $g = \\gcd(x, y, z)$ from a homogeneous equation $P(x, y, z) = 0$, we get $\\gcd(u, v, w) = 1$. Must we also have $\\gcd(u, v) = 1$ automatically?',
        answer: 'No. Primitivity guarantees only mutual coprimality $\\gcd(u, v, w) = 1$, not pairwise coprimality. For instance, $(2, 2, 1)$ satisfies the homogeneous equation $u^2 + v^2 = 8w^2$ with $\\gcd(2, 2, 1) = 1$, yet $\\gcd(2, 2) = 2 > 1$. Pairwise coprimality requires an extra check from the specific equation.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can you not strip $g = \\gcd(x, y)$ from $x^2 + y^2 = 3z^2 + 1$ to assume $\\gcd(x, y, z) = 1$?',
      answer: 'The constant $1$ has degree $0$, so substituting $(x, y, z) = g(u, v, w)$ produces $g^2(u^2 + v^2 - 3w^2) = 1$, which actually forces $g = 1$ right away rather than allowing arbitrary scaling. Worse, in $x^2 + y^2 = 3z^2 + 4$, $g = 2$ does yield solutions like $(2, 2, 2)$ whose coordinates are not coprime.',
    },
  },

  '11/lem-11.3': {
    intuition: {
      kind: 'key-tip',
      text: 'Sorting a symmetric sum of positive unit fractions as $a_1 \\le a_2 \\le \\dots \\le a_n$ turns $1/a_1$ into the largest summand. Since the largest term must be at least the average $r/n$, we trap $a_1 \\le \\lfloor n/r \\rfloor$ in a finite range, and repeating the same average-share estimate on the remaining $n - k + 1$ terms narrows every subsequent denominator $a_k$ to a short integer interval.',
    },
    statementFlow: {
      label: 'Symmetry Ordering Bounds (Lem 11.3):',
      subtitle: 'for $\\frac{1}{a_1} + \\dots + \\frac{1}{a_n} = r \\in \\mathbb{Q}_{>0}$ with $1 \\le a_1 \\le \\dots \\le a_n$',
      rows: [
        {
          badge: '(a)',
          title: 'First Denominator Cap',
          highlight: true,
          parts: [
            { type: 'pill', math: 'r = \\sum_{i=1}^n \\frac{1}{a_i} \\le \\frac{n}{a_1}', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'a_1 \\le \\left\\lfloor \\frac{n}{r} \\right\\rfloor', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Iterative Step-$k$ Window ($1 \\le k < n$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'r_k := r - \\sum_{i=1}^{k-1} \\frac{1}{a_i} > 0', tone: 'violet' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '\\max\\!\\left(a_{k-1},\\; \\left\\lfloor \\frac{1}{r_k} \\right\\rfloor + 1\\right) \\le a_k \\le \\left\\lfloor \\frac{n - k + 1}{r_k} \\right\\rfloor', tone: 'gold' },
          ],
        },
        {
          badge: 'Last',
          title: 'Forced Final Term ($k = n$)',
          parts: [
            { type: 'pill', math: '\\frac{1}{a_n} = r_n', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'a_n = \\frac{1}{r_n} \\in \\mathbb{Z}_{\\ge a_{n-1}} \\text{ uniquely}', tone: 'green' },
          ],
        },
      ],
      caption: 'Set $a_0 := 1$ so the Part (b) sandwich covers $k = 1$ as well: $a_1 \\ge \\lfloor 1/r \\rfloor + 1$ whenever $n \\ge 2$.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Narrowing the search tree for $\\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} = \\frac{3}{4}$ along the $a_1 = 2$ branch',
      caption: 'Each step computes the positive remainder $r_k$ and traps $a_k$ inside a tiny finite window until $a_3$ is forced.',
      arrowLabel: 'bound',
      nodes: [
        { math: 'r_1 = \\frac{3}{4} \\implies a_1 \\in [2, 4]', sublabel: '$\\lfloor 4/3 \\rfloor + 1 = 2,\\; \\lfloor 3/(3/4) \\rfloor = 4$', tone: 'blue' },
        { math: 'a_1 = 2 \\implies r_2 = \\frac{1}{4}', sublabel: 'remaining $2$ terms sum to $1/4$', tone: 'violet' },
        { math: 'a_2 \\in [5, 8]', sublabel: '$\\max(2, \\lfloor 4 \\rfloor + 1) = 5,\\; \\lfloor 2/(1/4) \\rfloor = 8$', tone: 'gold' },
        { math: '(2, 5, 20),\\; (2, 6, 12),\\; (2, 8, 8)', sublabel: '$a_2 = 7$ fails since $r_3 = 3/28$', tone: 'green' },
      ],
      footer: 'The remaining choices $a_1 = 3$ ($r_2 = 5/12 \\implies a_2 \\in [3, 4]$) and $a_1 = 4$ ($r_2 = 1/2 \\implies a_2 = 4$) give $(3, 3, 12), (3, 4, 6), (4, 4, 4)$, six ordered solutions total.',
    },
    example: {
      heading: 'Find all ordered triples $1 \\le a_1 \\le a_2 \\le a_3$ solving $\\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} = \\frac{5}{6}$:',
      setupMath: 'a_1 \\ge \\left\\lfloor \\frac{6}{5} \\right\\rfloor + 1 = 2, \\qquad a_1 \\le \\left\\lfloor \\frac{3}{5/6} \\right\\rfloor = \\left\\lfloor \\frac{18}{5} \\right\\rfloor = 3 \\implies a_1 \\in \\{2, 3\\}',
      branches: [
        {
          pillMath: 'a_1 = 2 \\implies r_2 = \\frac{1}{3} \\implies 4 \\le a_2 \\le 6',
          pillTone: 'blue',
          label: '$a_2 = 4 \\mapsto a_3 = 12$; $a_2 = 5 \\mapsto r_3 = 2/15$ (not unit); $a_2 = 6 \\mapsto a_3 = 6$',
        },
        {
          pillMath: 'a_1 = 3 \\implies r_2 = \\frac{1}{2} \\implies 3 \\le a_2 \\le 4',
          pillTone: 'gold',
          label: '$a_2 = 3 \\mapsto a_3 = 6$ ($1/3 + 1/3 + 1/6 = 5/6$); $a_2 = 4 \\mapsto a_3 = 4$ ($1/3 + 1/4 + 1/4 = 5/6$)',
        },
      ],
      conclusion: {
        connector: 'gives',
        pillMath: '(2, 4, 12),\\; (2, 6, 6),\\; (3, 3, 6),\\; (3, 4, 4)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'If $1 \\le a_1 \\le a_2 \\le a_3$ satisfy $\\frac{1}{a_1} + \\frac{1}{a_2} + \\frac{1}{a_3} = \\frac{2}{3}$, what is the tightest integer upper bound on $a_1$ from Lemma 11.3(a)?',
        inputPrefix: '$a_1 \\le$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $\\lfloor 3 / (2/3) \\rfloor = \\lfloor 9/2 \\rfloor = 4$, and this bound is attained by $(4, 4, 6)$ since $1/4 + 1/4 + 1/6 = 2/3$.',
        wrongFeedback: 'Apply Lemma 11.3(a): $a_1 \\le \\lfloor n / r \\rfloor$ with $n = 3$ and $r = 2/3$.',
        revealAnswer: 'Answer: $4$. From $2/3 \\le 3/a_1$, we obtain $a_1 \\le 9/2$, so $a_1 \\le \\lfloor 9/2 \\rfloor = 4$ (attained at $(4, 4, 6)$).',
      },
    },
    proof: {
      eyebrow: 'Monotone Reciprocal Dominance + Strict Tail Positivity',
      title: 'Proof of the Iterative Egyptian-Fraction Bounding Sandwich',
      tone: 'green',
      steps: [
        {
          heading: '1. Bound the smallest denominator $a_1$ by the average share $r/n$',
          whyMove: 'Exploit the ordering $a_1 \\le a_i$ to dominate every reciprocal by $1/a_1$, collapsing an $n$-variable sum into a single inequality in $a_1$.',
          lines: [
            {
              math: '1 \\le a_1 \\le a_2 \\le \\dots \\le a_n \\implies \\frac{1}{a_i} \\le \\frac{1}{a_1} \\quad (1 \\le i \\le n)',
              reason: 'Taking reciprocals reverses inequalities among positive integers, making $1/a_1$ the maximum term.',
            },
            {
              math: 'r = \\sum_{i=1}^{n} \\frac{1}{a_i} \\le \\sum_{i=1}^{n} \\frac{1}{a_1} = \\frac{n}{a_1} \\implies a_1 \\le \\frac{n}{r} \\implies a_1 \\le \\left\\lfloor \\frac{n}{r} \\right\\rfloor',
              reason: 'Since $a_1$ is an integer, any real upper bound $n/r$ tightens to its floor $\\lfloor n/r \\rfloor$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the step-$k$ upper bound on $a_k$ from the remaining $n - k + 1$ terms',
          whyMove: 'After fixing $a_1, \\dots, a_{k-1}$, treat the tail $\\sum_{i=k}^n 1/a_i = r_k$ as a shorter Egyptian-fraction problem of length $n - k + 1$.',
          lines: [
            {
              math: 'r_k := r - \\sum_{i=1}^{k-1} \\frac{1}{a_i} = \\sum_{i=k}^{n} \\frac{1}{a_i} > 0',
              reason: 'Each remaining reciprocal $1/a_i$ is strictly positive, so $r_k > 0$ is necessary for any completion to exist.',
            },
            {
              math: 'a_k \\le a_i \\; (i \\ge k) \\implies r_k = \\sum_{i=k}^{n} \\frac{1}{a_i} \\le \\frac{n - k + 1}{a_k} \\implies a_k \\le \\left\\lfloor \\frac{n - k + 1}{r_k} \\right\\rfloor',
              reason: 'Replacing all $n - k + 1$ remaining reciprocals by their largest term $1/a_k$ bounds $a_k$ above by $\\lfloor (n - k + 1)/r_k \\rfloor$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove the strict lower bound for $k < n$ and unique closure at $k = n$',
          whyMove: 'Separate the single term $1/a_k$ from the nonempty positive tail $\\sum_{i=k+1}^n 1/a_i > 0$ to obtain a strict inequality $1/a_k < r_k$.',
          lines: [
            {
              math: 'k < n \\implies r_k - \\frac{1}{a_k} = \\sum_{i=k+1}^{n} \\frac{1}{a_i} > 0 \\implies \\frac{1}{a_k} < r_k \\implies a_k > \\frac{1}{r_k}',
              reason: 'Because at least one positive term remains after index $k$, $a_k$ must strictly exceed $1/r_k$.',
            },
            {
              math: 'a_k \\in \\mathbb{Z},\\; a_k > \\frac{1}{r_k} \\iff a_k \\ge \\left\\lfloor \\frac{1}{r_k} \\right\\rfloor + 1; \\qquad a_k \\ge a_{k-1} \\text{ by ordering}',
              reason: 'Combining the strict remainder floor with monotonicity $a_k \\ge a_{k-1}$ gives the exact lower endpoint of Part (b).',
            },
            {
              math: 'k = n \\implies \\frac{1}{a_n} = r_n \\implies a_n = \\frac{1}{r_n} \\text{ (valid iff } 1/r_n \\in \\mathbb{Z} \\text{ and } 1/r_n \\ge a_{n-1}\\text{)}',
              reason: 'Once $n - 1$ denominators are fixed, no freedom remains in $a_n$, guaranteeing finiteness of the solution set.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem113-finiteness',
        label: 'Why the solution set is finite for every $(n, r)$:',
        prompt: 'How does Lemma 11.3 immediately imply that $\\sum_{i=1}^n 1/a_i = r$ has only finitely many solutions in $(\\mathbb{Z}_{>0})^n$ for any fixed $n \\ge 1$ and $r \\in \\mathbb{Q}_{>0}$?',
        answer: 'For each $k < n$, the choice of $a_1, \\dots, a_{k-1}$ leaves only finitely many integers $a_k$ in the bounded interval up to $\\lfloor (n - k + 1)/r_k \\rfloor$, and at $k = n$ the value $a_n = 1/r_n$ is uniquely determined. A finite-branching tree of fixed depth $n$ has only finitely many leaves, and each leaf has at most $n!$ permutations.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose a problem asks for all ordered positive integer triples $(a, b, c)$ satisfying $\\frac{1}{a} + \\frac{2}{b} + \\frac{3}{c} = 1$. Why can you not assume $a \\le b \\le c$, and how should you bound the search instead?',
      answer: 'Because the numerators $1, 2, 3$ differ, permuting $(a, b, c)$ changes the equation; assuming $a \\le b \\le c$ discards valid solutions such as $(6, 4, 9)$ where $b < a < c$. Instead, bound the largest individual fraction $\\max(1/a, 2/b, 3/c) \\ge 1/3$ by splitting into three cases according to which summand is largest.',
    },
  },

  '11/def-11.5': {
    intuition: {
      kind: 'basic',
      text: 'Because $x^2 + y^2 = z^2$ is homogeneous of degree $2$, every Pythagorean triple scales a unique primitive triple $(x_0, y_0, z_0)$ by $\\gcd(x, y, z)$. Inside any primitive triple, the equation locks the three entries into pairwise coprimality, and reducing modulo $4$ leaves only one viable parity signature: one even leg, one odd leg, and an odd hypotenuse.',
    },
    statementFlow: {
      label: 'Structure of Pythagorean Triples (Def 11.5):',
      subtitle: 'for $(x, y, z) \\in (\\mathbb{Z}_{>0})^3$',
      rows: [
        {
          badge: 'Def',
          title: 'Pythagorean & Primitive',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^2 + y^2 = z^2', tone: 'blue' },
            { type: 'connector', text: 'is primitive iff', tone: 'accent' },
            { type: 'pill', math: '\\gcd(x, y, z) = 1', tone: 'green' },
          ],
        },
        {
          badge: 'Scale',
          title: 'Unique Primitive Core',
          parts: [
            { type: 'pill', math: 'd := \\gcd(x, y, z) \\ge 1', tone: 'violet' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '\\exists\\,\\text{unique primitive } (x_0, y_0, z_0):\\; (x, y, z) = d(x_0, y_0, z_0)', tone: 'blue' },
          ],
        },
        {
          badge: 'Props',
          title: 'Two Primitive Invariants',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(x_0, y_0) = \\gcd(y_0, z_0) = \\gcd(z_0, x_0) = 1', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'x_0 \\not\\equiv y_0 \\pmod{2},\\; z_0 \\text{ odd}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Scaling a primitive triple by an even common factor produces all-even triples like $(6, 8, 10)$, so always keep the scale factor unless primitivity is specified.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Auditing primitivity, pairwise $\\gcd$, and leg parity across five Pythagorean triples',
      caption: 'Every primitive triple has pairwise coprime entries and mixed leg parity, while scaled triples inherit $d$ across all three coordinates.',
      headers: ['Triple $(x, y, z)$', '$d = \\gcd(x, y, z)$', 'Primitive core $(x_0, y_0, z_0)$', 'Pairwise coprime?', 'Parity $(x, y, z)$'],
      rows: [
        { cells: ['$(8, 15, 17)$', '$1$', '$(8, 15, 17)$', 'Yes', '(even, odd, odd)'], highlight: true },
        { cells: ['$(9, 12, 15)$', '$3$', '$(3, 4, 5)$', 'No ($\\gcd = 3$)', '(odd, even, odd)'] },
        { cells: ['$(20, 21, 29)$', '$1$', '$(20, 21, 29)$', 'Yes', '(even, odd, odd)'], highlight: true },
        { cells: ['$(10, 24, 26)$', '$2$', '$(5, 12, 13)$', 'No ($\\gcd = 2$)', '(even, even, even)'] },
        { cells: ['$(7, 24, 25)$', '$1$', '$(7, 24, 25)$', 'Yes', '(odd, even, odd)'] },
      ],
      footer: 'Notice $(9, 12, 15)$ and $(10, 24, 26)$: a non-primitive triple can have all even entries or a hypotenuse divisible by $3$, both impossible when $d = 1$.',
    },
    example: {
      heading: 'Contrast the scaled triple $(15, 36, 39)$ with the primitive triple $(9, 40, 41)$:',
      setupMath: '15^2 + 36^2 = 225 + 1296 = 1521 = 39^2 \\qquad \\text{vs.} \\qquad 9^2 + 40^2 = 81 + 1600 = 1681 = 41^2',
      branches: [
        {
          pillMath: '\\gcd(15, 36, 39) = 3 \\implies (15, 36, 39) = 3 \\cdot (5, 12, 13)',
          pillTone: 'gold',
          label: 'dividing out $d = 3$ uncovers the primitive core $(5, 12, 13)$ with odd leg $5$, even leg $12$, and odd hypotenuse $13$',
        },
        {
          pillMath: '\\gcd(9, 40) = \\gcd(40, 41) = \\gcd(9, 41) = 1,\\; 9^2 + 40^2 \\equiv 1 + 0 = 1 \\pmod{4}',
          pillTone: 'green',
          label: '$(9, 40, 41)$ is already primitive, pairwise coprime, and satisfies the required odd-even-odd parity signature',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '(x, y, z) = d(x_0, y_0, z_0) \\text{ reduces every triple to the primitive case}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Factor out $d = \\gcd(x, y, z)$ from the Pythagorean triple $(21, 72, 75)$ to find the hypotenuse $z_0$ of its primitive core:',
        inputPrefix: '$z_0 =$',
        acceptedAnswers: ['25'],
        correctFeedback: 'Correct: $d = \\gcd(21, 72, 75) = 3$, giving primitive core $(7, 24, 25)$ with hypotenuse $z_0 = 25$ ($7^2 + 24^2 = 49 + 576 = 625 = 25^2$).',
        wrongFeedback: 'Compute $d = \\gcd(21, 72, 75)$ first, then divide $75$ by $d$.',
        revealAnswer: 'Answer: $25$. Since $\\gcd(21, 72, 75) = 3$, dividing by $3$ yields the primitive triple $(7, 24, 25)$, so $z_0 = 25$.',
      },
    },
    proof: {
      eyebrow: 'Homogeneity (Def 11.2) + Prime Divisibility + Modulo 4',
      title: 'Proof of Primitive Reduction, Pairwise Coprimality, and Parity',
      tone: 'blue',
      steps: [
        {
          heading: '1. Reduce any Pythagorean triple uniquely to $d(x_0, y_0, z_0)$',
          whyMove: 'Apply Def 11.2 to the degree-$2$ homogeneous equation $x^2 + y^2 - z^2 = 0$ so $d^2$ cancels cleanly.',
          lines: [
            {
              math: 'd := \\gcd(x, y, z) \\ge 1,\\; (x_0, y_0, z_0) := \\left(\\frac{x}{d},\\; \\frac{y}{d},\\; \\frac{z}{d}\\right) \\in (\\mathbb{Z}_{>0})^3',
              reason: 'Dividing positive integers by their gcd leaves positive integers with $\\gcd(x_0, y_0, z_0) = 1$.',
            },
            {
              math: 'd^2(x_0^2 + y_0^2) = x^2 + y^2 = z^2 = d^2 z_0^2 \\implies x_0^2 + y_0^2 = z_0^2',
              reason: 'Canceling $d^2 > 0$ shows $(x_0, y_0, z_0)$ is a primitive Pythagorean triple, unique since $d = \\gcd(x, y, z)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove primitivity upgrades to pairwise coprimality',
          whyMove: 'Check any prime $p$ dividing two entries of $(x_0, y_0, z_0)$: the quadratic relation forces $p$ to divide the square of the third entry as well.',
          lines: [
            {
              math: 'p \\mid x_0 \\text{ and } p \\mid y_0 \\implies p \\mid (x_0^2 + y_0^2) = z_0^2 \\implies p \\mid z_0 \\implies p \\mid \\gcd(x_0, y_0, z_0) = 1 \\; (\\bot)',
              reason: 'By Euclid’s Lemma, a prime dividing $z_0^2$ divides $z_0$, contradicting primitivity; hence $\\gcd(x_0, y_0) = 1$.',
            },
            {
              math: 'p \\mid y_0 \\text{ and } p \\mid z_0 \\implies p \\mid (z_0^2 - y_0^2) = x_0^2 \\implies p \\mid x_0 \\; (\\bot)',
              reason: 'The identical check on $z_0^2 - y_0^2 = x_0^2$ and $z_0^2 - x_0^2 = y_0^2$ yields $\\gcd(y_0, z_0) = \\gcd(z_0, x_0) = 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Lock the parity signature modulo $4$',
          whyMove: 'Eliminate both-even via pairwise coprimality and both-odd via squares modulo $4$ lying in $\\{0, 1\\}$.',
          lines: [
            {
              math: '2 \\mid x_0 \\text{ and } 2 \\mid y_0 \\implies 2 \\mid \\gcd(x_0, y_0) = 1 \\; (\\bot)',
              reason: 'Pairwise coprimality immediately forbids both legs from being even.',
            },
            {
              math: 'x_0, y_0 \\text{ both odd} \\implies z_0^2 = x_0^2 + y_0^2 \\equiv 1 + 1 = 2 \\pmod{4} \\; (\\bot)',
              reason: 'Every integer square is $0$ or $1 \\pmod{4}$, so two odd squares cannot sum to a square.',
            },
            {
              math: 'x_0 \\not\\equiv y_0 \\pmod{2} \\implies z_0^2 = x_0^2 + y_0^2 \\equiv 0 + 1 = 1 \\pmod{4} \\implies z_0 \\text{ odd}',
              reason: 'Hence one leg is even, the other is odd, and the hypotenuse $z_0$ is odd.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def115-mod4',
        label: 'Why can a primitive hypotenuse never be $3 \\pmod{4}$?',
        prompt: 'In Step 3 we proved $z_0$ is odd. Does $z_0^2 \\equiv 1 \\pmod{4}$ by itself tell us whether $z_0 \\equiv 1$ or $3 \\pmod{4}$?',
        answer: 'No: both $1^2$ and $3^2$ are congruent to $1 \\pmod{4}$, so the mod-$4$ parity check alone only proves $z_0$ is odd. Proving $z_0 \\equiv 1 \\pmod{4}$ (and in fact every prime divisor of $z_0$ is $1 \\pmod{4}$) uses $z_0 = s^2 + t^2$ or quadratic residues mod $p \\equiv 3 \\pmod{4}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: can a non-primitive Pythagorean triple $(x, y, z)$ have $x$ and $y$ both odd?',
      answer: 'No. Even without primitivity, two odd legs still give $x^2 + y^2 \\equiv 1 + 1 = 2 \\pmod{4}$, which can never equal $z^2$. Non-primitive triples can have all three entries even (when $2 \\mid d$), or one even leg and one odd leg (when $d$ is odd), never two odd legs.',
    },
  },

  '11/lem-11.6': {
    intuition: {
      kind: 'basic',
      text: 'In the prime factorization of a $k$-th power $c^k$, every prime factor appears with an exponent divisible by $k$. When $ab = c^k$ and $\\gcd(a, b) = 1$, no prime can split its exponent across both $a$ and $b$, so every full prime power dividing $c^k$ lands wholesale in either $a$ or $b$, making both factors $k$-th powers.',
    },
    statementFlow: {
      label: 'Coprime Product Power Lemma (Lem 11.6):',
      subtitle: 'for $a, b, c, k \\in \\mathbb{Z}_{>0}$',
      parts: [
        { type: 'pill', math: 'ab = c^k', tone: 'blue' },
        { type: 'connector', text: 'and', tone: 'accent' },
        { type: 'pill', math: '\\gcd(a, b) = 1', tone: 'gold' },
        { type: 'connector', text: '⇒', tone: 'accent' },
        { type: 'pill', math: '\\exists\\, u, v \\in \\mathbb{Z}_{>0}:\\; a = u^k,\\; b = v^k,\\; \\gcd(u, v) = 1', tone: 'green' },
      ],
      caption: 'This corollary of unique factorization is the direct algebraic pivot behind Euclid’s Pythagorean formula and Fermat’s descent.',
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Prime-power assignment on $30^3 = 2^3 \\cdot 3^3 \\cdot 5^3$: coprime $(27, 1000)$ vs. non-coprime $(54, 500)$',
      caption: 'Coprimality forces an all-or-nothing split of each prime power $p^3$, whereas a shared prime $2$ breaks $2^3$ into $2^1 \\cdot 2^2$.',
      rows: [
        {
          label: 'Target $c^3 = 30^3$',
          items: [
            { math: '2^3', tone: 'blue', highlight: true },
            { math: '3^3', tone: 'green', highlight: true },
            { math: '5^3', tone: 'gold', highlight: true },
          ],
          note: 'every prime exponent is a multiple of $3$',
        },
        {
          label: 'Coprime $a = 27,\\; b = 1000$',
          items: [
            { math: 'a = 3^3 = (3)^3', tone: 'green', highlight: true },
            { math: 'b = 2^3 \\cdot 5^3 = (10)^3', tone: 'blue', highlight: true },
          ],
          note: '$\\gcd(27, 1000) = 1 \\implies$ both cubes',
        },
        {
          label: 'Shared $2$: $a = 54,\\; b = 500$',
          items: [
            { math: 'a = 2^1 \\cdot 3^3', tone: 'red', highlight: true },
            { math: 'b = 2^2 \\cdot 5^3', tone: 'red', highlight: true },
          ],
          note: '$\\gcd(54, 500) = 2$ splits $2^3$ into $2^1 \\cdot 2^2$; neither is a cube',
        },
      ],
      takeawayMath: '\\gcd(a, b) = 1 \\iff \\forall\\, p,\\; \\min\\bigl(v_p(a),\\, v_p(b)\\bigr) = 0 \\implies v_p(a),\\, v_p(b) \\in \\{0,\\; k\\,v_p(c)\\}',
      takeawayNote: 'Whenever even one prime divides both $a$ and $b$, its total exponent $k\\,v_p(c)$ can partition into two non-multiples of $k$.',
    },
    example: {
      heading: 'Compare two factorizations of $14^3 = 2744$: coprime $8 \\cdot 343$ versus non-coprime $28 \\cdot 98$:',
      setupMath: '14^3 = 2^3 \\cdot 7^3 = 2744',
      branches: [
        {
          pillMath: 'a = 8,\\; b = 343, \\quad \\gcd(8, 343) = 1',
          pillTone: 'green',
          label: 'disjoint primes keep $2^3$ wholly inside $a = 2^3$ and $7^3$ wholly inside $b = 7^3$, with $\\gcd(2, 7) = 1$',
        },
        {
          pillMath: 'a = 28 = 2^2 \\cdot 7,\\; b = 98 = 2 \\cdot 7^2, \\quad \\gcd(28, 98) = 14 > 1',
          pillTone: 'red',
          label: 'shared factors $2$ and $7$ split $2^3 = 2^2 \\cdot 2^1$ and $7^3 = 7^1 \\cdot 7^2$, so neither $28$ nor $98$ is a cube',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: '\\gcd(a, b) = 1 \\text{ is indispensable before concluding } a = u^k,\\; b = v^k',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Suppose positive integers $a, b$ satisfy $ab = 15^4$ with $\\gcd(a, b) = 1$ and $1 < a < b$. Find $a$:',
        inputPrefix: '$a =$',
        acceptedAnswers: ['81'],
        correctFeedback: 'Correct: $15^4 = 3^4 \\cdot 5^4$ has only two distinct primes. Coprimality with $1 < a < b$ forces $a = 3^4 = 81$ and $b = 5^4 = 625$.',
        wrongFeedback: 'Write $15^4 = 3^4 \\cdot 5^4$: since $\\gcd(a, b) = 1$ and $1 < a < b$, assign one full prime power to $a$ and the other to $b$.',
        revealAnswer: 'Answer: $81$. Because $15^4 = 3^4 \\cdot 5^4$ and $\\gcd(a, b) = 1$ with $1 < a < b$, the only valid assignment is $a = 3^4 = 81$ and $b = 5^4 = 625$.',
      },
    },
    proof: {
      eyebrow: 'Fundamental Theorem of Arithmetic + Prime Valuations',
      title: 'Proof of the Coprime Product Power Lemma',
      tone: 'green',
      steps: [
        {
          heading: '1. Express $ab = c^k$ prime by prime via valuations $v_p$',
          whyMove: 'Translate the multiplicative equation $ab = c^k$ into additive exponent equations $v_p(a) + v_p(b) = k\\,v_p(c)$ at every prime $p$.',
          lines: [
            {
              math: 'c = 1 \\implies a = b = 1 = 1^k \\; (\\text{trivial}); \\qquad \\text{assume } c > 1 \\text{ and fix any prime } p',
              reason: 'Handling $c = 1$ directly avoids an empty prime product; for $c > 1$, every positive integer is uniquely determined by its valuations $v_p$.',
            },
            {
              math: 'ab = c^k \\implies v_p(a) + v_p(b) = v_p(ab) = v_p(c^k) = k\\,v_p(c)',
              reason: 'By additivity of $v_p$ (FTA), the total multiplicity of $p$ across $a$ and $b$ is a multiple of $k$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Use $\\gcd(a, b) = 1$ to force all-or-nothing prime assignment',
          whyMove: 'Convert coprimality into $\\min(v_p(a), v_p(b)) = 0$ so one summand in $v_p(a) + v_p(b) = k\\,v_p(c)$ vanishes.',
          lines: [
            {
              math: '\\gcd(a, b) = 1 \\implies \\min\\bigl(v_p(a),\\, v_p(b)\\bigr) = 0',
              reason: 'If $p$ divided both $a$ and $b$, then $p$ would divide $\\gcd(a, b) = 1$, which is impossible.',
            },
            {
              math: '\\text{Either } v_p(a) = 0,\\; v_p(b) = k\\,v_p(c) \\quad \\text{or} \\quad v_p(a) = k\\,v_p(c),\\; v_p(b) = 0',
              reason: 'In either branch, both $v_p(a)$ and $v_p(b)$ are nonnegative multiples of $k$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Reconstruct $u, v \\in \\mathbb{Z}_{>0}$ and verify $\\gcd(u, v) = 1$',
          whyMove: 'Divide every prime exponent in $a$ and $b$ by $k$ to build positive integers $u$ and $v$ with disjoint prime supports.',
          lines: [
            {
              math: 'u := \\prod_{p} p^{v_p(a)/k} \\in \\mathbb{Z}_{>0}, \\qquad v := \\prod_{p} p^{v_p(b)/k} \\in \\mathbb{Z}_{>0}',
              reason: 'Only finitely many primes have nonzero valuation, and every exponent $v_p(a)/k$ and $v_p(b)/k$ is a nonnegative integer.',
            },
            {
              math: 'u^k = \\prod_p p^{v_p(a)} = a, \\qquad v^k = \\prod_p p^{v_p(b)} = b, \\qquad \\min\\bigl(v_p(u), v_p(v)\\bigr) = 0 \\implies \\gcd(u, v) = 1',
              reason: 'A prime divides $u$ iff it divides $a$, and divides $v$ iff it divides $b$, so coprimality of $(a, b)$ passes directly to $(u, v)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem116-many',
        label: 'Extending to three or more factors:',
        prompt: 'Suppose $a, b, c, d \\in \\mathbb{Z}_{>0}$ satisfy $abc = d^k$. Is mutual coprimality $\\gcd(a, b, c) = 1$ enough to conclude that $a, b, c$ are each $k$-th powers, or do we need pairwise coprimality?',
        answer: 'We need pairwise coprimality $\\gcd(a, b) = \\gcd(b, c) = \\gcd(c, a) = 1$. Mutual coprimality alone fails on $a = 2$, $b = 2$, $c = 9$, where $\\gcd(2, 2, 9) = 1$ and $abc = 36 = 6^2$, yet neither $2$ nor $2$ is a square because $2$ is shared between $a$ and $b$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what changes in Lemma 11.6 if $a, b \\in \\mathbb{Z}$ are allowed to be negative integers? Test $a = -4$, $b = -9$, $k = 2$ versus $k = 3$.',
      answer: 'For even $k$, two negative coprime factors can multiply to a positive $k$-th power: $(-4)(-9) = 6^2$ has $\\gcd(-4, -9) = 1$, yet $a = -2^2$ and $b = -3^2$ carry minus signs rather than being squares. For odd $k$, signs absorb cleanly via $(-u)^k = -u^k$, so the lemma holds over all of $\\mathbb{Z}$ without sign adjustments.',
    },
  },

  '11/thm-11.7': {
    intuition: {
      kind: 'key-tip',
      text: 'In a primitive Pythagorean triple with even leg $x$, dividing $x^2 = z^2 - y^2$ by $4$ splits into $(x/2)^2 = \\frac{z + y}{2} \\cdot \\frac{z - y}{2}$. Because the two halves sum to $z$ and differ by $y$, their greatest common divisor divides $\\gcd(y, z) = 1$, so Lemma 11.6 forces them to be coprime squares $s^2$ and $t^2$, recovering the entire bijection $(2st, s^2 - t^2, s^2 + t^2)$.',
    },
    statementFlow: {
      label: 'Euclid’s Parametrization (Thm 11.7):',
      subtitle: 'bijection for primitive triples with $x$ even and $y, z$ odd',
      rows: [
        {
          badge: 'Input',
          title: 'Valid Parameter Pair $(s, t)$',
          highlight: true,
          parts: [
            { type: 'pill', math: 's > t \\ge 1', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\gcd(s, t) = 1', tone: 'green' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 's \\not\\equiv t \\pmod{2}', tone: 'violet' },
          ],
        },
        {
          badge: 'Map',
          title: 'Bijective Formula & Inverse',
          highlight: true,
          parts: [
            { type: 'pill', math: '(x, y, z) = (2st,\\; s^2 - t^2,\\; s^2 + t^2)', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 's = \\sqrt{\\frac{z + y}{2}},\\quad t = \\sqrt{\\frac{z - y}{2}}', tone: 'blue' },
          ],
        },
      ],
      caption: 'To describe every Pythagorean triple (primitive or scaled), multiply $(2st, s^2 - t^2, s^2 + t^2)$ by any positive integer scale factor, up to swapping legs.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Parameter map $(s, t) \\mapsto (2st, s^2 - t^2, s^2 + t^2)$: four valid primitives vs. two failure modes',
      caption: 'Both $\\gcd(s, t) = 1$ and opposite parity $s \\not\\equiv t \\pmod{2}$ are required for the output triple to be primitive.',
      headers: ['$(s, t)$', '$\\gcd(s, t)$', 'Parity', 'Triple $(2st,\\; s^2 - t^2,\\; s^2 + t^2)$', 'Verdict'],
      rows: [
        { cells: ['$(4, 3)$', '$1$', 'even, odd', '$(24, 7, 25)$', 'Primitive ($24^2 + 7^2 = 25^2$)'], highlight: true },
        { cells: ['$(5, 2)$', '$1$', 'odd, even', '$(20, 21, 29)$', 'Primitive ($20^2 + 21^2 = 29^2$)'] },
        { cells: ['$(6, 1)$', '$1$', 'even, odd', '$(12, 35, 37)$', 'Primitive ($12^2 + 35^2 = 37^2$)'], highlight: true },
        { cells: ['$(5, 4)$', '$1$', 'odd, even', '$(40, 9, 41)$', 'Primitive ($40^2 + 9^2 = 41^2$)'] },
        { cells: ['$(5, 3)$', '$1$', 'both odd', '$(30, 16, 34) = 2(15, 8, 17)$', 'Fails primitivity ($\\gcd = 2$)'] },
        { cells: ['$(6, 3)$', '$3$', 'even, odd', '$(36, 27, 45) = 9(4, 3, 5)$', 'Fails primitivity ($\\gcd = 9$)'] },
      ],
      footer: 'Row 5 shows why opposite parity cannot be dropped: coprime odd pairs make $s^2 - t^2$ and $s^2 + t^2$ even, introducing a factor of $2$.',
    },
    example: {
      heading: 'Invert the primitive triple $(28, 45, 53)$ back to $(s, t)$ and verify the parametrization:',
      setupMath: '(x, y, z) = (28, 45, 53), \\qquad 28^2 + 45^2 = 784 + 2025 = 2809 = 53^2',
      branches: [
        {
          pillMath: '\\frac{z + y}{2} = \\frac{53 + 45}{2} = 49 = 7^2, \\qquad \\frac{z - y}{2} = \\frac{53 - 45}{2} = 4 = 2^2',
          pillTone: 'blue',
          label: 'since $x/2 = 14$, the coprime halves multiply to $49 \\cdot 4 = 196 = 14^2$, giving $s = 7$ and $t = 2$',
        },
        {
          pillMath: '2st = 2(7)(2) = 28,\\qquad s^2 - t^2 = 49 - 4 = 45,\\qquad s^2 + t^2 = 49 + 4 = 53',
          pillTone: 'green',
          label: 'confirm $s > t \\ge 1$, $\\gcd(7, 2) = 1$, and $7 \\not\\equiv 2 \\pmod{2}$; perimeter equals $2s(s + t) = 14 \\cdot 9 = 126$',
        },
      ],
      conclusion: {
        connector: 'recovers',
        pillMath: '(28, 45, 53) \\longleftrightarrow (s, t) = (7, 2) \\text{ uniquely}',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'For the primitive Pythagorean triple $(40, 9, 41)$ (even leg $x = 40$, odd leg $y = 9$, hypotenuse $z = 41$), compute the larger parameter $s$:',
        inputPrefix: '$s =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $s = \\sqrt{(z + y)/2} = \\sqrt{(41 + 9)/2} = \\sqrt{25} = 5$ (and $t = \\sqrt{(41 - 9)/2} = 4$, giving $2st = 40$).',
        wrongFeedback: 'Use the inverse formula $s = \\sqrt{(z + y)/2}$ with $z = 41$ and the odd leg $y = 9$.',
        revealAnswer: 'Answer: $5$. Since $(z + y)/2 = (41 + 9)/2 = 25 = 5^2$, we have $s = 5$ (with $t = 4$).',
      },
    },
    proof: {
      eyebrow: 'Difference of Squares + Coprime Power Lemma (Lem 11.6)',
      title: 'Bijective Proof of Euclid’s Primitive Pythagorean Parametrization',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify sufficiency and primitivity for valid $(s, t)$',
          whyMove: 'Check the algebraic identity first, then inspect any prime divisor $p \\mid \\gcd(y, z)$ to show opposite parity blocks $p = 2$ while $\\gcd(s, t) = 1$ blocks every odd prime.',
          lines: [
            {
              math: '(2st)^2 + (s^2 - t^2)^2 = 4s^2 t^2 + s^4 - 2s^2 t^2 + t^4 = (s^2 + t^2)^2',
              reason: 'With $s > t \\ge 1$, all three expressions are positive integers solving $x^2 + y^2 = z^2$.',
            },
            {
              math: 's \\not\\equiv t \\pmod{2} \\implies y = s^2 - t^2 \\text{ and } z = s^2 + t^2 \\text{ are odd}',
              reason: 'An even square plus or minus an odd square is odd, so $2$ divides neither $y$ nor $z$.',
            },
            {
              math: 'p \\mid \\gcd(y, z) \\implies p \\text{ odd},\\; p \\mid (z + y) = 2s^2,\\; p \\mid (z - y) = 2t^2 \\implies p \\mid \\gcd(s, t) = 1 \\; (\\bot)',
              reason: 'Because $p$ is odd, Euclid’s Lemma removes the factor $2$ and forces $p \\mid s$ and $p \\mid t$, proving $\\gcd(x, y, z) = 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Factor $x^2 = z^2 - y^2$ for any primitive triple with $x$ even',
          whyMove: 'Move the odd leg $y^2$ to the right so $z + y$ and $z - y$ are both even, allowing a clean division by $4$ into $(x/2)^2 = \\frac{z + y}{2} \\cdot \\frac{z - y}{2}$.',
          lines: [
            {
              math: 'x \\text{ even},\\; y, z \\text{ odd},\\; z > y > 0 \\implies \\frac{x}{2},\\; \\frac{z + y}{2},\\; \\frac{z - y}{2} \\in \\mathbb{Z}_{>0}',
              reason: 'By Def 11.5, $y$ and $z$ are odd, so their sum and difference are even positive integers with $\\frac{z + y}{2} > \\frac{z - y}{2} \\ge 1$.',
            },
            {
              math: 'x^2 = z^2 - y^2 = (z + y)(z - y) \\implies \\left(\\frac{x}{2}\\right)^2 = \\left(\\frac{z + y}{2}\\right)\\left(\\frac{z - y}{2}\\right)',
              reason: 'Dividing both sides by $4$ sets up Lemma 11.6 once we prove $\\gcd\\bigl((z + y)/2,\\; (z - y)/2\\bigr) = 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove coprimality, extract squares $s^2, t^2$, and check bijection',
          whyMove: 'Add and subtract $\\frac{z + y}{2}$ and $\\frac{z - y}{2}$ to transfer $\\gcd(y, z) = 1$ onto the two halves, then invoke Lemma 11.6.',
          lines: [
            {
              math: 'p \\mid \\frac{z + y}{2} \\text{ and } p \\mid \\frac{z - y}{2} \\implies p \\mid \\left(\\frac{z + y}{2} + \\frac{z - y}{2}\\right) = z \\text{ and } p \\mid \\left(\\frac{z + y}{2} - \\frac{z - y}{2}\\right) = y \\implies p \\mid \\gcd(y, z) = 1 \\; (\\bot)',
              reason: 'By Def 11.5, a primitive triple is pairwise coprime, so no prime divides both halves.',
            },
            {
              math: '\\text{Lem 11.6 on } \\left(\\frac{z + y}{2}\\right)\\left(\\frac{z - y}{2}\\right) = \\left(\\frac{x}{2}\\right)^2 \\implies \\frac{z + y}{2} = s^2,\\; \\frac{z - y}{2} = t^2 \\quad (s > t \\ge 1,\\; \\gcd(s, t) = 1)',
              reason: 'Coprime positive factors whose product is a square must themselves be coprime positive squares.',
            },
            {
              math: 'x = 2st,\\quad y = s^2 - t^2,\\quad z = s^2 + t^2; \\qquad z \\text{ odd} \\implies s \\not\\equiv t \\pmod{2}',
              reason: 'If $s \\equiv t \\pmod{2}$, then $z = s^2 + t^2$ would be even; finally $s = \\sqrt{(z+y)/2}$ and $t = \\sqrt{(z-y)/2}$ invert the map uniquely.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm117-perimeter',
        label: 'Why every Pythagorean triple has even perimeter:',
        prompt: 'Use Theorem 11.7 to explain why the perimeter $P = x + y + z$ of every Pythagorean triple (primitive or not) is even, and express $P$ in factored form for primitive triples.',
        answer: 'For a primitive triple, $P = 2st + (s^2 - t^2) + (s^2 + t^2) = 2s(s + t)$, which is visibly even (and in fact $s + t$ is odd because $s \\not\\equiv t \\pmod{2}$). Scaling by any $d \\ge 1$ yields $P = 2ds(s + t)$, still even.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can the hypotenuse $z$ of a primitive Pythagorean triple never be divisible by $3$ or by $7$?',
      answer: 'Because $z = s^2 + t^2$ with $\\gcd(s, t) = 1$. Modulo $3$, $s^2 + t^2 \\equiv 0 \\pmod{3}$ forces $3 \\mid s$ and $3 \\mid t$, contradicting $\\gcd(s, t) = 1$. Likewise modulo $7$, squares lie in $\\{0, 1, 2, 4\\}$, whose only zero sum is $0 + 0$, contradicting $\\gcd(s, t) = 1$.',
    },
  },

  '11/lem-11.8': {
    intuition: {
      kind: 'basic',
      text: 'Small quadratic residue sets put tight constraints on $x^2 + y^2 = z^2$: modulo $3$ the squares are $\\{0, 1\\}$ so $3 \\mid xy$, modulo $5$ the squares are $\\{0, 1, 4\\}$ so $5 \\mid xyz$, and Euclid’s opposite-parity parametrization supplies an extra factor of $2$ inside the even primitive leg $x_0$ so $4 \\mid xy$. Because $3, 4, 5$ are pairwise coprime, $60 \\mid xyz$ holds for every Pythagorean triple.',
    },
    statementFlow: {
      label: 'Three Universal Divisibilities (Lem 11.8):',
      subtitle: 'for every Pythagorean triple $(x, y, z)$, primitive or scaled',
      rows: [
        {
          badge: '(a)',
          title: 'Factor $3$ Inside the Legs',
          highlight: true,
          parts: [
            { type: 'pill', math: '3 \\mid xy', tone: 'blue' },
            { type: 'connector', text: 'and', tone: 'accent' },
            { type: 'pill', math: '3 \\mid z \\implies 3 \\mid x \\;\\land\\; 3 \\mid y', tone: 'violet' },
          ],
        },
        {
          badge: '(b)',
          title: 'Factor $4$ Inside the Legs',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^2 + y^2 = z^2', tone: 'gold' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '4 \\mid xy \\quad (4 \\mid \\text{even primitive leg})', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Factor $5$ & Combined $60$',
          highlight: true,
          parts: [
            { type: 'pill', math: '5 \\mid xyz', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '\\operatorname{lcm}(3, 4, 5) = 60 \\mid xyz', tone: 'green' },
          ],
        },
      ],
      caption: 'The constant $60$ is sharp because $(3, 4, 5)$ satisfies $3 \\cdot 4 \\cdot 5 = 60$ and $(5, 12, 13)$ has $\\gcd(60, 780) = 60$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Tracking where the factors $3$, $4$, and $5$ land across four Pythagorean triples',
      caption: 'Notice that $3$ and $4$ always divide the legs $xy$, while $5$ may divide either a leg or the hypotenuse $z$.',
      headers: ['Triple $(x, y, z)$', 'Carrier of $3$', 'Carrier of $4$', 'Carrier of $5$', '$xyz / 60$'],
      rows: [
        { cells: ['$(5, 12, 13)$', '$3 \\mid 12$', '$4 \\mid 12$', '$5 \\mid 5$ (leg)', '$780 / 60 = 13$'], highlight: true },
        { cells: ['$(7, 24, 25)$', '$3 \\mid 24$', '$4 \\mid 24$', '$5 \\mid 25$ (hypotenuse)', '$4200 / 60 = 70$'] },
        { cells: ['$(20, 21, 29)$', '$3 \\mid 21$', '$4 \\mid 20$', '$5 \\mid 20$ (leg)', '$12180 / 60 = 203$'] },
        { cells: ['$(9, 12, 15)$ (scaled)', '$3 \\mid 9, 12, 15$ ($3^4 \\mid xyz$)', '$4 \\mid 12$', '$5 \\mid 15$ (hypotenuse)', '$1620 / 60 = 27$'], highlight: true },
      ],
      footer: 'Because $3 \\mid xy$ and $4 \\mid xy$, the area $\\frac{1}{2}xy$ of every integer right triangle is divisible by $6$.',
    },
    example: {
      heading: 'Audit the factor carriers of $(12, 35, 37)$ and explain why $60$ cannot be improved to $120$:',
      setupMath: '12^2 + 35^2 = 144 + 1225 = 1369 = 37^2, \\qquad 12 \\cdot 35 \\cdot 37 = 15540',
      branches: [
        {
          pillMath: '3 \\mid 12,\\quad 4 \\mid 12,\\quad 5 \\mid 35 \\implies 60 \\mid 12 \\cdot 35 \\cdot 37 = 60 \\cdot 259',
          pillTone: 'green',
          label: 'here $3$ and $4$ both reside in the even leg $12$, while $5$ resides in the odd leg $35$',
        },
        {
          pillMath: '\\gcd(3 \\cdot 4 \\cdot 5,\\; 5 \\cdot 12 \\cdot 13,\\; 12 \\cdot 35 \\cdot 37) = \\gcd(60,\\; 780,\\; 15540) = 60',
          pillTone: 'gold',
          label: 'since $15540 / 60 = 259 = 7 \\cdot 37$ is odd and coprime to $13$, no divisor larger than $60$ works universally',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '60 \\text{ is the largest universal divisor of } xyz \\text{ across all Pythagorean triples}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'If a Pythagorean triple $(x, y, z)$ satisfies $3 \\mid z$, what is the largest exponent $e$ guaranteed so that $3^e \\mid xyz$ for every such triple?',
        inputPrefix: '$e =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $3 \\mid z$ forces $3 \\mid x$ and $3 \\mid y$, so $(x/3, y/3, z/3)$ is again a Pythagorean triple and supplies a fourth factor of $3$ via Part (a), giving $3^4 \\mid xyz$ (sharp at $(9, 12, 15)$).',
        wrongFeedback: 'Once $3 \\mid x, y, z$, divide the whole triple by $3$: apply Lemma 11.8(a) a second time to $(x/3, y/3, z/3)$.',
        revealAnswer: 'Answer: $4$. From $3 \\mid z$ we get $3 \\mid x, y, z$, contributing $3^3$, and $(x/3, y/3, z/3)$ is another Pythagorean triple with $3 \\mid (x/3)(y/3)$, giving $3^4 \\mid xyz$ (attained with equality at $(9, 12, 15)$).',
      },
    },
    proof: {
      eyebrow: 'Modular Quadratic Residues (mod 3, mod 5) + Thm 11.7',
      title: 'Proof of the Universal Divisibility Dividends $3 \\mid xy$, $4 \\mid xy$, $5 \\mid xyz$',
      tone: 'green',
      steps: [
        {
          heading: '1. Prove $3 \\mid xy$ and the extra lock $3 \\mid z \\implies 3 \\mid x, y$',
          whyMove: 'Reduce $x^2 + y^2 = z^2$ modulo $3$, where squares can take only the two values $0$ and $1$.',
          lines: [
            {
              math: 'x^2, y^2, z^2 \\equiv 0 \\text{ or } 1 \\pmod{3}',
              reason: 'Checking $0^2 \\equiv 0$ and $(\\pm 1)^2 \\equiv 1 \\pmod{3}$ rules out $2$ as a quadratic residue mod $3$.',
            },
            {
              math: '3 \\nmid x \\text{ and } 3 \\nmid y \\implies z^2 = x^2 + y^2 \\equiv 1 + 1 = 2 \\pmod{3} \\; (\\bot) \\implies 3 \\mid xy',
              reason: 'At least one leg must be divisible by $3$ to prevent $z^2 \\equiv 2 \\pmod{3}$.',
            },
            {
              math: '3 \\mid z \\implies x^2 + y^2 \\equiv 0 \\pmod{3} \\implies x^2 \\equiv y^2 \\equiv 0 \\pmod{3} \\implies 3 \\mid x \\text{ and } 3 \\mid y',
              reason: 'Neither $1 + 0$ nor $1 + 1$ vanishes mod $3$, so $3 \\mid z$ forces $3$ into both legs as well.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $4 \\mid xy$ from opposite parity of Euclid’s parameters',
          whyMove: 'Divide $(x, y, z)$ by $\\gcd(x, y, z)$ to obtain a primitive triple $(x_0, y_0, z_0)$ so Theorem 11.7 writes the even leg as $2st$ with opposite-parity $(s, t)$.',
          lines: [
            {
              math: '(x_0, y_0, z_0) := \\frac{(x, y, z)}{\\gcd(x, y, z)}, \\qquad x_0 = 2st \\; (\\text{after possibly swapping } x_0, y_0)',
              reason: 'By Def 11.5 and Thm 11.7, every Pythagorean triple scales a primitive triple whose even leg is $2st$.',
            },
            {
              math: 's \\not\\equiv t \\pmod{2} \\implies 2 \\mid st \\implies 4 \\mid 2st = x_0 \\implies 4 \\mid xy',
              reason: 'One of $s, t$ is even, supplying a second factor of $2$ inside $x_0$ and hence inside $xy$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove $5 \\mid xyz$ modulo $5$ and combine via pairwise coprimality',
          whyMove: 'List all nonzero squares modulo $5$ ($\\{1, 4\\}$) and inspect every sum $x^2 + y^2$ when $5 \\nmid xy$.',
          lines: [
            {
              math: 'x^2, y^2, z^2 \\equiv 0, 1, \\text{ or } 4 \\pmod{5}',
              reason: 'Testing $0^2, (\\pm 1)^2, (\\pm 2)^2 \\pmod{5}$ shows $2$ and $3$ are quadratic non-residues mod $5$.',
            },
            {
              math: '5 \\nmid x \\text{ and } 5 \\nmid y \\implies x^2 + y^2 \\equiv 1+1=2,\\; 4+4 \\equiv 3,\\; \\text{or } 1+4 \\equiv 0 \\pmod{5}',
              reason: 'Since $z^2$ cannot be $2$ or $3 \\pmod{5}$, only $z^2 \\equiv 0 \\pmod{5}$ survives, forcing $5 \\mid z$.',
            },
            {
              math: '3 \\mid xy,\\; 4 \\mid xy,\\; 5 \\mid xyz,\\; \\gcd(3, 4) = \\gcd(4, 5) = \\gcd(3, 5) = 1 \\implies 60 \\mid xyz',
              reason: 'Pairwise coprime divisors of $xyz$ multiply to divide $xyz$, yielding $3 \\cdot 4 \\cdot 5 = 60 \\mid xyz$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem118-no4-without-117',
        label: 'Proving $4 \\mid xy$ without Theorem 11.7:',
        prompt: 'Can you prove $4 \\mid x_0$ for a primitive triple $(x_0, y_0, z_0)$ using only modular arithmetic modulo $8$, without invoking Euclid’s parametrization?',
        answer: 'Yes. By Def 11.5, $y_0$ and $z_0$ are odd, so $y_0^2 \\equiv z_0^2 \\equiv 1 \\pmod{8}$. Subtracting gives $x_0^2 = z_0^2 - y_0^2 \\equiv 0 \\pmod{8}$, which forces $16 \\mid x_0^2$ and therefore $4 \\mid x_0$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the same mod-$7$ check not force $7 \\mid xyz$ for every Pythagorean triple?',
      answer: 'Modulo $7$, the nonzero squares are $\\{1, 2, 4\\}$, and unlike mod $3$ or mod $5$, there exists a nonzero pair summing to another nonzero square: $1 + 1 = 2$ and $2 + 2 = 4$ (and indeed $(3, 4, 5)$ has $7 \\nmid 3 \\cdot 4 \\cdot 5$, with $3^2 + 4^2 \\equiv 2 + 2 = 4 \\equiv 5^2 \\pmod{7}$).',
    },
  },

  '11/thm-11.10': {
    intuition: {
      kind: 'key-tip',
      text: 'For any prime $p \\equiv 3 \\pmod{4}$, $-1$ is a quadratic non-residue modulo $p$, so $x^2 + y^2 \\equiv 0 \\pmod{p}$ cannot cancel unless $p \\mid x$ and $p \\mid y$ individually. That locks the exact exponent of $p$ in $x^2 + y^2$ to an even integer, clashing permanently with the odd exponent of $p$ in $p z^2$ whenever $z \\neq 0$.',
    },
    statementFlow: {
      label: '$p$-adic Descent Theorem (Thm 11.10):',
      subtitle: 'for a prime $p \\equiv 3 \\pmod{4}$',
      rows: [
        {
          badge: 'Lock',
          title: 'Non-Residue Splitting Modulo $p$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\equiv 3 \\pmod{4},\\; p \\mid (x^2 + y^2)', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'p \\mid x \\;\\land\\; p \\mid y', tone: 'green' },
          ],
        },
        {
          badge: 'Clash',
          title: 'Descent or Valuation Parity',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^2 + y^2 = p z^2 \\; (x, y, z \\in \\mathbb{Z})', tone: 'violet' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '(x, y, z) = (0, 0, 0) \\text{ uniquely}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Equivalently, the exact power of $p$ dividing $x^2 + y^2$ always has an even exponent for $p \\equiv 3 \\pmod{4}$, ruling out every equation whose other side carries an odd power of $p$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Solvability of $x^2 + y^2 = pz^2$ in nonzero integers across five primes $p$',
      caption: 'The threshold is whether $-1$ is a square modulo $p$: it fails precisely for primes $p \\equiv 3 \\pmod{4}$.',
      headers: ['Prime $p$', '$p \\bmod 4$', '$-1$ a square mod $p$?', 'Can $v_p(x^2+y^2)$ be odd?', 'Nonzero solutions $(x, y, z)$'],
      rows: [
        { cells: ['$p = 2$', '$2$', 'Yes ($1^2 \\equiv -1$)', 'Yes ($1^2 + 1^2 = 2$)', 'Infinitely many, e.g. $(1, 1, 1)$'] },
        { cells: ['$p = 5$', '$1$', 'Yes ($2^2 \\equiv -1$)', 'Yes ($1^2 + 2^2 = 5$)', 'Infinitely many, e.g. $(1, 2, 1)$'] },
        { cells: ['$p = 7$', '$3$', 'No (squares $\\{0,1,2,4\\}$)', 'No (always even)', 'None: $(0, 0, 0)$ uniquely'], highlight: true },
        { cells: ['$p = 11$', '$3$', 'No (squares $\\{0,1,3,4,5,9\\}$)', 'No (always even)', 'None: $(0, 0, 0)$ uniquely'], highlight: true },
        { cells: ['$p = 13$', '$1$', 'Yes ($5^2 \\equiv -1$)', 'Yes ($2^2 + 3^2 = 13$)', 'Infinitely many, e.g. $(2, 3, 1)$'] },
      ],
      footer: 'Whenever $p \\equiv 1 \\pmod{4}$ or $p = 2$, $p$ itself splits as $a^2 + b^2$, supplying an immediate primitive solution $(a, b, 1)$ to $x^2 + y^2 = pz^2$.',
    },
    example: {
      heading: 'Compare $p = 7 \\equiv 3 \\pmod{4}$ against $p = 13 \\equiv 1 \\pmod{4}$ on $x^2 + y^2 = pz^2$:',
      setupMath: '\\text{Blocked: } x^2 + y^2 = 7z^2 \\qquad \\text{vs.} \\qquad \\text{Solvable: } x^2 + y^2 = 13z^2',
      branches: [
        {
          pillMath: 'x = 7x_1,\\; y = 7y_1 \\implies 49(x_1^2 + y_1^2) = 7z^2 \\implies z = 7z_1 \\implies x_1^2 + y_1^2 = 7z_1^2',
          pillTone: 'red',
          label: 'for $p = 7$, squares mod $7$ are $\\{0, 1, 2, 4\\}$, so $7 \\mid (x^2+y^2)$ forces $7 \\mid x, y, z$, shrinking $x^2 + y^2 + z^2$ by $49$',
        },
        {
          pillMath: '3^2 + 2^2 = 13 \\cdot 1^2, \\qquad 1^2 + 18^2 = 325 = 13 \\cdot 5^2, \\qquad 17^2 + 6^2 = 325 = 13 \\cdot 5^2',
          pillTone: 'green',
          label: 'for $p = 13$, $5^2 \\equiv -1 \\pmod{13}$ breaks the modular block; $(3, 2, 1)$ works directly and Gaussian multiplication by $(a + bi)^2$ yields infinitely many primitive triples',
        },
      ],
      conclusion: {
        connector: 'separate',
        pillMath: 'p = 7:\\; (0, 0, 0) \\text{ only}, \\qquad p = 13:\\; (3, 2, 1) \\text{ and infinitely many more}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Suppose integers $a, b$ satisfy $v_7(a) = 2$ and $v_7(b) = 2$. Using the $p \\equiv 3 \\pmod{4}$ splitting property, find the exact valuation $v_7(a^2 + b^2)$:',
        inputPrefix: '$v_7(a^2 + b^2) =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: writing $a = 7^2 u$ and $b = 7^2 v$ with $7 \\nmid u, v$ gives $a^2 + b^2 = 7^4(u^2 + v^2)$. Since $7 \\equiv 3 \\pmod{4}$ and $7 \\nmid u$, we have $7 \\nmid (u^2 + v^2)$, locking $v_7(a^2 + b^2) = 4$.',
        wrongFeedback: 'Factor out $7^4$ to get $7^4(u^2 + v^2)$ with $7 \\nmid u$ and $7 \\nmid v$, then check whether $7$ can divide $u^2 + v^2$.',
        revealAnswer: 'Answer: $4$. Pulling out $7^4$ leaves $u^2 + v^2$ with $7 \\nmid u, v$. Because $7 \\equiv 3 \\pmod{4}$, $7$ cannot divide $u^2 + v^2$, so $v_7(a^2 + b^2) = 2\\min(2, 2) = 4$.',
      },
    },
    proof: {
      eyebrow: 'Fermat’s Little Theorem + Minimal-Norm Descent & $v_p$-Parity',
      title: 'Proof of $p$-adic Descent on $x^2 + y^2 = p z^2$ for $p \\equiv 3 \\pmod{4}$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove that $p \\mid (x^2 + y^2)$ forces $p \\mid x$ and $p \\mid y$ when $p \\equiv 3 \\pmod{4}$',
          whyMove: 'Assume $p \\nmid y$ so $y$ has a modular inverse mod $p$, turning $x^2 + y^2 \\equiv 0 \\pmod{p}$ into a square root of $-1$ mod $p$ that clashes with Fermat’s Little Theorem.',
          lines: [
            {
              math: 'p \\mid (x^2 + y^2),\\; p \\nmid y \\implies \\exists\\, y^{-1} \\pmod{p}:\\; (x y^{-1})^2 \\equiv -1 \\pmod{p}',
              reason: 'If $p \\nmid y$, then $p \\nmid x$ too, and multiplying $x^2 \\equiv -y^2 \\pmod{p}$ by $(y^{-1})^2$ exhibits a square root of $-1$.',
            },
            {
              math: 'p \\equiv 3 \\pmod{4} \\implies \\frac{p - 1}{2} \\text{ odd} \\implies 1 \\equiv (x y^{-1})^{p - 1} = \\bigl((x y^{-1})^2\\bigr)^{(p - 1)/2} \\equiv (-1)^{(p - 1)/2} = -1 \\pmod{p} \\; (\\bot)',
              reason: 'Because $p$ is odd, $1 \\not\\equiv -1 \\pmod{p}$; this contradiction forces $p \\mid y$ and hence $p \\mid x^2 \\implies p \\mid x$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Execute minimal-norm descent shrinking $x^2 + y^2 + z^2$ by $p^2$',
          whyMove: 'Choose a hypothetical nonzero solution minimizing the positive integer $x^2 + y^2 + z^2$ so dividing all three coordinates by $p$ immediately violates minimality.',
          lines: [
            {
              math: '(x, y, z) \\neq (0, 0, 0) \\text{ minimizes } x^2 + y^2 + z^2 > 0; \\qquad p \\mid p z^2 = x^2 + y^2 \\implies x = p x_1,\\; y = p y_1',
              reason: 'Step 1 forces both $x$ and $y$ to be multiples of $p$.',
            },
            {
              math: 'p^2(x_1^2 + y_1^2) = p z^2 \\implies p(x_1^2 + y_1^2) = z^2 \\implies p \\mid z',
              reason: 'Substituting $x = p x_1, y = p y_1$ and canceling one factor of $p$ forces $p \\mid z^2$, and primality of $p$ yields $p \\mid z$.',
            },
            {
              math: 'z = p z_1 \\implies p(x_1^2 + y_1^2) = p^2 z_1^2 \\implies x_1^2 + y_1^2 = p z_1^2',
              reason: 'Writing $z = p z_1$ and canceling the second factor of $p$ reproduces the original equation in $(x_1, y_1, z_1)$.',
            },
            {
              math: '(x_1, y_1, z_1) \\neq (0, 0, 0), \\qquad x_1^2 + y_1^2 + z_1^2 = \\frac{x^2 + y^2 + z^2}{p^2} < x^2 + y^2 + z^2 \\; (\\bot)',
              reason: 'The scaled nonzero tuple has strictly smaller positive norm, contradicting minimality and leaving $(0, 0, 0)$ alone.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Record the one-line $p$-adic valuation parity version',
          whyMove: 'Factoring out the full shared power $p^m$ with $m = \\min(v_p(x), v_p(y))$ in a single move leaves at least one coordinate coprime to $p$, exposing the even-versus-odd valuation clash directly.',
          lines: [
            {
              math: 'z \\neq 0 \\implies (x, y) \\neq (0, 0); \\qquad m := \\min\\bigl(v_p(x),\\, v_p(y)\\bigr) \\implies x = p^m x_0,\\; y = p^m y_0 \\; (p \\nmid x_0 \\text{ or } p \\nmid y_0)',
              reason: 'Pulling out the smaller power of $p$ leaves at least one of $x_0, y_0$ coprime to $p$.',
            },
            {
              math: 'p \\nmid (x_0^2 + y_0^2) \\implies v_p(x^2 + y^2) = 2m \\; (\\text{even}) \\neq 1 + 2v_p(z) = v_p(p z^2) \\; (\\text{odd}) \\; (\\bot)',
              reason: 'By Step 1, $p$ cannot divide $x_0^2 + y_0^2$, so the left side has even $p$-adic valuation while the right side has odd valuation, forcing $z = 0$ and $x = y = 0$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1110-composite',
        label: 'Generalizing from a prime $p$ to any positive integer $n$:',
        prompt: 'Suppose $n \\in \\mathbb{Z}_{>0}$ has a prime factor $p \\equiv 3 \\pmod{4}$ appearing to an odd exponent $v_p(n)$. What are all integer solutions to $x^2 + y^2 = n z^2$?',
        answer: 'Still only $(0, 0, 0)$. For any $z \\neq 0$, Step 3 shows $v_p(x^2 + y^2) = 2\\min(v_p(x), v_p(y))$ is even, whereas $v_p(n z^2) = v_p(n) + 2v_p(z)$ is odd because $v_p(n)$ is odd, producing the same valuation parity contradiction.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Theorem 11.10 fail for $x^2 + y^2 + w^2 = 3z^2$, even though $p = 3 \\equiv 3 \\pmod{4}$?',
      answer: 'With three squares on the left, $1^2 + 1^2 + 1^2 = 3 \\cdot 1^2$ is already a primitive nonzero solution. Modulo $3$, three nonzero squares can sum to $1 + 1 + 1 \\equiv 0 \\pmod{3}$, so $3 \\mid (x^2 + y^2 + w^2)$ no longer forces $3$ to divide each variable individually.',
    },
  },

  '11/def-11.12': {
    intuition: {
      kind: 'basic',
      text: 'Pell’s equation $x^2 - d y^2 = 1$ asks for integer units of norm $+1$ in $\\mathbb{Z}[\\sqrt{d}]$ when $d > 0$ is nonsquare. Because $x = \\sqrt{1 + d y^2}$ increases strictly with $y \\ge 1$, minimizing $x$, minimizing $y$, and minimizing $x + y\\sqrt{d}$ all isolate the same unique fundamental solution $(x_1, y_1)$, whereas square $d$ collapses by factoring $(x - y\\sqrt{d})(x + y\\sqrt{d}) = 1$ over $\\mathbb{Z}$ to $(\\pm 1, 0)$ alone.',
    },
    statementFlow: {
      label: 'Pell’s Equation & Fundamental Seed (Def 11.12):',
      subtitle: 'for a positive nonsquare integer $d \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: 'Eqs',
          title: 'Positive & Negative Pell Equations',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x^2 - dy^2 = 1 \\quad (\\text{Pell})', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'x^2 - dy^2 = -1 \\quad (\\text{negative Pell})', tone: 'violet' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '(\\pm 1, 0) \\text{ trivial}', tone: 'gold' },
          ],
        },
        {
          badge: 'Seed',
          title: 'Equivalent Minimality Definitions of $(x_1, y_1) \\in (\\mathbb{Z}_{>0})^2$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\min x_1', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\min y_1', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\min(x_1 + y_1\\sqrt{d})', tone: 'green' },
          ],
        },
      ],
      caption: 'For small nonsquare $d$, testing whether $dy^2 + 1$ (or $dy^2 - 1$) is a square for $y = 1, 2, 3, \\dots$ locates the fundamental seed quickly.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Fundamental seeds and square collapse across $d \\in \\{6, 7, 8, 9, 10, 11\\}$',
      caption: 'Compare square $d = 9$ against neighboring nonsquare values, and note how squaring the negative-Pell seed $(3, 1)$ at $d = 10$ gives $(19, 6)$.',
      headers: ['$d$', 'Nonsquare?', 'Minimal $-1$ seed $(u_1, v_1)$', 'Fundamental $+1$ seed $(x_1, y_1)$', 'Check $x_1^2 - d y_1^2$'],
      rows: [
        { cells: ['$6$', 'Yes', 'None ($3 \\mid 6$)', '$(5, 2)$', '$25 - 6(4) = 1$'] },
        { cells: ['$7$', 'Yes', 'None ($7 \\equiv 3 \\pmod{4}$)', '$(8, 3)$', '$64 - 7(9) = 1$'] },
        { cells: ['$8$', 'Yes', 'None ($4 \\mid 8$)', '$(3, 1)$', '$9 - 8(1) = 1$'], highlight: true },
        { cells: ['$9 = 3^2$', 'No (square)', 'None', 'None: $(\\pm 1, 0)$ only', '$(x - 3y)(x + 3y) = 1$'], highlight: true },
        { cells: ['$10$', 'Yes', '$(3, 1)$ ($9 - 10 = -1$)', '$(19, 6)$ from $(3 + \\sqrt{10})^2$', '$361 - 10(36) = 1$'], highlight: true },
        { cells: ['$11$', 'Yes', 'None ($11 \\equiv 3 \\pmod{4}$)', '$(10, 3)$', '$100 - 11(9) = 1$'] },
      ],
      footer: 'Notice that $d = 8 = 2 \\cdot 2^2$ is not a square even though it is not squarefree: Pell’s equation allows any nonsquare $d > 1$, with $(3, 1)$ solving $x^2 - 8y^2 = 1$.',
    },
    example: {
      heading: 'Locate the fundamental solution for $d = 11$ by trial search and for $d = 10$ by squaring a $-1$ seed:',
      setupMath: 'x^2 - 11y^2 = 1 \\qquad \\text{vs.} \\qquad x^2 - 10y^2 = 1',
      branches: [
        {
          pillMath: 'y = 1 \\mapsto 12,\\quad y = 2 \\mapsto 45,\\quad y = 3 \\mapsto 11(9) + 1 = 100 = 10^2',
          pillTone: 'blue',
          label: 'testing $11y^2 + 1$ for $y = 1, 2, 3$ hits a square first at $y = 3$, certifying $(x_1, y_1) = (10, 3)$ as minimal',
        },
        {
          pillMath: '3^2 - 10(1)^2 = -1 \\implies (3 + \\sqrt{10})^2 = 19 + 6\\sqrt{10} \\implies 19^2 - 10(6)^2 = 1',
          pillTone: 'green',
          label: 'checking $y = 1, \\dots, 5$ confirms $10y^2 + 1 \\in \\{11, 41, 91, 161, 251\\}$ contains no square, so $(19, 6)$ is fundamental',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: 'd = 11:\\; (10, 3), \\qquad d = 10:\\; (u_1, v_1) = (3, 1) \\mapsto (x_1, y_1) = (19, 6)',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'Find the $x$-coordinate $x_1$ of the fundamental positive solution $(x_1, y_1)$ to $x^2 - 12y^2 = 1$:',
        inputPrefix: '$x_1 =$',
        acceptedAnswers: ['7'],
        correctFeedback: 'Correct: $12(1)^2 + 1 = 13$ is not a square, and $12(2)^2 + 1 = 49 = 7^2$ gives the minimal positive solution $(x_1, y_1) = (7, 2)$.',
        wrongFeedback: 'Test $12y^2 + 1 = x^2$ sequentially for $y = 1, 2, \\dots$ until you hit a perfect square.',
        revealAnswer: 'Answer: $7$. At $y = 1$, $12(1)^2 + 1 = 13$ is non-square; at $y = 2$, $12(2)^2 + 1 = 49 = 7^2$, yielding fundamental solution $(7, 2)$.',
      },
    },
    proof: {
      eyebrow: 'Difference-of-Squares Collapse + Strict Monotonicity',
      title: 'Why Nonsquare $d$ Is Required and Why All Three Minimality Criteria Coincide',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show that square $d = m^2$ leaves only trivial solutions $(\\pm 1, 0)$',
          whyMove: 'Factor $x^2 - m^2 y^2 = (x - my)(x + my) = 1$ over $\\mathbb{Z}$ so the two integer factors can equal only both $+1$ or both $-1$.',
          lines: [
            {
              math: 'd = m^2 \\; (m \\ge 1) \\implies (x - my)(x + my) = 1 \\implies x - my = x + my = \\pm 1',
              reason: 'The only divisors of $1$ in $\\mathbb{Z}$ are $+1$ and $-1$, forcing the two factors to be equal.',
            },
            {
              math: '2my = (x + my) - (x - my) = 0 \\xrightarrow{m \\ge 1} y = 0 \\implies x = \\pm 1',
              reason: 'Hence no positive solution $(x, y) \\in (\\mathbb{Z}_{>0})^2$ exists when $d$ is a perfect square.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove equivalence of minimizing $x$, minimizing $y$, and minimizing $x + y\\sqrt{d}$',
          whyMove: 'Express $x$ and $x + y\\sqrt{d}$ as functions of $y$ on the positive branch $x = \\sqrt{1 + dy^2}$ to show all three orderings coincide.',
          lines: [
            {
              math: '(x, y),\\; (x\', y\') \\in (\\mathbb{Z}_{>0})^2 \\text{ solve } x^2 - dy^2 = 1 \\implies x = \\sqrt{1 + dy^2},\\; x\' = \\sqrt{1 + d(y\')^2}',
              reason: 'Because $x, y > 0$ and $d > 0$, solving for $x$ picks the unique positive square root.',
            },
            {
              math: 'y < y\' \\iff 1 + dy^2 < 1 + d(y\')^2 \\iff x < x\' \\iff x + y\\sqrt{d} < x\' + y\'\\sqrt{d}',
              reason: 'Both $y \\mapsto \\sqrt{1 + dy^2}$ and $y \\mapsto \\sqrt{1 + dy^2} + y\\sqrt{d}$ are strictly increasing on $\\mathbb{Z}_{>0}$, so all three criteria select the same unique pair $(x_1, y_1)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Verify that squaring any negative-Pell solution produces a $+1$ solution',
          whyMove: 'Expand $(x + y\\sqrt{d})^2$ in $\\mathbb{Z}[\\sqrt{d}]$ and apply norm multiplicativity to see how negative seeds build $+1$ solutions.',
          lines: [
            {
              math: 'x^2 - d y^2 = -1 \\implies (x + y\\sqrt{d})^2 = (x^2 + d y^2) + (2 x y)\\sqrt{d}',
              reason: 'Both coordinates $x^2 + d y^2$ and $2 x y$ are positive integers whenever $x, y \\ge 1$.',
            },
            {
              math: '(x^2 + d y^2)^2 - d (2 x y)^2 = (x^2 - d y^2)^2 = (-1)^2 = +1',
              reason: 'Therefore every negative-Pell solution $(x, y)$ squares to a positive solution $(x^2 + d y^2,\\; 2 x y)$ of $x^2 - d y^2 = 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def1112-nonsquarefree',
        label: 'Does $d$ need to be squarefree in Pell’s equation?',
        prompt: 'Suppose $d = m^2 d_0$ is nonsquare (so $d_0 > 1$ is nonsquare) with $m > 1$, such as $d = 12 = 2^2 \\cdot 3$. How do solutions of $x^2 - m^2 d_0 y^2 = 1$ relate to solutions of $X^2 - d_0 Y^2 = 1$?',
        answer: 'Setting $(X, Y) = (x, my)$ shows that solutions of $x^2 - m^2 d_0 y^2 = 1$ are precisely the solutions of $X^2 - d_0 Y^2 = 1$ whose $Y$-coordinate is divisible by $m$. For $d = 12$, the solutions of $X^2 - 3Y^2 = 1$ are $(2, 1), (7, 4), (26, 15), \\dots$; the first with $2 \\mid Y$ is $(7, 4)$, yielding $(x_1, y_1) = (7, 2)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must you verify that your candidate $(x_1, y_1)$ is actually the smallest positive solution before using it to generate all solutions of $x^2 - dy^2 = 1$?',
      answer: 'A non-minimal solution like $(17, 12) = (3 + 2\\sqrt{2})^2$ for $d = 2$ still generates infinitely many solutions via $(17 + 12\\sqrt{2})^n = (3 + 2\\sqrt{2})^{2n}$, yet it misses half of all positive solutions (every odd power $(3, 2), (99, 70), \\dots$). Checking $dy^2 + 1$ for every smaller positive $y < y_1$ guarantees none was skipped.',
    },
  },

  '11/thm-11.14': {
    intuition: {
      kind: 'key-tip',
      text: 'Positive solutions $x + y\\sqrt{d}$ of $x^2 - dy^2 = 1$ form a discrete multiplicative subgroup of $[1, \\infty)$ inside $\\mathbb{Z}[\\sqrt{d}]$ with smallest generator $\\alpha = x_1 + y_1\\sqrt{d} > 1$. Any other positive solution falls in some bracket $[\\alpha^n, \\alpha^{n+1})$, and dividing by $\\alpha^n$ via its integral inverse $(x_1 - y_1\\sqrt{d})^n$ drops a norm-$1$ unit into $[1, \\alpha)$, which minimality forces to equal $1$.',
    },
    statementFlow: {
      label: 'Complete Structure of Pell Solutions (Thm 11.14):',
      subtitle: 'for nonsquare $d > 0$ with fundamental solution $(x_1, y_1)$',
      rows: [
        {
          badge: '(a)',
          title: 'Unique Power Parametrization',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x_n + y_n\\sqrt{d} := (x_1 + y_1\\sqrt{d})^n \\; (n \\ge 0)', tone: 'blue' },
            { type: 'connector', text: 'exhausts', tone: 'accent' },
            { type: 'pill', math: '\\text{all } (\\mathbb{Z}_{>0})^2 \\text{ solutions } (n \\ge 1),\\; \\mathbb{Z}^2 \\text{ via } (\\pm x_n, \\pm y_n)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Matrix & Trace Recurrences ($n \\ge 1$, $x_0 = 1, y_0 = 0$)',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = \\begin{pmatrix} x_1 & dy_1 \\\\ y_1 & x_1 \\end{pmatrix}\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'x_{n+1} = 2x_1 x_n - x_{n-1},\\quad y_{n+1} = 2x_1 y_n - y_{n-1}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Because $\\alpha = x_1 + y_1\\sqrt{d}$ and $\\bar{\\alpha} = x_1 - y_1\\sqrt{d}$ satisfy $\\alpha + \\bar{\\alpha} = 2x_1$ and $\\alpha\\bar{\\alpha} = 1$, both $(x_n)$ and $(y_n)$ share the same linear recurrence.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Power ladder and trace recurrence $z_{n+1} = 4z_n - z_{n-1}$ on $x^2 - 3y^2 = 1$ (seed $(2, 1)$)',
      caption: 'Each hop multiplies by $\\alpha = 2 + \\sqrt{3}$ (equivalently applies $z_{n+1} = 2(2)z_n - z_{n-1}$), preserving $x_n^2 - 3y_n^2 = 1$.',
      arrowLabel: '$\\times (2 + \\sqrt{3})$',
      nodes: [
        { math: '(1, 0)', sublabel: '$n = 0$: $1^2 - 3(0)^2 = 1$', tone: 'violet' },
        { math: '(2, 1)', sublabel: '$n = 1$: $2^2 - 3(1)^2 = 1$', tone: 'blue' },
        { math: '(7, 4)', sublabel: '$n = 2$: $49 - 48 = 1$', tone: 'green' },
        { math: '(26, 15)', sublabel: '$n = 3$: $676 - 675 = 1$', tone: 'gold' },
        { math: '(97, 56)', sublabel: '$n = 4$: $9409 - 9408 = 1$', tone: 'green' },
      ],
      footer: 'Check the trace rule on $x_n$: $4(2) - 1 = 7$, $4(7) - 2 = 26$, $4(26) - 7 = 97$; and on $y_n$: $4(1) - 0 = 4$, $4(4) - 1 = 15$, $4(15) - 4 = 56$.',
    },
    example: {
      heading: 'Generate $(x_2, y_2)$ and $(x_3, y_3)$ for $x^2 - 6y^2 = 1$ from $(x_1, y_1) = (5, 2)$ via both recurrences:',
      setupMath: 'x_0 = 1,\\; y_0 = 0,\\qquad x_1 = 5,\\; y_1 = 2,\\qquad 2x_1 = 10,\\qquad M = \\begin{pmatrix} 5 & 12 \\\\ 2 & 5 \\end{pmatrix}',
      branches: [
        {
          pillMath: '\\begin{pmatrix} x_2 \\\\ y_2 \\end{pmatrix} = \\begin{pmatrix} 5 & 12 \\\\ 2 & 5 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 49 \\\\ 20 \\end{pmatrix}',
          pillTone: 'blue',
          label: 'matrix step gives $49^2 - 6(20)^2 = 2401 - 2400 = 1$; trace recurrence matches: $x_2 = 10(5) - 1 = 49$, $y_2 = 10(2) - 0 = 20$',
        },
        {
          pillMath: 'x_3 = 10(49) - 5 = 485, \\qquad y_3 = 10(20) - 2 = 198',
          pillTone: 'gold',
          label: 'matrix check: $5(49) + 12(20) = 485$ and $2(49) + 5(20) = 198$, with $485^2 - 6(198)^2 = 235225 - 235224 = 1$',
        },
      ],
      conclusion: {
        connector: 'produce',
        pillMath: '(5, 2) \\longrightarrow (49, 20) \\longrightarrow (485, 198) \\longrightarrow \\cdots',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $x^2 - 5y^2 = 1$ with $(x_0, y_0) = (1, 0)$ and fundamental solution $(x_1, y_1) = (9, 4)$, use $x_{n+1} = 2x_1 x_n - x_{n-1}$ to compute $x_2$:',
        inputPrefix: '$x_2 =$',
        acceptedAnswers: ['161'],
        correctFeedback: 'Correct: $x_2 = 2(9)(9) - 1 = 162 - 1 = 161$ (with $y_2 = 2(9)(4) - 0 = 72$, checking $161^2 - 5(72)^2 = 25921 - 25920 = 1$).',
        wrongFeedback: 'Plug $x_1 = 9$ and $x_0 = 1$ into $x_2 = 2x_1^2 - x_0$.',
        revealAnswer: 'Answer: $161$. By the trace recurrence $x_2 = 2x_1 x_1 - x_0 = 18(9) - 1 = 161$.',
      },
    },
    proof: {
      eyebrow: 'Norm Multiplicativity + Power-Bracket Minimality + Characteristic Polynomial',
      title: 'Proof of Completeness and Recurrence Structure for Pell’s Equation',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify that every power $(x_1 + y_1\\sqrt{d})^n$ yields a positive solution',
          whyMove: 'Use multiplicativity of conjugation $\\overline{x + y\\sqrt{d}} = x - y\\sqrt{d}$ on $\\mathbb{Z}[\\sqrt{d}]$ so the norm $(x_n + y_n\\sqrt{d})(x_n - y_n\\sqrt{d})$ collapses to $1^n$.',
          lines: [
            {
              math: '\\alpha := x_1 + y_1\\sqrt{d},\\; \\bar{\\alpha} := x_1 - y_1\\sqrt{d} \\implies x_n + y_n\\sqrt{d} = \\alpha^n,\\; x_n - y_n\\sqrt{d} = \\bar{\\alpha}^n',
              reason: 'Since $\\sqrt{d}$ is irrational, equating rational and $\\sqrt{d}$-parts defines unique integers $x_n, y_n$, positive for $n \\ge 1$.',
            },
            {
              math: 'x_n^2 - d y_n^2 = (x_n + y_n\\sqrt{d})(x_n - y_n\\sqrt{d}) = \\alpha^n \\bar{\\alpha}^n = (x_1^2 - d y_1^2)^n = 1^n = 1',
              reason: 'Thus $(x_n, y_n)$ solves $x^2 - d y^2 = 1$ for every $n \\ge 1$, and $\\alpha^n$ grows strictly with $n$, so distinct $n$ give distinct pairs.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Bracket any positive solution between consecutive powers of $\\alpha$',
          whyMove: 'Because $\\alpha^{-1} = \\bar{\\alpha} = x_1 - y_1\\sqrt{d}$ has integer coordinates, dividing $x + y\\sqrt{d}$ by $\\alpha^n$ stays inside $\\mathbb{Z}[\\sqrt{d}]$ with norm $1$.',
          lines: [
            {
              math: '\\alpha > 1 \\implies \\exists\\, n \\ge 1:\\; \\alpha^n \\le x + y\\sqrt{d} < \\alpha^{n+1}',
              reason: 'The strictly increasing powers $\\alpha^n \\to \\infty$ partition $[\\alpha, \\infty)$ into disjoint half-open intervals, and minimality gives $x + y\\sqrt{d} \\ge \\alpha$.',
            },
            {
              math: 'x\' + y\'\\sqrt{d} := (x + y\\sqrt{d})\\,\\bar{\\alpha}^n \\in \\mathbb{Z}[\\sqrt{d}] \\implies 1 \\le x\' + y\'\\sqrt{d} < \\alpha,\\quad (x\')^2 - d (y\')^2 = 1',
              reason: 'Multiplying by $\\bar{\\alpha}^n = \\alpha^{-n}$ shifts the bracket onto $[1, \\alpha)$ while preserving both integrality and norm $1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove $x\' + y\'\\sqrt{d} > 1$ forces $x\' > 0, y\' > 0$, contradicting minimality',
          whyMove: 'Add and subtract $x\' + y\'\\sqrt{d} > 1$ with its reciprocal $0 < x\' - y\'\\sqrt{d} < 1$ to show both integer coordinates are strictly positive.',
          lines: [
            {
              math: 'x\' + y\'\\sqrt{d} > 1 \\implies 0 < x\' - y\'\\sqrt{d} = (x\' + y\'\\sqrt{d})^{-1} < 1',
              reason: 'Norm $1$ equates the conjugate $x\' - y\'\\sqrt{d}$ with the reciprocal $(x\' + y\'\\sqrt{d})^{-1}$.',
            },
            {
              math: '2x\' = (x\' + y\'\\sqrt{d}) + (x\' - y\'\\sqrt{d}) > 1 + 0 > 0, \\qquad 2y\'\\sqrt{d} = (x\' + y\'\\sqrt{d}) - (x\' - y\'\\sqrt{d}) > 1 - 1 = 0',
              reason: 'Hence $x\', y\' \\in \\mathbb{Z}_{>0}$ would form a positive solution with $x\' + y\'\\sqrt{d} < \\alpha$, contradicting minimality of $(x_1, y_1)$.',
            },
            {
              math: 'x\' + y\'\\sqrt{d} = 1 \\implies x + y\\sqrt{d} = \\alpha^n = x_n + y_n\\sqrt{d} \\implies (x, y) = (x_n, y_n)',
              reason: 'Irrationality of $\\sqrt{d}$ matches coordinates uniquely; restoring signs gives all integer solutions $(\\pm x_n, \\pm y_n)$ for $n \\ge 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Derive the matrix step and the shared second-order trace recurrence',
          whyMove: 'Read the matrix recurrence from $\\alpha^{n+1} = \\alpha \\cdot \\alpha^n$, and read the linear recurrence from the quadratic equation satisfied by both $\\alpha$ and $\\bar{\\alpha}$.',
          lines: [
            {
              math: 'x_{n+1} + y_{n+1}\\sqrt{d} = (x_1 + y_1\\sqrt{d})(x_n + y_n\\sqrt{d}) = (x_1 x_n + d y_1 y_n) + (y_1 x_n + x_1 y_n)\\sqrt{d}',
              reason: 'Matching rational and $\\sqrt{d}$-parts yields the $2 \\times 2$ matrix step directly.',
            },
            {
              math: '\\alpha + \\bar{\\alpha} = 2x_1,\\; \\alpha\\bar{\\alpha} = 1 \\implies \\alpha^2 - 2x_1\\alpha + 1 = 0,\\; \\bar{\\alpha}^2 - 2x_1\\bar{\\alpha} + 1 = 0',
              reason: 'Multiplying by $\\alpha^{n-1}$ (and $\\bar{\\alpha}^{n-1}$) gives $\\alpha^{n+1} = 2x_1 \\alpha^n - \\alpha^{n-1}$ and the same for $\\bar{\\alpha}$.',
            },
            {
              math: 'x_n = \\frac{\\alpha^n + \\bar{\\alpha}^n}{2},\\; y_n = \\frac{\\alpha^n - \\bar{\\alpha}^n}{2\\sqrt{d}} \\implies x_{n+1} = 2x_1 x_n - x_{n-1},\\; y_{n+1} = 2x_1 y_n - y_{n-1}',
              reason: 'Any linear combination of $\\alpha^n$ and $\\bar{\\alpha}^n$ obeys the same recurrence (existence of $(x_1, y_1)$ is established constructively in Thm 11.16).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1114-det',
        label: 'Geometric invariant of the Pell matrix:',
        prompt: 'Compute $\\det\\begin{pmatrix} x_1 & dy_1 \\\\ y_1 & x_1 \\end{pmatrix}$ and $\\operatorname{tr}\\begin{pmatrix} x_1 & dy_1 \\\\ y_1 & x_1 \\end{pmatrix}$. How does the Cayley–Hamilton theorem give Part (b)’s recurrence in one line?',
        answer: 'We have $\\det M = x_1^2 - d y_1^2 = 1$ and $\\operatorname{tr} M = 2x_1$, so Cayley–Hamilton states $M^2 - 2x_1 M + I = 0$. Multiplying by $M^{n-1}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ immediately yields $\\begin{pmatrix} x_{n+1} \\\\ y_{n+1} \\end{pmatrix} = 2x_1 \\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix} - \\begin{pmatrix} x_{n-1} \\\\ y_{n-1} \\end{pmatrix}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for a generalized Pell equation $x^2 - dy^2 = N$ with $|N| > 1$, does a single minimal positive solution $(a_0, b_0)$ multiplied by $(x_1 + y_1\\sqrt{d})^n$ always generate every positive solution? Test $x^2 - 2y^2 = 7$.',
      answer: 'No. For $x^2 - 2y^2 = 7$, the fundamental unit of $x^2 - 2y^2 = 1$ is $3 + 2\\sqrt{2}$. Starting from $(3, 1)$ gives $(3 + \\sqrt{2})(3 + 2\\sqrt{2}) = 13 + 9\\sqrt{2}$, skipping $(5, 3)$ completely (note $5^2 - 2 \\cdot 3^2 = 7$). Because $(5 + 3\\sqrt{2})(3 - 2\\sqrt{2}) = 3 - \\sqrt{2}$ has opposite sign on $\\sqrt{2}$, the solutions split into two distinct orbits generated by $(3, 1)$ and $(5, 3)$.',
    },
  },

  '11/thm-11.19': {
    intuition: {
      kind: 'basic',
      text: 'Repeatedly taking integer floors and inverting remainders turns any real number $x$ into a product of $2 \\times 2$ unimodular matrices $\\begin{pmatrix} a_k & 1 \\\\ 1 & 0 \\end{pmatrix}$ of determinant $-1$. Taking determinants locks every convergent $p_k/q_k$ into lowest terms, alternates convergents around $x$ within $1/(q_k q_{k+1})$, and via Legendre’s criterion captures every reduced fraction within $1/(2b^2)$ of $x$.',
    },
    statementFlow: {
      label: 'Continued Fractions & Legendre’s Criterion (Thm 11.19):',
      subtitle: 'with $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$ ($p_{-2}=0, p_{-1}=1, q_{-2}=1, q_{-1}=0$)',
      rows: [
        {
          badge: '(a)',
          title: 'Unimodular Determinant & Coprimality',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p_k q_{k-1} - q_k p_{k-1} = (-1)^{k-1}', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '\\gcd(p_k, q_k) = 1', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Alternating Bracketing & Error Bound',
          highlight: true,
          parts: [
            { type: 'pill', math: 'C_0 < C_2 < \\dots < x < \\dots < C_3 < C_1', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\left|x - \\frac{p_k}{q_k}\\right| < \\frac{1}{q_k q_{k+1}}', tone: 'blue' },
          ],
        },
        {
          badge: '(c)',
          title: 'Legendre’s Criterion (Converse)',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(a, b) = 1,\\; b > 0,\\; \\left|x - \\frac{a}{b}\\right| < \\frac{1}{2b^2}', tone: 'gold' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '\\frac{a}{b} = \\frac{p_k}{q_k} \\text{ for some } k \\ge 0', tone: 'green' },
          ],
        },
      ],
      caption: 'Simple continued fractions terminate iff $x \\in \\mathbb{Q}$ (matching Euclid’s Algorithm) and are infinite and unique iff $x \\notin \\mathbb{Q}$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Convergent ladder for $\\sqrt{3} = [1;\\, \\overline{1, 2}]$ ($\\sqrt{3} \\approx 1.73205$)',
      caption: 'Watch the unimodular determinant alternate $\\pm 1$, the signed error flip below and above $\\sqrt{3}$, and $|C_k - \\sqrt{3}|$ stay strictly inside $1/(q_k q_{k+1})$.',
      headers: ['Index $k$', '$a_k$', 'Convergent $p_k / q_k$', '$p_k q_{k-1} - q_k p_{k-1}$', '$C_k - \\sqrt{3}$', 'Bound $1/(q_k q_{k+1})$'],
      rows: [
        { cells: ['$0$', '$1$', '$1/1 = 1.00000$', '$-1$', '$-0.73205$ (below)', '$1/(1 \\cdot 1) = 1.00000$'] },
        { cells: ['$1$', '$1$', '$2/1 = 2.00000$', '$+1$', '$+0.26795$ (above)', '$1/(1 \\cdot 3) = 0.33333$'], highlight: true },
        { cells: ['$2$', '$2$', '$5/3 \\approx 1.66667$', '$-1$', '$-0.06538$ (below)', '$1/(3 \\cdot 4) = 0.08333$'] },
        { cells: ['$3$', '$1$', '$7/4 = 1.75000$', '$+1$', '$+0.01795$ (above)', '$1/(4 \\cdot 11) = 0.02273$'], highlight: true },
        { cells: ['$4$', '$2$', '$19/11 \\approx 1.72727$', '$-1$', '$-0.00478$ (below)', '$1/(11 \\cdot 15) = 0.00606$'] },
        { cells: ['$5$', '$1$', '$26/15 \\approx 1.73333$', '$+1$', '$+0.00128$ (above)', '$1/(15 \\cdot 41) = 0.00163$'] },
      ],
      footer: 'Notice the alternating chain $1/1 < 5/3 < 19/11 < \\sqrt{3} < 26/15 < 7/4 < 2/1$, and observe that odd convergents $2/1, 7/4, 26/15$ solve $p_k^2 - 3q_k^2 = +1$.',
    },
    example: {
      heading: 'Link Euclid’s Algorithm on $67/29$ and test Legendre’s $1/(2b^2)$ threshold on $\\sqrt{5} = [2;\\, \\overline{4}]$:',
      setupMath: '\\frac{67}{29} = [2; 3, 4, 2] \\qquad \\text{and} \\qquad \\sqrt{5} \\approx 2.23607,\\; \\text{convergents } \\frac{2}{1},\\; \\frac{9}{4},\\; \\frac{38}{17},\\; \\dots',
      branches: [
        {
          pillMath: '67 = 2(29) + 9,\\; 29 = 3(9) + 2,\\; 9 = 4(2) + 1,\\; 2 = 2(1) + 0 \\implies \\frac{67}{29} = [2; 3, 4, 2]',
          pillTone: 'blue',
          label: 'the Euclidean quotients $(2, 3, 4, 2)$ are literally the partial quotients of $67/29$, and $[2; 3, 4, 1, 1]$ is its second finite form',
        },
        {
          pillMath: '\\left|\\sqrt{5} - \\frac{9}{4}\\right| \\approx 0.0139 < \\frac{1}{32} \\; (\\checkmark), \\qquad \\frac{1}{50} < \\left|\\sqrt{5} - \\frac{11}{5}\\right| \\approx 0.0361 < \\frac{1}{25} \\; (\\times)',
          pillTone: 'gold',
          label: '$9/4$ clears $1/(2 \\cdot 4^2) = 1/32$ and is convergent $C_1$; $11/5$ beats $1/5^2 = 0.04$ yet misses $1/(2 \\cdot 5^2) = 0.02$ and is skipped',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\frac{1}{2b^2} \\text{ forces convergent membership, whereas } \\frac{1}{b^2} \\text{ does not}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Evaluate the simple continued fraction $[3; 1, 2, 1] = p_3 / q_3$ in lowest terms and enter its numerator $p_3$:',
        inputPrefix: '$p_3 =$',
        acceptedAnswers: ['15'],
        correctFeedback: 'Correct: $p_0 = 3$, $p_1 = 1(3) + 1 = 4$, $p_2 = 2(4) + 3 = 11$, $p_3 = 1(11) + 4 = 15$ (with $q_3 = 4$, checking $3 + \\frac{1}{1 + 1/3} = 15/4$).',
        wrongFeedback: 'Run $p_k = a_k p_{k-1} + p_{k-2}$ from $p_{-2} = 0, p_{-1} = 1$ with $(a_0, a_1, a_2, a_3) = (3, 1, 2, 1)$, or fold from the bottom.',
        revealAnswer: 'Answer: $15$. Folding from the bottom gives $2 + 1/1 = 3$, then $1 + 1/3 = 4/3$, then $3 + 3/4 = 15/4$, so $p_3 = 15$.',
      },
    },
    proof: {
      eyebrow: 'Unimodular $2 \\times 2$ Matrices + Exact Tail Identity + Parity-Adjusted Expansion',
      title: 'Proof of Convergent Determinants, Alternating Error, and Legendre’s Criterion',
      tone: 'blue',
      steps: [
        {
          heading: '1. Encode the floor iteration in $2 \\times 2$ matrices of determinant $-1$',
          whyMove: 'Pack $(p_k, p_{k-1};\\; q_k, q_{k-1})$ into a matrix product so induction proves both the recurrences and the exact tail representation of $x$ simultaneously.',
          lines: [
            {
              math: 'x_0 := x,\\quad a_k := \\lfloor x_k \\rfloor,\\quad x_{k+1} := \\frac{1}{x_k - a_k} > 1 \\quad (x_k \\notin \\mathbb{Z})',
              reason: 'For rational $x$, $x_k$ matches Euclidean division and terminates; for irrational $x$, $x_k \\notin \\mathbb{Q}$ keeps $x_{k+1} > 1$ forever.',
            },
            {
              math: '\\begin{pmatrix} p_k & p_{k-1} \\\\ q_k & q_{k-1} \\end{pmatrix} = \\begin{pmatrix} a_0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} a_1 & 1 \\\\ 1 & 0 \\end{pmatrix}\\cdots\\begin{pmatrix} a_k & 1 \\\\ 1 & 0 \\end{pmatrix}, \\qquad x = \\frac{x_{k+1} p_k + p_{k-1}}{x_{k+1} q_k + q_{k-1}}',
              reason: 'Right-multiplying by $\\begin{pmatrix} a_{k+1} & 1 \\\\ 1 & 0 \\end{pmatrix}$ advances the index from $k$ to $k + 1$, and replacing $a_{k+1}$ by $x_{k+1}$ recovers $x$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Take determinants to prove Part (a) and alternating bracketing',
          whyMove: 'Apply multiplicativity of $2 \\times 2$ determinants to the $k + 1$ matrices of determinant $-1$ to get $p_k q_{k-1} - q_k p_{k-1} = (-1)^{k-1}$ in one line.',
          lines: [
            {
              math: 'p_k q_{k-1} - q_k p_{k-1} = (-1)^{k+1} = (-1)^{k-1} \\implies \\gcd(p_k, q_k) = 1',
              reason: 'Any common divisor of $p_k$ and $q_k$ must divide $(-1)^{k-1} = \\pm 1$, proving every convergent is already in lowest terms.',
            },
            {
              math: 'C_k - C_{k-1} = \\frac{(-1)^{k-1}}{q_k q_{k-1}}, \\qquad C_k - C_{k-2} = \\frac{(-1)^k a_k}{q_k q_{k-2}} \\implies C_0 < C_2 < \\dots < C_3 < C_1',
              reason: 'Even steps jump upward while odd steps jump downward, nesting the intervals $[C_{2k}, C_{2k+1}]$ inside one another.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Compute the exact tail difference $x - p_k/q_k$ for Part (b)',
          whyMove: 'Subtract $p_k/q_k$ from $(x_{k+1} p_k + p_{k-1})/(x_{k+1} q_k + q_{k-1})$ so the numerator reduces via the unimodular determinant to $(-1)^k$.',
          lines: [
            {
              math: 'x - \\frac{p_k}{q_k} = \\frac{x_{k+1} p_k + p_{k-1}}{x_{k+1} q_k + q_{k-1}} - \\frac{p_k}{q_k} = \\frac{p_{k-1} q_k - p_k q_{k-1}}{q_k(x_{k+1} q_k + q_{k-1})} = \\frac{(-1)^k}{q_k(x_{k+1} q_k + q_{k-1})}',
              reason: 'The sign $(-1)^k$ confirms $C_{2k} < x < C_{2k+1}$ for every $k \\ge 0$.',
            },
            {
              math: 'x_{k+1} > \\lfloor x_{k+1} \\rfloor = a_{k+1} \\implies x_{k+1} q_k + q_{k-1} > a_{k+1} q_k + q_{k-1} = q_{k+1} \\implies \\left|x - \\frac{p_k}{q_k}\\right| < \\frac{1}{q_k q_{k+1}}',
              reason: 'Replacing the tail $x_{k+1}$ by its integer floor $a_{k+1}$ yields the tight error bound of Part (b).',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Prove Legendre’s Criterion (Part (c)) by matching sign parity',
          whyMove: 'Use the two finite continued-fraction forms of $a/b$ to choose the length $k$ so $(-1)^k$ matches the sign of $x - a/b$, then solve for the tail $\\omega$ and verify $\\omega > 1$.',
          lines: [
            {
              math: '\\frac{a}{b} = [a_0; a_1, \\dots, a_k] = \\frac{p_k}{q_k} \\; (p_k = a,\\; q_k = b,\\; 0 \\le q_{k-1} \\le b), \\qquad x - \\frac{a}{b} = \\frac{(-1)^k \\theta}{b^2} \\;\\left(0 < \\theta < \\frac{1}{2}\\right)',
              reason: 'If $x = a/b$, it is the terminal convergent of its own finite expansion; otherwise toggling $[a_0; \\dots, a_k] = [a_0; \\dots, a_k - 1, 1]$ selects the parity of $k$ so $\\theta > 0$.',
            },
            {
              math: 'x = \\frac{\\omega p_k + p_{k-1}}{\\omega q_k + q_{k-1}} \\implies \\frac{(-1)^k \\theta}{b^2} = \\frac{(-1)^k}{b(\\omega b + q_{k-1})} \\implies \\omega = \\frac{1}{\\theta} - \\frac{q_{k-1}}{b}',
              reason: 'Solving the Möbius tail equation for $\\omega$ uses $p_{k-1} q_k - p_k q_{k-1} = (-1)^k$ directly.',
            },
            {
              math: '\\theta < \\frac{1}{2} \\;\\text{ and }\\; \\frac{q_{k-1}}{b} \\le 1 \\implies \\omega > 2 - 1 = 1 \\implies x = [a_0; a_1, \\dots, a_k, \\omega]',
              reason: 'Because $\\omega > 1$, continuing the floor algorithm on $\\omega$ produces valid positive partial quotients after $a_k$, proving $a/b = C_k$ is a convergent of $x$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1119-growth',
        label: 'How fast do convergent denominators grow?',
        prompt: 'Using $q_k = a_k q_{k-1} + q_{k-2}$ with $a_k \\ge 1$ for $k \\ge 1$, compare $q_k$ with the Fibonacci numbers $F_{k+1}$. Which irrational number has the slowest-growing convergent denominators?',
        answer: 'Since $q_0 = 1 = F_1$, $q_1 = a_1 \\ge 1 = F_2$, and $q_k = a_k q_{k-1} + q_{k-2} \\ge q_{k-1} + q_{k-2}$, induction gives $q_k \\ge F_{k+1}$ for all $k \\ge 0$. Equality holds at every step iff $a_k = 1$ for all $k \\ge 1$, namely for the golden ratio $\\phi = [1;\\, \\overline{1}] = (1 + \\sqrt{5})/2$ (and its equivalents), which is therefore the hardest irrational to approximate by rationals.',
      },
    ],
    thinkPrompt: {
      question: 'Think: in Step 4 of Legendre’s Criterion, why did we need $\\theta < 1/2$ rather than $\\theta < 1$?',
      answer: 'We derived $\\omega = 1/\\theta - q_{k-1}/b$ and needed $\\omega > 1$ so that $\\lfloor \\omega \\rfloor \\ge 1$ forms a valid positive partial quotient $a_{k+1}$. Since $q_{k-1}/b$ can be as close to $1$ as we like, guaranteeing $1/\\theta - q_{k-1}/b > 1$ unconditionally requires $1/\\theta > 2$, i.e. $\\theta < 1/2$.',
    },
  },

  '11/thm-11.16': {
    intuition: {
      kind: 'key-tip',
      text: 'Every positive solution $(x, y)$ of $|x^2 - d y^2| = 1$ satisfies $|x/y - \\sqrt{d}| < 1/(2y^2)$, so Legendre’s criterion forces $x/y$ to appear among the convergents $p_k/q_k$ of $\\sqrt{d}$. Running the exact integer continued-fraction recurrence returns to denominator $1$ precisely at multiples of the period $L$, giving $p_k^2 - d q_k^2 = (-1)^{k+1}$ whenever $L \\mid (k + 1)$, so the parity of $L$ settles both fundamental Pell and negative Pell in one pass.',
    },
    statementFlow: {
      label: 'Algorithmic Pell Solver via $\\sqrt{d}$ (Thm 11.16):',
      subtitle: 'for nonsquare $d > 1$, $\\sqrt{d} = [a_0;\\, \\overline{a_1, \\dots, a_{L-1}, 2a_0}]$ with minimal period $L \\ge 1$',
      rows: [
        {
          badge: 'Period',
          title: 'Periodic Expansion & Period-End Norm',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sqrt{d} = [a_0;\\, \\overline{a_1, \\dots, a_{L-1}, 2a_0}]', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'p_{L-1}^2 - d q_{L-1}^2 = (-1)^L', tone: 'violet' },
          ],
        },
        {
          badge: 'L even',
          title: 'Even Period $L$',
          highlight: true,
          parts: [
            { type: 'pill', math: '(p_{L-1}, q_{L-1}) \\text{ solves } x^2 - d y^2 = +1 \\text{ (fundamental)}', tone: 'green' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'x^2 - d y^2 = -1 \\text{ has no solution}', tone: 'red' },
          ],
        },
        {
          badge: 'L odd',
          title: 'Odd Period $L$',
          highlight: true,
          parts: [
            { type: 'pill', math: '(p_{L-1}, q_{L-1}) \\text{ solves } x^2 - d y^2 = -1 \\text{ (fundamental)}', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '(p_{2L-1}, q_{2L-1}) \\text{ solves } x^2 - d y^2 = +1', tone: 'green' },
          ],
        },
      ],
      caption: 'Stop one index before $a_L = 2a_0$: the fundamental seed is $(p_{L-1}, q_{L-1})$, not $(p_L, q_L)$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Full integer recurrence trace for $\\sqrt{13} = [3;\\, \\overline{1, 1, 1, 1, 6}]$ ($L = 5$, odd)',
      caption: 'Compute $P_{k+1} = a_k Q_k - P_k$, $Q_{k+1} = (13 - P_{k+1}^2)/Q_k$, $a_{k+1} = \\lfloor (3 + P_{k+1})/Q_{k+1} \\rfloor$ in pure integer arithmetic.',
      headers: ['$k$', '$P_k$', '$Q_k$', '$a_k$', '$p_k / q_k$', '$p_k^2 - 13 q_k^2 = (-1)^{k+1} Q_{k+1}$'],
      rows: [
        { cells: ['$0$', '$0$', '$1$', '$3$', '$3/1$', '$9 - 13 = -4 = (-1)^1 Q_1$'] },
        { cells: ['$1$', '$3$', '$4$', '$1$', '$4/1$', '$16 - 13 = +3 = (-1)^2 Q_2$'] },
        { cells: ['$2$', '$1$', '$3$', '$1$', '$7/2$', '$49 - 52 = -3 = (-1)^3 Q_3$'] },
        { cells: ['$3$', '$2$', '$3$', '$1$', '$11/3$', '$121 - 117 = +4 = (-1)^4 Q_4$'] },
        { cells: ['$4 = L - 1$', '$1$', '$4$', '$1$', '$18/5$', '$324 - 325 = -1 = (-1)^5 Q_5$'], highlight: true },
        { cells: ['$5 = L$', '$3$', '$1$', '$6 = 2a_0$', '$119/33$', 'Period closes ($Q_5 = 1$); square $(18, 5) \\mapsto (649, 180)$ for $+1$'], highlight: true },
      ],
      footer: 'Notice the palindromic middle $(1, 1, 1, 1)$ and symmetric $Q$-values $(4, 3, 3, 4, 1)$. Squaring $(18 + 5\\sqrt{13})^2 = 649 + 180\\sqrt{13}$ yields $(p_9, q_9) = (649, 180)$ for $+1$.',
    },
    example: {
      heading: 'Contrast $d = 34$ (even period $L = 4$, negative Pell fails) with $d = 29$ (odd period $L = 5$, negative Pell holds):',
      setupMath: '\\sqrt{34} = [5;\\, \\overline{1, 4, 1, 10}] \\; (L = 4) \\qquad \\text{vs.} \\qquad \\sqrt{29} = [5;\\, \\overline{2, 1, 1, 2, 10}] \\; (L = 5)',
      branches: [
        {
          pillMath: 'd = 34:\\; (P_k, Q_k) = (0,1),(5,9),(4,2),(4,9),(5,1) \\implies (p_3, q_3) = (35, 6)',
          pillTone: 'red',
          label: '$d = 34 = 2 \\cdot 17$ passes all mod-$4$ and mod-$p$ tests, yet even $L = 4$ locks $(-1)^{4m} = +1$, giving $35^2 - 34(6)^2 = +1$ and no $-1$ solution',
        },
        {
          pillMath: 'd = 29:\\; (P_k, Q_k) = (0,1),(5,4),(3,5),(2,5),(3,4),(5,1) \\implies (p_4, q_4) = (70, 13)',
          pillTone: 'green',
          label: 'odd period $L = 5$ gives $70^2 - 29(13)^2 = 4900 - 4901 = -1$, and squaring $(70 + 13\\sqrt{29})^2$ yields $(p_9, q_9) = (9801, 1820)$ for $+1$',
        },
      ],
      conclusion: {
        connector: 'resolve',
        pillMath: 'd = 34 \\text{ (even } L\\text{)}: \\text{no } -1\\text{ seed}, \\qquad d = 29 \\text{ (odd } L\\text{)}: (70, 13)\\text{ for } -1',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Given $\\sqrt{23} = [4;\\, \\overline{1, 3, 1, 8}]$ (even period $L = 4$), evaluate the fundamental $+1$ convergent $(p_3, q_3) = [4; 1, 3, 1]$ and enter $p_3$:',
        inputPrefix: '$p_3 =$',
        acceptedAnswers: ['24'],
        correctFeedback: 'Correct: $[4; 1, 3, 1] = 4 + \\frac{1}{1 + 1/(3 + 1)} = 4 + \\frac{4}{5} = \\frac{24}{5}$, giving $24^2 - 23(5)^2 = 576 - 575 = 1$.',
        wrongFeedback: 'Stop before $a_4 = 8$ and evaluate $[4; 1, 3, 1]$ via $p_0 = 4, p_1 = 5, p_2 = 19, p_3 = 24$.',
        revealAnswer: 'Answer: $24$. Convergents of $[4; 1, 3, 1]$ are $4/1, 5/1, 19/4, 24/5$, so $(p_3, q_3) = (24, 5)$ with $24^2 - 23(5)^2 = 1$.',
      },
    },
    proof: {
      eyebrow: 'Exact Integer Recurrence + Norm Identity + Legendre’s Criterion (Thm 11.19)',
      title: 'Proof of the Continued-Fraction Algorithm for Fundamental Pell Solutions',
      tone: 'green',
      steps: [
        {
          heading: '1. Maintain $\\alpha_k = (\\sqrt{d} + P_k)/Q_k$ in bounded integer arithmetic',
          whyMove: 'Rationalize the denominator of $1/(\\alpha_k - a_k)$ at every step so $\\alpha_k$ stays in the form $(\\sqrt{d} + P_k)/Q_k$ with $Q_k \\mid (d - P_k^2)$ and only finitely many states.',
          lines: [
            {
              math: '\\alpha_0 = \\frac{\\sqrt{d} + 0}{1},\\quad P_{k+1} = a_k Q_k - P_k,\\quad Q_{k+1} = \\frac{d - P_{k+1}^2}{Q_k},\\quad a_{k+1} = \\left\\lfloor \\frac{a_0 + P_{k+1}}{Q_{k+1}} \\right\\rfloor',
              reason: 'Inductively, $d - P_{k+1}^2 = (d - P_k^2) + a_k Q_k(2P_k - a_k Q_k)$ is divisible by $Q_k$, keeping $P_k, Q_k \\in \\mathbb{Z}$.',
            },
            {
              math: 'k \\ge 1:\\; \\alpha_k > 1 \\text{ and } -1 < \\bar{\\alpha}_k = \\frac{-\\sqrt{d} + P_k}{Q_k} < 0 \\implies 0 < P_k < \\sqrt{d},\\; 0 < Q_k < 2\\sqrt{d}',
              reason: 'Because only finitely many integer pairs $(P_k, Q_k)$ satisfy these bounds, the sequence $(\\alpha_k)$ repeats; by Galois’s theorem on reduced quadratic irrationals, $\\alpha_1$ is purely periodic with minimal period $L$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the convergent norm identity $p_k^2 - d q_k^2 = (-1)^{k+1} Q_{k+1}$',
          whyMove: 'Substitute $\\alpha_{k+1} = (\\sqrt{d} + P_{k+1})/Q_{k+1}$ into the tail identity of Thm 11.19 and equate rational and $\\sqrt{d}$-coefficients.',
          lines: [
            {
              math: '\\sqrt{d} = \\frac{\\alpha_{k+1} p_k + p_{k-1}}{\\alpha_{k+1} q_k + q_{k-1}} \\implies \\bigl(P_{k+1} q_k + Q_{k+1} q_{k-1}\\bigr)\\sqrt{d} + d q_k = \\bigl(P_{k+1} p_k + Q_{k+1} p_{k-1}\\bigr) + p_k\\sqrt{d}',
              reason: 'Clearing the denominator $Q_{k+1}$ separates the equation cleanly into a rational part and a $\\sqrt{d}$ part.',
            },
            {
              math: 'p_k = P_{k+1} q_k + Q_{k+1} q_{k-1}, \\qquad d q_k = P_{k+1} p_k + Q_{k+1} p_{k-1}',
              reason: 'Since $\\sqrt{d}$ is irrational, the coefficients of $1$ and $\\sqrt{d}$ must match separately.',
            },
            {
              math: 'p_k^2 - d q_k^2 = Q_{k+1}(p_k q_{k-1} - q_k p_{k-1}) = (-1)^{k-1} Q_{k+1} = (-1)^{k+1} Q_{k+1}',
              reason: 'Eliminating $P_{k+1}$ via $p_k \\cdot (\\text{eq } 1) - q_k \\cdot (\\text{eq } 2)$ and applying Thm 11.19(a) proves the norm identity.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Locate $Q_k = 1$ at exact multiples of the period $L$',
          whyMove: 'Use the reducedness inequalities $\\alpha_k > 1$ and $-1 < \\bar{\\alpha}_k < 0$ when $Q_k = 1$ to pin $P_k$ to the single integer $a_0 = \\lfloor \\sqrt{d} \\rfloor$.',
          lines: [
            {
              math: 'k \\ge 1,\\; Q_k = 1 \\implies -1 < -\\sqrt{d} + P_k < 0 \\implies \\sqrt{d} - 1 < P_k < \\sqrt{d} \\implies P_k = \\lfloor \\sqrt{d} \\rfloor = a_0',
              reason: 'There is only one integer in $(\\sqrt{d} - 1, \\sqrt{d})$, forcing $P_k = a_0$ and $a_k = \\lfloor (a_0 + a_0)/1 \\rfloor = 2a_0$.',
            },
            {
              math: 'Q_k = 1 \\iff \\alpha_k = \\sqrt{d} + a_0 \\iff \\alpha_{k+1} = \\frac{1}{\\sqrt{d} - a_0} = \\alpha_1 \\iff L \\mid k',
              reason: 'Hence $Q_{k+1} = 1$ occurs if and only if $L \\mid (k + 1)$, giving $p_k^2 - d q_k^2 = (-1)^{k+1}$ at $k = L - 1, 2L - 1, \\dots$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Apply Legendre’s Criterion (Thm 11.19(c)) to show no other solutions exist',
          whyMove: 'Bound $|x/y - \\sqrt{d}|$ strictly below $1/(2y^2)$ for every positive solution of $|x^2 - d y^2| = 1$ so every solution must be a convergent with $Q_{k+1} = 1$.',
          lines: [
            {
              math: 'x^2 - d y^2 = \\pm 1,\\; d \\ge 2,\\; x, y \\ge 1 \\implies \\frac{x}{y} + \\sqrt{d} = \\sqrt{d \\pm \\frac{1}{y^2}} + \\sqrt{d} \\ge \\sqrt{2 - 1} + \\sqrt{2} = 1 + \\sqrt{2} > 2',
              reason: 'The worst case $d = 2, y = 1$ with minus sign still exceeds $2$, keeping the denominator comfortably large.',
            },
            {
              math: '\\left|\\frac{x}{y} - \\sqrt{d}\\right| = \\frac{|x^2 - d y^2|}{y^2(x/y + \\sqrt{d})} = \\frac{1}{y^2(x/y + \\sqrt{d})} < \\frac{1}{2y^2} \\implies \\frac{x}{y} = \\frac{p_k}{q_k}',
              reason: 'Since $\\gcd(x, y) = 1$, Thm 11.19(c) forces $(x, y) = (p_k, q_k)$ with $Q_{k+1} = |p_k^2 - d q_k^2| = 1$, so $L \\mid (k + 1)$.',
            },
            {
              math: 'L \\text{ even} \\implies (-1)^{k+1} = +1 \\; (\\text{no } -1,\\; k = L - 1 \\text{ minimal}); \\qquad L \\text{ odd} \\implies k = L - 1 \\text{ gives } -1,\\; k = 2L - 1 \\text{ gives } +1',
              reason: 'Because $p_k$ and $q_k$ increase strictly with $k$, the earliest indices $L - 1$ (and $2L - 1$ when $L$ is odd) are the fundamental solutions, also proving existence for every nonsquare $d > 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1116-existence',
        label: 'Closing the existence gap left in Thm 11.14:',
        prompt: 'How does Theorem 11.16 simultaneously prove that $x^2 - dy^2 = 1$ has a positive integer solution for every nonsquare $d > 1$, without needing Dirichlet’s Pigeonhole proof?',
        answer: 'Finiteness of $(P_k, Q_k)$ forces periodicity with some minimal period $L \\ge 1$, so $Q_{2L} = 1$ always occurs at index $k = 2L - 1$. Since $2L$ is even, the norm identity guarantees $p_{2L-1}^2 - d q_{2L-1}^2 = (-1)^{2L} = +1$ with $p_{2L-1}, q_{2L-1} \\ge 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did we assume $d \\ge 2$ in Step 4, and what goes wrong if you try to apply the same Legendre-criterion proof to $x^2 - dy^2 = N$ with $|N| > \\sqrt{d}$?',
      answer: 'For $|x^2 - dy^2| = |N|$, the distance is $|x/y - \\sqrt{d}| = |N| / (y^2(x/y + \\sqrt{d})) \\approx |N| / (2\\sqrt{d}\\, y^2)$. This stays below Legendre’s $1/(2y^2)$ threshold only when $|N| < \\sqrt{d}$. When $|N| > \\sqrt{d}$, solutions of $x^2 - dy^2 = N$ can fail to be convergents of $\\sqrt{d}$ (for instance $(2, 1)$ on $x^2 - 2y^2 = 2$ and $(5, 3)$ on $x^2 - 2y^2 = 7$: neither $2/1$ nor $5/3$ is a convergent of $\\sqrt{2}$).',
    },
  },

  '11/thm-11.18': {
    intuition: {
      kind: 'basic',
      text: 'Modulo $8$, integer squares take only the three values $\\{0, 1, 4\\}$, whose three-term sums hit every residue except $7 \\pmod{8}$. Multiplying a blocked number by $4^a$ cannot escape the obstruction because $x^2 + y^2 + z^2 \\equiv 0 \\pmod{4}$ forces $x, y, z$ all even, stripping factors of $4$ one by one until $8b + 7$ reappears.',
    },
    statementFlow: {
      label: 'Three-Square Obstruction (Thm 11.18):',
      subtitle: 'necessity (elementary mod $8$ + mod $4$ descent) and Legendre’s 1798 converse',
      rows: [
        {
          badge: 'Blocked',
          title: 'Forbidden Family $4^a(8b + 7)$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n = 4^a(8b + 7) \\; (a, b \\in \\mathbb{Z}_{\\ge 0})', tone: 'red' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'n \\neq x^2 + y^2 + z^2 \\; (\\forall\\, x, y, z \\in \\mathbb{Z})', tone: 'gold' },
          ],
        },
        {
          badge: 'Legendre',
          title: 'Exact Characterization & Bridge to Four Squares',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n = x^2 + y^2 + z^2 \\iff n \\neq 4^a(8b + 7)', tone: 'green' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '4^a(8b + 7) = (2^a)^2 + 4^a(8b + 6)', tone: 'blue' },
          ],
        },
      ],
      caption: 'Always divide out the highest power of $4$ first; only the remaining quotient modulo $8$ determines whether three squares are blocked.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Stripping powers of $4$ and testing the quotient modulo $8$ across six integers',
      caption: 'Being divisible by $4$ is harmless on its own ($20$ and $56$ work); an integer fails iff stripping all factors of $4$ leaves $7 \\pmod{8}$.',
      headers: ['Integer $n$', 'Strip $4^a$', 'Quotient $q = n / 4^a$', '$q \\bmod 8$', 'Sum of three squares?'],
      rows: [
        { cells: ['$15$', '$4^0 \\cdot 15$', '$15$', '$7$', 'Blocked ($a = 0, b = 1$)'], highlight: true },
        { cells: ['$23$', '$4^0 \\cdot 23$', '$23$', '$7$', 'Blocked ($a = 0, b = 2$)'] },
        { cells: ['$92$', '$4^1 \\cdot 23$', '$23$', '$7$', 'Blocked ($a = 1, b = 2$)'], highlight: true },
        { cells: ['$124$', '$4^1 \\cdot 31$', '$31$', '$7$', 'Blocked ($a = 1, b = 3$)'] },
        { cells: ['$20$', '$4^1 \\cdot 5$', '$5$', '$5$', 'Yes: $4^2 + 2^2 + 0^2 = 20$'] },
        { cells: ['$56$', '$4^1 \\cdot 14$', '$14$', '$6$', 'Yes: $6^2 + 4^2 + 2^2 = 56$'] },
      ],
      footer: 'Look at $56 = 4 \\cdot 14$: even though $8 \\mid 56$, stripping $4^1$ leaves $q = 14 \\equiv 6 \\pmod{8}$, so three squares succeed ($36 + 16 + 4 = 56$).',
    },
    example: {
      heading: 'Contrast blocked $n = 92$ with allowed neighbors $n = 91$ and $n = 96$:',
      setupMath: '92 = 4^1 \\cdot 23 \\qquad \\text{vs.} \\qquad 91 \\equiv 3 \\pmod{8}, \\qquad 96 = 4^2 \\cdot 6',
      branches: [
        {
          pillMath: 'x^2 + y^2 + z^2 = 92 \\equiv 0 \\pmod{4} \\implies x, y, z \\text{ even} \\implies x_1^2 + y_1^2 + z_1^2 = 23 \\equiv 7 \\pmod{8} \\; (\\bot)',
          pillTone: 'red',
          label: 'one $4$-stripping descent reduces $92$ to $23 \\equiv 7 \\pmod{8}$, which is unreachable by three residues from $\\{0, 1, 4\\}$',
        },
        {
          pillMath: '91 = 9^2 + 3^2 + 1^2, \\qquad 96 = 4^2(2^2 + 1^2 + 1^2) = 8^2 + 4^2 + 4^2',
          pillTone: 'green',
          label: '$91 \\equiv 3 \\pmod{8}$ works directly, and $96 = 4^2 \\cdot 6$ reduces to $6 \\not\\equiv 7 \\pmod{8}$ with $6 = 2^2 + 1^2 + 1^2$, scaling up by $4$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '92 \\text{ requires four squares } (9^2 + 3^2 + 1^2 + 1^2), \\text{ while } 91 \\text{ and } 96 \\text{ need three}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'What is the smallest even integer $n > 100$ that cannot be written as a sum of three integer squares?',
        inputPrefix: '$n =$',
        acceptedAnswers: ['112'],
        correctFeedback: 'Correct: $112 = 4^2 \\cdot 7 = 16 \\cdot (8 \\cdot 0 + 7)$ lies between $4 \\cdot 23 = 92$ and $4 \\cdot 31 = 124$, making $112$ the smallest even blocked integer above $100$.',
        wrongFeedback: 'Check both $a = 1$ ($4(8b + 7)$) and $a = 2$ ($16(8b + 7)$): do not miss $4^2 \\cdot 7$.',
        revealAnswer: 'Answer: $112$. Checking $4^a(8b + 7)$ for $a \\ge 1$ gives $a = 1: 92, 124, \\dots$ and $a = 2: 16 \\cdot 7 = 112 < 124$, so $112$ is the smallest.',
      },
    },
    proof: {
      eyebrow: 'Residue Census Modulo 8 + Parity Descent Modulo 4',
      title: 'Proof of the $4^a(8b + 7)$ Obstruction to Sums of Three Squares',
      tone: 'blue',
      steps: [
        {
          heading: '1. Rule out the base case $a = 0$ ($n = 8b + 7$) modulo $8$',
          whyMove: 'Compute every integer square modulo $8$ to form the tiny set $\\{0, 1, 4\\}$, then exhaust all three-element sums mod $8$.',
          lines: [
            {
              math: 'x \\bmod 8 \\in \\{0, \\pm 1, \\pm 2, \\pm 3, 4\\} \\implies x^2 \\bmod 8 \\in \\{0, 1, 4\\}',
              reason: 'Checking all residue classes mod $8$ shows even squares give $0$ or $4$ and odd squares give $1 \\pmod{8}$.',
            },
            {
              math: 'x^2 + y^2 + z^2 \\bmod 8 \\in \\{0, 1, 2, 3, 4, 5, 6\\} \\not\\ni 7 \\implies 8b + 7 \\neq x^2 + y^2 + z^2',
              reason: 'To reach $7$ mod $8$ from $\\{0, 1, 4\\}$ requires at least three $1$s plus one $4$ (four summands), so three squares can never hit $7 \\pmod{8}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove that $4 \\mid (x^2 + y^2 + z^2)$ forces $x, y, z$ all even',
          whyMove: 'Drop from mod $8$ to mod $4$, where each square lies in $\\{0, 1\\}$ and the sum counts the exact number of odd variables among $(x, y, z)$.',
          lines: [
            {
              math: 'x^2, y^2, z^2 \\bmod 4 \\in \\{0, 1\\} \\implies x^2 + y^2 + z^2 \\equiv (\\#\\text{ odd among } x, y, z) \\pmod{4}',
              reason: 'Since there are only three variables, the count of odd entries lies in $\\{0, 1, 2, 3\\}$.',
            },
            {
              math: 'a \\ge 1 \\implies x^2 + y^2 + z^2 = 4^a(8b + 7) \\equiv 0 \\pmod{4} \\implies \\#\\text{ odd} = 0 \\implies 2 \\mid x,\\; 2 \\mid y,\\; 2 \\mid z',
              reason: 'Among $\\{0, 1, 2, 3\\}$, only $0$ is congruent to $0 \\pmod{4}$, forcing all three variables to be even.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Strip factors of $4$ by induction (or minimal-$a$ descent) down to $a = 0$',
          whyMove: 'Write $(x, y, z) = (2x_1, 2y_1, 2z_1)$ and divide through by $4$ to decrease the exponent $a$ by $1$ while preserving $8b + 7$.',
          lines: [
            {
              math: '(2x_1)^2 + (2y_1)^2 + (2z_1)^2 = 4^a(8b + 7) \\implies x_1^2 + y_1^2 + z_1^2 = 4^{a-1}(8b + 7)',
              reason: 'Dividing by $4$ drops $a$ to $a - 1$ while keeping $(x_1, y_1, z_1) \\in \\mathbb{Z}^3$.',
            },
            {
              math: '\\text{Repeat } a \\text{ times} \\implies x_a^2 + y_a^2 + z_a^2 = 8b + 7 \\quad (\\bot \\text{ by Step 1})',
              reason: 'Repeating $a$ times reaches the impossible base case $a = 0$; Legendre’s 1798 converse then shows $4^a(8b + 7)$ is the sole obstruction, and subtracting $(2^a)^2$ leaves $4^a(8b + 6)$ as a sum of three squares.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1118-four',
        label: 'Why the parity step fails for four squares:',
        prompt: 'Why can we not run Step 2’s $4$-stripping descent on $w^2 + x^2 + y^2 + z^2 = 4^a(8b + 7)$?',
        answer: 'With four variables, the count of odd entries lies in $\\{0, 1, 2, 3, 4\\}$, and $4 \\equiv 0 \\pmod{4}$ allows all four variables to be odd. Indeed, $4 \\cdot 7 = 28 = 5^2 + 1^2 + 1^2 + 1^2$ uses four odd squares, blocking the $4$-stripping step completely.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose $n = 2^e m$ with $m$ odd. In terms of $e$ and $m \\bmod 8$, when is $n$ of the forbidden form $4^a(8b + 7)$?',
      answer: 'Writing $e = 2a$ (even) leaves $q = m$ odd, which is forbidden iff $m \\equiv 7 \\pmod{8}$. Writing $e = 2a + 1$ (odd) leaves $q = 2m \\equiv 2 \\text{ or } 6 \\pmod{8}$, which is never $7 \\pmod{8}$. Therefore $n = 2^e m$ ($m$ odd) is blocked if and only if $e$ is even and $m \\equiv 7 \\pmod{8}$.',
    },
  },

  '11/thm-11.17': {
    intuition: {
      kind: 'key-tip',
      text: 'Euler’s Four-Square Identity (quaternion norm multiplicativity) makes sums of four squares closed under multiplication, reducing Lagrange’s theorem to odd primes $n$. For any odd prime $n$, Pigeonhole produces a positive multiple of $n$ strictly below $n^2$ of the form $a^2 + b^2 + 1^2 + 0^2$, and minimal-multiple descent drives that multiplier down to $1$: halving via same-parity pairs when it is even, and dividing out the multiplier via Euler’s identity with balanced remainders when it is odd and greater than $1$.',
    },
    statementFlow: {
      label: 'Three-Stage Architecture of Lagrange’s Theorem (Thm 11.17):',
      subtitle: 'every $n \\in \\mathbb{Z}_{\\ge 0}$ equals $a^2 + b^2 + c^2 + d^2$ for some $a, b, c, d \\in \\mathbb{Z}$',
      rows: [
        {
          badge: 'Stage 1',
          title: 'Euler’s Identity $\\implies$ Reduce to Odd Primes $n$',
          highlight: true,
          parts: [
            { type: 'pill', math: '(a_1^2 + b_1^2 + c_1^2 + d_1^2)(a_2^2 + b_2^2 + c_2^2 + d_2^2) = a^2 + b^2 + c^2 + d^2', tone: 'blue' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: '\\text{suffices to prove for every odd prime } n', tone: 'violet' },
          ],
        },
        {
          badge: 'Stage 2',
          title: 'Pigeonhole Seed Below $n^2$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\frac{n + 1}{2} + \\frac{n + 1}{2} = n + 1 > n', tone: 'gold' },
            { type: 'connector', text: '⇒', tone: 'accent' },
            { type: 'pill', math: 'a^2 + b^2 + 1^2 + 0^2 \\equiv 0 \\pmod{n},\\; < n^2', tone: 'green' },
          ],
        },
        {
          badge: 'Stage 3',
          title: 'Descent on Minimal Positive Multiple of $n$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\text{even multiple} \\implies \\text{halve via } \\frac{a \\pm b}{2},\\; \\frac{c \\pm d}{2}', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\text{odd multiple } > 1 \\implies \\text{balanced remainders + Euler shrink it}', tone: 'green' },
          ],
        },
      ],
      caption: 'Both descent branches shrink the positive multiple strictly, forcing it down to $1$ and representing $n = a^2 + b^2 + c^2 + d^2$.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Complete two-step Lagrange descent on the prime $p = 43$ (odd $m = 9 \\to$ even $m_1 = 2 \\to m_2 = 1$)',
      caption: 'Both descent mechanisms act sequentially: Euler reduction with balanced remainders on odd $m = 9$, followed by parity-pair halving on even $m_1 = 2$.',
      arrowLabel: 'descend',
      nodes: [
        { math: '5^2 + 19^2 + 1^2 + 0^2 = 9 \\cdot 43', sublabel: 'Pigeonhole seed ($m = 9 < 43$)', tone: 'blue' },
        { math: 'b = (-4, 1, 1, 0),\\; \\sum b_k^2 = 18 = 9 \\cdot 2', sublabel: 'balanced mod $9$: $m_1 = 2 < 9$', tone: 'violet' },
        { math: '0^2 + 9^2 + 1^2 + 2^2 = 2 \\cdot 43', sublabel: 'Euler tuple $/ 9 = (0, -9, -1, -2)$', tone: 'gold' },
        { math: '5^2 + 4^2 + 1^2 + 1^2 = 43', sublabel: 'even halving: $(9 \\pm 1)/2,\\; (2 \\pm 0)/2$', tone: 'green' },
      ],
      footer: 'Verify every Euler coordinate at $m = 9$: $c_1 = -20 + 19 + 1 + 0 = 0$, $c_2 = -76 - 5 - 0 + 0 = -81$, $c_3 = -4 - 5 + 0 - 0 = -9$, $c_4 = 0 - 0 - 19 + 1 = -18$; every $c_k$ is divisible by $9$.',
    },
    example: {
      heading: 'Multiply $7 = 2^2 + 1^2 + 1^2 + 1^2$ by $11 = 3^2 + 1^2 + 1^2 + 0^2$ via Euler’s identity and inspect Pigeonhole for $p = 11$:',
      setupMath: '(a_1, a_2, a_3, a_4) = (2, 1, 1, 1), \\qquad (b_1, b_2, b_3, b_4) = (3, 1, 1, 0)',
      branches: [
        {
          pillMath: 'c_1 = 8,\\quad c_2 = 2,\\quad c_3 = 0,\\quad c_4 = 3 \\implies 8^2 + 2^2 + 0^2 + 3^2 = 64 + 4 + 0 + 9 = 77',
          pillTone: 'green',
          label: '$c_1 = 6+1+1+0 = 8$, $c_2 = 3-2-0+1 = 2$, $c_3 = 3-2+0-1 = 0$, $c_4 = 3-0-1+1 = 3$ (check: $7 \\cdot 11 = 77$)',
        },
        {
          pillMath: 'p = 11:\\; \\{a^2 \\bmod 11\\} = \\{0, 1, 4, 9, 5, 3\\}, \\quad \\{-1 - b^2 \\bmod 11\\} = \\{10, 9, 6, 1, 5, 7\\}',
          pillTone: 'blue',
          label: 'both sets have $(11 + 1)/2 = 6$ residues mod $11$, forcing overlap at $1, 5, 9$: e.g. $3^2 \\equiv -1 - 1^2$ gives $3^2 + 1^2 + 1^2 + 0^2 = 1 \\cdot 11$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '7 \\cdot 11 = 8^2 + 3^2 + 2^2 + 0^2 = 77',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'Apply the even-$m$ halving step to $2 \\cdot 19 = 38 = 5^2 + 3^2 + 2^2 + 0^2$ by pairing $(5, 3)$ and $(2, 0)$ to write $19 = a^2 + b^2 + c^2 + d^2$ ($a \\ge b \\ge c \\ge d \\ge 0$). Enter the largest term $a$:',
        inputPrefix: '$a =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $((5+3)/2)^2 + ((5-3)/2)^2 + ((2+0)/2)^2 + ((2-0)/2)^2 = 4^2 + 1^2 + 1^2 + 1^2 = 16 + 1 + 1 + 1 = 19$, so $a = 4$.',
        wrongFeedback: 'Compute $(5 + 3)/2$, $(5 - 3)/2$, $(2 + 0)/2$, and $(2 - 0)/2$, then pick the largest integer.',
        revealAnswer: 'Answer: $4$. Pairing same-parity coordinates gives $(5+3)/2 = 4$, $(5-3)/2 = 1$, $(2+0)/2 = 1$, $(2-0)/2 = 1$, so $19 = 4^2 + 1^2 + 1^2 + 1^2$.',
      },
    },
    proof: {
      eyebrow: 'Euler Four-Square Identity + Pigeonhole Principle + Parity & Odd-$m$ Descent',
      title: 'Complete Proof of Lagrange’s Four-Square Theorem',
      tone: 'green',
      steps: [
        {
          heading: '1. Reduce all $n \\ge 0$ to odd primes via Euler’s Four-Square Identity',
          whyMove: 'Verify Euler’s four-square product identity (the quaternion norm law) directly so sums of four squares are closed under multiplication, reducing all $n \\ge 0$ to odd primes $p$.',
          lines: [
            {
              math: '(a_1^2 + a_2^2 + a_3^2 + a_4^2)(b_1^2 + b_2^2 + b_3^2 + b_4^2) = c_1^2 + c_2^2 + c_3^2 + c_4^2',
              reason: 'Define $c_1 = a_1 b_1 + a_2 b_2 + a_3 b_3 + a_4 b_4$, $c_2 = a_2 b_1 - a_1 b_2 - a_3 b_4 + a_4 b_3$, $c_3 = a_3 b_1 - a_1 b_3 + a_2 b_4 - a_4 b_2$, and $c_4 = a_4 b_1 - a_1 b_4 - a_2 b_3 + a_3 b_2$; expanding both sides cancels every cross term.',
            },
            {
              math: '0 = 0^2 + 0^2 + 0^2 + 0^2,\\quad 1 = 1^2 + 0^2 + 0^2 + 0^2,\\quad 2 = 1^2 + 1^2 + 0^2 + 0^2',
              reason: 'By unique factorization into primes, representing every odd prime $p$ immediately represents every integer $n \\ge 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Build an initial multiple $mp = a^2 + b^2 + 1^2 + 0^2$ with $1 \\le m < p$',
          whyMove: 'Count distinct residues of $a^2$ and $-1 - b^2$ over $0 \\le a, b \\le (p - 1)/2$ so Pigeonhole forces a collision modulo $p$ while keeping the sum strictly below $p^2$.',
          lines: [
            {
              math: '\\left|\\left\\{a^2 \\bmod p : 0 \\le a \\le \\frac{p - 1}{2}\\right\\}\\right| = \\frac{p + 1}{2}, \\qquad \\left|\\left\\{-1 - b^2 \\bmod p : 0 \\le b \\le \\frac{p - 1}{2}\\right\\}\\right| = \\frac{p + 1}{2}',
              reason: 'If $a_1^2 \\equiv a_2^2 \\pmod{p}$ with $0 \\le a_1, a_2 \\le (p - 1)/2$, then $p \\mid (a_1 - a_2)(a_1 + a_2)$ forces $a_1 = a_2$, so each residue set has $(p + 1)/2$ distinct classes.',
            },
            {
              math: '\\frac{p + 1}{2} + \\frac{p + 1}{2} = p + 1 > p \\implies \\exists\\, a, b \\in \\left\\{0, \\dots, \\frac{p - 1}{2}\\right\\}:\\; a^2 + b^2 + 1^2 + 0^2 = mp',
              reason: 'Pigeonhole forces the two sets to overlap inside the $p$ residue classes mod $p$.',
            },
            {
              math: '0 < mp = a^2 + b^2 + 1 \\le 2\\!\\left(\\frac{p - 1}{2}\\right)^2 + 1 = \\frac{p^2 - 2p + 3}{2} < p^2 \\implies 1 \\le m < p',
              reason: 'Every odd prime $p \\ge 3$ satisfies $(p^2 - 2p + 3)/2 < p^2$, guaranteeing $1 \\le m < p$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Rule out even minimal $m$ via same-parity coordinate halving',
          whyMove: 'Let $m \\ge 1$ be the least positive integer with $mp = a_1^2 + a_2^2 + a_3^2 + a_4^2$. When $m$ is even, pair coordinates of matching parity so $(a_1 \\pm a_2)/2$ and $(a_3 \\pm a_4)/2$ stay integral and halve $m$.',
          lines: [
            {
              math: '2 \\mid m \\implies a_1^2 + a_2^2 + a_3^2 + a_4^2 \\equiv 0 \\pmod{2} \\implies 0, 2, \\text{ or } 4 \\text{ of } a_1, a_2, a_3, a_4 \\text{ are odd}',
              reason: 'An even sum of four squares contains an even number of odd terms, so reordering splits the four coordinates into two same-parity pairs.',
            },
            {
              math: 'a_1 \\equiv a_2,\\; a_3 \\equiv a_4 \\pmod{2} \\implies \\left(\\frac{a_1 + a_2}{2}\\right)^2 + \\left(\\frac{a_1 - a_2}{2}\\right)^2 + \\left(\\frac{a_3 + a_4}{2}\\right)^2 + \\left(\\frac{a_3 - a_4}{2}\\right)^2 = \\frac{m}{2}p \\; (\\bot)',
              reason: 'Each fraction is an integer, contradicting minimality of $m$; therefore the minimal $m$ must be odd.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Rule out odd $m > 1$ via balanced remainders and Euler’s identity',
          whyMove: 'Choose balanced remainders $b_1, b_2, b_3, b_4$ modulo $m$ with $|b_1|, |b_2|, |b_3|, |b_4| < m/2$ (strictly enabled by $m$ odd), then plug $(a_1, a_2, a_3, a_4)$ and $(b_1, b_2, b_3, b_4)$ into Step 1 so every output $c_1, c_2, c_3, c_4$ becomes divisible by $m$.',
          lines: [
            {
              math: 'b_1 \\equiv a_1,\\; b_2 \\equiv a_2,\\; b_3 \\equiv a_3,\\; b_4 \\equiv a_4 \\pmod{m},\\; |b_1|, |b_2|, |b_3|, |b_4| < \\frac{m}{2} \\implies b_1^2 + b_2^2 + b_3^2 + b_4^2 = m m_1 \\; (0 \\le m_1 < m)',
              reason: 'Summing squares mod $m$ gives $m \\mid (b_1^2 + b_2^2 + b_3^2 + b_4^2)$, and the strict remainder bounds force $m m_1 < 4(m/2)^2 = m^2$, hence $m_1 < m$.',
            },
            {
              math: 'm_1 = 0 \\implies b_1 = b_2 = b_3 = b_4 = 0 \\implies m \\mid a_1, a_2, a_3, a_4',
              reason: 'If $m_1 = 0$, every balanced remainder vanishes, meaning $m$ divides all four coordinates $a_1, a_2, a_3, a_4$.',
            },
            {
              math: 'm^2 \\mid (a_1^2 + a_2^2 + a_3^2 + a_4^2) = mp \\implies m \\mid p \\; (\\bot \\text{ since } 1 < m < p) \\implies 1 \\le m_1 < m',
              reason: 'Because $m$ lies strictly between $1$ and the prime $p$, $m$ cannot divide $p$, forcing $1 \\le m_1 < m$.',
            },
            {
              math: 'c_1 \\equiv b_1^2 + b_2^2 + b_3^2 + b_4^2 = m m_1 \\equiv 0 \\pmod{m}, \\qquad c_2 \\equiv b_2 b_1 - b_1 b_2 - b_3 b_4 + b_4 b_3 = 0 \\pmod{m}',
              reason: 'Substituting $a_1 \\equiv b_1, \\dots, a_4 \\equiv b_4 \\pmod{m}$ into Step 1’s four formulas cancels $c_2, c_3, c_4$ identically mod $m$, so $m$ divides $c_1, c_2, c_3, c_4$.',
            },
            {
              math: '\\left(\\frac{c_1}{m}\\right)^2 + \\left(\\frac{c_2}{m}\\right)^2 + \\left(\\frac{c_3}{m}\\right)^2 + \\left(\\frac{c_4}{m}\\right)^2 = \\frac{(mp)(m m_1)}{m^2} = m_1 p \\; (1 \\le m_1 < m,\\; \\bot) \\implies m = 1',
              reason: 'Dividing Step 1’s product identity by $m^2$ contradicts minimality of $m$, forcing $m = 1$ and proving $p = a_1^2 + a_2^2 + a_3^2 + a_4^2$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1117-odd-m',
        label: 'Why Step 3 (even-$m$ halving) cannot be skipped:',
        prompt: 'What exact step in Step 4 breaks down if $m$ is even and we try to use balanced remainders $|b_1|, |b_2|, |b_3|, |b_4| \\le m/2$ directly?',
        answer: 'When $m$ is even, we can hit $b_1 = b_2 = b_3 = b_4 = m/2$ simultaneously, making $b_1^2 + b_2^2 + b_3^2 + b_4^2 = 4(m/2)^2 = m^2$ and $m_1 = m$ instead of $m_1 < m$, which stalls the descent. Step 3 clears all factors of $2$ first so Step 4 only runs on odd $m > 1$, where every balanced remainder is strictly less than $m/2$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Step 4’s proof of $m_1 > 0$ rely on knowing $m < p$ from Step 2 rather than merely $m \\ge 1$?',
      answer: 'If we only knew $mp = a_1^2 + a_2^2 + a_3^2 + a_4^2$ with $m$ allowed to be a multiple of $p$ (say $m = p$ itself with $a_1 = a_2 = a_3 = a_4 = p$), then $b_1 = b_2 = b_3 = b_4 = 0$ would give $m_1 = 0$ and the descent would collapse to $0 = 0^2 + 0^2 + 0^2 + 0^2$. Having $1 < m < p$ guarantees $m \\nmid p$, ruling out $m$ dividing all four coordinates and keeping $m_1 \\ge 1$.',
    },
  },
};
