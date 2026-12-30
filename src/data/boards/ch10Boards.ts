import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 18 non-LIVE theory items in Chapter 10.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch10.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH10_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '10/def-10.1': {
    intuition: {
      kind: 'basic',
      text: 'A polynomial over $R$ is a formal sequence of coefficients rather than merely an evaluation map. Because every coefficient ring $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ has no zero divisors, degrees add cleanly under multiplication, while polynomial long division stays inside $\\mathbb{Z}[X]$ precisely when the divisor has leading coefficient $\\pm 1$ (in particular, when it is monic).',
    },
    statementFlow: {
      label: 'Core Structure of Def 10.1:',
      subtitle: 'for $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$',
      rows: [
        {
          badge: '(1)',
          title: 'Degree & Leading Coefficient',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P(X) = \\sum_{i=0}^{n} a_i X^i \\in R[X],\\; a_n \\neq 0', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\deg P := n,\\quad \\operatorname{lc}(P) := a_n', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Zero Convention & Monic Class',
          parts: [
            { type: 'pill', math: '\\deg 0 := -\\infty', tone: 'violet' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'P \\text{ monic} \\iff \\operatorname{lc}(P) = 1', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Degree Laws',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\deg(P + Q) \\le \\max(\\deg P, \\deg Q)', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\deg(PQ) = \\deg P + \\deg Q', tone: 'green' },
          ],
        },
        {
          badge: '(4)',
          title: 'Polynomial Divisibility',
          parts: [
            { type: 'pill', math: 'A \\mid B \\;\\text{ in }\\; R[X]', tone: 'violet' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, Q \\in R[X]:\\; B = AQ', tone: 'blue' },
          ],
        },
      ],
      caption: 'The convention $\\deg 0 = -\\infty$ keeps both degree laws valid without case splits whenever $P = 0$ or $Q = 0$, using $(-\\infty) + n = -\\infty$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Formal degree, leading coefficient, monicity, and ring behavior across five polynomials',
      caption: 'Switching the ambient ring $R$ changes which leading coefficients are invertible units and separates formal polynomials from evaluation maps.',
      headers: ['Polynomial $P(X)$', 'Ambient ring $R[X]$', '$\\deg P$', '$\\operatorname{lc}(P)$', 'Monic?', 'Division & ring behavior'],
      rows: [
        { cells: ['$X^4 - 7X^2 + 4$', '$\\mathbb{Z}[X]$', '$4$', '$1$', 'Yes', 'Dividing any $A \\in \\mathbb{Z}[X]$ by $P$ stays in $\\mathbb{Z}[X]$'], highlight: true },
        { cells: ['$-X^3 + 6X - 1$', '$\\mathbb{Z}[X]$', '$3$', '$-1$', 'No ($-1 \\neq 1$)', 'Unit leading coeff $-1$; division still stays in $\\mathbb{Z}[X]$'] },
        { cells: ['$3X^2 + 5X - 2$', '$\\mathbb{Z}[X]$ vs. $\\mathbb{Q}[X]$', '$2$', '$3$', 'No', 'Non-unit in $\\mathbb{Z}$ (forces thirds); unit in $\\mathbb{Q}$'] },
        { cells: ['$X^3 - X$', '$\\mathbb{F}_3[X]$', '$3$', '$1$', 'Yes', 'Nonzero formal polynomial even though $P(a) = 0$ for all $a \\in \\mathbb{F}_3$'], highlight: true },
        { cells: ['$0$', 'Any $R[X]$', '$-\\infty$', 'None', 'No', 'Preserves $\\deg(0 \\cdot Q) = -\\infty + \\deg Q = -\\infty$'] },
      ],
      footer: 'Row 4 highlights the core distinction in $\\mathbb{F}_p[X]$: $X^3 - X$ and $0$ define the same function on $\\mathbb{F}_3$, yet have degrees $3$ and $-\\infty$.',
    },
    example: {
      heading: 'Contrast dividing $A(X) = X^3 + 4X - 1$ by monic $B_1(X) = X + 3$ vs. non-monic $B_2(X) = 3X - 2$:',
      setupMath: 'A(X) = X^3 + 4X - 1 \\in \\mathbb{Z}[X], \\qquad B_1(X) = X + 3 \\; (\\operatorname{lc} = 1), \\qquad B_2(X) = 3X - 2 \\; (\\operatorname{lc} = 3)',
      branches: [
        {
          pillMath: 'X^3 + 4X - 1 = (X + 3)(X^2 - 3X + 13) - 40 \\in \\mathbb{Z}[X]',
          pillTone: 'green',
          label: 'monic divisor $X + 3$ requires dividing only by $1$, keeping quotient $X^2 - 3X + 13$ and remainder $-40$ inside $\\mathbb{Z}[X]$',
        },
        {
          pillMath: 'X^3 + 4X - 1 = (3X - 2)\\!\\left(\\frac{1}{3}X^2 + \\frac{2}{9}X + \\frac{40}{27}\\right) + \\frac{53}{27} \\notin \\mathbb{Z}[X]',
          pillTone: 'red',
          label: 'inverting $\\operatorname{lc}(B_2) = 3$ introduces powers of $3$ in the denominator at every step, escaping $\\mathbb{Z}[X]$ into $\\mathbb{Q}[X]$',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: '\\operatorname{lc}(B) = \\pm 1 \\implies Q, R \\in \\mathbb{Z}[X], \\qquad \\operatorname{lc}(B) = 3 \\implies \\text{escapes to } \\mathbb{Q}[X]',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Compute the degree of the sum $(3X^4 - X^2 + 5) + (-3X^4 + 7X^3 - 2)$ in $\\mathbb{Z}[X]$:',
        inputPrefix: '$\\deg(P + Q) =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: the $3X^4$ and $-3X^4$ terms cancel, leaving $7X^3 - X^2 + 3$, which has degree $3 < \\max(4, 4)$.',
        wrongFeedback: 'Add like powers of $X$ first; check whether the $X^4$ terms cancel.',
        revealAnswer: 'Answer: $3$. Adding gives $7X^3 - X^2 + 3$, illustrating strict inequality in $\\deg(P + Q) \\le \\max(\\deg P, \\deg Q)$.',
      },
    },
    proof: {
      eyebrow: 'Integral-Domain Property of $R$ + Formal Coefficient Arithmetic',
      title: 'Proof of the Polynomial Degree Laws and $\\mathbb{Z}[X]$ Unit-Divisor Behavior',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify the degree-sum bound $\\deg(P + Q) \\le \\max(\\deg P, \\deg Q)$',
          whyMove: 'Compare coefficients above $\\max(\\deg P, \\deg Q)$: both polynomials have coefficient $0$ for every index $i > \\max(\\deg P, \\deg Q)$, so no term above that degree can appear in $P + Q$.',
          lines: [
            {
              math: 'P(X) = \\sum_{i \\ge 0} a_i X^i,\\qquad Q(X) = \\sum_{i \\ge 0} a\'_i X^i \\quad (a_i = 0 \\text{ for } i > \\deg P,\\; a\'_i = 0 \\text{ for } i > \\deg Q)',
              reason: 'Pad both polynomials with trailing zero coefficients above their degrees so both formal sums share the single index $i$.',
            },
            {
              math: '(P + Q)(X) = \\sum_{i \\ge 0} (a_i + a\'_i) X^i \\implies \\deg(P + Q) \\le \\max(\\deg P, \\deg Q)',
              reason: 'Every term with $i > \\max(\\deg P, \\deg Q)$ has coefficient $0 + 0 = 0$; strict inequality occurs iff $\\deg P = \\deg Q$ and $\\operatorname{lc}(P) + \\operatorname{lc}(Q) = 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove exact degree additivity $\\deg(PQ) = \\deg P + \\deg Q$ over any integral domain $R$',
          whyMove: 'Inspect the highest possible product term $\\operatorname{lc}(P)\\operatorname{lc}(Q) X^{\\deg P + \\deg Q}$: because $R$ has no zero divisors, nonzero leading coefficients force a nonzero product.',
          lines: [
            {
              math: 'P = 0 \\text{ or } Q = 0 \\implies PQ = 0 \\implies \\deg(PQ) = -\\infty = \\deg P + \\deg Q',
              reason: 'The convention $\\deg 0 = -\\infty$ with $(-\\infty) + \\deg Q = -\\infty$ handles zero factors without exception.',
            },
            {
              math: 'P, Q \\neq 0 \\implies (PQ)(X) = \\operatorname{lc}(P)\\operatorname{lc}(Q)\\, X^{\\deg P + \\deg Q} + (\\text{terms of degree} < \\deg P + \\deg Q)',
              reason: 'Every cross-term other than the product of the two leading terms has total exponent strictly below $\\deg P + \\deg Q$.',
            },
            {
              math: '\\operatorname{lc}(P) \\neq 0,\\; \\operatorname{lc}(Q) \\neq 0 \\text{ in integral domain } R \\implies \\operatorname{lc}(P)\\operatorname{lc}(Q) \\neq 0 \\implies \\deg(PQ) = \\deg P + \\deg Q',
              reason: 'Absence of zero divisors in $R$ prevents leading-term collapse and makes $R[X]$ an integral domain.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Identify why leading coefficient $\\pm 1$ governs divisibility and units in $\\mathbb{Z}[X]$',
          whyMove: 'Apply $\\deg(PQ) = \\deg P + \\deg Q$ to $PQ = 1$ to characterize units in $R[X]$, showing why non-unit scalars separate $\\mathbb{Z}[X]$ from $\\mathbb{Q}[X]$.',
          lines: [
            {
              math: 'P(X)Q(X) = 1 \\implies \\deg P + \\deg Q = \\deg 1 = 0 \\implies \\deg P = \\deg Q = 0',
              reason: 'Two nonnegative integers sum to $0$ only when both are $0$, so every unit of $R[X]$ is a constant unit of $R$.',
            },
            {
              math: 'R = \\mathbb{Z} \\implies (\\mathbb{Z}[X])^\\times = \\{\\pm 1\\}; \\qquad R = \\mathbb{Q} \\implies (\\mathbb{Q}[X])^\\times = \\mathbb{Q} \\setminus \\{0\\}',
              reason: 'In $\\mathbb{Z}[X]$, only $\\pm 1$ is invertible, so clearing leading terms of arbitrary dividends requires $\\operatorname{lc}(B) \\in \\{\\pm 1\\}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def101-domain',
        label: 'Where integral-domain freedom enters:',
        prompt: 'In Step 2, why does $\\deg(PQ) = \\deg P + \\deg Q$ break down in $(\\mathbb{Z}/6\\mathbb{Z})[X]$? Give an explicit counterexample.',
        answer: 'Take $P(X) = 2X + 1$ and $Q(X) = 3X + 1$ in $(\\mathbb{Z}/6\\mathbb{Z})[X]$. Both have degree $1$, yet $P(X)Q(X) = 6X^2 + 5X + 1 \\equiv 5X + 1 \\pmod{6}$ has degree $1 < 1 + 1$ because $2 \\cdot 3 \\equiv 0 \\pmod{6}$ annihilates the leading term.',
      },
    ],
    thinkPrompt: {
      question: 'Think: is $P(X) = -X^2 + 3X + 1$ monic? If you divide an arbitrary $A(X) \\in \\mathbb{Z}[X]$ by $P(X)$, do the quotient and remainder still stay inside $\\mathbb{Z}[X]$?',
      answer: 'By definition, monic requires $\\operatorname{lc}(P) = +1$, so $-X^2 + 3X + 1$ (with $\\operatorname{lc} = -1$) is not monic. Nevertheless, $-1$ is still a unit in $\\mathbb{Z}$, so dividing by $-1$ introduces no fractions and both $Q$ and $R$ stay inside $\\mathbb{Z}[X]$.',
    },
  },

  '10/thm-10.2': {
    intuition: {
      kind: 'basic',
      text: 'Polynomial long division works by matching and canceling the leading term of the current dividend at each step. Over a field $F$, any nonzero leading coefficient $\\operatorname{lc}(B)$ has an inverse $\\operatorname{lc}(B)^{-1} \\in F$; over $\\mathbb{Z}$, the exact same step stays inside $\\mathbb{Z}[X]$ for every dividend $A$ whenever $\\operatorname{lc}(B) = \\pm 1$ (in particular, when $B$ is monic).',
    },
    statementFlow: {
      label: 'Euclidean Division (Thm 10.2):',
      subtitle: 'existence and uniqueness of quotient $Q$ and remainder $R$',
      rows: [
        {
          badge: '(a)',
          title: 'Over Any Field $F \\in \\{\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'A, B \\in F[X],\\; B \\neq 0', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists!\\, Q, R \\in F[X]:\\; A = BQ + R,\\; \\deg R < \\deg B', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Over $\\mathbb{Z}[X]$ ($\\operatorname{lc}(B) = \\pm 1$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'A, B \\in \\mathbb{Z}[X],\\; B \\text{ monic } (\\text{or } \\operatorname{lc}(B) = \\pm 1)', tone: 'gold' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'Q, R \\in \\mathbb{Z}[X] \\;\\text{ with }\\; A = BQ + R,\\; \\deg R < \\deg B', tone: 'violet' },
          ],
        },
      ],
      caption: 'Remember that $\\deg 0 = -\\infty < \\deg B$ allows exact division ($R = 0$) to fit cleanly inside $\\deg R < \\deg B$.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Degree-drop ladder dividing $A(X) = 2X^4 - 3X^3 + X^2 + 5X - 4$ by monic $B(X) = X^2 - 2X + 3$',
      caption: 'Each subtraction cancels the current leading term inside $\\mathbb{Z}[X]$ because $\\operatorname{lc}(B) = 1$, dropping the degree strictly at every arrow.',
      arrowLabel: 'cancel lead',
      nodes: [
        {
          math: '2X^4 - 3X^3 + X^2 + 5X - 4',
          sublabel: '$\\deg = 4$; subtract $2X^2 B(X)$',
          tone: 'blue',
        },
        {
          math: 'X^3 - 5X^2 + 5X - 4',
          sublabel: '$\\deg = 3$; subtract $X \\cdot B(X)$',
          tone: 'violet',
        },
        {
          math: '-3X^2 + 2X - 4',
          sublabel: '$\\deg = 2$; subtract $(-3)B(X)$',
          tone: 'gold',
        },
        {
          math: 'R(X) = -4X + 5',
          sublabel: '$\\deg = 1 < 2$: stop',
          tone: 'green',
        },
      ],
      footer: 'Collecting the subtracted multipliers gives $Q(X) = 2X^2 + X - 3 \\in \\mathbb{Z}[X]$ and $R(X) = -4X + 5 \\in \\mathbb{Z}[X]$, verified by $(X^2 - 2X + 3)(2X^2 + X - 3) + (-4X + 5) = 2X^4 - 3X^3 + X^2 + 5X - 4$.',
    },
    example: {
      heading: 'Compare $\\operatorname{lc}(B_1) = -1$ vs. $\\operatorname{lc}(B_2) = 2$ dividing $A(X) = 3X^3 - X^2 + 4X - 2$:',
      setupMath: 'A(X) = 3X^3 - X^2 + 4X - 2, \\qquad B_1(X) = -X^2 + X + 2, \\qquad B_2(X) = 2X^2 + 1',
      branches: [
        {
          pillMath: 'A(X) = (-X^2 + X + 2)(-3X - 2) + (12X + 2) \\in \\mathbb{Z}[X]',
          pillTone: 'green',
          label: 'since $\\operatorname{lc}(B_1) = -1$ is a unit in $\\mathbb{Z}$, both $Q_1 = -3X - 2$ and $R_1 = 12X + 2$ stay in $\\mathbb{Z}[X]$',
        },
        {
          pillMath: 'A(X) = (2X^2 + 1)\\!\\left(\\frac{3}{2}X - \\frac{1}{2}\\right) + \\left(\\frac{5}{2}X - \\frac{3}{2}\\right), \\quad 4A(X) = (2X^2 + 1)(6X - 2) + (10X - 6)',
          pillTone: 'gold',
          label: 'in $\\mathbb{Q}[X]$ halves appear; pseudo-dividing $2^{3-2+1}A(X) = 4A(X)$ restores integer coefficients',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\operatorname{lc}(B) = \\pm 1 \\implies Q, R \\in \\mathbb{Z}[X], \\qquad \\operatorname{lc}(B) \\neq \\pm 1 \\implies \\text{scale } A \\text{ by } \\operatorname{lc}(B)^{\\deg A - \\deg B + 1}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Divide $A(X) = X^3 - 2X^2 + 5X + 1$ by the monic divisor $B(X) = X^2 + 1$ in $\\mathbb{Z}[X]$, and enter the constant term of the remainder $R(X)$:',
        inputPrefix: 'Constant term of $R(X) =$',
        acceptedAnswers: ['3', '+3'],
        correctFeedback: 'Correct: $X^3 - 2X^2 + 5X + 1 = (X^2 + 1)(X - 2) + (4X + 3)$, so the remainder is $R(X) = 4X + 3$ with constant term $3$.',
        wrongFeedback: 'Subtract $X(X^2 + 1)$ to get $-2X^2 + 4X + 1$, then subtract $(-2)(X^2 + 1)$ to drop the degree below $2$.',
        revealAnswer: 'Answer: $3$. Expanding $(X^2 + 1)(X - 2) = X^3 - 2X^2 + X - 2$, subtracting from $A(X)$ leaves $R(X) = 4X + 3$.',
      },
    },
    proof: {
      eyebrow: 'Strong Induction on $\\deg A$ + Degree Contradiction',
      title: 'Existence and Uniqueness of Polynomial Euclidean Division',
      tone: 'blue',
      steps: [
        {
          heading: '1. Base case $\\deg A < \\deg B$ (including $A = 0$)',
          whyMove: 'Treat all dividends already below $\\deg B$ as the base of strong induction on $\\deg A$.',
          lines: [
            {
              math: '\\deg A < \\deg B:\\qquad Q(X) = 0,\\quad R(X) = A(X)',
              reason: 'Setting $Q = 0$ and $R = A$ immediately yields $A = BQ + R$ with $\\deg R = \\deg A < \\deg B$.',
            },
            {
              math: 'A \\in F[X] \\text{ (or } \\mathbb{Z}[X]\\text{)} \\implies Q = 0,\\; R = A \\text{ lie in the same ring}',
              reason: 'No divisions occur in the base case, so both $Q$ and $R$ automatically stay in $F[X]$ for (a) and $\\mathbb{Z}[X]$ for (b).',
            },
          ],
        },
        {
          heading: '2. Inductive leading-term elimination when $\\deg A \\ge \\deg B$',
          whyMove: 'Subtract a single monomial multiple of $B$ chosen to match the leading term of $A$ so the residual polynomial $A_1$ has strictly smaller degree than $A$.',
          lines: [
            {
              math: '\\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)} \\in F \\;\\text{ in (a) (}\\operatorname{lc}(B) \\neq 0\\text{)}, \\qquad \\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)} \\in \\mathbb{Z} \\;\\text{ in (b) (}\\operatorname{lc}(B) = \\pm 1\\text{)}',
              reason: 'Invertibility of $\\operatorname{lc}(B)$ enters solely in the leading ratio, keeping the quotient coefficient inside $F$ in (a) and inside $\\mathbb{Z}$ in (b).',
              highlight: true,
            },
            {
              math: 'A_1(X) := A(X) - \\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)} X^{\\deg A - \\deg B} B(X), \\qquad \\deg A_1 < \\deg A',
              reason: 'The leading $X^{\\deg A}$ term cancels exactly, so $A_1$ stays in the same ring with strictly smaller degree than $A$.',
            },
            {
              math: 'A_1 = B Q_1 + R \\; (\\deg R < \\deg B) \\implies A(X) = B(X)\\!\\left(\\frac{\\operatorname{lc}(A)}{\\operatorname{lc}(B)} X^{\\deg A - \\deg B} + Q_1(X)\\right) + R(X)',
              reason: 'Strong induction on $\\deg A$ gives $Q_1$ and $R$ for $A_1$; adding the leading monomial to $Q_1$ establishes existence of $Q$ and $R$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove uniqueness via a degree contradiction',
          whyMove: 'Subtract two candidate representations $BQ_1 + R_1 = BQ_2 + R_2$ to pit $\\deg(B(Q_1 - Q_2)) \\ge \\deg B$ against $\\deg(R_2 - R_1) < \\deg B$.',
          lines: [
            {
              math: 'B Q_1 + R_1 = B Q_2 + R_2 \\implies B(Q_1 - Q_2) = R_2 - R_1',
              reason: 'Rearranging isolates the quotient difference as a multiple of $B$ equal to the remainder difference.',
            },
            {
              math: 'Q_1 \\neq Q_2 \\implies \\deg\\bigl(B(Q_1 - Q_2)\\bigr) = \\deg B + \\deg(Q_1 - Q_2) \\ge \\deg B',
              reason: 'By Def 10.1, degree additivity over $F$ or $\\mathbb{Z}$ gives a lower bound $\\ge \\deg B$ whenever $Q_1 - Q_2 \\neq 0$.',
            },
            {
              math: '\\deg(R_2 - R_1) \\le \\max(\\deg R_1, \\deg R_2) < \\deg B \\implies Q_1 = Q_2 \\;\\land\\; R_1 = R_2',
              reason: 'The upper bound $< \\deg B$ contradicts $\\ge \\deg B$, forcing $Q_1 - Q_2 = 0$ and consequently $R_2 - R_1 = 0$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm102-sameqr',
        label: 'Uniqueness across $\\mathbb{Z}[X] \\subset \\mathbb{Q}[X]$:',
        prompt: 'If $A, B \\in \\mathbb{Z}[X]$ with $B$ monic, could dividing $A$ by $B$ in $\\mathbb{Q}[X]$ produce a different quotient or remainder than dividing in $\\mathbb{Z}[X]$?',
        answer: 'No. Every pair $(Q, R)$ in $\\mathbb{Z}[X]$ is also a valid pair in $\\mathbb{Q}[X]$, and Step 3 proves that the quotient and remainder in $\\mathbb{Q}[X]$ are unique. Hence the $\\mathbb{Z}[X]$ output and the $\\mathbb{Q}[X]$ output are identical.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose $A, B \\in \\mathbb{Z}[X]$ with $\\operatorname{lc}(B) = 2$. Even though arbitrary division escapes $\\mathbb{Z}[X]$, can $A = BQ + R$ with $Q, R \\in \\mathbb{Z}[X]$ and $\\deg R < \\deg B$ still happen for special dividends $A$?',
      answer: 'Yes: for instance $A(X) = 2X^2 + 3X + 1$ divided by $B(X) = 2X + 1$ gives $Q(X) = X + 1 \\in \\mathbb{Z}[X]$ and $R(X) = 0 \\in \\mathbb{Z}[X]$. What fails when $\\operatorname{lc}(B) \\neq \\pm 1$ is universal closure across all dividends $A \\in \\mathbb{Z}[X]$ (as $A(X) = X^2$ witnesses).',
    },
  },

  '10/thm-10.3': {
    intuition: {
      kind: 'basic',
      text: 'Because the linear polynomial $X - r$ is monic of degree $1$, dividing $P(X)$ by $X - r$ stays inside $R[X]$ and leaves a constant remainder that evaluation at $X = r$ pins to $P(r)$. Over an integral domain, zero divisors cannot create phantom roots, so each distinct root peels off an independent linear factor and caps the root count at $\\deg P$.',
    },
    statementFlow: {
      label: 'Three Connected Consequences (Thm 10.3):',
      subtitle: 'for an integral domain $R \\in \\{\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_p\\}$ and $P \\in R[X]$',
      rows: [
        {
          badge: '(a)',
          title: 'Remainder Theorem',
          highlight: true,
          parts: [
            { type: 'pill', math: 'r \\in R', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists!\\, Q \\in R[X]:\\; P(X) = (X - r)Q(X) + P(r)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Factor Theorem',
          parts: [
            { type: 'pill', math: 'P(r) = 0', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '(X - r) \\mid P(X) \\;\\text{ in }\\; R[X]', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Multi-Root Factoring & Root Bound',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P(r_1) = \\dots = P(r_k) = 0 \\; (r_i \\text{ distinct})', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\prod_{i=1}^{k} (X - r_i) \\mid P(X)', tone: 'violet' },
            { type: 'connector', text: '⇒' },
            { type: 'pill', math: 'k \\le \\deg P \\; (P \\neq 0)', tone: 'green' },
          ],
        },
      ],
      caption: 'If $P(r_1) = \\dots = P(r_k)$ for distinct $r_i \\in R$, apply part (c) to $P(X) - P(r_1)$ to write $P(X) - P(r_1) = \\prod_{i=1}^k(X - r_i)\\, Q(X)$ in $R[X]$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Integral domains vs. rings with zero divisors: root counts and linear-factor peeling',
      caption: 'Over an integral domain $R$, distinct roots always factor out cleanly and never exceed $\\deg P$; over $\\mathbb{Z}/m\\mathbb{Z}$ with composite $m$, zero divisors shatter both claims.',
      headers: ['Polynomial $P(X)$', 'Ring $R$', '$\\deg P$', 'Distinct roots in $R$', 'Root bound $\\le \\deg P$?'],
      rows: [
        { cells: ['$X^3 - 6X^2 + 11X - 6$', '$\\mathbb{Z}$', '$3$', '$1, 2, 3$ ($3$ roots)', 'Yes: $(X - 1)(X - 2)(X - 3)$'], highlight: true },
        { cells: ['$X^2 - 1$', '$\\mathbb{F}_5$', '$2$', '$1, 4$ ($2$ roots)', 'Yes: $\\mathbb{F}_5$ is a domain'] },
        { cells: ['$X^2 - 1$', '$\\mathbb{Z}/15\\mathbb{Z}$', '$2$', '$1, 4, 11, 14$ ($4$ roots)', 'Fails: $(4 - 1)(4 + 1) = 15 \\equiv 0$'], highlight: true },
        { cells: ['$X(X - 1)$', '$\\mathbb{Z}/12\\mathbb{Z}$', '$2$', '$0, 1, 4, 9$ ($4$ roots)', 'Fails: $4 \\cdot 3 \\equiv 0$ and $9 \\cdot 8 \\equiv 0$'] },
        { cells: ['$P(X) - 7$ (monic cubic)', '$\\mathbb{Z}$', '$3$', '$-1, 2, 4$ ($3$ roots)', 'Pins $P(X) = (X + 1)(X - 2)(X - 4) + 7$'] },
      ],
      footer: 'Look at Row 3: over $\\mathbb{Z}/15\\mathbb{Z}$, $4$ is a root of $X^2 - 1 = (X - 1)(X + 1)$ even though neither $4 - 1 = 3$ nor $4 + 1 = 5$ is $0 \\pmod{15}$.',
    },
    example: {
      heading: 'Apply Remainder Theorem and Multi-Root Factoring to two independent integer polynomials:',
      setupMath: '\\text{(1) } A(X) = 2X^4 + X^3 - 5X + 3 \\bmod (X + 2), \\qquad \\text{(2) monic cubic } P \\in \\mathbb{Z}[X] \\text{ with } P(-1) = P(2) = P(4) = 7',
      branches: [
        {
          pillMath: 'r = -2 \\implies R = A(-2) = 2(16) + (-8) - 5(-2) + 3 = 32 - 8 + 10 + 3 = 37',
          pillTone: 'blue',
          label: 'dividing $A(X)$ by $X + 2 = X - (-2)$ leaves constant remainder $A(-2) = 37$ without running long division',
        },
        {
          pillMath: 'P(X) - 7 = (X + 1)(X - 2)(X - 4) \\implies P(3) = 7 + (4)(1)(-1) = 3',
          pillTone: 'gold',
          label: 'three distinct roots of the monic cubic $P(X) - 7$ force $Q(X) = 1$, evaluating $P(3)$ in one multiplication',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'A(X) \\equiv 37 \\pmod{X + 2}, \\qquad P(3) = 3',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'A monic cubic polynomial $P(X) \\in \\mathbb{Z}[X]$ satisfies $P(1) = P(3) = P(5) = 10$. Use Multi-Root Factoring to compute $P(4)$:',
        inputPrefix: '$P(4) =$',
        acceptedAnswers: ['7'],
        correctFeedback: 'Correct: $P(X) - 10 = (X - 1)(X - 3)(X - 5)$, so $P(4) = 10 + (4 - 1)(4 - 3)(4 - 5) = 10 + 3(1)(-1) = 7$.',
        wrongFeedback: 'Apply Theorem 10.3(c) to $P(X) - 10$: because $P$ is a monic cubic vanishing at $1, 3, 5$, write $P(X) - 10 = (X - 1)(X - 3)(X - 5)$ and plug in $X = 4$.',
        revealAnswer: 'Answer: $7$. Writing $P(X) = (X - 1)(X - 3)(X - 5) + 10$ gives $P(4) = 3 \\cdot 1 \\cdot (-1) + 10 = 7$.',
      },
    },
    proof: {
      eyebrow: 'Monic Division (Thm 10.2) + Induction on Root Count $k$',
      title: 'Proof of the Remainder Theorem, Factor Theorem, and Root Bound',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove the Remainder Theorem (a) and Factor Theorem (b)',
          whyMove: 'Because $X - r$ is monic of degree $1$, Theorem 10.2 applies uniformly across all five rings $R$ (including $R = \\mathbb{Z}$) and forces the remainder to be a constant $P_0 \\in R$.',
          lines: [
            {
              math: 'P(X) = (X - r)Q(X) + P_0 \\quad (Q \\in R[X],\\; \\deg P_0 < \\deg(X - r) = 1 \\implies P_0 \\in R)',
              reason: 'Monic Euclidean division (Thm 10.2) produces a unique quotient $Q \\in R[X]$ and constant remainder $P_0 \\in R$.',
            },
            {
              math: 'P(r) = (r - r)Q(r) + P_0 = P_0 \\implies P(X) = (X - r)Q(X) + P(r)',
              reason: 'Evaluating at $X = r$ eliminates $(X - r)Q(X)$ and identifies the remainder $P_0$ as $P(r)$, proving (a).',
              highlight: true,
            },
            {
              math: 'P(r) = 0 \\iff P(X) = (X - r)Q(X) \\iff (X - r) \\mid P(X) \\;\\text{ in }\\; R[X]',
              reason: 'The remainder vanishes iff $X - r$ divides $P(X)$ cleanly in $R[X]$, proving (b).',
            },
          ],
        },
        {
          heading: '2. Peel off $k$ pairwise distinct roots inductively using zero-divisor freedom',
          whyMove: 'Assume the first $k - 1$ factors have been peeled off as $P(X) = \\prod_{i=1}^{k-1}(X - r_i)\\, Q_{k-1}(X)$; evaluate at $X = r_k$ and invoke the integral-domain property of $R$.',
          lines: [
            {
              math: 'k = 1:\\; P(r_1) = 0 \\xRightarrow{\\text{Part (b)}} (X - r_1) \\mid P(X)',
              reason: 'The base case $k = 1$ is literally the Factor Theorem.',
            },
            {
              math: 'P(X) = \\prod_{i=1}^{k-1}(X - r_i)\\, Q_{k-1}(X) \\implies 0 = P(r_k) = \\Bigl(\\prod_{i=1}^{k-1}(r_k - r_i)\\Bigr) Q_{k-1}(r_k)',
              reason: 'By induction, the first $k - 1$ distinct roots already divide $P(X)$ in $R[X]$; evaluate the factorization at the $k$-th root $r_k$.',
            },
            {
              math: 'r_k \\neq r_i \\; (i < k) \\implies \\prod_{i=1}^{k-1}(r_k - r_i) \\neq 0 \\xRightarrow{\\text{domain } R} Q_{k-1}(r_k) = 0',
              reason: 'Because $R$ is an integral domain, a product of nonzero differences cannot vanish, forcing the cofactor $Q_{k-1}$ to vanish at $r_k$.',
              highlight: true,
            },
            {
              math: 'Q_{k-1}(X) = (X - r_k)Q_k(X) \\implies P(X) = \\prod_{i=1}^{k}(X - r_i)\\, Q_k(X)',
              reason: 'Applying part (b) to $Q_{k-1}$ completes the induction step inside $R[X]$.',
            },
          ],
        },
        {
          heading: '3. Deduce the degree bound $k \\le \\deg P$ for nonzero $P$',
          lines: [
            {
              math: 'P \\neq 0 \\implies Q_k \\neq 0 \\implies \\deg Q_k \\ge 0',
              reason: 'If $Q_k$ were zero, the factorization would force $P = 0$.',
            },
            {
              math: '\\deg P = \\deg\\!\\Bigl(\\prod_{i=1}^{k}(X - r_i)\\Bigr) + \\deg Q_k = k + \\deg Q_k \\ge k',
              reason: 'By degree additivity (Def 10.1), a nonzero polynomial $P \\in R[X]$ cannot possess more than $\\deg P$ distinct roots in $R$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm103-repeated',
        label: 'Why distinctness matters in Step 2:',
        prompt: 'What breaks in Step 2 if $r_1 = r_2$ is a single root of $P(X) = X - 1$ listed twice?',
        answer: 'The difference $r_2 - r_1 = 0$ vanishes, so $\\prod_{i < 2}(r_2 - r_1) = 0$ no longer forces $Q_1(r_2) = 0$. Indeed $P(X) = X - 1$ has $P(1) = 0$ yet $(X - 1)^2 \\nmid (X - 1)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose a polynomial $P(X) \\in \\mathbb{Z}[X]$ of degree at most $4$ agrees with $Q(X) = X^2 + 3$ at five distinct integers $r_1, \\dots, r_5$. What must $P(X)$ be?',
      answer: 'The difference $P(X) - Q(X)$ has degree at most $4$ yet vanishes at five distinct integers in the integral domain $\\mathbb{Z}$. By Theorem 10.3(c), $P(X) - Q(X)$ cannot be nonzero, so $P(X) = X^2 + 3$ identically.',
    },
  },

  '10/lem-10.20': {
    intuition: {
      kind: 'key-tip',
      text: 'Dividing $X^a - 1$ by $X^b - 1$ reproduces the integer Euclidean Algorithm inside $\\mathbb{Z}[X]$ with zero fractions: each division step reduces the exponent $a$ to $a \\bmod b$, leaving exact remainder $X^{a \\bmod b} - 1$ via a geometric quotient. Unwinding the steps gives an integer Bézout identity $U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1$ that collapses shared power congruences directly onto $\\gcd(a, b)$.',
    },
    statementFlow: {
      label: 'Polynomial Exponent GCD Trick (Lem 10.20):',
      subtitle: 'for integers $a, b \\ge 1$',
      rows: [
        {
          badge: '(a)',
          title: 'Integer Bézout & Polynomial GCD',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a, b \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, U, V \\in \\mathbb{Z}[X]:\\; U(X)(X^a - 1) + V(X)(X^b - 1) = X^{\\gcd(a,b)} - 1', tone: 'green' },
          ],
        },
        {
          badge: '(b1)',
          title: 'Shared Root-of-Unity Collapse',
          parts: [
            { type: 'pill', math: '\\alpha^a = 1 \\;\\land\\; \\alpha^b = 1', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\alpha^{\\gcd(a,b)} = 1', tone: 'gold' },
          ],
        },
        {
          badge: '(b2)',
          title: 'Shifted-Power Common Divisors',
          parts: [
            { type: 'pill', math: 'P \\mid (X^a - X^b) \\;\\land\\; P \\mid (X^c - X^b) \\; (a, c > b \\ge 0)', tone: 'violet' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'P \\mid X^b\\bigl(X^{\\gcd(a-b,\\, c-b)} - 1\\bigr)', tone: 'green' },
          ],
        },
      ],
      caption: 'Unlike general polynomial Bézout (Thm 10.23), here the Bézout identity holds with right-hand side $X^{\\gcd(a,b)} - 1$ directly inside $\\mathbb{Z}[X]$ because every intermediate divisor in the Euclidean chain is monic.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Parallel Euclidean reduction on $(X^{14} - 1,\\; X^{10} - 1)$ mirroring $(14, 10) \\to 2$',
      caption: 'At each division step $a = qb + r$, the polynomial remainder is $X^r - 1$ with an integer geometric quotient.',
      arrowLabel: 'poly mod',
      nodes: [
        {
          math: '(X^{14} - 1,\\; X^{10} - 1)',
          sublabel: '$14 = 1 \\cdot 10 + 4$',
          tone: 'blue',
        },
        {
          math: '(X^{10} - 1,\\; X^4 - 1)',
          sublabel: '$10 = 2 \\cdot 4 + 2$',
          tone: 'violet',
        },
        {
          math: '(X^4 - 1,\\; X^2 - 1)',
          sublabel: '$4 = 2 \\cdot 2 + 0$',
          tone: 'gold',
        },
        {
          math: '\\gcd = X^2 - 1',
          sublabel: '$\\gcd(14, 10) = 2$',
          tone: 'green',
        },
      ],
      footer: 'Unwinding Step 1 ($X^4 - 1 = (X^{14} - 1) - X^4(X^{10} - 1)$) and Step 2 ($X^2 - 1 = (X^{10} - 1) - X^2(X^4 + 1)(X^4 - 1)$) produces explicit $U, V \\in \\mathbb{Z}[X]$ with zero denominators.',
    },
    example: {
      heading: 'Build an explicit $\\mathbb{Z}[X]$ Bézout identity for $(X^{11} - 1, X^4 - 1)$ and reduce shifted powers:',
      setupMath: '\\text{(1) } (a, b) = (11, 4),\\; \\gcd(11, 4) = 1; \\qquad \\text{(2) common divisors of } X^{15} - X^3 \\text{ and } X^{11} - X^3',
      branches: [
        {
          pillMath: '(-X)(X^{11} - 1) + (X^8 + X^4 + 1)(X^4 - 1) = (-X^{12} + X) + (X^{12} - 1) = X - 1',
          pillTone: 'blue',
          label: 'since $3(4) - 1(11) = 1$, writing $(X^{12} - 1) - X(X^{11} - 1) = X - 1$ immediately supplies $U = -X$ and $V = X^8 + X^4 + 1$ in $\\mathbb{Z}[X]$',
        },
        {
          pillMath: 'X^{15} - X^3 = X^3(X^{12} - 1),\\quad X^{11} - X^3 = X^3(X^8 - 1) \\implies \\gcd = X^3(X^{\\gcd(12, 8)} - 1) = X^3(X^4 - 1)',
          pillTone: 'gold',
          label: 'factoring out $X^3$ reduces the shifted pair to $(12, 8)$ with $\\gcd(12, 8) = 4$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '\\gcd(X^{11} - 1, X^4 - 1) = X - 1, \\qquad \\gcd(X^{15} - X^3, X^{11} - X^3) = X^3(X^4 - 1)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the degree of $\\gcd_{\\mathbb{Q}[X]}(X^{24} - X^6,\\; X^{18} - X^6)$ using Lemma 10.20(b):',
        inputPrefix: '$\\deg(\\gcd) =$',
        acceptedAnswers: ['12'],
        correctFeedback: 'Correct: factoring out $X^6$ gives $X^6(X^{18} - 1)$ and $X^6(X^{12} - 1)$, whose GCD is $X^6(X^{\\gcd(18, 12)} - 1) = X^6(X^6 - 1)$ of degree $6 + 6 = 12$.',
        wrongFeedback: 'Factor out $X^6$ from both polynomials first, then take $\\gcd(24 - 6, 18 - 6)$ and add $6$ for the $X^6$ factor.',
        revealAnswer: 'Answer: $12$. Since $X^{24} - X^6 = X^6(X^{18} - 1)$ and $X^{18} - X^6 = X^6(X^{12} - 1)$, their GCD is $X^6(X^6 - 1)$, which has degree $12$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Polynomial Division + Integer Euclidean Induction',
      title: 'Proof of the Polynomial Exponent GCD Identity and Shifted-Power Law',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show one division step on $(X^a - 1, X^b - 1)$ leaves remainder $X^r - 1$ in $\\mathbb{Z}[X]$',
          whyMove: 'Write $a = qb + r$ ($q \\ge 0$, $0 \\le r < b$) by the Division Algorithm and split $X^a - 1 = X^r(X^{qb} - 1) + (X^r - 1)$ so geometric factoring pulls out $(X^b - 1)$ with an integer quotient.',
          lines: [
            {
              math: 'a = qb + r \\; (q \\ge 0,\\; 0 \\le r < b) \\implies X^a - 1 = X^r(X^{qb} - 1) + (X^r - 1)',
              reason: 'Adding and subtracting $X^r$ isolates the multiple-exponent block $X^{qb} - 1$ from the residual $X^r - 1$.',
            },
            {
              math: 'X^a - 1 = X^r\\Bigl(\\sum_{j=0}^{q-1} X^{jb}\\Bigr)(X^b - 1) + (X^r - 1)',
              reason: 'The geometric quotient lies in $\\mathbb{Z}[X]$ (empty sum $0$ if $q = 0$, i.e. $a < b$), and $\\deg(X^r - 1) < b = \\deg(X^b - 1)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Induct on $b$ to construct $U, V \\in \\mathbb{Z}[X]$ and identify $\\gcd_{\\mathbb{Q}[X]}$',
          whyMove: 'Step 1 replaces $(a, b)$ with $(b, r)$ where $0 \\le r < b$, strictly decreasing the second entry $b$ regardless of whether $a \\ge b$ or $a < b$, until reaching $(\\gcd(a, b), 0)$.',
          lines: [
            {
              math: 'r = 0 \\implies b \\mid a \\implies \\gcd(a, b) = b:\\quad 0 \\cdot (X^a - 1) + 1 \\cdot (X^b - 1) = X^{\\gcd(a,b)} - 1',
              reason: 'When $b \\mid a$ (which covers the base $b = 1$), the identity holds immediately with $U = 0$ and $V = 1$.',
            },
            {
              math: 'r > 0:\\quad U_1(X^b - 1) + V_1(X^r - 1) = X^{\\gcd(a,b)} - 1 \\implies V_1(X^a - 1) + \\Bigl(U_1 - V_1 X^r\\sum_{j=0}^{q-1} X^{jb}\\Bigr)(X^b - 1) = X^{\\gcd(a,b)} - 1',
              reason: 'Since $1 \\le r < b$, strong induction on $b$ supplies $U_1, V_1 \\in \\mathbb{Z}[X]$ for $(b, r)$, and substituting $X^r - 1$ from Step 1 lifts them to $U, V \\in \\mathbb{Z}[X]$.',
              highlight: true,
            },
            {
              math: '\\gcd(a, b) \\mid a, b \\implies (X^{\\gcd(a,b)} - 1) \\mid (X^a - 1), (X^b - 1); \\quad P \\mid (X^a - 1), (X^b - 1) \\implies P \\mid (X^{\\gcd(a,b)} - 1)',
              reason: 'Geometric factoring gives divisibility by $X^{\\gcd(a,b)} - 1$, while the Bézout identity forces every common divisor $P$ to divide monic $X^{\\gcd(a,b)} - 1$, proving $\\gcd_{\\mathbb{Q}[X]}(X^a - 1, X^b - 1) = X^{\\gcd(a,b)} - 1$.',
            },
          ],
        },
        {
          heading: '3. Deduce root-of-unity collapse and shifted-power divisibility in part (b)',
          lines: [
            {
              math: '\\alpha^a = \\alpha^b = 1 \\implies \\alpha^{\\gcd(a,b)} - 1 = U(\\alpha)(\\alpha^a - 1) + V(\\alpha)(\\alpha^b - 1) = 0 \\implies \\alpha^{\\gcd(a,b)} = 1',
              reason: 'Evaluating the polynomial Bézout identity at $X = \\alpha$ annihilates the left-hand side directly.',
            },
            {
              math: 'U(X)(X^{a-b} - 1) + V(X)(X^{c-b} - 1) = X^{\\gcd(a-b,\\, c-b)} - 1 \\xrightarrow{\\times X^b} U(X)(X^a - X^b) + V(X)(X^c - X^b) = X^b(X^{\\gcd(a-b,\\, c-b)} - 1)',
              reason: 'Multiplying the $(a - b, c - b)$ Bézout identity by $X^b$ shows any common divisor $P$ of $X^a - X^b$ and $X^c - X^b$ divides $X^b(X^{\\gcd(a-b,\\, c-b)} - 1)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem1020-integer',
        label: 'Why $U, V$ stay in $\\mathbb{Z}[X]$:',
        prompt: 'Theorem 10.23 generally requires a positive integer scaling constant $C > 1$ in $A_0 F + B_0 G = C \\cdot D$. Why did Lemma 10.20 achieve $C = 1$ in $\\mathbb{Z}[X]$ for every $a, b \\ge 1$?',
        answer: 'Every divisor encountered along the Euclidean chain has the form $X^d - 1$, which is monic. By Theorem 10.2(b), every quotient lies in $\\mathbb{Z}[X]$ with no denominators to clear, so back-substitution preserves integer coefficients and $C = 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what happens if we flip the minus signs to plus signs? Compute $\\gcd_{\\mathbb{Q}[X]}(X^2 + 1, X^4 + 1)$ and explain why it does not equal $X^{\\gcd(2, 4)} + 1 = X^2 + 1$.',
      answer: 'At any complex root $i$ of $X^2 + 1$, we have $i^4 + 1 = (-1)^2 + 1 = 2 \\neq 0$, so $X^2 + 1$ and $X^4 + 1$ share no complex roots and $\\gcd(X^2 + 1, X^4 + 1) = 1$. In general, $X^d + 1$ divides $X^a + 1$ only when $a/d$ is odd, so $\\gcd(X^a + 1, X^b + 1) = X^{\\gcd(a,b)} + 1$ iff $v_2(a) = v_2(b)$, and equals $1$ whenever $v_2(a) \\neq v_2(b)$.',
    },
  },

  '10/thm-10.4': {
    intuition: {
      kind: 'key-tip',
      text: 'Evaluating an integer polynomial $P \\in \\mathbb{Z}[X]$ uses only addition and multiplication by integers, both of which preserve congruences modulo every divisor of $a - b$. Algebraically, subtracting $P(a) - P(b)$ cancels the constant term and exposes an explicit factor $(a - b)$ in every positive power difference of $a$ and $b$, turning every pair of integer values into a divisibility constraint.',
    },
    statementFlow: {
      label: 'Master Polynomial Divisibility Law (Thm 10.4):',
      subtitle: 'for every $P \\in \\mathbb{Z}[X]$ and all integers $a, b \\in \\mathbb{Z}$',
      rows: [
        {
          badge: 'Div',
          title: 'Pairwise Divisibility Form',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P \\in \\mathbb{Z}[X],\\; a, b \\in \\mathbb{Z},\\; a \\neq b', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '(a - b) \\mid \\bigl(P(a) - P(b)\\bigr)', tone: 'green' },
          ],
        },
        {
          badge: 'Mod',
          title: 'Equivalent Congruence Form',
          parts: [
            { type: 'pill', math: 'a \\equiv b \\pmod{m} \\; (m \\ge 1)', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'P(a) \\equiv P(b) \\pmod{m}', tone: 'violet' },
          ],
        },
      ],
      caption: 'Given multiple integer evaluations of $P \\in \\mathbb{Z}[X]$, pair any two inputs $(a, b)$ to write $(a - b) \\mid (P(a) - P(b))$, and combine congruences on any target evaluation modulo the $\\operatorname{lcm}$ of the moduli $m$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Pairwise consistency check on $P(1) = 5, P(3) = 11, P(6) = 20$ and congruence squeeze on $P(9)$',
      caption: 'Consistent integer evaluations combine via $\\operatorname{lcm}$ to pin down $P(9) \\pmod{24}$, whereas the bottom row shows an integer-valued rational polynomial violating the law.',
      headers: ['Input pair $(a, b)$', 'Difference $a - b$', 'Output difference $P(a) - P(b)$', 'Divisibility / Congruence'],
      rows: [
        { cells: ['$(3, 1)$', '$2$', '$11 - 5 = 6$', '$2 \\mid 6$ (consistent)'] },
        { cells: ['$(6, 1)$', '$5$', '$20 - 5 = 15$', '$5 \\mid 15$ (consistent)'] },
        { cells: ['$(6, 3)$', '$3$', '$20 - 11 = 9$', '$3 \\mid 9$ (consistent)'] },
        { cells: ['$(9, 1), (9, 3), (9, 6)$', '$8, 6, 3$', '$P(9) - 5,\\; P(9) - 11,\\; P(9) - 20$', '$P(9) \\equiv 5 \\pmod{\\operatorname{lcm}(8, 6, 3) = 24}$'], highlight: true },
        { cells: ['$Q(X) = \\frac{X^2 + X}{2}$ at $(2, 0)$', '$2$', '$Q(2) - Q(0) = 3 - 0 = 3$', '$2 \\nmid 3$ ($Q \\notin \\mathbb{Z}[X]$ breaks Thm 10.4)'], highlight: true },
      ],
      footer: 'Check Row 4 with $P(X) = 3X + 2$: $P(1) = 5$, $P(3) = 11$, $P(6) = 20$, and $P(9) = 29 \\equiv 5 \\pmod{24}$.',
    },
    example: {
      heading: 'Squeeze $P(11) \\pmod{40}$ and rule out $P(8) = 16$ from $P(1) = 7$ and $P(3) = 15$:',
      setupMath: 'P \\in \\mathbb{Z}[X], \\qquad P(1) = 7, \\qquad P(3) = 15 \\quad (\\text{check: } 3 - 1 = 2 \\mid 15 - 7 = 8)',
      branches: [
        {
          pillMath: '10 \\mid (P(11) - 7) \\;\\land\\; 8 \\mid (P(11) - 15) \\implies P(11) \\equiv 7 \\pmod{10},\\; P(11) \\equiv 7 \\pmod{8}',
          pillTone: 'green',
          label: 'since $15 \\equiv 7 \\pmod{8}$, both congruences share residue $7$, combining modulo $\\operatorname{lcm}(10, 8) = 40$',
        },
        {
          pillMath: 'P(8) = 16 \\implies (8 - 1) = 7 \\mid (P(8) - P(1)) = 16 - 7 = 9 \\quad (\\bot,\\; 7 \\nmid 9)',
          pillTone: 'red',
          label: 'a single pair $(8, 1)$ rules out $P(8) = 16$ for every polynomial $P \\in \\mathbb{Z}[X]$ regardless of degree',
        },
      ],
      conclusion: {
        connector: 'force',
        pillMath: 'P(11) \\equiv 7 \\pmod{40}, \\qquad P(8) \\neq 16',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Suppose $P \\in \\mathbb{Z}[X]$ satisfies $P(2) = 5$ and $P(6) = 17$. Find the unique remainder of $P(14)$ modulo $24$ (an integer in $\\{0, \\dots, 23\\}$):',
        inputPrefix: '$P(14) \\bmod 24 =$',
        acceptedAnswers: ['17'],
        correctFeedback: 'Correct: $(14 - 2) = 12 \\mid (P(14) - 5)$ and $(14 - 6) = 8 \\mid (P(14) - 17)$. Since $17 \\equiv 5 \\pmod{12}$ and $17 \\equiv 17 \\pmod{8}$, CRT combines them to $P(14) \\equiv 17 \\pmod{\\operatorname{lcm}(12, 8) = 24}$.',
        wrongFeedback: 'Apply Theorem 10.4 to $(14, 2)$ and $(14, 6)$ to get congruences mod $12$ and mod $8$, then find the residue in $\\{0, \\dots, 23\\}$ satisfying both.',
        revealAnswer: 'Answer: $17$. Here $P(14) \\equiv 5 \\equiv 17 \\pmod{12}$ and $P(14) \\equiv 17 \\pmod{8}$, so $P(14) \\equiv 17 \\pmod{24}$ (attained by $P(X) = 3X - 1$ with $P(14) = 41$).',
      },
    },
    proof: {
      eyebrow: 'Term-by-Term Power Factoring + Equivalence of Divisibility and Congruence',
      title: 'Proof of the Master Polynomial Divisibility Law',
      tone: 'blue',
      steps: [
        {
          heading: '1. Expand $P(a) - P(b)$ and factor $(a - b)$ from every positive power difference',
          whyMove: 'If $P$ is constant (including $P = 0$), $P(a) - P(b) = 0 = (a - b) \\cdot 0$; for $\\deg P \\ge 1$, subtracting $P(a) - P(b)$ eliminates the constant term $c_0$ and leaves only differences $a^k - b^k$ ($k \\ge 1$), each carrying an explicit factor $(a - b)$.',
          lines: [
            {
              math: 'P(X) = \\sum_{k=0}^{d} c_k X^k \\; (d = \\deg P \\ge 1,\\; c_k \\in \\mathbb{Z}) \\implies P(a) - P(b) = \\sum_{k=1}^{d} c_k (a^k - b^k)',
              reason: 'Constant polynomials (including $P = 0$ with $\\deg 0 = -\\infty$) satisfy $P(a) - P(b) = 0 = (a - b) \\cdot 0$; for $d \\ge 1$, $c_0 - c_0 = 0$ cancels at once, leaving $k = 1, \\dots, d$.',
            },
            {
              math: 'a^k - b^k = (a - b)\\bigl(a^{k-1} + a^{k-2}b + \\dots + a b^{k-2} + b^{k-1}\\bigr) \\qquad (\\forall\\, k \\ge 1)',
              reason: 'Expanding the right-hand side telescopes all intermediate terms, leaving $a^k - b^k$.',
            },
            {
              math: 'P(a) - P(b) = (a - b) \\sum_{k=1}^{d} c_k \\bigl(a^{k-1} + a^{k-2}b + \\dots + b^{k-1}\\bigr) \\implies (a - b) \\mid \\bigl(P(a) - P(b)\\bigr)',
              reason: 'Because every coefficient $c_k$ and every product of powers of $a$ and $b$ is an integer, the weighted sum lies in $\\mathbb{Z}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Establish equivalence with the modular congruence law',
          whyMove: 'Use transitivity of divisibility: $m \\mid (a - b)$ and $(a - b) \\mid (P(a) - P(b))$ yield $m \\mid (P(a) - P(b))$ for every modulus $m \\ge 1$.',
          lines: [
            {
              math: 'a \\equiv b \\pmod{m} \\implies m \\mid (a - b) \\;\\land\\; (a - b) \\mid \\bigl(P(a) - P(b)\\bigr) \\implies m \\mid \\bigl(P(a) - P(b)\\bigr)',
              reason: 'Whether $a = b$ (trivial) or $a \\neq b$ (Step 1), transitivity of divisibility forces $P(a) \\equiv P(b) \\pmod{m}$.',
              highlight: true,
            },
            {
              math: '\\text{Conversely, take } m := |a - b| \\ge 1:\\quad a \\equiv b \\pmod{|a - b|} \\implies P(a) \\equiv P(b) \\pmod{|a - b|}',
              reason: 'Setting the modulus equal to $|a - b|$ recovers $(a - b) \\mid (P(a) - P(b))$ from the congruence form.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm104-remthm',
        label: 'Alternative proof via Theorem 10.3(a):',
        prompt: 'How does the Remainder Theorem (Thm 10.3(a)) over $R = \\mathbb{Z}$ give a two-line proof of Theorem 10.4 without expanding $a^k - b^k$?',
        answer: 'By Theorem 10.3(a) applied at $r = b$ in $\\mathbb{Z}[X]$, there exists $Q \\in \\mathbb{Z}[X]$ such that $P(X) - P(b) = (X - b)Q(X)$. Substituting $X = a$ yields $P(a) - P(b) = (a - b)Q(a)$ with $Q(a) \\in \\mathbb{Z}$, proving $(a - b) \\mid (P(a) - P(b))$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose $P \\in \\mathbb{Z}[X]$ has $P(0)$ odd and $P(1)$ odd. Using the congruence form of Theorem 10.4 modulo $2$, how many integer roots can $P$ have?',
      answer: 'Zero. Every integer $n$ satisfies either $n \\equiv 0 \\pmod{2}$ (so $P(n) \\equiv P(0) \\equiv 1 \\pmod{2}$) or $n \\equiv 1 \\pmod{2}$ (so $P(n) \\equiv P(1) \\equiv 1 \\pmod{2}$). Thus $P(n)$ is odd for every $n \\in \\mathbb{Z}$ and can never equal $0$.',
    },
  },

  '10/thm-10.6': {
    intuition: {
      kind: 'key-tip',
      text: 'Clearing denominators in $P(u/v) = 0$ by $v^n$ traps $a_n u^n$ as a multiple of $v$ and $a_0 v^n$ as a multiple of $u$, so $\\gcd(u, v) = 1$ forces $u \\mid a_0$ and $v \\mid a_n$. Pairing that with $(vm - u) \\mid P(m)$ at $m = \\pm 1$ eliminates false candidates rapidly, while setting $a_n = 1$ proves every rational root of a monic integer polynomial is an integer.',
    },
    statementFlow: {
      label: 'Rational Root Theorem & Step Filter (Thm 10.6):',
      subtitle: 'for $P(X) = a_n X^n + \\dots + a_0 \\in \\mathbb{Z}[X]$ ($a_n \\neq 0$) and root $r = u/v$ with $\\gcd(u, v) = 1, v \\ge 1$',
      rows: [
        {
          badge: '(a)',
          title: 'Endpoint Divisibility',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P(u/v) = 0,\\; \\gcd(u, v) = 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'u \\mid a_0 \\;\\land\\; v \\mid a_n', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Integer-Step Divisibility Filter',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\forall\\, m \\in \\mathbb{Z}:\\; (vm - u) \\mid P(m)', tone: 'violet' },
            { type: 'connector', text: 'in particular' },
            { type: 'pill', math: '(v - u) \\mid P(1) \\;\\land\\; (v + u) \\mid P(-1)', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Monic Integrality & Radical Irrationality',
          parts: [
            { type: 'pill', math: 'a_n = 1', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'v = 1 \\implies r \\in \\mathbb{Z},\\; r \\mid a_0', tone: 'green' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\sqrt[k]{N} \\in \\mathbb{Z} \\;\\text{ or }\\; \\sqrt[k]{N} \\notin \\mathbb{Q}', tone: 'gold' },
          ],
        },
      ],
      caption: 'Always reduce $u/v$ to lowest terms before applying (a); for $\\deg P \\ge 4$, having no rational root does not imply irreducibility over $\\mathbb{Q}$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Pruning candidates for $P(X) = 6X^3 - 19X^2 + X + 6$ via $P(1) = -6$ and $P(-1) = -20$',
      caption: 'Part (a) gives $18$ reduced fractions $u/v$ ($u \\mid 6, v \\mid 6$); testing $(v - u) \\mid (-6)$ and $(v + u) \\mid (-20)$ removes $12$ candidates before evaluating $P$.',
      headers: ['Candidate $u/v$', '$v - u$ divides $-6$?', '$v + u$ divides $-20$?', 'Status & check'],
      rows: [
        { cells: ['$6/1$', '$1 - 6 = -5 \\nmid (-6)$', '$7 \\nmid (-20)$', 'Rejected instantly by $P(1)$'] },
        { cells: ['$-3/1$', '$4 \\nmid (-6)$', '$-2 \\mid (-20)$', 'Rejected instantly by $P(1)$'] },
        { cells: ['$1/6$', '$5 \\nmid (-6)$', '$7 \\nmid (-20)$', 'Rejected instantly by $P(1)$'] },
        { cells: ['$3/1$', '$-2 \\mid (-6)$', '$4 \\mid (-20)$', 'Survives: $P(3) = 162 - 171 + 3 + 6 = 0$ (root)'], highlight: true },
        { cells: ['$-1/2$', '$3 \\mid (-6)$', '$1 \\mid (-20)$', 'Survives: $P(-1/2) = 0$ (root)'], highlight: true },
        { cells: ['$2/3$', '$1 \\mid (-6)$', '$5 \\mid (-20)$', 'Survives: $P(2/3) = 0$ (root)'], highlight: true },
      ],
      footer: 'Only $6$ of the $18$ fractions ($-2, 3, -\\frac{1}{2}, \\frac{3}{2}, \\frac{1}{3}, \\frac{2}{3}$) survive the $P(\\pm 1)$ screen, isolating $P(X) = (X - 3)(2X + 1)(3X - 2)$.',
    },
    example: {
      heading: 'Factor $P(X) = 6X^3 - 19X^2 + X + 6$ via (a)+(b) and prove $\\sqrt[3]{12} \\notin \\mathbb{Q}$ via (c):',
      setupMath: 'P(X) = 6X^3 - 19X^2 + X + 6 \\; (P(1) = -6,\\; P(-1) = -20), \\qquad Q(X) = X^3 - 12',
      branches: [
        {
          pillMath: '(v - u) \\mid 6 \\;\\land\\; (v + u) \\mid 20 \\implies \\text{roots } 3,\\; -\\frac{1}{2},\\; \\frac{2}{3} \\implies P(X) = (X - 3)(2X + 1)(3X - 2)',
          pillTone: 'blue',
          label: 'screening $u \\mid 6, v \\mid 6$ at $m = \\pm 1$ shrinks $18$ candidates to $6$ and exposes all three linear factors',
        },
        {
          pillMath: 'Q(X) = X^3 - 12 \\text{ monic},\\; 2^3 = 8 < 12 < 27 = 3^3 \\implies \\sqrt[3]{12} \\notin \\mathbb{Z} \\xRightarrow{\\text{(c)}} \\sqrt[3]{12} \\notin \\mathbb{Q}',
          pillTone: 'gold',
          label: 'since $Q$ is monic in $\\mathbb{Z}[X]$, any rational root must be an integer, which $2 < \\sqrt[3]{12} < 3$ rules out',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: 'P(X) = (X - 3)(2X + 1)(3X - 2), \\qquad \\sqrt[3]{12} \\notin \\mathbb{Q}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $P(X) = 3X^3 - 5X^2 - 11X - 3$, use Theorem 10.6(a)-(b) (noting $P(1) = -16$) to find the unique positive rational root of $P(X)$:',
        inputPrefix: 'Positive root $r =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: the positive candidates from $u \\mid 3, v \\mid 3$ are $\\{1, 3, \\frac{1}{3}\\}$. Since $P(1) = -16 \\neq 0$, $v - u$ for $1/3$ is $2 \\mid (-16)$ while $P(1/3) = -\\frac{64}{9} \\neq 0$, and $P(3) = 81 - 45 - 33 - 3 = 0$ (giving $(X - 3)(3X + 1)(X + 1)$).',
        wrongFeedback: 'List positive reduced candidates $u/v$ with $u \\mid 3$ and $v \\mid 3$, namely $1, 3, 1/3$, and test them in $P(X)$.',
        revealAnswer: 'Answer: $3$. Indeed $P(X) = (X - 3)(3X + 1)(X + 1)$, so the roots are $3, -1/3, -1$ and the unique positive root is $3$.',
      },
    },
    proof: {
      eyebrow: 'Denominator Clearing + Euclid’s Lemma (Thm 1.8) + Power Difference Factoring',
      title: 'Proof of the Rational Root Theorem and Integer-Step Divisibility',
      tone: 'blue',
      steps: [
        {
          heading: '1. Clear denominators by $v^n$ and isolate $u \\mid a_0$ and $v \\mid a_n$',
          whyMove: 'Multiplying $P(u/v) = 0$ by $v^n$ turns a rational identity into an integer equation where every term except $a_0 v^n$ contains $u$ and every term except $a_n u^n$ contains $v$.',
          lines: [
            {
              math: 'P\\!\\left(\\frac{u}{v}\\right) = 0 \\xrightarrow{\\times v^n} a_n u^n + a_{n-1} u^{n-1} v + \\dots + a_1 u v^{n-1} + a_0 v^n = 0',
              reason: 'Every term on the left is now an integer because $u, v, a_0, \\dots, a_n \\in \\mathbb{Z}$ and $v \\ge 1$.',
            },
            {
              math: 'u\\bigl(a_n u^{n-1} + \\dots + a_1 v^{n-1}\\bigr) = -a_0 v^n \\implies u \\mid a_0 v^n; \\qquad v\\bigl(a_{n-1} u^{n-1} + \\dots + a_0 v^{n-1}\\bigr) = -a_n u^n \\implies v \\mid a_n u^n',
              reason: 'Moving the sole term missing $u$ (or $v$) to the right-hand side exposes exact integer divisibility.',
            },
            {
              math: '\\gcd(u, v) = 1 \\implies \\gcd(u, v^n) = \\gcd(v, u^n) = 1 \\xRightarrow{\\text{Thm 1.8}} u \\mid a_0 \\;\\land\\; v \\mid a_n',
              reason: 'By Euclid’s Lemma, coprimality strips away $v^n$ and $u^n$, proving part (a); when $a_n = 1$, $v \\mid 1$ ($v \\ge 1$) forces $v = 1$, proving part (c).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove integer-step divisibility $(vm - u) \\mid P(m)$ for every $m \\in \\mathbb{Z}$',
          whyMove: 'Compute $v^n P(m) = v^n(P(m) - P(u/v))$ so each power difference $(vm)^n - u^n, \\dots, vm - u$ reveals an integer factor $(vm - u)$, then strip $v^n$ via coprimality.',
          lines: [
            {
              math: 'v^n P(m) = v^n\\!\\left(P(m) - P\\!\\left(\\frac{u}{v}\\right)\\right) = a_n\\bigl((vm)^n - u^n\\bigr) + a_{n-1} v\\bigl((vm)^{n-1} - u^{n-1}\\bigr) + \\dots + a_1 v^{n-1}(vm - u)',
              reason: 'Subtracting $P(u/v) = 0$ removes $a_0$, and multiplying each power difference by $v^n$ clears every denominator inside $\\mathbb{Z}$.',
            },
            {
              math: '(vm - u) \\mid \\bigl((vm)^n - u^n\\bigr), \\dots, (vm - u) \\implies (vm - u) \\mid v^n P(m)',
              reason: 'Every summand is an integer multiple of $(vm - u)$, so $(vm - u)$ divides the entire integer sum $v^n P(m)$.',
            },
            {
              math: '\\gcd(vm - u, v) = \\gcd(u, v) = 1 \\implies \\gcd(vm - u, v^n) = 1 \\xRightarrow{\\text{Thm 1.8}} (vm - u) \\mid P(m)',
              reason: 'Euclid’s Lemma cancels the coprime factor $v^n$, establishing part (b) for every $m \\in \\mathbb{Z}$ (with $m = \\pm 1$ giving $(v \\mp u) \\mid P(\\pm 1)$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce irrationality of non-integer $k$-th roots $\\sqrt[k]{N}$',
          lines: [
            {
              math: '\\alpha := \\sqrt[k]{N} \\text{ satisfies } X^k - N = 0 \\; (\\text{monic in } \\mathbb{Z}[X])',
              reason: 'Because $N \\in \\mathbb{Z}$ and $k \\ge 2$, $\\alpha$ is a root of a monic integer polynomial.',
            },
            {
              math: '\\alpha \\in \\mathbb{Q} \\xRightarrow{\\text{Part (c)}} \\alpha \\in \\mathbb{Z} \\implies \\alpha \\notin \\mathbb{Z} \\implies \\alpha \\notin \\mathbb{Q}',
              reason: 'Applying part (c) to the monic equation $X^k - N = 0$ forces $\\sqrt[k]{N}$ to be either an exact integer (when $N$ is a perfect $k$-th power) or irrational.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm106-coprime',
        label: 'Why lowest terms $\\gcd(u, v) = 1$ is essential:',
        prompt: 'For $P(X) = X^2 - 1$, the root $1$ can be written as $u/v = 5/5$. Which conclusions of Theorem 10.6 fail if we forget to reduce $u/v$?',
        answer: 'Here $u = 5 \\nmid a_0 = -1$ and $v = 5 \\nmid a_2 = 1$, breaking part (a), and at $m = 2$, $vm - u = 5 \\nmid P(2) = 3$, breaking part (b). Step 1 and Step 2 rely directly on $\\gcd(u, v) = 1$ to cancel $v^n$ and $u^n$ via Euclid’s Lemma.',
      },
    ],
    thinkPrompt: {
      question: 'Think: the quartic $P(X) = X^4 + 4$ is monic and none of the divisors $\\pm 1, \\pm 2, \\pm 4$ of $4$ is a root, so $P$ has no rational roots. Does that prove $X^4 + 4$ is irreducible over $\\mathbb{Q}$?',
      answer: 'No. Absence of rational roots guarantees irreducibility over $\\mathbb{Q}$ only for degrees $2$ and $3$ (where any proper factorization must include a linear factor). At degree $4$, Sophie Germain’s identity splits $X^4 + 4 = (X^2 - 2X + 2)(X^2 + 2X + 2)$ into two quadratics with no rational roots.',
    },
  },

  '10/thm-10.7': {
    intuition: {
      kind: 'basic',
      text: 'Upgrading Chapter 9’s primitive-root lemma (Lem 9.7) to the full polynomial ring $\\mathbb{F}_p[X]$: because $p$ is prime, $\\mathbb{F}_p$ is a field with no zero divisors, so each root $x_1$ modulo $p$ peels off a linear factor $(X - x_1)$ while keeping the leading coefficient nonzero mod $p$. Its contrapositive is equally powerful: more than $d$ roots modulo $p$ forces $p$ to divide every coefficient of $P$.',
    },
    statementFlow: {
      label: 'Lagrange’s Root-Count Bound (Thm 10.7):',
      subtitle: 'for a prime $p$ and $P(X) = a_d X^d + \\dots + a_0 \\in \\mathbb{Z}[X]$',
      rows: [
        {
          badge: 'Direct',
          title: 'Root Ceiling in $\\mathbb{F}_p$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\text{ prime},\\; p \\nmid a_d \\; (\\deg \\overline{P} = d)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\#\\{x \\in \\mathbb{F}_p : P(x) \\equiv 0 \\pmod{p}\\} \\le d', tone: 'green' },
          ],
        },
        {
          badge: 'Contra',
          title: 'Identical-Vanishing Contrapositive',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\deg P \\le d \\;\\land\\; > d \\text{ roots mod } p', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'p \\mid a_0, a_1, \\dots, a_d', tone: 'violet' },
          ],
        },
      ],
      caption: 'Both hypotheses are non-negotiable: composite moduli allow zero-divisor overflow, and $p \\mid a_d$ drops the true degree of $\\overline{P}$ in $\\mathbb{F}_p[X]$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Prime moduli vs. composite moduli vs. leading-coefficient collapse',
      caption: 'Compare the exact solution sets modulo primes ($p = 5, 7$) against composite moduli ($m = 6, 12$) and a polynomial whose coefficients vanish mod $5$.',
      headers: ['Congruence', 'Modulus', 'Formal $\\deg$', 'Solutions', 'Fits Lagrange?'],
      rows: [
        { cells: ['$X^2 + X \\equiv 0$', '$p = 7$ (prime)', '$2$', '$0, 6$ ($2$ roots)', 'Yes: $2 \\le 2$'], highlight: true },
        { cells: ['$X^2 + X \\equiv 0$', '$m = 6$ (composite)', '$2$', '$0, 2, 3, 5$ ($4$ roots)', 'Overflow: $2 \\cdot 3 \\equiv 0 \\pmod{6}$'] },
        { cells: ['$X^2 + X \\equiv 0$', '$m = 12$ (composite)', '$2$', '$0, 3, 8, 11$ ($4$ roots)', 'Overflow: $3 \\cdot 4 \\equiv 0$, $8 \\cdot 9 \\equiv 0$'], highlight: true },
        { cells: ['$X^3 - X \\equiv 0$', '$p = 5$ (prime)', '$3$', '$0, 1, 4$ ($3$ roots)', 'Yes: $3 \\le 3$'] },
        { cells: ['$5X^2 + 10X + 5 \\equiv 0$', '$p = 5$ (prime)', '$2$ (but $5 \\mid a_2$)', '$0, 1, 2, 3, 4$ ($5$ roots)', 'Fails $p \\nmid a_2$: $\\overline{P} \\equiv 0$ in $\\mathbb{F}_5[X]$'] },
      ],
      footer: 'Row 5 demonstrates the contrapositive: whenever a formal degree-$d$ integer polynomial has more than $d$ roots modulo prime $p$, every single coefficient must be divisible by $p$.',
    },
    example: {
      heading: 'Contrast $X^2 - 4 \\equiv 0$ mod $11$ vs. mod $15$, and apply the contrapositive to a cubic mod $11$:',
      setupMath: '\\text{(1) } X^2 - 4 \\equiv 0 \\pmod{11} \\text{ vs. } \\pmod{15}; \\qquad \\text{(2) } P(X) = a_3 X^3 + a_2 X^2 + a_1 X + a_0 \\in \\mathbb{Z}[X]',
      branches: [
        {
          pillMath: '\\bmod 11:\\; (X - 2)(X + 2) \\equiv 0 \\implies X \\in \\{2, 9\\} \\;(2 \\text{ roots}); \\qquad \\bmod 15:\\; X \\in \\{2, 7, 8, 13\\} \\;(4 > 2 \\text{ roots})',
          pillTone: 'gold',
          label: 'by CRT, $X \\equiv \\pm 2 \\pmod{3}$ and $X \\equiv \\pm 2 \\pmod{5}$ recombine into $2 \\cdot 2 = 4$ roots modulo $15$',
        },
        {
          pillMath: 'P(0) \\equiv P(1) \\equiv P(2) \\equiv P(3) \\equiv 0 \\pmod{11} \\; (4 > 3 \\text{ roots}) \\implies 11 \\mid a_3, a_2, a_1, a_0',
          pillTone: 'green',
          label: 'four incongruent roots modulo prime $11$ exceed formal degree $3$, forcing $\\overline{P} \\equiv 0$ in $\\mathbb{F}_{11}[X]$',
        },
      ],
      conclusion: {
        connector: 'illustrate',
        pillMath: 'p \\text{ prime} \\implies \\le d \\text{ roots}, \\qquad > d \\text{ roots mod } p \\implies p \\mid a_0, \\dots, a_d',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'How many incongruent solutions in $\\{0, 1, \\dots, 104\\}$ does the quadratic congruence $X^2 - 1 \\equiv 0 \\pmod{105}$ have (note $105 = 3 \\cdot 5 \\cdot 7$)?',
        inputPrefix: 'Number of solutions $=$',
        acceptedAnswers: ['8'],
        correctFeedback: 'Correct: $X \\equiv \\pm 1$ has $2$ incongruent roots modulo each odd prime $3, 5, 7$, and CRT combines them independently into $2 \\cdot 2 \\cdot 2 = 8$ roots modulo $105$.',
        wrongFeedback: 'Factor $105 = 3 \\cdot 5 \\cdot 7$ into pairwise coprime primes, count roots of $X^2 \\equiv 1$ modulo each prime, and multiply the counts by CRT.',
        revealAnswer: 'Answer: $8$. By CRT across $3, 5, 7$, there are $2 \\times 2 \\times 2 = 8$ incongruent roots ($1, 29, 34, 41, 64, 71, 76, 104$), exceeding $\\deg = 2$ because $105$ is composite.',
      },
    },
    proof: {
      eyebrow: 'Induction on Degree $d$ + Monic Division + Euclid’s Lemma for Prime $p$',
      title: 'Proof of Lagrange’s Polynomial Root Bound in $\\mathbb{F}_p[X]$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Anchor the induction at degree $d = 0$',
          whyMove: 'A degree-$0$ polynomial with $p \\nmid a_0$ is a nonzero constant modulo $p$, immediately settling the base case.',
          lines: [
            {
              math: 'd = 0:\\quad P(X) = a_0,\\; p \\nmid a_0 \\implies P(x) = a_0 \\not\\equiv 0 \\pmod{p} \\; (\\forall\\, x \\in \\mathbb{Z})',
              reason: 'A nonzero constant modulo $p$ has $0$ solutions, satisfying $0 \\le 0 = d$.',
            },
          ],
        },
        {
          heading: '2. Peel one root $x_1$ modulo $p$ using Theorem 10.3(a) for $d \\ge 1$',
          whyMove: 'If no root exists modulo $p$, $0 \\le d$ holds at once; otherwise pick a root $x_1$ and divide $P(X)$ by monic $X - x_1$ in $\\mathbb{Z}[X]$ to drop the degree to $d - 1$.',
          lines: [
            {
              math: 'P(x_1) \\equiv 0 \\pmod{p} \\implies P(X) = (X - x_1)Q(X) + P(x_1) \\equiv (X - x_1)Q(X) \\pmod{p}',
              reason: 'By Theorem 10.3(a), $Q \\in \\mathbb{Z}[X]$ has degree $d - 1$ and the exact same leading coefficient $a_d$ as $P$.',
            },
            {
              math: '\\operatorname{lc}(Q) = a_d \\implies p \\nmid \\operatorname{lc}(Q) \\;\\land\\; \\deg \\overline{Q} = d - 1',
              reason: 'Preserving $p \\nmid a_d$ ensures the induction hypothesis applies cleanly to the degree-$(d - 1)$ quotient $Q$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Use primality of $p$ to pass every other root to $Q$',
          whyMove: 'Show that any root $x_2 \\not\\equiv x_1 \\pmod{p}$ cannot come from $(x_2 - x_1)$, forcing $Q(x_2) \\equiv 0 \\pmod{p}$ via Euclid’s Lemma.',
          lines: [
            {
              math: 'P(x_2) \\equiv 0 \\pmod{p} \\;\\land\\; x_2 \\not\\equiv x_1 \\pmod{p} \\implies p \\mid (x_2 - x_1)Q(x_2) \\;\\land\\; p \\nmid (x_2 - x_1)',
              reason: 'Because $x_1$ and $x_2$ are incongruent modulo $p$, the prime $p$ does not divide the factor $x_2 - x_1$.',
            },
            {
              math: 'p \\text{ prime} \\xRightarrow{\\text{Thm 1.8}} p \\mid Q(x_2) \\implies Q(x_2) \\equiv 0 \\pmod{p}',
              reason: 'Euclid’s Lemma forces every root of $P$ distinct from $x_1$ modulo $p$ to be a root of $Q$ modulo $p$.',
              highlight: true,
            },
            {
              math: '\\#\\text{roots}_p(P) \\le 1 + \\#\\text{roots}_p(Q) \\le 1 + (d - 1) = d',
              reason: 'By the induction hypothesis, $Q$ has at most $d - 1$ incongruent roots mod $p$, completing the proof (and yielding the contrapositive when $> d$ roots occur).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm107-contrapos',
        label: 'Proving the contrapositive:',
        prompt: 'Suppose $P(X) = a_d X^d + \\dots + a_0 \\in \\mathbb{Z}[X]$ has more than $d$ incongruent roots modulo a prime $p$. Why must $p$ divide every coefficient $a_0, \\dots, a_d$, not merely $a_d$?',
        answer: 'If any coefficient of $P$ were not divisible by $p$, let $k \\le d$ be the largest index with $p \\nmid a_k$. Then $\\overline{P}(X) = \\overline{a_k} X^k + \\dots + \\overline{a_0}$ has exact degree $k \\le d$ in $\\mathbb{F}_p[X]$ with $p \\nmid a_k$, so Lagrange’s Theorem caps its roots at $k \\le d$, contradicting the assumption of more than $d$ roots.',
      },
    ],
    thinkPrompt: {
      question: 'Think: modulo $p = 7$, the polynomial $P(X) = (X - 1)^2$ has degree $2$, yet only $1$ incongruent root ($x \\equiv 1$). Does Lagrange’s Theorem claim equality ($= d$ roots) or only an upper bound ($\\le d$ roots)?',
      answer: 'Strictly an upper bound ($\\le d$ roots). Roots can fail to exist in $\\mathbb{F}_p$ (such as $X^2 + 1 \\equiv 0 \\pmod{7}$, which has $0$ roots) or collide with multiplicity (such as $(X - 1)^2$, which has $1$ distinct root). Exact equality ($= d$ distinct roots) is characterized later in Theorem 10.24(a) by $f \\mid (X^p - X)$.',
    },
  },

  '10/thm-10.8': {
    intuition: {
      kind: 'key-tip',
      text: 'Over $\\mathbb{F}_p$, Fermat’s Little Theorem makes every field element a root of $X^p - X$. Subtracting $\\prod_{a=0}^{p-1}(X - a)$ cancels the leading $X^p$ term and leaves a polynomial of degree $\\le p - 1$ with $p$ roots, which Lagrange’s Theorem forces to $0$. That single polynomial identity collapses every evaluation map on $\\mathbb{F}_p$ to a unique canonical representative of degree $\\le p - 1$ via $X^p \\equiv X$.',
    },
    statementFlow: {
      label: 'Identical Polynomials & Function Collapse (Thm 10.8):',
      subtitle: 'for a prime $p$ in $\\mathbb{F}_p[X]$',
      rows: [
        {
          badge: '(a)',
          title: 'Universal Factorizations',
          highlight: true,
          parts: [
            { type: 'pill', math: 'X^p - X \\equiv \\prod_{a=0}^{p-1} (X - a) \\pmod{p}', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1} (X - a) \\pmod{p}', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Pointwise Vanishing Criterion',
          parts: [
            { type: 'pill', math: 'P(a) \\equiv 0 \\pmod{p} \\; (\\forall\\, a \\in \\mathbb{F}_p)', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '(X^p - X) \\mid P(X) \\;\\text{ in }\\; \\mathbb{F}_p[X]', tone: 'gold' },
          ],
        },
        {
          badge: '(c1)',
          title: 'Function Collapse',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P(a) \\equiv Q(a) \\; (\\forall\\, a \\in \\mathbb{F}_p)', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'P(X) \\equiv Q(X) \\pmod{X^p - X}', tone: 'violet' },
          ],
        },
        {
          badge: '(c2)',
          title: 'Low-Degree Uniqueness',
          parts: [
            { type: 'pill', math: '\\deg P, \\deg Q \\le p - 1 \\;\\land\\; P(a) \\equiv Q(a) \\; (\\forall\\, a \\in \\mathbb{F}_p)', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'P = Q \\text{ in } \\mathbb{F}_p[X]', tone: 'green' },
          ],
        },
      ],
      caption: 'Replace $X^p \\mapsto X$ repeatedly to reduce any polynomial to its unique degree-$\\le (p - 1)$ function representative modulo $p$.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Collapsing $P(X) = X^{11} + 2X^7 + 3X^5 + 4X + 1$ in $\\mathbb{F}_5[X]$ via $X^5 \\equiv X \\pmod{X^5 - X}$',
      caption: 'Every exponent $\\ge 5$ drops by $4$ per application of $X^5 \\equiv X$ until every surviving term has degree $\\le 4$.',
      arrowLabel: '$X^5 \\to X$',
      nodes: [
        {
          math: 'X^{11} + 2X^7 + 3X^5 + 4X + 1',
          sublabel: 'formal degree $11$',
          tone: 'blue',
        },
        {
          math: 'X^7 + 2X^3 + 3X + 4X + 1',
          sublabel: '$X^{11} \\to X^7,\\; X^7 \\to X^3,\\; X^5 \\to X$',
          tone: 'violet',
        },
        {
          math: 'X^3 + 2X^3 + 7X + 1',
          sublabel: 'drop $X^7 = X^5 X^2 \\to X^3$',
          tone: 'gold',
        },
        {
          math: 'R(X) = 3X^3 + 2X + 1',
          sublabel: 'unique rep ($\\deg 3 \\le 4$)',
          tone: 'green',
        },
      ],
      footer: 'Direct check at every $a \\in \\mathbb{F}_5$: $P(a) \\equiv R(a) \\pmod{5}$ gives values $1, 1, 4, 3, 2$ for $a = 0, 1, 2, 3, 4$, matching identically.',
    },
    example: {
      heading: 'Read Wilson’s Theorem and symmetric-sum congruences from $\\mathbb{F}_5[X]$, and verify a complete collapse:',
      setupMath: '\\text{(1) } X^4 - 1 \\equiv \\prod_{a=1}^{4} (X - a) \\pmod{5}; \\qquad \\text{(2) } P(X) = X^{10} + 3X^6 + X^2 + 4 \\in \\mathbb{F}_5[X]',
      branches: [
        {
          pillMath: '(X - 1)(X - 2)(X - 3)(X - 4) = X^4 - 10X^3 + 35X^2 - 50X + 24 \\equiv X^4 - 1 \\pmod{5}',
          pillTone: 'blue',
          label: 'matching coefficients mod $5$ verifies $e_1 = 10 \\equiv 0$, $e_2 = 35 \\equiv 0$, $e_3 = 50 \\equiv 0$, and $4! = 24 \\equiv -1 \\pmod{5}$ simultaneously',
        },
        {
          pillMath: 'X^{10} = (X^5)^2 \\equiv X^2,\\; 3X^6 \\equiv 3X^2 \\implies P(X) \\equiv (1 + 3 + 1)X^2 + 4 \\equiv 4 \\pmod{X^5 - X}',
          pillTone: 'gold',
          label: 'even though $\\deg P = 10$, reducing modulo $X^5 - X$ collapses $P$ to the constant function $4$ on all of $\\mathbb{F}_5$',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: '4! \\equiv -1 \\pmod{5}, \\qquad P(a) \\equiv 4 \\pmod{5} \\; (\\forall\\, a \\in \\mathbb{F}_5)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In $\\mathbb{F}_7[X]$, reduce $P(X) = X^{15} + 2X^9 + 4X^3 + 6X^2 + 1$ modulo $X^7 - X$ to its unique representative $R(X)$ of degree $\\le 6$. What is $\\deg R$?',
        inputPrefix: '$\\deg R =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: replacing $X^7 \\mapsto X$ gives $X^{15} \\equiv X^3$ and $2X^9 \\equiv 2X^3 \\pmod{X^7 - X}$, so the $X^3$ terms sum to $(1 + 2 + 4)X^3 = 7X^3 \\equiv 0 \\pmod{7}$, leaving $R(X) = 6X^2 + 1$ of degree $2$.',
        wrongFeedback: 'Replace $X^7$ by $X$ repeatedly ($X^{15} = (X^7)^2 X \\equiv X^3$, $X^9 = X^7 X^2 \\equiv X^3$) and reduce the combined $X^3$ coefficient modulo $7$.',
        revealAnswer: 'Answer: $2$. Reducing gives $(1 + 2 + 4)X^3 + 6X^2 + 1 \\equiv 6X^2 + 1 \\pmod{7}$, which has degree $2$.',
      },
    },
    proof: {
      eyebrow: 'Fermat’s Little Theorem (Thm 5.1) + Lagrange’s Bound (Thm 10.7) + Division (Thm 10.2)',
      title: 'Proof of Universal Factorization and Function Collapse in $\\mathbb{F}_p[X]$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove $X^p - X \\equiv \\prod_{a=0}^{p-1}(X - a)$ and $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$ in $\\mathbb{F}_p[X]$',
          whyMove: 'Subtract the two monic degree-$p$ polynomials so the $X^p$ terms cancel, dropping the degree below the number of roots $p$ supplied by Fermat’s Little Theorem.',
          lines: [
            {
              math: '\\deg\\!\\left((X^p - X) - \\prod_{a=0}^{p-1}(X - a)\\right) \\le p - 1 \\quad \\text{in } \\mathbb{F}_p[X]',
              reason: 'Both polynomials are monic of degree $p$, so their leading terms $X^p$ cancel in the difference.',
            },
            {
              math: '\\forall\\, a_0 \\in \\mathbb{F}_p:\\; a_0^p - a_0 \\equiv 0 \\pmod{p} \\;\\land\\; \\prod_{a=0}^{p-1}(a_0 - a) = 0',
              reason: 'Fermat’s Little Theorem makes every $a_0 \\in \\mathbb{F}_p$ a root of $X^p - X$, and the factor $(a_0 - a_0)$ annihilates the product.',
            },
            {
              math: 'p > p - 1 \\xRightarrow{\\text{Thm 10.7}} (X^p - X) - \\prod_{a=0}^{p-1}(X - a) \\equiv 0 \\implies X^p - X = \\prod_{a=0}^{p-1}(X - a)',
              reason: 'Lagrange’s Theorem forces the difference to be the zero polynomial in $\\mathbb{F}_p[X]$; canceling $X$ in the integral domain $\\mathbb{F}_p[X]$ yields $X^{p-1} - 1 = \\prod_{a=1}^{p-1}(X - a)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove the Vanishing Criterion (b) via Euclidean division by $X^p - X$',
          whyMove: 'Divide $P(X)$ by $X^p - X$ in $\\mathbb{F}_p[X]$ so the remainder $R$ agrees with $P$ pointwise on $\\mathbb{F}_p$ while obeying $\\deg R \\le p - 1$.',
          lines: [
            {
              math: 'P(X) = (X^p - X)Q(X) + R(X) \\quad (Q, R \\in \\mathbb{F}_p[X],\\; \\deg R \\le p - 1)',
              reason: 'Theorem 10.2(a) over the field $\\mathbb{F}_p$ yields unique $Q, R$ with $\\deg R < p$.',
            },
            {
              math: '\\forall\\, a \\in \\mathbb{F}_p:\\; P(a) = (a^p - a)Q(a) + R(a) = 0 \\cdot Q(a) + R(a) = R(a)',
              reason: 'Because $a^p - a = 0$ on $\\mathbb{F}_p$, $P$ and $R$ define the exact same function on $\\mathbb{F}_p$.',
            },
            {
              math: '\\bigl(\\forall\\, a \\in \\mathbb{F}_p,\\; P(a) = 0\\bigr) \\iff \\bigl(\\forall\\, a \\in \\mathbb{F}_p,\\; R(a) = 0\\bigr) \\xLeftrightarrow{\\text{Thm 10.7}} R \\equiv 0 \\iff (X^p - X) \\mid P',
              reason: 'Since $\\deg R \\le p - 1$, having $p$ roots forces $R \\equiv 0$ in $\\mathbb{F}_p[X]$, proving part (b).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce Function Collapse and low-degree uniqueness in part (c)',
          lines: [
            {
              math: '\\bigl(\\forall\\, a \\in \\mathbb{F}_p,\\; P(a) = Q(a)\\bigr) \\iff \\bigl(\\forall\\, a \\in \\mathbb{F}_p,\\; (P - Q)(a) = 0\\bigr) \\xLeftrightarrow{\\text{Part (b)}} (X^p - X) \\mid (P - Q)',
              reason: 'Applying part (b) to the difference $P - Q$ proves the first equivalence of part (c).',
            },
            {
              math: '\\deg P, \\deg Q \\le p - 1 \\;\\land\\; (X^p - X) \\mid (P - Q) \\implies \\deg(P - Q) < p \\implies P - Q \\equiv 0',
              reason: 'No nonzero polynomial of degree $< p$ can be divisible by the degree-$p$ polynomial $X^p - X$, forcing coefficient equality $P = Q$ in $\\mathbb{F}_p[X]$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm108-wilson',
        label: 'Recovering Wilson’s Theorem for $p = 2$ too:',
        prompt: 'Compare the constant terms of $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$. Why does the resulting congruence $(-1)^{p-1}(p - 1)! \\equiv -1 \\pmod{p}$ yield $(p - 1)! \\equiv -1 \\pmod{p}$ for $p = 2$ as well as odd primes?',
        answer: 'For odd primes $p$, $p - 1$ is even so $(-1)^{p-1} = +1$, giving $(p - 1)! \\equiv -1 \\pmod{p}$. For $p = 2$, $(-1)^1 = -1 \\equiv +1 \\pmod{2}$, so $-1! \\equiv -1 \\pmod{2}$ still yields $1! = 1 \\equiv -1 \\pmod{2}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: how many distinct functions $f : \\mathbb{F}_p \\to \\mathbb{F}_p$ exist, and how many distinct polynomials of degree $\\le p - 1$ exist in $\\mathbb{F}_p[X]$? What does matching those two counts tell you?',
      answer: 'There are $p^p$ functions $\\mathbb{F}_p \\to \\mathbb{F}_p$ (choosing an output in $\\mathbb{F}_p$ for each of the $p$ inputs), and also $p^p$ polynomials $c_0 + c_1 X + \\dots + c_{p-1} X^{p-1} \\in \\mathbb{F}_p[X]$ (choosing $p$ coefficients in $\\mathbb{F}_p$). Since Theorem 10.8(c) says evaluation is injective on degree $\\le p - 1$, it is automatically surjective too: every function on $\\mathbb{F}_p$ is a polynomial function (built explicitly in Thm 10.24(b)).',
    },
  },

  '10/def-10.9': {
    intuition: {
      kind: 'basic',
      text: 'A polynomial $P \\in \\mathbb{Q}[X]$ can output integers at every integer input even while carrying fractional coefficients, as $\\binom{X}{k} = \\frac{X(X-1)\\cdots(X-k+1)}{k!}$ demonstrates. The forward difference operator $\\Delta P(X) = P(X + 1) - P(X)$ acts as a discrete derivative that preserves integer-valuedness, drops degree by $1$, and flattens any degree-$d$ polynomial to the constant $d!\\, a_d$ in $d$ steps.',
    },
    statementFlow: {
      label: 'Integer-Valued Polynomials & Forward Differences (Def 10.9):',
      subtitle: 'for $P \\in \\mathbb{Q}[X]$ of degree $d \\ge 1$ with leading term $a_d X^d$ ($a_d \\neq 0$)',
      rows: [
        {
          badge: '(1)',
          title: 'Integer-Valued Class',
          parts: [
            { type: 'pill', math: 'P \\in \\mathbb{Q}[X] \\text{ integer-valued}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'P(n) \\in \\mathbb{Z} \\;\\; (\\forall\\, n \\in \\mathbb{Z})', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Forward Difference & Iterates',
          highlight: true,
          parts: [
            { type: 'pill', math: '(\\Delta P)(X) := P(X + 1) - P(X)', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\Delta^0 P := P,\\quad \\Delta^k P := \\Delta(\\Delta^{k-1} P) \\; (k \\ge 1)', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Degree Drop & $d$-th Constant Law',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\deg(\\Delta P) = d - 1', tone: 'gold' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '(\\Delta^d P)(X) = d!\\, a_d', tone: 'green' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\Delta^{d+1} P \\equiv 0', tone: 'blue' },
          ],
        },
      ],
      caption: 'Because $\\Delta$ only subtracts integer evaluations, if $P$ is integer-valued then every iterate $\\Delta^k P$ is integer-valued, forcing $d!\\, a_d \\in \\mathbb{Z}$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Forward-difference table for $P(X) = \\frac{X^3 - X}{6} = \\binom{X + 1}{3} \\notin \\mathbb{Z}[X]$',
      caption: 'Despite fractional coefficients $\\frac{1}{6}$ and $-\\frac{1}{6}$, every entry in every row is an integer, and row $\\Delta^3 P$ locks at the constant $3! \\cdot \\frac{1}{6} = 1$.',
      headers: ['Operator row', 'Formula', '$n = 0$', '$n = 1$', '$n = 2$', '$n = 3$', '$n = 4$'],
      rows: [
        { cells: ['$P(n)$', '$\\frac{n^3 - n}{6}$', '$0$', '$0$', '$1$', '$4$', '$10$'], highlight: true },
        { cells: ['$\\Delta P(n)$', '$\\frac{n(n + 1)}{2}$', '$0$', '$1$', '$3$', '$6$', '$10$'] },
        { cells: ['$\\Delta^2 P(n)$', '$n + 1$', '$1$', '$2$', '$3$', '$4$', '$5$'] },
        { cells: ['$\\Delta^3 P(n)$', '$3! \\cdot \\frac{1}{6} = 1$', '$1$', '$1$', '$1$', '$1$', '$1$'], highlight: true },
        { cells: ['$\\Delta^4 P(n)$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$'] },
      ],
      footer: 'Look at the left column ($n = 0$): $(0, 0, 1, 1)$ are the exact Newton coefficients $\\Delta^k P(0)$ recovering $P(X) = \\binom{X}{2} + \\binom{X}{3} = \\binom{X + 1}{3}$.',
    },
    example: {
      heading: 'Verify the alternating sum $\\Delta^3 P(0) = 3!\\, a_3$ on the sum-of-squares polynomial $P(X) = \\frac{1}{3}X^3 + \\frac{1}{2}X^2 + \\frac{1}{6}X$:',
      setupMath: 'P(X) = \\frac{1}{3}X^3 + \\frac{1}{2}X^2 + \\frac{1}{6}X = \\frac{X(X + 1)(2X + 1)}{6}, \\qquad P(0)=0,\\; P(1)=1,\\; P(2)=5,\\; P(3)=14',
      branches: [
        {
          pillMath: '\\Delta^3 P(0) = \\sum_{j=0}^{3} (-1)^{3-j}\\binom{3}{j} P(j) = P(3) - 3P(2) + 3P(1) - P(0) = 14 - 15 + 3 - 0 = 2',
          pillTone: 'blue',
          label: 'computing directly from the alternating binomial formula yields $\\Delta^3 P(0) = 2$',
        },
        {
          pillMath: 'd!\\, a_d = 3! \\cdot \\frac{1}{3} = 6 \\cdot \\frac{1}{3} = 2 \\implies \\Delta^3 P(X) \\equiv 2 \\;\\land\\; \\Delta^4 P(X) \\equiv 0',
          pillTone: 'gold',
          label: 'the leading-term law predicts the exact constant $2$ without evaluating $P$ at any point',
        },
      ],
      conclusion: {
        connector: 'match',
        pillMath: '\\Delta^3 P(X) = 2 = 3!\\, a_3 \\in \\mathbb{Z}, \\qquad \\Delta^4 P \\equiv 0',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For the cubic polynomial $P(X) = \\frac{5}{6}X^3 - 2X^2 + \\frac{7}{6}X + 4$, use the leading-term law $\\Delta^d P = d!\\, a_d$ to compute the constant value of $\\Delta^3 P(X)$:',
        inputPrefix: '$\\Delta^3 P(X) =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: here $d = 3$ and $a_3 = \\frac{5}{6}$, so $\\Delta^3 P(X) = 3! \\cdot \\frac{5}{6} = 6 \\cdot \\frac{5}{6} = 5$.',
        wrongFeedback: 'Multiply $d! = 3! = 6$ by the leading coefficient $a_3 = \\frac{5}{6}$.',
        revealAnswer: 'Answer: $5$. Applying $\\Delta^3 P = 3!\\, a_3$ gives $6 \\cdot \\frac{5}{6} = 5$.',
      },
    },
    proof: {
      eyebrow: 'Binomial Theorem + Induction with Pascal’s Identity',
      title: 'Proof of the Degree Drop, $d!\\, a_d$ Constant Law, and Alternating Sum Formula',
      tone: 'blue',
      steps: [
        {
          heading: '1. Compute $\\Delta(X^j)$ via the Binomial Theorem to prove $\\deg(\\Delta P) = d - 1$',
          whyMove: 'By linearity of $\\Delta$, tracking how $\\Delta$ acts on each monomial $X^j$ exposes the exact new leading term $d\\, a_d X^{d-1}$.',
          lines: [
            {
              math: '\\Delta(X^j) = (X + 1)^j - X^j = j X^{j-1} + \\binom{j}{2} X^{j-2} + \\dots + 1 \\qquad (j \\ge 1), \\qquad \\Delta(1) = 0',
              reason: 'The highest powers $X^j - X^j$ cancel, leaving leading term $j X^{j-1}$ of degree $j - 1$.',
            },
            {
              math: '\\Delta P(X) = \\sum_{j=1}^{d} a_j \\Delta(X^j) = (d\\, a_d) X^{d-1} + (\\text{terms of degree } \\le d - 2)',
              reason: 'Since $d \\ge 1$ and $a_d \\neq 0$ in the characteristic-$0$ field $\\mathbb{Q}$, $d\\, a_d \\neq 0$, proving $\\deg(\\Delta P) = d - 1$ with leading coefficient $d\\, a_d$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Induct $d$ times to obtain $\\Delta^d P(X) = d!\\, a_d$ and $\\Delta^{d+1} P \\equiv 0$',
          whyMove: 'Each application of $\\Delta$ lowers degree by $1$ and multiplies the leading coefficient by the current degree.',
          lines: [
            {
              math: '\\operatorname{lc}(\\Delta^k P) = d(d - 1)\\cdots(d - k + 1)\\, a_d, \\qquad \\deg(\\Delta^k P) = d - k \\quad (0 \\le k \\le d)',
              reason: 'Inducting on $k$ using Step 1 tracks both the degree $d - k$ and leading coefficient at each step.',
            },
            {
              math: 'k = d \\implies (\\Delta^d P)(X) = d!\\, a_d \\; (\\text{constant}) \\implies (\\Delta^{d+1} P)(X) = d!\\, a_d - d!\\, a_d = 0',
              reason: 'After $d$ steps, the degree hits $0$ with constant value $d!\\, a_d$, and one further difference annihilates any constant.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Derive the closed-form alternating sum by induction on $k$',
          whyMove: 'Apply $(\\Delta^{k+1} P)(X) = (\\Delta^k P)(X + 1) - (\\Delta^k P)(X)$ to the inductive sum and merge matching shifts $P(X + j)$ using Pascal’s identity.',
          lines: [
            {
              math: 'k = 0:\\quad (\\Delta^0 P)(X) = P(X) = (-1)^0 \\binom{0}{0} P(X + 0)',
              reason: 'The base case $k = 0$ holds immediately by definition of $\\Delta^0 P = P$.',
            },
            {
              math: '(\\Delta^{k+1} P)(X) = \\sum_{j=0}^{k} (-1)^{k-j}\\binom{k}{j} P(X + j + 1) - \\sum_{j=0}^{k} (-1)^{k-j}\\binom{k}{j} P(X + j) = \\sum_{j=0}^{k+1} (-1)^{k+1-j}\\binom{k + 1}{j} P(X + j)',
              reason: 'Re-indexing the first sum and applying $\\binom{k}{j - 1} + \\binom{k}{j} = \\binom{k + 1}{j}$ proves the closed-form alternating sum for every $k \\ge 0$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def109-char0',
        label: 'Why characteristic $0$ mattered in Step 1:',
        prompt: 'In Step 1, we used $d\\, a_d \\neq 0$ to conclude $\\deg(\\Delta P) = d - 1$. What happens to $\\Delta(X^p)$ if we work over $\\mathbb{F}_p[X]$ instead of $\\mathbb{Q}[X]$?',
        answer: 'Over $\\mathbb{F}_p[X]$, $(X + 1)^p - X^p = (X^p + 1) - X^p = 1$ has degree $0$ instead of $p - 1$, because $p \\cdot 1 = 0$ annihilates the $X^{p-1}$ term (and every intermediate binomial coefficient $\\binom{p}{j}$ vanishes mod $p$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose $P(X) \\in \\mathbb{Q}[X]$ is integer-valued of degree $d$. Does its leading coefficient $a_d$ have to be an integer, or only $d!\\, a_d$?',
      answer: 'Only $d!\\, a_d$ must be an integer, not $a_d$ itself. Indeed, $P(X) = \\binom{X}{d}$ is integer-valued of degree $d$ with $a_d = 1/d! \\notin \\mathbb{Z}$ (for $d \\ge 2$), while $\\Delta^d P(0) = d!\\, a_d = 1 \\in \\mathbb{Z}$.',
    },
  },

  '10/thm-10.12': {
    intuition: {
      kind: 'key-tip',
      text: 'Just as Euclid manufactured one plus the product of a finite prime list to escape it, Schur evaluates $P$ at multiples of $P(0)$ times the product of any putative finite prime list in $\\mathcal{P}(P)$. Dividing out $P(0)$ leaves an integer congruent to $1$ modulo every listed prime, and non-constancy drives its absolute value past $1$, forcing a new prime divisor $p \\in \\mathcal{P}(P)$ outside the list.',
    },
    statementFlow: {
      label: 'Schur’s Theorem (Thm 10.12):',
      subtitle: 'for any non-constant polynomial $P(X) \\in \\mathbb{Z}[X]$',
      rows: [
        {
          badge: 'Def',
          title: 'Prime Divisor Set of Nonzero Values',
          parts: [
            { type: 'pill', math: '\\mathcal{P}(P) := \\{p \\text{ prime} : \\exists\\, n \\in \\mathbb{Z},\\; P(n) \\neq 0 \\;\\land\\; p \\mid P(n)\\}', tone: 'blue' },
          ],
        },
        {
          badge: 'Thm',
          title: 'Infinitude Guarantee',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P \\in \\mathbb{Z}[X],\\; \\deg P \\ge 1', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '|\\mathcal{P}(P)| = \\infty', tone: 'green' },
          ],
        },
        {
          badge: 'Cor',
          title: 'No Prime-Only Polynomial',
          parts: [
            { type: 'pill', math: '\\deg P \\ge 1', tone: 'violet' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, n \\in \\mathbb{Z}_{>0}:\\; |P(n)| \\text{ is composite}', tone: 'red' },
          ],
        },
      ],
      caption: 'Handle $P(0) = 0$ directly ($p \\mid P(p)$ for all large primes $p$), or shift to any integer $n$ with $P(n) \\neq 0$.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Harvesting new primes from $P(X) = X^2 + 2X + 4$ outside $\\{2, 3, 7\\}$ ($M = 42$)',
      caption: 'Evaluating at $X = n P(0) M = 1 \\cdot 4 \\cdot 42 = 168$ strips out $P(0) = 4$ and leaves $P(168)/4 = 7141 \\equiv 1 \\pmod{42}$ strictly greater than $1$.',
      arrowLabel: 'next step',
      nodes: [
        {
          math: 'P(0) = 4,\\; M = 2 \\cdot 3 \\cdot 7 = 42',
          sublabel: 'forbid $\\{2, 3, 7\\}$',
          tone: 'blue',
        },
        {
          math: 'X = 1 \\cdot P(0) M = 168',
          sublabel: 'choose $n = 1$',
          tone: 'violet',
        },
        {
          math: 'P(168) = 4(7056 + 84 + 1) = 4 \\cdot 7141',
          sublabel: '$P(168)/4 = 7141 \\equiv 1 \\pmod{42}$',
          tone: 'gold',
        },
        {
          math: '7141 = 37 \\cdot 193',
          sublabel: 'both $37, 193 \\notin \\{2, 3, 7\\}$',
          tone: 'green',
        },
      ],
      footer: 'Because $7141 > 1$ and $\\gcd(7141, 42) = 1$, every prime divisor of $7141$ divides $P(168) \\neq 0$ while escaping $\\{2, 3, 7\\}$.',
    },
    example: {
      heading: 'Compare Schur’s $P(0) \\neq 0$ construction against the $P(0) = 0$ shortcut:',
      setupMath: '\\text{(1) } P_1(X) = X^2 + 3X + 5 \\; (P_1(0) = 5,\\; M = 2 \\cdot 5 \\cdot 7 = 70); \\qquad \\text{(2) } P_2(X) = X^2 - 4X',
      branches: [
        {
          pillMath: 'P_1(1 \\cdot 5 \\cdot 70) = P_1(350) = 5(24500 + 210 + 1) = 5 \\cdot 24711, \\qquad 24711 = 3 \\cdot 8237',
          pillTone: 'blue',
          label: 'here $P_1(350)/5 = 24711 \\equiv 1 \\pmod{70}$ avoids $2, 5, 7$ and yields two new primes $3$ and $8237$ dividing $P_1(350)$',
        },
        {
          pillMath: 'P_2(0) = 0 \\implies P_2(X) = X(X - 4) \\implies p \\mid P_2(p) = p(p - 4) \\neq 0 \\quad (\\forall\\, \\text{prime } p \\ge 5)',
          pillTone: 'gold',
          label: 'when $P(0) = 0$, every prime $p$ larger than the finite set of roots of $P$ immediately belongs to $\\mathcal{P}(P)$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '3, 8237 \\in \\mathcal{P}(P_1) \\setminus \\{2, 5, 7\\}, \\qquad \\{p \\ge 5\\} \\subseteq \\mathcal{P}(P_2)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Apply Schur’s cofactor $P(n P(0) M)/P(0)$ to $P(X) = X^2 + 3$ ($P(0) = 3$) with forbidden primes $\\{2, 3\\}$ ($M = 6$) at $n = 1$. Compute the integer $P(18)/3$:',
        inputPrefix: '$P(18)/3 =$',
        acceptedAnswers: ['109'],
        correctFeedback: 'Correct: $P(18) = 18^2 + 3 = 327$, so $P(18)/3 = 327 / 3 = 109$, which is prime, congruent to $1 \\pmod{6}$, and outside $\\{2, 3\\}$.',
        wrongFeedback: 'Compute $P(1 \\cdot 3 \\cdot 6) = P(18) = 18^2 + 3$, then divide by $P(0) = 3$.',
        revealAnswer: 'Answer: $109$. Since $P(18) = 324 + 3 = 327 = 3 \\cdot 109$, we get $P(18)/3 = 109 \\equiv 1 \\pmod{6}$.',
      },
    },
    proof: {
      eyebrow: 'Constant-Term Factorization + Unbounded Growth $|P(n)| \\to \\infty$',
      title: 'Proof of Schur’s Theorem (1912)',
      tone: 'blue',
      steps: [
        {
          heading: '1. Dispose of the $P(0) = 0$ case immediately',
          whyMove: 'Separate $P(0) = 0$ before dividing by $P(0)$, since dividing by $0$ is illegal and $P(0) = 0$ already factors out $X$.',
          lines: [
            {
              math: 'P(0) = 0 \\xRightarrow{\\text{Thm 10.3(b)}} P(X) = X Q(X) \\quad (Q \\in \\mathbb{Z}[X] \\setminus \\{0\\})',
              reason: 'By the Factor Theorem in $\\mathbb{Z}[X]$, vanishing at $0$ pulls out a factor of $X$.',
            },
            {
              math: '\\#\\{n \\in \\mathbb{Z} : P(n) = 0\\} \\le \\deg P < \\infty \\implies \\text{for every sufficiently large prime } p:\\; P(p) \\neq 0 \\;\\land\\; p \\mid P(p)',
              reason: 'Since $P$ is non-constant, it has only finitely many roots (Thm 10.3(c)), so every prime $p$ above the largest root belongs to $\\mathcal{P}(P)$, making $\\mathcal{P}(P)$ infinite.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Assume $\\mathcal{P}(P)$ is finite when $P(0) \\neq 0$ and scale out $P(0)$',
          whyMove: 'Substitute $X = n P(0) M$ where $M$ is the product of all primes in $\\mathcal{P}(P)$: every non-constant term carries a factor $n P(0) M$, allowing $P(0)$ to factor out cleanly.',
          lines: [
            {
              math: '\\text{Suppose } \\mathcal{P}(P) = \\{p_1, \\dots, p_r\\}, \\quad M := p_1 p_2 \\cdots p_r \\; (M := 1 \\text{ if } r = 0), \\quad P(X) = P(0) + X Q(X)',
              reason: 'Separate the nonzero constant term $P(0)$ from the remaining terms $XQ(X)$ with $Q \\in \\mathbb{Z}[X]$ nonzero.',
            },
            {
              math: 'P\\bigl(n P(0) M\\bigr) = P(0)\\Bigl(1 + n M\\, Q\\bigl(n P(0) M\\bigr)\\Bigr) \\qquad (n \\in \\mathbb{Z}_{>0})',
              reason: 'Pulling out $P(0)$ yields the integer cofactor $1 + n M\\, Q(n P(0) M)$, which is congruent to $1 \\pmod{M}$ for every $n \\ge 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Use non-constancy to force cofactor magnitude $> 1$ and harvest a forbidden prime',
          whyMove: 'Send $n \\to \\infty$ so the integer cofactor $1 + n M\\, Q(n P(0) M)$ escapes $\\{-1, 0, 1\\}$ and is guaranteed to possess a prime divisor $p$.',
          lines: [
            {
              math: '\\deg P \\ge 1 \\implies \\lim_{n \\to \\infty} \\left|1 + n M\\, Q\\bigl(n P(0) M\\bigr)\\right| = \\lim_{n \\to \\infty} \\frac{|P(n P(0) M)|}{|P(0)|} = \\infty',
              reason: 'Because $P(0)M \\neq 0$ and the leading term of $P$ dominates as $|n| \\to \\infty$, there exists $n \\in \\mathbb{Z}_{>0}$ with $|1 + n M\\, Q(n P(0) M)| > 1$.',
            },
            {
              math: '\\exists\\text{ prime } p \\mid \\Bigl(1 + n M\\, Q\\bigl(n P(0) M\\bigr)\\Bigr) \\implies p \\mid P\\bigl(n P(0) M\\bigr) \\neq 0 \\implies p \\in \\mathcal{P}(P) \\implies p \\mid M',
              reason: 'Every integer with absolute value $> 1$ has a prime divisor $p$, which divides the nonzero value $P(n P(0) M)$ and thus lies in $\\mathcal{P}(P)$.',
            },
            {
              math: '1 + n M\\, Q\\bigl(n P(0) M\\bigr) \\equiv 1 \\pmod{M} \\;\\land\\; p \\mid M \\implies p \\mid 1 \\quad (\\bot)',
              reason: 'Since $p$ divides both $1 + n M\\, Q(n P(0) M)$ and $M$, $p$ must divide $1$, contradicting the assumption that $\\mathcal{P}(P)$ is finite.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1012-absgt1',
        label: 'Why magnitude $> 1$ must be proved explicitly:',
        prompt: 'In Step 3, what could go wrong if we simply plugged in $n = 1$ without invoking $|P(n P(0) M)/P(0)| \\to \\infty$?',
        answer: 'At a small value like $n = 1$, the cofactor $P(n P(0) M)/P(0)$ could land on $\\pm 1$ (for instance, $P(X) = 1 - X$ with $P(0) = 1, M = 2, n = 1$ gives $P(2)/1 = -1$, which has no prime divisors). Sending $n \\to \\infty$ guarantees magnitude $> 1$ so a prime factor $p$ exists.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Schur’s Theorem immediately imply that no non-constant polynomial $P(X) \\in \\mathbb{Z}[X]$ can satisfy $P(n)$ is prime for every $n \\in \\mathbb{Z}_{>0}$?',
      answer: 'Even simpler than Schur, pick any $n_0 \\ge 1$ with $|P(n_0)| = p$ prime (if none exists, $P$ already fails); then Theorem 10.4 gives $p \\mid P(n_0 + kp)$ for every $k \\ge 1$, and because $|P(n_0 + kp)| \\to \\infty$ as $k \\to \\infty$, for large $k$ we have $|P(n_0 + kp)| > p$ divisible by $p$, hence composite.',
    },
  },

  '10/thm-10.22': {
    intuition: {
      kind: 'basic',
      text: 'The classic factorial block $n! + 2, \\dots, n! + n$ makes $n - 1$ consecutive integers composite, yet some entries (like $4! + 2 = 26 = 2 \\cdot 13$) stay squarefree. Choosing $n$ distinct primes and solving the simultaneous CRT congruences placing each of $x + 1, \\dots, x + n$ divisible by its own prime $k$-th power produces infinitely many arbitrarily large positive integers $x$ with full $k$-th-power divisibility across the run.',
    },
    statementFlow: {
      label: 'CRT Prime-Power Block Construction (Thm 10.22):',
      subtitle: 'for any integers $n \\ge 1$ and $k \\ge 2$',
      rows: [
        {
          badge: '(1)',
          title: 'Input Parameters',
          parts: [
            { type: 'pill', math: 'n \\ge 1,\\; k \\ge 2', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\text{infinitely many } x \\in \\mathbb{Z}_{>0}', tone: 'violet' },
          ],
        },
        {
          badge: '(2)',
          title: 'Consecutive Block Property',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x + 1,\\; x + 2,\\; \\dots,\\; x + n', tone: 'gold' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\text{each divisible by a prime } k\\text{-th power}', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Immediate Consequence',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\forall\\, i \\in \\{1, \\dots, n\\}:\\; x + i \\text{ is composite and non-}k\\text{-th-power-free}', tone: 'green' },
          ],
        },
      ],
      caption: 'Unlike the factorial block $n! + 2, \\dots, n! + n$, CRT assigns $n$ pairwise coprime prime $k$-th powers across the offsets $1, \\dots, n$.',
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Disjoint prime-square assignment on $(7299, 7300, 7301)$ vs. naive factorial block $(26, 27, 28)$',
      caption: 'Solving $x \\equiv -1 \\pmod{3^2}$, $x \\equiv -2 \\pmod{5^2}$, $x \\equiv -3 \\pmod{7^2}$ yields $x_0 = 7298 \\pmod{11025}$, assigning an independent prime square to each consecutive entry.',
      rows: [
        {
          label: '$x_0 + 1 = 7299$',
          items: [
            { math: '3^2', tone: 'blue', highlight: true },
            { math: '811', tone: 'violet' },
          ],
          note: 'targeted by $p_1^2 = 9$',
        },
        {
          label: '$x_0 + 2 = 7300$',
          items: [
            { math: '5^2', tone: 'green', highlight: true },
            { math: '2^2 \\cdot 73', tone: 'violet' },
          ],
          note: 'targeted by $p_2^2 = 25$',
        },
        {
          label: '$x_0 + 3 = 7301$',
          items: [
            { math: '7^2', tone: 'gold', highlight: true },
            { math: '149', tone: 'violet' },
          ],
          note: 'targeted by $p_3^2 = 49$',
        },
        {
          label: 'Factorial $4! + 2 = 26$',
          items: [
            { math: '2^1', tone: 'red', highlight: true },
            { math: '13^1', tone: 'red' },
          ],
          note: 'squarefree: factorial block fails $k = 2$',
        },
      ],
      takeawayMath: 'x = 7298 + 11025\\, t \\; (t \\ge 1) \\implies 3^2 \\mid (x + 1),\\quad 5^2 \\mid (x + 2),\\quad 7^2 \\mid (x + 3)',
      takeawayNote: 'Adding any positive multiple of $M = 3^2 \\cdot 5^2 \\cdot 7^2 = 11025$ generates infinitely many triple runs with identical prime-square divisibility.',
    },
    example: {
      heading: 'Construct infinitely many pairs of consecutive integers each divisible by a prime cube ($n = 2, k = 3$):',
      setupMath: 'n = 2,\\; k = 3,\\; p_1 = 2,\\; p_2 = 3 \\implies M = 2^3 \\cdot 3^3 = 8 \\cdot 27 = 216',
      branches: [
        {
          pillMath: 'x \\equiv -1 \\equiv 7 \\pmod{8}, \\qquad x \\equiv -2 \\equiv 25 \\pmod{27} \\implies x_0 = 79 \\pmod{216}',
          pillTone: 'blue',
          label: 'write $x = 27s + 25 \\equiv 3s + 1 \\equiv 7 \\pmod{8} \\implies 3s \\equiv 6 \\implies s = 2$, giving $x_0 = 27(2) + 25 = 79$',
        },
        {
          pillMath: 't = 0:\\; (80, 81) = (2^3 \\cdot 10,\\; 3^3 \\cdot 3); \\qquad t = 1:\\; x = 295 \\implies (296, 297) = (2^3 \\cdot 37,\\; 3^3 \\cdot 11)',
          pillTone: 'gold',
          label: 'lifting by $tM = 216t$ ($t \\ge 1$) produces infinitely many pairs strictly above $M = 216$',
        },
      ],
      conclusion: {
        connector: 'produce',
        pillMath: 'x = 79 + 216t \\; (t \\ge 0) \\implies 2^3 \\mid (x + 1) \\;\\land\\; 3^3 \\mid (x + 2)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $n = 2$ and $k = 2$ using primes $p_1 = 2$ and $p_2 = 5$, find the smallest positive integer $x$ such that $2^2 \\mid (x + 1)$ and $5^2 \\mid (x + 2)$:',
        inputPrefix: 'Smallest $x =$',
        acceptedAnswers: ['23'],
        correctFeedback: 'Correct: $x \\equiv -2 \\equiv 23 \\pmod{25}$ already satisfies $23 \\equiv 3 \\equiv -1 \\pmod{4}$, giving consecutive pair $(24, 25) = (2^2 \\cdot 6,\\; 5^2 \\cdot 1)$.',
        wrongFeedback: 'Solve $x \\equiv -1 \\pmod{4}$ and $x \\equiv -2 \\pmod{25}$; start by testing the least positive residue $23 \\pmod{25}$.',
        revealAnswer: 'Answer: $23$. Checking $x = 23$: $23 + 1 = 24 = 4 \\cdot 6$ and $23 + 2 = 25 = 5^2$.',
      },
    },
    proof: {
      eyebrow: 'Infinitude of Primes (Thm 2.9) + Chinese Remainder Theorem (Thm 4.7)',
      title: 'Proof of Arbitrarily Long $k$-th-Power-Divisible Consecutive Blocks',
      tone: 'blue',
      steps: [
        {
          heading: '1. Select $n$ distinct primes and form pairwise-coprime $k$-th-power moduli',
          whyMove: 'To invoke the Chinese Remainder Theorem on $n$ simultaneous congruences, the $n$ moduli must be pairwise coprime, which distinct primes guarantee.',
          lines: [
            {
              math: 'p_1 < p_2 < \\dots < p_n \\text{ distinct primes (exist by Thm 2.9)}',
              reason: 'Because infinitely many primes exist, we can pick $n$ distinct primes for any given $n \\ge 1$.',
            },
            {
              math: 'i_1 \\neq i_2 \\implies p_{i_1} \\neq p_{i_2} \\implies \\gcd\\bigl(p_{i_1}^k,\\, p_{i_2}^k\\bigr) = 1',
              reason: 'Two powers of distinct primes share no common prime divisor, so the moduli $p_1^k, \\dots, p_n^k$ are pairwise coprime.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Solve the CRT system $x \\equiv -i \\pmod{p_i^k}$ for $1 \\le i \\le n$',
          whyMove: 'Encode $p_i^k \\mid (x + i)$ as a linear congruence on the single unknown $x$ so CRT produces a full arithmetic progression of solutions.',
          lines: [
            {
              math: '\\forall\\, i \\in \\{1, \\dots, n\\}:\\; x \\equiv -i \\pmod{p_i^k} \\xRightarrow{\\text{Thm 4.7}} \\exists!\\, x_0 \\in \\Bigl\\{0, 1, \\dots, \\prod_{i=1}^{n} p_i^k - 1\\Bigr\\} \\text{ solving all } n \\text{ congruences}',
              reason: 'By the Chinese Remainder Theorem, the system has a unique solution modulo $\\prod_{i=1}^n p_i^k$.',
              highlight: true,
            },
            {
              math: 'x_t := x_0 + t\\prod_{i=1}^{n} p_i^k \\; (t \\in \\mathbb{Z}_{\\ge 1}) \\implies x_t + i \\equiv x_0 + i \\equiv -i + i = 0 \\pmod{p_i^k} \\implies p_i^k \\mid (x_t + i)',
              reason: 'Shifting $x_0$ by any multiple of $\\prod_{i=1}^n p_i^k$ preserves every congruence modulo $p_i^k$, yielding infinitely many positive integers $x_t$.',
            },
          ],
        },
        {
          heading: '3. Verify strict positivity and compositeness for every $t \\ge 1$',
          lines: [
            {
              math: 't \\ge 1,\\; x_0 \\ge 0 \\implies x_t = x_0 + t\\prod_{i=1}^{n} p_i^k \\ge \\prod_{i=1}^{n} p_i^k \\implies x_t + i > \\prod_{i=1}^{n} p_i^k \\ge p_i^k \\ge 2^2 = 4',
              reason: 'Taking $t \\ge 1$ ensures $x_t > 0$ and $x_t + i > p_i^k$ (and since $k \\ge 2$, every positive multiple of $p_i^k$ is already composite).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1022-reusedprime',
        label: 'Why primes cannot be reused:',
        prompt: 'Suppose someone tries to build $n = 2, k = 2$ by asking $2^2 \\mid (x + 1)$ and $2^2 \\mid (x + 2)$ using the single prime $2$. Why does that system have no solution?',
        answer: 'The two congruences demand $x \\equiv -1 \\pmod{4}$ and $x \\equiv -2 \\pmod{4}$ simultaneously, which implies $-1 \\equiv -2 \\pmod{4}$, or $4 \\mid 1$, impossible. Using distinct primes guarantees $\\gcd(p_i^k, p_j^k) = 1$, preventing compatibility conflicts.',
      },
    ],
    thinkPrompt: {
      question: 'Think: how would you upgrade Theorem 10.22 so that every one of the $n$ consecutive integers $x + 1, \\dots, x + n$ is divisible by at least $m$ distinct prime $k$-th powers (not just one)?',
      answer: 'Pick $n m$ pairwise distinct primes partitioned into $n$ disjoint pools $P_1, \\dots, P_n$ of size $m$ each, and set $m_i := \\prod_{p \\in P_i} p^k$. Because the $n$ pools are disjoint, the moduli $m_1, \\dots, m_n$ remain pairwise coprime, so CRT solves $x \\equiv -i \\pmod{m_i}$ ($1 \\le i \\le n$) with infinitely many solutions.',
    },
  },

  '10/def-10.13': {
    intuition: {
      kind: 'basic',
      text: 'In $\\mathbb{Q}[X]$, any nonzero rational constant is an invertible unit, so scaling $P(X)$ by $6$ does not count as factoring. In $\\mathbb{Z}[X]$, however, only $\\pm 1$ are units, so pulling out the scalar content $c(P) = \\gcd(|a_0|, \\dots, |a_n|)$ splits every integer polynomial cleanly into its numerical part $c(P)$ and its primitive core $P_0(X)$.',
    },
    statementFlow: {
      label: 'Content, Primitivity, and Ring-Sensitive Irreducibility (Def 10.13):',
      subtitle: 'separating scalar factors from positive-degree factors',
      rows: [
        {
          badge: '(1)',
          title: 'Content & Primitive Decomposition',
          highlight: true,
          parts: [
            { type: 'pill', math: 'c(P) := \\gcd(|a_0|, |a_1|, \\dots, |a_n|) \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'P(X) = c(P)\\, P_0(X), \\quad c(P_0) = 1 \\; (\\text{primitive})', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Rational Content Extension',
          parts: [
            { type: 'pill', math: 'G \\in \\mathbb{Q}[X] \\setminus \\{0\\}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists!\\, c(G) \\in \\mathbb{Q}_{>0},\\; G_0 \\in \\mathbb{Z}[X] \\text{ primitive}:\\; G(X) = c(G)\\, G_0(X)', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Irreducibility in $\\mathbb{Q}[X]$ vs. $\\mathbb{Z}[X]$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\mathbb{Q}[X]:\\; P \\neq GH \\; (\\deg G, \\deg H \\ge 1)', tone: 'gold' },
            { type: 'connector', text: 'vs.' },
            { type: 'pill', math: '\\mathbb{Z}[X]:\\; P = GH \\implies G = \\pm 1 \\;\\lor\\; H = \\pm 1', tone: 'green' },
          ],
        },
      ],
      caption: 'For a polynomial $P \\in \\mathbb{Z}[X]$ with $c(P) > 1$ (like $10X^2 - 15X + 25$), $P$ can be irreducible in $\\mathbb{Q}[X]$ yet reducible in $\\mathbb{Z}[X]$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Content, primitive shadow, and irreducibility across five contrasting polynomials',
      caption: 'Notice how scalar content $c(P) > 1$ breaks irreducibility in $\\mathbb{Z}[X]$ while leaving irreducibility in $\\mathbb{Q}[X]$ untouched.',
      headers: ['Polynomial', 'Content $c$', 'Primitive shadow', 'In $\\mathbb{Q}[X]$', 'In $\\mathbb{Z}[X]$'],
      rows: [
        { cells: ['$10X^2 - 15X + 25$', '$5$', '$2X^2 - 3X + 5$', 'Irreducible ($\\Delta = -31 < 0$)', 'Reducible: $5(2X^2 - 3X + 5)$'], highlight: true },
        { cells: ['$2X^2 - 3X + 5$', '$1$ (primitive)', '$2X^2 - 3X + 5$', 'Irreducible', 'Irreducible'] },
        { cells: ['$4X^2 - 9$', '$1$ (primitive)', '$4X^2 - 9$', 'Reducible: $(2X - 3)(2X + 3)$', 'Reducible: $(2X - 3)(2X + 3)$'] },
        { cells: ['$7$ (constant prime)', '$7$', '$1$', 'Unit (neither)', 'Irreducible in $\\mathbb{Z}[X]$'], highlight: true },
        { cells: ['$\\frac{4}{9}X^2 - \\frac{2}{3}X + \\frac{10}{9}$', '$\\frac{2}{9}$', '$2X^2 - 3X + 5$', 'Irreducible', 'Not in $\\mathbb{Z}[X]$'] },
      ],
      footer: 'Row 4 illustrates a subtle algebra point: a prime integer $7$ is an irreducible element of $\\mathbb{Z}[X]$, whereas in $\\mathbb{Q}[X]$ it is an invertible unit.',
    },
    example: {
      heading: 'Extract the rational content of $G(X) \\in \\mathbb{Q}[X]$ and contrast $\\mathbb{Q}[X]$ vs. $\\mathbb{Z}[X]$ on $14X^2 + 21$:',
      setupMath: 'G(X) = \\frac{9}{10}X^3 - \\frac{3}{4}X^2 + \\frac{15}{8}X - \\frac{3}{2}, \\qquad P(X) = 14X^2 + 21',
      branches: [
        {
          pillMath: '40\\, G(X) = 36X^3 - 30X^2 + 75X - 60 = 3(12X^3 - 10X^2 + 25X - 20) \\implies G(X) = \\frac{3}{40}(12X^3 - 10X^2 + 25X - 20)',
          pillTone: 'blue',
          label: 'multiply by $\\operatorname{lcm}(10, 4, 8, 2) = 40$, pull out $\\gcd(36, 30, 75, 60) = 3$, and divide back to isolate $c(G) = 3/40$ and primitive $G_0$',
        },
        {
          pillMath: 'P(X) = 7(2X^2 + 3): \\quad \\text{irreducible in } \\mathbb{Q}[X] \\; (7 \\in \\mathbb{Q}^\\times,\\; \\Delta < 0), \\quad \\text{reducible in } \\mathbb{Z}[X] \\; (7 \\neq \\pm 1)',
          pillTone: 'gold',
          label: 'the scalar factor $7$ is trivial in $\\mathbb{Q}[X]$ yet counts as a proper non-unit factor in $\\mathbb{Z}[X]$',
        },
      ],
      conclusion: {
        connector: 'separate',
        pillMath: 'c(G) = \\frac{3}{40}, \\qquad c(P) = 7 > 1 \\implies \\text{irred in } \\mathbb{Q}[X],\\; \\text{red in } \\mathbb{Z}[X]',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the integer content $c(P)$ of $P(X) = 18X^3 - 42X^2 + 30X - 12 \\in \\mathbb{Z}[X]$:',
        inputPrefix: '$c(P) =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $\\gcd(18, 42, 30, 12) = 6$, factoring $P(X) = 6(3X^3 - 7X^2 + 5X - 2)$ with primitive core $3X^3 - 7X^2 + 5X - 2$.',
        wrongFeedback: 'Compute $\\gcd(18, 42, 30, 12)$ across all four coefficient magnitudes.',
        revealAnswer: 'Answer: $6$. Since $18 = 6 \\cdot 3$, $42 = 6 \\cdot 7$, $30 = 6 \\cdot 5$, $12 = 6 \\cdot 2$ and $\\gcd(3, 7, 5, 2) = 1$, we get $c(P) = 6$.',
      },
    },
    proof: {
      eyebrow: 'Multi-Argument $\\gcd$ Properties + Sign-Normalized Uniqueness',
      title: 'Existence and Uniqueness of the Content-Primitive Decomposition',
      tone: 'blue',
      steps: [
        {
          heading: '1. Establish existence and uniqueness of $P = c(P) P_0$ for nonzero $P \\in \\mathbb{Z}[X]$',
          whyMove: 'Divide every coefficient by $c(P) > 0$, then test any second positive-scalar primitive decomposition $P = c\' P\'_0$ by taking $\\gcd$ of all coefficients.',
          lines: [
            {
              math: 'P_0(X) := \\frac{a_n}{c(P)} X^n + \\dots + \\frac{a_1}{c(P)} X + \\frac{a_0}{c(P)} \\in \\mathbb{Z}[X], \\qquad P(X) = c(P)\\, P_0(X)',
              reason: 'Since $c(P) = \\gcd(|a_0|, \\dots, |a_n|) > 0$ divides every coefficient of $P$, every scaled coefficient lies in $\\mathbb{Z}$.',
            },
            {
              math: 'c(P_0) = \\gcd\\!\\left(\\frac{|a_0|}{c(P)}, \\dots, \\frac{|a_n|}{c(P)}\\right) = \\frac{\\gcd(|a_0|, \\dots, |a_n|)}{c(P)} = 1',
              reason: 'Factoring $c(P) > 0$ out of a multi-argument $\\gcd$ leaves $\\gcd = 1$, proving $P_0$ is primitive.',
            },
            {
              math: 'P = c\'\\, P\'_0 \\; (c\' \\in \\mathbb{Z}_{>0},\\; c(P\'_0) = 1) \\implies c(P) = c(c\'\\, P\'_0) = c\'\\, c(P\'_0) = c\' \\implies P\'_0 = P_0',
              reason: 'Positivity of $c\'$ forces $c\' = c(P)$ and canceling $c(P) > 0$ in $\\mathbb{Z}[X]$ forces $P\'_0 = P_0$ (uniqueness up to sign if negative scalars are permitted).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Extend uniquely to nonzero rational polynomials $G \\in \\mathbb{Q}[X]$',
          whyMove: 'Clear all denominators with a positive integer $c_1$, decompose the resulting integer polynomial $c_1 G \\in \\mathbb{Z}[X]$ via Step 1, and set $c(G) := c(c_1 G)/c_1$.',
          lines: [
            {
              math: 'c_1 := \\operatorname{lcm}(\\text{denominators of } G) \\in \\mathbb{Z}_{>0} \\implies c_1 G \\in \\mathbb{Z}[X] \\setminus \\{0\\}',
              reason: 'Multiplying by the positive LCM of all coefficient denominators moves $G$ into $\\mathbb{Z}[X]$.',
            },
            {
              math: 'c_1 G = c(c_1 G)\\, G_0 \\implies G = \\frac{c(c_1 G)}{c_1} G_0 = c(G)\\, G_0 \\quad (c(G) \\in \\mathbb{Q}_{>0},\\; G_0 \\in \\mathbb{Z}[X] \\text{ primitive})',
              reason: 'Dividing back by $c_1$ yields the positive rational content $c(G) = c(c_1 G)/c_1$ and primitive shadow $G_0 \\in \\mathbb{Z}[X]$.',
              highlight: true,
            },
            {
              math: 'r_1 G_1 = r_2 G_2 \\; (r_1, r_2 \\in \\mathbb{Q}_{>0}) \\xrightarrow{\\times m \\in \\mathbb{Z}_{>0}} (m r_1) G_1 = (m r_2) G_2 \\text{ in } \\mathbb{Z}[X] \\implies r_1 = r_2 \\;\\land\\; G_1 = G_2',
              reason: 'Clearing the denominators of any two competing positive rational contents $r_1, r_2$ with a positive integer $m$ and invoking Step 1 uniqueness forces $m r_1 = m r_2$ and $G_1 = G_2$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def1013-monic',
        label: 'Monic implies primitive:',
        prompt: 'Why is every monic polynomial $P(X) \\in \\mathbb{Z}[X]$ automatically primitive?',
        answer: 'Its leading coefficient is $a_n = 1$, and $c(P) = \\gcd(|a_0|, \\dots, |a_{n-1}|, 1)$ divides $1$ while being a positive integer, forcing $c(P) = 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: is a primitive polynomial $P \\in \\mathbb{Z}[X]$ guaranteed to be irreducible in $\\mathbb{Z}[X]$, or can a primitive polynomial still be reducible?',
      answer: 'Primitivity only eliminates constant factors $> 1$; it says nothing about positive-degree factors. For example, $P(X) = X^2 - 1 = (X - 1)(X + 1)$ and $4X^2 - 9 = (2X - 3)(2X + 3)$ are both primitive ($c = 1$) yet reducible in both $\\mathbb{Z}[X]$ and $\\mathbb{Q}[X]$.',
    },
  },

  '10/lem-10.14': {
    intuition: {
      kind: 'key-tip',
      text: 'Could a rational factorization of $P \\in \\mathbb{Z}[X]$ hide irreducible fractions that refuse to clear into $\\mathbb{Z}[X]$? Gauss’s Lemma rules that out completely: reducing modulo any prime turns $\\mathbb{Z}[X]$ into a polynomial ring over a prime field with no zero divisors, where two nonzero (primitive) polynomials can never multiply to $0$, forcing $c(AB) = c(A)c(B)$ and clearing every rational denominator cleanly.',
    },
    statementFlow: {
      label: 'Gauss’s Lemma Chain (Lem 10.14):',
      subtitle: 'connecting primitivity, content multiplicativity, and $\\mathbb{Q}[X] \\leftrightarrow \\mathbb{Z}[X]$ factoring',
      rows: [
        {
          badge: '(a)',
          title: 'Primitive Closure',
          highlight: true,
          parts: [
            { type: 'pill', math: 'A, B \\in \\mathbb{Z}[X] \\text{ primitive}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'AB \\text{ is primitive} \\; (c(AB) = 1)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Multiplicativity of Content',
          parts: [
            { type: 'pill', math: 'A, B \\in \\mathbb{Z}[X] \\setminus \\{0\\}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'c(AB) = c(A)\\, c(B)', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Denominator-Clearing Equivalence',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P = GH \\text{ in } \\mathbb{Q}[X] \\; (P \\in \\mathbb{Z}[X])', tone: 'violet' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, \\alpha\\beta = 1:\\; P = (\\alpha G)(\\beta H) \\text{ in } \\mathbb{Z}[X]', tone: 'green' },
          ],
        },
      ],
      caption: 'Consequently, a primitive $P \\in \\mathbb{Z}[X]$ is irreducible in $\\mathbb{Q}[X]$ if and only if it is irreducible in $\\mathbb{Z}[X]$.',
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Minimal surviving index at $p = 3$ for $A = 3X^2 + 2X + 6$ and $B = 6X^2 + 5X + 3$',
      caption: 'Four of the five coefficients of $D = AB$ are divisible by $3$, yet the single product coefficient at index $i_0 + j_0 = 1 + 1 = 2$ survives mod $3$ as $a_1 b_1 = 2 \\cdot 5 \\equiv 1 \\not\\equiv 0 \\pmod{3}$.',
      rows: [
        {
          label: '$A(X)$ (primitive)',
          items: [
            { math: 'a_0 = 6 \\equiv 0', tone: 'blue' },
            { math: 'a_1 = 2 \\not\\equiv 0', tone: 'green', highlight: true },
            { math: 'a_2 = 3 \\equiv 0', tone: 'blue' },
          ],
          note: 'minimal index $i_0 = 1$',
        },
        {
          label: '$B(X)$ (primitive)',
          items: [
            { math: 'b_0 = 3 \\equiv 0', tone: 'blue' },
            { math: 'b_1 = 5 \\not\\equiv 0', tone: 'green', highlight: true },
            { math: 'b_2 = 6 \\equiv 0', tone: 'blue' },
          ],
          note: 'minimal index $j_0 = 1$',
        },
        {
          label: '$D(X) = A(X)B(X)$',
          items: [
            { math: 'd_0 = 18', tone: 'violet' },
            { math: 'd_1 = 36', tone: 'violet' },
            { math: 'd_2 = 55 \\equiv 1', tone: 'gold', highlight: true },
            { math: 'd_3 = 27', tone: 'violet' },
            { math: 'd_4 = 18', tone: 'violet' },
          ],
          note: 'sole survivor at $d_{i_0 + j_0} = d_2$',
        },
      ],
      takeawayMath: 'd_2 = a_2 b_0 + a_1 b_1 + a_0 b_2 = (3)(3) + (2)(5) + (6)(6) = 9 + 10 + 36 = 55 \\equiv 2 \\cdot 5 \\equiv 1 \\pmod{3}',
      takeawayNote: 'Every pair $(i, j)$ with $i + j = 2$ other than $(1, 1)$ hits either $i < 1$ ($3 \\mid a_0$) or $j < 1$ ($3 \\mid b_0$), leaving $a_1 b_1$ unharmed mod $3$.',
    },
    example: {
      heading: 'Verify content multiplicativity (b) and clear a fractional $\\mathbb{Q}[X]$ factorization into $\\mathbb{Z}[X]$ via (c):',
      setupMath: '\\text{(1) } A = 4X + 6,\\; B = 9X - 15; \\qquad \\text{(2) } P(X) = 6X^2 + 11X - 10 = \\left(\\frac{9}{4}X - \\frac{3}{2}\\right)\\!\\left(\\frac{8}{3}X + \\frac{20}{3}\\right)',
      branches: [
        {
          pillMath: 'c(A) = 2,\\; c(B) = 3; \\qquad AB = 36X^2 - 6X - 90 \\implies c(AB) = \\gcd(36, 6, 90) = 6 = 2 \\cdot 3',
          pillTone: 'blue',
          label: 'the primitive parts $(2X + 3)(3X - 5) = 6X^2 - X - 15$ stay primitive, locking $c(AB) = c(A)c(B)$',
        },
        {
          pillMath: 'G = \\frac{3}{4}(3X - 2),\\; H = \\frac{4}{3}(2X + 5) \\implies \\alpha = \\frac{4}{3},\\; \\beta = \\frac{3}{4} \\implies P = (3X - 2)(2X + 5) \\in \\mathbb{Z}[X]',
          pillTone: 'gold',
          label: 'the fractional contents $\\frac{3}{4}$ and $\\frac{4}{3}$ multiply to $c(P) = 1$, so reciprocal rescaling removes every denominator',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'c(AB) = c(A)c(B), \\qquad P = (\\alpha G)(\\beta H) \\in \\mathbb{Z}[X]',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using Gauss’s Lemma part (b), compute the content $c(AB)$ for $A(X) = 6X^2 - 10X + 14$ and $B(X) = 15X + 25$ without multiplying out $AB$:',
        inputPrefix: '$c(AB) =$',
        acceptedAnswers: ['10'],
        correctFeedback: 'Correct: $c(A) = \\gcd(6, 10, 14) = 2$ and $c(B) = \\gcd(15, 25) = 5$, so Gauss’s Lemma gives $c(AB) = 2 \\cdot 5 = 10$.',
        wrongFeedback: 'Compute $c(A) = \\gcd(6, 10, 14)$ and $c(B) = \\gcd(15, 25)$ separately, then multiply them.',
        revealAnswer: 'Answer: $10$. Here $c(A) = 2$ and $c(B) = 5$, so $c(AB) = c(A)c(B) = 10$.',
      },
    },
    proof: {
      eyebrow: 'Reduction Modulo Prime $p$ in $\\mathbb{F}_p[X]$ + Rational Content Scaling',
      title: 'Proof of Gauss’s Lemma and $\\mathbb{Q}[X] \\leftrightarrow \\mathbb{Z}[X]$ Factorization Transfer',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove part (a): the product $AB$ of two primitive polynomials is primitive',
          whyMove: 'Reduce coefficients modulo an arbitrary prime $p$ into the integral domain $\\mathbb{F}_p[X]$: primitivity keeps $\\overline{A} \\neq 0$ and $\\overline{B} \\neq 0$, so their product $\\overline{AB} = \\overline{A}\\,\\overline{B}$ cannot vanish modulo $p$.',
          lines: [
            {
              math: 'c(A) = c(B) = 1 \\implies \\forall\\text{ prime } p:\\; \\overline{A} \\neq 0 \\;\\land\\; \\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X]',
              reason: 'A prime $p$ divides every coefficient of an integer polynomial iff its reduction modulo $p$ is the zero polynomial in $\\mathbb{F}_p[X]$.',
            },
            {
              math: '\\operatorname{lc}(\\overline{A}) \\neq 0,\\; \\operatorname{lc}(\\overline{B}) \\neq 0 \\text{ in field } \\mathbb{F}_p \\implies \\operatorname{lc}(\\overline{A}\\,\\overline{B}) = \\operatorname{lc}(\\overline{A})\\operatorname{lc}(\\overline{B}) \\neq 0',
              reason: 'Because $\\mathbb{F}_p$ has no zero divisors, the leading terms of $\\overline{A}$ and $\\overline{B}$ cannot cancel (equivalently, the minimal surviving-index product in the visual table stays nonzero mod $p$).',
            },
            {
              math: '\\forall\\text{ prime } p:\\; \\overline{AB} = \\overline{A}\\,\\overline{B} \\neq 0 \\text{ in } \\mathbb{F}_p[X] \\implies \\forall\\, p:\\; p \\nmid c(AB) \\implies c(AB) = 1',
              reason: 'Since no prime divides $c(AB) \\in \\mathbb{Z}_{>0}$, we must have $c(AB) = 1$, proving $AB$ is primitive.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Deduce part (b): $c(AB) = c(A)\\, c(B)$ for all nonzero $A, B \\in \\mathbb{Z}[X]$',
          lines: [
            {
              math: 'A = c(A) A_0,\\; B = c(B) B_0 \\; (A_0, B_0 \\text{ primitive}) \\implies AB = c(A)c(B)\\,(A_0 B_0)',
              reason: 'Factor out the positive contents of $A$ and $B$ via Def 10.13.',
            },
            {
              math: 'c(A_0 B_0) = 1 \\; (\\text{Part (a)}) \\implies c(AB) = c(A)c(B)\\, c(A_0 B_0) = c(A)c(B)',
              reason: 'Because $A_0 B_0$ is primitive and $c(A)c(B) > 0$, uniqueness of content decomposition gives $c(AB) = c(A)c(B)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove part (c): transfer $P = GH$ from $\\mathbb{Q}[X]$ into $\\mathbb{Z}[X]$',
          whyMove: 'Express $G$ and $H$ as positive rational contents times primitive shadows $G_0, H_0 \\in \\mathbb{Z}[X]$; primitivity of $G_0 H_0$ forces $c(G)c(H)$ to equal the integer $c(P)$.',
          lines: [
            {
              math: 'P \\neq 0:\\quad P = c(P) P_0,\\quad G = c(G) G_0,\\quad H = c(H) H_0 \\quad (c(G), c(H) \\in \\mathbb{Q}_{>0},\\; P_0, G_0, H_0 \\text{ primitive})',
              reason: 'Apply rational content decomposition (Def 10.13) to $G, H \\in \\mathbb{Q}[X]$ (if $P = 0$, say $G = 0$, pick $\\beta \\in \\mathbb{Z}_{>0}$ clearing denominators of $H$ and $\\alpha = 1/\\beta$).',
            },
            {
              math: 'c(P)\\, P_0 = c(G)c(H)\\,(G_0 H_0) \\xRightarrow{c(G_0 H_0) = 1} c(G)c(H) = c(P) \\in \\mathbb{Z}_{>0}',
              reason: 'By Part (a), $G_0 H_0$ is primitive; uniqueness of rational content decomposition (Def 10.13) forces $c(G)c(H) = c(P) \\in \\mathbb{Z}_{>0}$.',
              highlight: true,
            },
            {
              math: '\\alpha := c(H),\\; \\beta := \\frac{1}{c(H)} \\implies \\alpha\\beta = 1,\\quad \\alpha G = c(P) G_0 \\in \\mathbb{Z}[X],\\quad \\beta H = H_0 \\in \\mathbb{Z}[X],\\quad P = (\\alpha G)(\\beta H)',
              reason: 'Rescaling by $\\alpha, \\beta$ moves both factors into $\\mathbb{Z}[X]$ with the same degrees; when $c(P) = 1$, no constant factor $\\neq \\pm 1$ can divide $P$, equating irreducibility over $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem1014-monicfactor',
        label: 'Immediate monic-factor corollary:',
        prompt: 'Suppose a monic polynomial $P \\in \\mathbb{Z}[X]$ factors as $P = GH$ in $\\mathbb{Q}[X]$ with $G, H$ monic. How does Gauss’s Lemma force $G$ and $H$ themselves to lie in $\\mathbb{Z}[X]$?',
        answer: 'By part (c), $P = (\\alpha G)(\\beta H)$ with $\\alpha G, \\beta H \\in \\mathbb{Z}[X]$ and $\\alpha\\beta = 1$. Since $G$ and $H$ are monic, the leading coefficients of $\\alpha G$ and $\\beta H$ are $\\alpha \\in \\mathbb{Z}$ and $\\beta \\in \\mathbb{Z}$. From $\\alpha\\beta = 1$ in $\\mathbb{Z}$, we get $\\alpha = \\beta = \\pm 1$, forcing $G, H \\in \\mathbb{Z}[X]$ (the exact mechanism behind Thm 10.19(a)).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the proof of Gauss’s Lemma part (a) rely on working over $\\mathbb{Z}$ (where prime ideals give integral domains $\\mathbb{F}_p$), and does the product of two primitive polynomials stay primitive over $\\mathbb{Z}[X]$ even if one polynomial has negative leading coefficient?',
      answer: 'Yes: content $c(P) = \\gcd(|a_0|, \\dots, |a_n|)$ depends only on coefficient magnitudes, and negating a polynomial changes neither primitivity nor non-vanishing modulo any prime $p$. The essential ingredient is that $\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors, which makes $\\mathbb{F}_p[X]$ an integral domain.',
    },
  },

  '10/thm-10.16': {
    intuition: {
      kind: 'key-tip',
      text: 'At first sight, $\\Phi_p(X) = X^{p-1} + \\dots + X + 1$ resists Eisenstein’s Criterion because every coefficient is $1$. Translating $X \\mapsto X + 1$ preserves irreducibility yet turns $\\Phi_p(X + 1) = \\frac{(X + 1)^p - 1}{X}$ into a binomial sum whose non-leading coefficients are all proper binomial coefficients of $p$, every single one divisible by $p$, with constant term $p$ not divisible by $p^2$.',
    },
    statementFlow: {
      label: 'Prime Cyclotomic Irreducibility (Thm 10.16):',
      subtitle: 'for every prime $p$',
      rows: [
        {
          badge: 'Def',
          title: 'Prime Cyclotomic Polynomial $\\Phi_p$',
          parts: [
            { type: 'pill', math: '\\Phi_p(X) := \\frac{X^p - 1}{X - 1} = X^{p-1} + X^{p-2} + \\dots + X + 1', tone: 'blue' },
          ],
        },
        {
          badge: 'Thm',
          title: 'Global & Integer Irreducibility',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\text{ prime}', tone: 'violet' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\Phi_p(X) \\text{ irreducible in } \\mathbb{Q}[X] \\text{ and } \\mathbb{Z}[X]', tone: 'green' },
          ],
        },
      ],
      caption: 'Primality of $p$ is decisive: replacing $p$ by any composite integer makes the corresponding quotient reducible, as $(X^4 - 1)/(X - 1) = (X + 1)(X^2 + 1)$ shows.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Coefficient-by-coefficient Eisenstein check on $\\Phi_7(Y + 1)$ vs. composite failure at $n = 6$',
      caption: 'At prime $p = 7$, every non-leading term $\\binom{7}{k}$ carries $v_7 = 1$, locking all three Eisenstein conditions; at composite $n = 6$, no single prime divides all lower coefficients.',
      headers: ['Term of $\\Phi_7(Y + 1)$', 'Binomial form', 'Coefficient value', '$v_7(\\text{coeff})$', 'Eisenstein condition at $p = 7$'],
      rows: [
        { cells: ['$Y^6$ (leading)', '$\\binom{7}{7}$', '$1$', '$0$', '$7 \\nmid 1$ (Condition 1 passes)'], highlight: true },
        { cells: ['$Y^5$ and $Y^1$', '$\\binom{7}{6},\\; \\binom{7}{2}$', '$7,\\; 21$', '$1,\\; 1$', '$7 \\mid 7, 21$ (Condition 2 passes)'] },
        { cells: ['$Y^4$ and $Y^2$', '$\\binom{7}{5},\\; \\binom{7}{3}$', '$21,\\; 35$', '$1,\\; 1$', '$7 \\mid 21, 35$ (Condition 2 passes)'] },
        { cells: ['$Y^3$', '$\\binom{7}{4}$', '$35$', '$1$', '$7 \\mid 35$ (Condition 2 passes)'] },
        { cells: ['$Y^0$ (constant)', '$\\binom{7}{1}$', '$7$', '$1$', '$7 \\mid 7$ and $7^2 \\nmid 7$ (Conditions 2 & 3 pass)'], highlight: true },
        { cells: ['Contrast $n = 6$: $\\frac{(Y+1)^6-1}{Y}$', '$\\sum_{k=1}^6 \\binom{6}{k} Y^{k-1}$', '$1, 6, 15, 20, 15, 6$', 'No prime $q$ divides $15, 20$', 'Fails Eisenstein; splits as $(X+1)(X^2+X+1)(X^2-X+1)$'] },
      ],
      footer: 'Because $p = 7$ is prime, $7$ stays uncancelled in the numerator of $\\binom{7}{k} = \\frac{7!}{k!(7-k)!}$ for all $1 \\le k \\le 6$.',
    },
    example: {
      heading: 'Certify $\\Phi_7(X)$ via shifted Eisenstein and diagnose why the same shift fails at $n = 9$:',
      setupMath: '\\text{(1) } \\Phi_7(X) = \\frac{X^7 - 1}{X - 1}; \\qquad \\text{(2) } F_9(X) = \\frac{X^9 - 1}{X - 1} \\; (n = 9 = 3^2 \\text{ composite})',
      branches: [
        {
          pillMath: '\\Phi_7(Y + 1) = Y^6 + 7Y^5 + 21Y^4 + 35Y^3 + 35Y^2 + 21Y + 7 \\implies 7 \\nmid 1,\\; 7 \\mid (7, 21, 35, 35, 21, 7),\\; 49 \\nmid 7',
          pillTone: 'green',
          label: 'all three Eisenstein conditions hold at $p = 7$, proving $\\Phi_7(Y + 1)$ and hence $\\Phi_7(X)$ irreducible in $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$',
        },
        {
          pillMath: 'F_9(Y + 1) = Y^8 + 9Y^7 + 36Y^6 + 84Y^5 + 126Y^4 + 126Y^3 + 84Y^2 + 36Y + 9 \\quad (3^2 \\mid 9 \\text{ fails Cond. 3})',
          pillTone: 'red',
          label: 'at $p = 3$, every lower coefficient is divisible by $3$, yet $3^2 \\mid a_0 = 9$ breaks Condition 3, and indeed $F_9(X) = (X^2 + X + 1)(X^6 + X^3 + 1)$',
        },
      ],
      conclusion: {
        connector: 'contrast',
        pillMath: '\\Phi_7(X) \\text{ irreducible}, \\qquad \\frac{X^9 - 1}{X - 1} = \\Phi_3(X)\\Phi_9(X) \\text{ reducible}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'When $\\Phi_{11}(X) = \\frac{X^{11} - 1}{X - 1}$ is shifted by setting $X = Y + 1$, what is the exact integer coefficient of $Y^2$ in $\\Phi_{11}(Y + 1)$?',
        inputPrefix: 'Coefficient of $Y^2 =$',
        acceptedAnswers: ['165'],
        correctFeedback: 'Correct: in $\\Phi_{11}(Y + 1) = \\sum_{k=1}^{11} \\binom{11}{k} Y^{k-1}$, the $Y^2$ term occurs at $k = 3$, with coefficient $\\binom{11}{3} = \\frac{11 \\cdot 10 \\cdot 9}{6} = 165 = 11 \\cdot 15$.',
        wrongFeedback: 'Match $Y^{k-1} = Y^2$ to get $k = 3$, then compute the binomial coefficient $\\binom{11}{3}$.',
        revealAnswer: 'Answer: $165$. Setting $k = 3$ in $\\binom{11}{k} Y^{k-1}$ gives $\\binom{11}{3} = 165$ (which is divisible by $11$).',
      },
    },
    proof: {
      eyebrow: 'Shift Automorphism $X \\mapsto X + 1$ + Prime Binomial Divisibility + Eisenstein (Thm 10.15)',
      title: 'Proof of the Irreducibility of $\\Phi_p(X)$ for Every Prime $p$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show shifting $X \\mapsto X + 1$ preserves irreducibility over $\\mathbb{Q}[X]$',
          whyMove: 'Because Eisenstein fails directly on all-ones coefficients, apply the invertible linear shift $X \\mapsto X + 1$, which preserves degree and factorization.',
          lines: [
            {
              math: '\\Phi_p(X) = G(X)H(X) \\text{ in } \\mathbb{Q}[X] \\iff \\Phi_p(X + 1) = G(X + 1)H(X + 1) \\text{ in } \\mathbb{Q}[X]',
              reason: 'Substituting $X \\mapsto X + 1$ (with inverse $X \\mapsto X - 1$) is a ring automorphism of $\\mathbb{Q}[X]$ preserving degrees of all factors.',
            },
            {
              math: '\\deg G(X + 1) = \\deg G(X), \\quad \\deg H(X + 1) = \\deg H(X) \\implies \\Phi_p(X) \\text{ irred} \\iff \\Phi_p(X + 1) \\text{ irred}',
              reason: 'Because $X \\mapsto X + 1$ preserves the degree of every factor, proving $\\Phi_p(X + 1)$ irreducible in $\\mathbb{Q}[X]$ immediately certifies $\\Phi_p(X)$ irreducible as well.',
            },
          ],
        },
        {
          heading: '2. Expand $\\Phi_p(X + 1)$ by the Binomial Theorem',
          whyMove: 'Replace $X$ with $X + 1$ inside the quotient form $(X^p - 1)/(X - 1)$ so the constant $1$ cancels and $X$ divides cleanly.',
          lines: [
            {
              math: '(X + 1)^p - 1 = \\sum_{k=0}^{p} \\binom{p}{k} X^k - 1 = \\sum_{k=1}^{p} \\binom{p}{k} X^k',
              reason: 'The $k = 0$ term $\\binom{p}{0} = 1$ cancels $-1$, leaving every remaining term divisible by $X$.',
            },
            {
              math: '\\Phi_p(X + 1) = \\frac{(X + 1)^p - 1}{X} = \\sum_{k=1}^{p} \\binom{p}{k} X^{k-1} = X^{p-1} + \\binom{p}{p-1} X^{p-2} + \\dots + \\binom{p}{2} X + p',
              reason: 'Dividing through by $X$ drops every exponent by $1$, yielding a monic integer polynomial of degree $p - 1$ with constant term $\\binom{p}{1} = p$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Check all three Eisenstein conditions at the prime $p$',
          whyMove: 'Invoke primality of $p$ via Euclid’s Lemma to prove $p \\mid \\binom{p}{k}$ for every $1 \\le k \\le p - 1$.',
          lines: [
            {
              math: 'k!\\,(p - k)!\\,\\binom{p}{k} = p! \\implies p \\mid k!\\,(p - k)!\\,\\binom{p}{k} \\qquad (1 \\le k \\le p - 1)',
              reason: 'Rewrite the factorial definition of $\\binom{p}{k}$ as an integer equation.',
            },
            {
              math: '1 \\le k \\le p - 1 \\implies p \\nmid k! \\;\\land\\; p \\nmid (p - k)! \\xRightarrow{\\text{Thm 1.8}} p \\mid \\binom{p}{k}',
              reason: 'Every factor of $k!$ and $(p - k)!$ is strictly smaller than the prime $p$, so Euclid’s Lemma forces $p \\mid \\binom{p}{k}$.',
            },
            {
              math: 'p \\nmid 1,\\quad p \\mid \\binom{p}{k} \\; (1 \\le k \\le p - 1),\\quad p^2 \\nmid p \\xRightarrow{\\text{Thm 10.15}} \\Phi_p(X + 1) \\text{ irred in } \\mathbb{Q}[X]',
              reason: 'Eisenstein’s Criterion certifies irreducibility over $\\mathbb{Q}$, and since $\\Phi_p(X)$ is monic (hence primitive), Gauss’s Lemma (Lem 10.14) confirms irreducibility in $\\mathbb{Z}[X]$ as well.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1016-primpower',
        label: 'Extending the shift trick to prime powers $p^r$:',
        prompt: 'Why did $(X^9 - 1)/(X - 1)$ fail Eisenstein at $p = 3$, yet the true $9$-th cyclotomic polynomial $\\Phi_9(X) = X^6 + X^3 + 1 = \\Phi_3(X^3)$ still passes shifted Eisenstein at $p = 3$?',
        answer: 'Substitute $X = Y + 1$ into $\\Phi_9(X) = X^6 + X^3 + 1$: since $(Y + 1)^3 = Y^3 + 3Y^2 + 3Y + 1 \\equiv Y^3 + 1 \\pmod{3}$, we get $\\Phi_9(Y + 1) \\equiv (Y^3 + 1)^2 + (Y^3 + 1) + 1 = Y^6 + 3Y^3 + 3 \\equiv Y^6 \\pmod{3}$, while the constant term is $\\Phi_9(1) = 1 + 1 + 1 = 3$ (not divisible by $9$). Thus $\\Phi_9(Y + 1)$ satisfies Eisenstein at $p = 3$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what is the minimal polynomial $m_{\\zeta_p}(X)$ of the primitive $p$-th root of unity $\\zeta_p = e^{2\\pi i / p}$ over $\\mathbb{Q}$, and what is its degree $[\\mathbb{Q}(\\zeta_p) : \\mathbb{Q}]$?',
      answer: 'Since $\\zeta_p^p = 1$ and $\\zeta_p \\neq 1$, we have $\\Phi_p(\\zeta_p) = 0$. Because $\\Phi_p(X)$ is monic and irreducible in $\\mathbb{Q}[X]$ by Theorem 10.16, Theorem 10.18(c) identifies $m_{\\zeta_p}(X) = \\Phi_p(X)$, whose degree is $p - 1$.',
    },
  },

  '10/thm-10.24': {
    intuition: {
      kind: 'key-tip',
      text: 'Over $\\mathbb{F}_p$, the squarefree polynomial $X^p - X = \\prod_{a \\in \\mathbb{F}_p}(X - a)$ holds every field element as a simple root, converting distinct-root splitting into the divisibility test $f \\mid (X^p - X)$ and turning $1 - (X - a)^{p-1}$ into a Kronecker-delta indicator basis. Over $\\mathbb{Z}[X]$, reducing exponents modulo $p$ against $\\Phi_p(X) \\mid (X^p - 1)$ forces a $p$-term monomial sum divisible by $\\Phi_p$ to hit every residue modulo $p$ once.',
    },
    statementFlow: {
      label: 'Three Finite-Field & Cyclotomic Pillars (Thm 10.24):',
      subtitle: 'for a prime $p$',
      rows: [
        {
          badge: '(a)',
          title: 'Exact Splitting Criterion in $\\mathbb{F}_p[X]$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'f \\in \\mathbb{F}_p[X] \\setminus \\{0\\} \\text{ has } \\deg f \\text{ distinct roots in } \\mathbb{F}_p', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'f(X) \\mid (X^p - X) \\;\\text{ in }\\; \\mathbb{F}_p[X]', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Indicator Basis & Unique Interpolation',
          parts: [
            { type: 'pill', math: '\\varepsilon_a(X) := 1 - (X - a)^{p-1}', tone: 'violet' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'H(X) = \\sum_{a \\in \\mathbb{F}_p} h(a)\\,\\varepsilon_a(X) \\; (\\deg H \\le p - 1)', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Prime Residue-Exponent Divisibility',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\Phi_p(X) \\mid \\sum_{i=0}^{p-1} X^{a_i} \\;\\text{ in }\\; \\mathbb{Z}[X] \\; (a_i \\ge 0)', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\{a_0, \\dots, a_{p-1}\\} \\text{ is a CRS mod } p', tone: 'green' },
          ],
        },
      ],
      caption: 'Note the squarefree requirement in (a): repeated roots like $(X - 1)^2$ split completely over $\\mathbb{F}_p$ yet fail $f \\mid (X^p - X)$.',
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Concrete witnesses for all three parts (and the repeated-root boundary) at $p = 5$',
      cards: [
        {
          math: 'X^5 - X = (X^2 + 1)(X^3 - X) \\;\\text{ in }\\; \\mathbb{F}_5[X]',
          label: 'Part (a) pass: $X^2 + 1$ divides $X^5 - X$ in $\\mathbb{F}_5[X]$, certifying $2$ distinct roots ($2$ and $3$) in $\\mathbb{F}_5$.',
          tone: 'green',
        },
        {
          math: 'X^5 - X = (X^2 + 2)(X^3 + 3X) + 3X \\;\\text{ in }\\; \\mathbb{F}_5[X]',
          label: 'Part (a) fail: nonzero remainder $3X$ proves $X^2 + 2$ does not split into distinct roots in $\\mathbb{F}_5$ ($-2 \\equiv 3$ is QNR).',
          tone: 'red',
        },
        {
          math: '\\varepsilon_2(X) = 1 - (X - 2)^4 \\equiv 4X^4 + 3X^3 + X^2 + 2X \\pmod{5}',
          label: 'Part (b) indicator: $\\varepsilon_2(2) = 1$ while $\\varepsilon_2(0) = \\varepsilon_2(1) = \\varepsilon_2(3) = \\varepsilon_2(4) = 0$ in $\\mathbb{F}_5$.',
          tone: 'violet',
        },
        {
          math: '\\Phi_5(X) \\mid (X^{14} + X^{11} + X^{10} + X^8 + X^7)',
          label: 'Part (c) CRS check: $(14, 11, 10, 8, 7) \\bmod 5 = (4, 1, 0, 3, 2)$ covers every residue modulo $5$ once.',
          tone: 'gold',
        },
      ],
    },
    example: {
      heading: 'Test exact splitting in $\\mathbb{F}_5[X]$ and prime cyclotomic divisibility in $\\mathbb{Z}[X]$:',
      setupMath: '\\text{(1) } f_1 = X^2 + 1,\\; f_2 = (X - 1)^2 \\text{ in } \\mathbb{F}_5[X]; \\qquad \\text{(2) } P(X) = X^{17} + X^{13} + X^9 + X^5 + X \\text{ mod } \\Phi_5(X)',
      branches: [
        {
          pillMath: 'X^5 - X = (X^2 + 1)(X^3 - X) \\implies f_1 \\mid (X^5 - X); \\qquad (X - 1)^2 \\nmid X(X - 1)(X - 2)(X - 3)(X - 4)',
          pillTone: 'blue',
          label: '$f_1$ splits into distinct roots $\\{2, 3\\} \\subset \\mathbb{F}_5$, whereas $f_2 = (X - 1)^2$ has a repeated root and cannot divide squarefree $X^5 - X$',
        },
        {
          pillMath: '(17, 13, 9, 5, 1) \\bmod 5 = (2, 3, 4, 0, 1) \\implies P(X) \\equiv 1 + X + X^2 + X^3 + X^4 = \\Phi_5(X) \\equiv 0 \\pmod{\\Phi_5(X)}',
          pillTone: 'gold',
          label: 'reducing each exponent modulo $5$ leaves every residue $0, 1, 2, 3, 4$ with multiplicity $1$, certifying $\\Phi_5(X) \\mid P(X)$ in $\\mathbb{Z}[X]$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: '(X^2 + 1) \\mid (X^5 - X), \\qquad (X - 1)^2 \\nmid (X^5 - X), \\qquad \\Phi_5(X) \\mid P(X)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For which single integer $c \\in \\{0, 1, 2, 3, 4\\}$ does $\\Phi_5(X) = X^4 + X^3 + X^2 + X + 1$ divide $X^{16} + X^{13} + X^{10} + X^7 + X^c$ in $\\mathbb{Z}[X]$?',
        inputPrefix: '$c =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: reducing the four given exponents modulo $5$ yields $16 \\equiv 1$, $13 \\equiv 3$, $10 \\equiv 0$, $7 \\equiv 2 \\pmod{5}$, so $c = 4$ completes the complete residue system $\\{0, 1, 2, 3, 4\\}$ modulo $5$.',
        wrongFeedback: 'Take $16, 13, 10, 7$ modulo $5$ and identify the unique missing residue in $\\{0, 1, 2, 3, 4\\}$.',
        revealAnswer: 'Answer: $4$. Since $16, 13, 10, 7 \\equiv 1, 3, 0, 2 \\pmod{5}$, only $c = 4$ makes the five exponents a complete residue system modulo $5$.',
      },
    },
    proof: {
      eyebrow: 'Lagrange Root Squeeze (Thm 10.7) + Fermat Indicator + Monic Reduction Modulo $\\Phi_p(X)$',
      title: 'Proof of Exact Splitting, Indicator Interpolation, and Residue-Exponent Divisibility',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove the Exact Splitting Criterion (a) via root counting on $X^p - X$',
          whyMove: 'Combine the universal factorization $X^p - X = \\prod_{a \\in \\mathbb{F}_p}(X - a)$ (Thm 10.8(a)) with Lagrange’s ceiling $\\#\\text{roots} \\le \\deg$ (Thm 10.7) so equality is squeezed from both sides.',
          lines: [
            {
              math: 'f \\text{ has } \\deg f \\text{ distinct roots } a_1, \\dots, a_{\\deg f} \\in \\mathbb{F}_p \\implies f(X) = \\operatorname{lc}(f)\\prod_{i=1}^{\\deg f}(X - a_i) \\mid \\prod_{a \\in \\mathbb{F}_p}(X - a) = X^p - X',
              reason: 'By Thm 10.3(c), $f$ is a scalar multiple of the distinct linear factors $(X - a_i)$, which form a subproduct of $X^p - X$ (Thm 10.8(a)).',
            },
            {
              math: 'f \\mid (X^p - X) \\implies X^p - X = f(X)f_1(X) \\implies p = \\#\\text{roots}(f f_1) \\le \\#\\text{roots}(f) + \\#\\text{roots}(f_1) \\le \\deg f + \\deg f_1 = p',
              reason: 'Every element of $\\mathbb{F}_p$ is a root of $f$ or of its cofactor $f_1 \\in \\mathbb{F}_p[X]$, and Theorem 10.7 caps each root count by its degree.',
              highlight: true,
            },
            {
              math: '\\text{Both inequalities are equalities} \\implies \\#\\text{roots}(f) = \\deg f',
              reason: 'Squeezing $p \\le \\#\\text{roots}(f) + \\#\\text{roots}(f_1) \\le p$ leaves zero slack, forcing $f$ to have $\\deg f$ pairwise distinct roots in $\\mathbb{F}_p$.',
            },
          ],
        },
        {
          heading: '2. Prove the Indicator Basis representation (b) via Fermat’s Little Theorem',
          whyMove: 'Use $(a_0 - a)^{p-1} = 1$ for $a_0 \\neq a$ in $\\mathbb{F}_p$ so $\\varepsilon_a(X) = 1 - (X - a)^{p-1}$ behaves as an exact Kronecker delta of degree $p - 1$.',
          lines: [
            {
              math: '\\varepsilon_a(a) = 1 - 0^{p-1} = 1; \\qquad a_0 \\in \\mathbb{F}_p \\setminus \\{a\\} \\xRightarrow{\\text{Thm 5.1}} (a_0 - a)^{p-1} = 1 \\implies \\varepsilon_a(a_0) = 0',
              reason: 'Fermat’s Little Theorem evaluates $\\varepsilon_a$ to $1$ at $a$ and to $0$ at every other element $a_0 \\in \\mathbb{F}_p$.',
            },
            {
              math: 'H(X) := \\sum_{a \\in \\mathbb{F}_p} h(a)\\,\\varepsilon_a(X) \\implies \\deg H \\le p - 1 \\;\\land\\; H(a_0) = h(a_0) \\; (\\forall\\, a_0 \\in \\mathbb{F}_p)',
              reason: 'Weighting the indicators by $h(a)$ builds an interpolant $H$ of degree $\\le p - 1$, which is unique by Theorem 10.8(c).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove Residue-Exponent Divisibility (c) by reducing exponents modulo $p$',
          whyMove: 'Since $\\Phi_p(X)$ divides $X^p - 1$, writing $a_i = p q_i + r_i$ ($0 \\le r_i \\le p - 1$) reduces every exponent to $r_i$ and yields a degree-$\\le (p - 1)$ sum in $\\mathbb{Z}[X]$ whose divisibility by monic $\\Phi_p(X)$ forces a constant quotient pinned to $1$ at $X = 1$.',
          lines: [
            {
              math: 'a_i = p q_i + r_i \\; (q_i \\ge 0,\\; 0 \\le r_i \\le p - 1) \\implies X^{a_i} - X^{r_i} = X^{r_i}(X^{p q_i} - 1) \\equiv 0 \\pmod{\\Phi_p(X)}',
              reason: 'Both $X^p - 1 = (X - 1)\\Phi_p(X)$ and $(X^p - 1) \\mid (X^{p q_i} - 1)$ hold in $\\mathbb{Z}[X]$, so $X^{a_i} \\equiv X^{r_i} \\pmod{\\Phi_p(X)}$.',
            },
            {
              math: '\\sum_{i=0}^{p-1} X^{a_i} \\equiv \\sum_{i=0}^{p-1} X^{r_i} \\pmod{\\Phi_p(X)}, \\qquad \\deg\\!\\left(\\sum_{i=0}^{p-1} X^{r_i}\\right) \\le p - 1 = \\deg \\Phi_p',
              reason: 'Every reduced exponent $r_i$ lies in $\\{0, 1, \\dots, p - 1\\}$, giving an integer polynomial of degree at most $p - 1$ whose value at $X = 1$ is $p$.',
            },
            {
              math: '\\Phi_p(X) \\mid \\sum_{i=0}^{p-1} X^{r_i} \\iff \\frac{1}{\\Phi_p(X)} \\sum_{i=0}^{p-1} X^{r_i} \\in \\mathbb{Z} \\xrightarrow{X = 1} \\frac{p}{\\Phi_p(1)} = 1 \\iff \\sum_{i=0}^{p-1} X^{r_i} = \\Phi_p(X)',
              reason: 'Because $\\Phi_p$ is monic of degree $p - 1$, dividing a degree-$\\le (p - 1)$ polynomial in $\\mathbb{Z}[X]$ yields an integer constant quotient, and evaluating at $X = 1$ locks that constant to $p / \\Phi_p(1) = 1$.',
              highlight: true,
            },
            {
              math: '\\sum_{i=0}^{p-1} X^{r_i} = 1 + X + \\dots + X^{p-1} \\iff \\{r_0, \\dots, r_{p-1}\\} = \\{0, 1, \\dots, p - 1\\} \\iff \\{a_0, \\dots, a_{p-1}\\} \\text{ is a CRS mod } p',
              reason: 'Matching coefficients of $1, X, \\dots, X^{p-1}$ shows every residue in $\\{0, \\dots, p - 1\\}$ occurs with multiplicity $1$, proving exact equivalence with being a complete residue system modulo $p$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1024-composite',
        label: 'Why primality of $p$ is required in part (c):',
        prompt: 'In Step 3, where did we use that $p$ is prime? Explain why $\\Phi_6(X) = X^2 - X + 1$ divides $2 + 2X^2 + 2X^4$ even though $\\{0, 0, 2, 2, 4, 4\\}$ is not a complete residue system modulo $6$.',
        answer: 'For prime $p$, $\\Phi_p(X) = 1 + X + \\dots + X^{p-1}$ has degree $p - 1$ and all coefficients equal to $+1$, so $\\deg\\bigl(\\sum_{i=0}^{p-1} X^{a_i \\bmod p}\\bigr) \\le p - 1 = \\deg \\Phi_p$ forces a constant quotient pinned to $1$ at $X = 1$. For composite $6$, $\\deg \\Phi_6 = \\varphi(6) = 2 < 5$, so $2 + 2X^2 + 2X^4 = (X^2 - X + 1)(2X^2 + 2X + 2)$ admits a non-constant quotient and allows uneven residue counts.',
      },
    ],
    thinkPrompt: {
      question: 'Think: using Theorem 10.24(a), how many incongruent solutions does $X^d - 1 \\equiv 0 \\pmod{p}$ have when $d \\mid (p - 1)$? Verify by checking whether $(X^d - 1)$ divides $(X^p - X)$ in $\\mathbb{F}_p[X]$.',
      answer: 'Since $d \\mid (p - 1)$, geometric factoring gives $X^p - X = X(X^{p-1} - 1) = X(X^d - 1)(1 + X^d + \\dots + X^{p - 1 - d})$, so $(X^d - 1) \\mid (X^p - X)$ in $\\mathbb{F}_p[X]$. By Theorem 10.24(a), $X^d - 1$ has exactly $d$ distinct roots in $\\mathbb{F}_p$.',
    },
  },

  '10/def-10.17': {
    intuition: {
      kind: 'basic',
      text: 'Algebraic numbers generalize rationals by allowing roots of any nonzero polynomial in $\\mathbb{Z}[X]$, while algebraic integers generalize ordinary integers by insisting that the polynomial be monic in $\\mathbb{Z}[X]$. Do not judge algebraic integrality by scanning a radical expression for denominators: fractions like $\\frac{1 + \\sqrt{13}}{2}$ can still satisfy monic integer equations.',
    },
    statementFlow: {
      label: 'Algebraic Hierarchy (Def 10.17):',
      subtitle: 'inside $\\mathbb{C}$: $\\mathbb{Z} \\subset \\overline{\\mathbb{Z}} \\subset \\overline{\\mathbb{Q}} \\subset \\mathbb{C}$',
      rows: [
        {
          badge: '(a)',
          title: 'Algebraic vs. Transcendental',
          parts: [
            { type: 'pill', math: '\\alpha \\in \\overline{\\mathbb{Q}}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, P \\in \\mathbb{Q}[X] \\setminus \\{0\\} \\; (\\text{or } \\mathbb{Z}[X] \\setminus \\{0\\}):\\; P(\\alpha) = 0', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Minimal Polynomial & Degree',
          highlight: true,
          parts: [
            { type: 'pill', math: 'm_\\alpha \\in \\mathbb{Q}[X] \\text{ monic of min degree with } m_\\alpha(\\alpha) = 0', tone: 'gold' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\deg(\\alpha) := \\deg m_\\alpha', tone: 'violet' },
          ],
        },
        {
          badge: '(c)',
          title: 'Algebraic Integers $\\overline{\\mathbb{Z}}$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\alpha \\in \\overline{\\mathbb{Z}}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: '\\exists\\text{ monic } P \\in \\mathbb{Z}[X]:\\; P(\\alpha) = 0', tone: 'green' },
          ],
        },
      ],
      caption: 'Every rational number is algebraic of degree $1$ (with linear minimal polynomial in $\\mathbb{Q}[X]$), while $e$ and $\\pi$ are transcendental ($\\notin \\overline{\\mathbb{Q}}$).',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Classifying five numbers across $\\overline{\\mathbb{Q}}$, $\\overline{\\mathbb{Z}}$, minimal polynomial, and degree',
      caption: 'Compare the first two rows carefully: both look like half-integers with denominator $2$, yet $13 \\equiv 1 \\pmod{4}$ puts $\\frac{1+\\sqrt{13}}{2}$ in $\\overline{\\mathbb{Z}}$ while $7 \\equiv 3 \\pmod{4}$ keeps $\\frac{1+\\sqrt{7}}{2}$ outside $\\overline{\\mathbb{Z}}$.',
      headers: ['Number $\\alpha$', 'Minimal polynomial $m_\\alpha(X)$', 'Degree', 'In $\\overline{\\mathbb{Q}}$?', 'In $\\overline{\\mathbb{Z}}$?'],
      rows: [
        { cells: ['$\\frac{1 + \\sqrt{13}}{2}$', '$X^2 - X - 3$', '$2$', 'Yes', 'Yes ($m_\\alpha \\in \\mathbb{Z}[X]$ monic)'], highlight: true },
        { cells: ['$\\frac{1 + \\sqrt{7}}{2}$', '$X^2 - X - \\frac{3}{2}$', '$2$', 'Yes', 'No (constant $-\\frac{3}{2} \\notin \\mathbb{Z}$)'], highlight: true },
        { cells: ['$\\sqrt[3]{5} - 1$', '$X^3 + 3X^2 + 3X - 4$', '$3$', 'Yes', 'Yes (monic in $\\mathbb{Z}[X]$)'] },
        { cells: ['$\\frac{3}{7}$', '$X - \\frac{3}{7}$', '$1$', 'Yes', 'No (root of $7X - 3$, non-monic)'] },
        { cells: ['$\\pi$', 'None (transcendental)', '$\\infty$', 'No', 'No'] },
      ],
      footer: 'For any squarefree integer $d$, $\\frac{1 + \\sqrt{d}}{2}$ satisfies $X^2 - X + \\frac{1 - d}{4} = 0$, which lies in $\\mathbb{Z}[X]$ precisely when $d \\equiv 1 \\pmod{4}$.',
    },
    example: {
      heading: 'Test whether $\\alpha = \\frac{1 + \\sqrt{17}}{2}$ and $\\beta = \\frac{1 + \\sqrt{11}}{2}$ are algebraic integers:',
      setupMath: '\\alpha = \\frac{1 + \\sqrt{17}}{2} \\; (17 \\equiv 1 \\pmod{4}), \\qquad \\beta = \\frac{1 + \\sqrt{11}}{2} \\; (11 \\equiv 3 \\pmod{4})',
      branches: [
        {
          pillMath: '2\\alpha - 1 = \\sqrt{17} \\implies 4\\alpha^2 - 4\\alpha + 1 = 17 \\implies \\alpha^2 - \\alpha - 4 = 0',
          pillTone: 'green',
          label: 'dividing by $4$ leaves integer coefficients: $m_\\alpha(X) = X^2 - X - 4 \\in \\mathbb{Z}[X]$ is monic, so $\\alpha \\in \\overline{\\mathbb{Z}}$',
        },
        {
          pillMath: '2\\beta - 1 = \\sqrt{11} \\implies 4\\beta^2 - 4\\beta + 1 = 11 \\implies \\beta^2 - \\beta - \\frac{5}{2} = 0',
          pillTone: 'red',
          label: 'since $\\beta \\notin \\mathbb{Q}$, $m_\\beta(X) = X^2 - X - \\frac{5}{2}$ is monic irreducible in $\\mathbb{Q}[X]$ with fractional constant term, so $\\beta \\notin \\overline{\\mathbb{Z}}$ (via Thm 10.19(a))',
        },
      ],
      conclusion: {
        connector: 'classify',
        pillMath: '\\frac{1 + \\sqrt{17}}{2} \\in \\overline{\\mathbb{Z}}, \\qquad \\frac{1 + \\sqrt{11}}{2} \\in \\overline{\\mathbb{Q}} \\setminus \\overline{\\mathbb{Z}}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Let $\\alpha = \\frac{3 + \\sqrt{21}}{2}$. Its minimal polynomial has the form $X^2 - 3X + c$ for an integer $c$ (certifying $\\alpha \\in \\overline{\\mathbb{Z}}$). Compute $c$:',
        inputPrefix: '$c =$',
        acceptedAnswers: ['-3'],
        correctFeedback: 'Correct: $(2\\alpha - 3)^2 = 21$ expands to $4\\alpha^2 - 12\\alpha + 9 = 21$, so $4\\alpha^2 - 12\\alpha - 12 = 0$, dividing by $4$ gives $\\alpha^2 - 3\\alpha - 3 = 0$ ($c = -3$).',
        wrongFeedback: 'Isolate the radical as $2\\alpha - 3 = \\sqrt{21}$, square both sides, move $21$ to the left, and divide by $4$.',
        revealAnswer: 'Answer: $-3$. From $(2\\alpha - 3)^2 = 21$ we obtain $4\\alpha^2 - 12\\alpha - 12 = 0$, hence $\\alpha^2 - 3\\alpha - 3 = 0$ with $c = -3$.',
      },
    },
    proof: {
      eyebrow: 'Denominator Clearing + Well-Ordering on Degree',
      title: 'Equivalence of $\\mathbb{Q}[X]$ and $\\mathbb{Z}[X]$ for $\\overline{\\mathbb{Q}}$ and Quadratic-Integer Test',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove $\\alpha$ is algebraic over $\\mathbb{Q}$ iff $\\alpha$ is a root of a nonzero $P \\in \\mathbb{Z}[X]$',
          whyMove: 'Clear rational denominators with their positive $\\operatorname{lcm}$: scaling a nonzero polynomial by a positive integer neither makes it zero nor alters its roots.',
          lines: [
            {
              math: 'P_1 \\in \\mathbb{Q}[X] \\setminus \\{0\\},\\; P_1(\\alpha) = 0; \\qquad L := \\operatorname{lcm}(\\text{denominators of } P_1) \\in \\mathbb{Z}_{>0},\\; P(X) := L\\, P_1(X) \\in \\mathbb{Z}[X] \\setminus \\{0\\}',
              reason: 'Every nonzero rational polynomial has finitely many nonzero coefficients, so scaling by their positive denominator LCM moves $P_1$ into $\\mathbb{Z}[X]$.',
            },
            {
              math: 'P(\\alpha) = L\\, P_1(\\alpha) = 0',
              reason: 'Conversely, $\\mathbb{Z}[X] \\subset \\mathbb{Q}[X]$, so vanishing at a nonzero integer polynomial immediately places $\\alpha$ in $\\overline{\\mathbb{Q}}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove existence of a monic minimal-degree annihilator $m_\\alpha \\in \\mathbb{Q}[X]$',
          whyMove: 'Apply the Well-Ordering Principle to the nonempty set of positive degrees of polynomials in $\\mathbb{Q}[X]$ vanishing at $\\alpha$, then normalize by the leading coefficient.',
          lines: [
            {
              math: '\\{\\deg P : P \\in \\mathbb{Q}[X] \\setminus \\{0\\},\\; P(\\alpha) = 0\\} \\subseteq \\mathbb{Z}_{\\ge 1} \\text{ is nonempty}',
              reason: 'No nonzero constant can vanish at $\\alpha$, so every annihilating degree is at least $1$, and the set is nonempty since $\\alpha \\in \\overline{\\mathbb{Q}}$.',
            },
            {
              math: 'P_0 \\in \\mathbb{Q}[X] \\setminus \\{0\\} \\text{ of minimal degree with } P_0(\\alpha) = 0, \\qquad m_\\alpha(X) := \\frac{1}{\\operatorname{lc}(P_0)} P_0(X) \\in \\mathbb{Q}[X] \\text{ monic}',
              reason: 'Well-Ordering supplies a minimal-degree annihilator $P_0$, and dividing by $\\operatorname{lc}(P_0) \\neq 0$ produces a monic minimal-degree annihilator (its uniqueness and irreducibility are proved formally in Thm 10.18).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Verify the quadratic-integer criterion for $\\frac{1 + \\sqrt{d}}{2}$ (squarefree $d \\neq 1$)',
          lines: [
            {
              math: '\\gamma := \\frac{1 + \\sqrt{d}}{2} \\implies (2\\gamma - 1)^2 = d \\implies \\gamma^2 - \\gamma + \\frac{1 - d}{4} = 0',
              reason: 'Because $d$ is squarefree and $d \\neq 1$, $\\sqrt{d} \\notin \\mathbb{Q}$, so $\\gamma \\notin \\mathbb{Q}$ has degree $2$ and minimal polynomial $X^2 - X + \\frac{1 - d}{4}$.',
            },
            {
              math: 'd \\equiv 1 \\pmod{4} \\implies \\frac{1 - d}{4} \\in \\mathbb{Z} \\implies \\gamma \\in \\overline{\\mathbb{Z}}',
              reason: 'When $d \\equiv 1 \\pmod{4}$, the minimal polynomial is monic in $\\mathbb{Z}[X]$ despite the visible denominator $2$ in $\\gamma$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def1017-scale',
        label: 'Why clearing denominators works for $\\overline{\\mathbb{Q}}$ but not for $\\overline{\\mathbb{Z}}$:',
        prompt: 'In Step 1, multiplying $2X - 1$ by $1$ kept it in $\\mathbb{Z}[X]$ (proving $\\frac{1}{2} \\in \\overline{\\mathbb{Q}}$). Why can we not multiply $2X - 1$ by some integer to make it monic in $\\mathbb{Z}[X]$?',
        answer: 'Multiplying $2X - 1$ by an integer $k$ changes the leading coefficient to $2k$, which can never equal $1$ in $\\mathbb{Z}$. Dividing by $2$ makes it monic ($X - \\frac{1}{2}$) at the cost of leaving $\\mathbb{Z}[X]$, and Theorem 10.19(b) confirms no higher-degree monic polynomial in $\\mathbb{Z}[X]$ can have $\\frac{1}{2}$ as a root either.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose $\\alpha \\in \\overline{\\mathbb{Q}}$ is a root of $a_n X^n + a_{n-1} X^{n-1} + \\dots + a_0 = 0$ in $\\mathbb{Z}[X]$ ($a_n \\neq 0$). Show that multiplying $\\alpha$ by $a_n$ produces an algebraic integer $a_n \\alpha \\in \\overline{\\mathbb{Z}}$.',
      answer: 'Multiply the equation $a_n \\alpha^n + a_{n-1} \\alpha^{n-1} + \\dots + a_0 = 0$ by $a_n^{n-1}$ to obtain $(a_n \\alpha)^n + a_{n-1}(a_n \\alpha)^{n-1} + a_{n-2} a_n (a_n \\alpha)^{n-2} + \\dots + a_0 a_n^{n-1} = 0$. This is a monic polynomial in $\\mathbb{Z}[X]$ satisfied by $a_n \\alpha$, proving $a_n \\alpha \\in \\overline{\\mathbb{Z}}$.',
    },
  },

  '10/thm-10.18': {
    intuition: {
      kind: 'key-tip',
      text: 'Degree minimality turns Euclidean division by $m_\\alpha$ into an exact divisibility filter: any $P \\in \\mathbb{Q}[X]$ vanishing at $\\alpha$ leaves a remainder that also vanishes at $\\alpha$ while having degree strictly below $\\deg m_\\alpha$, forcing the remainder to vanish identically. From that single move, uniqueness, divisibility, irreducibility, and the three-part identification test all fall out together.',
    },
    statementFlow: {
      label: 'Minimal Polynomial Characterization (Thm 10.18):',
      subtitle: 'for any algebraic number $\\alpha \\in \\overline{\\mathbb{Q}}$',
      rows: [
        {
          badge: '(a)',
          title: 'Existence & Uniqueness',
          parts: [
            { type: 'pill', math: '\\alpha \\in \\overline{\\mathbb{Q}}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists!\\text{ monic min-degree } m_\\alpha \\in \\mathbb{Q}[X] \\text{ with } m_\\alpha(\\alpha) = 0', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Ideal-Generator Divisibility',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P \\in \\mathbb{Q}[X],\\; P(\\alpha) = 0', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'm_\\alpha(X) \\mid P(X) \\;\\text{ in }\\; \\mathbb{Q}[X]', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Irreducibility & Identification Test',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P \\text{ monic},\\; P \\text{ irred in } \\mathbb{Q}[X],\\; P(\\alpha) = 0', tone: 'violet' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'P(X) = m_\\alpha(X)', tone: 'green' },
          ],
        },
      ],
      caption: 'All three checks in (c) are required to certify $P = m_\\alpha$: dropping monicity or irreducibility leaves non-minimal multiples of $m_\\alpha$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Testing five candidate polynomials for $\\alpha = \\sqrt[3]{2}$ against the three criteria of Theorem 10.18(c)',
      caption: 'Since $X^3 - 2$ is monic, vanishes at $\\sqrt[3]{2}$, and is irreducible over $\\mathbb{Q}$ by Eisenstein at $p = 2$, it is $m_{\\sqrt[3]{2}}(X)$ and divides every annihilator of $\\sqrt[3]{2}$.',
      headers: ['Candidate $P(X)$', 'Monic?', '$P(\\sqrt[3]{2}) = 0$?', 'Irred in $\\mathbb{Q}[X]$?', 'Verdict & relation to $m_\\alpha$'],
      rows: [
        { cells: ['$X^3 - 2$', 'Yes', 'Yes', 'Yes (Eisenstein, $p = 2$)', 'Unique $m_{\\sqrt[3]{2}}(X)$'], highlight: true },
        { cells: ['$2X^3 - 4$', 'No ($\\operatorname{lc} = 2$)', 'Yes', 'Yes', 'Not $m_\\alpha$; equals $2 m_\\alpha(X)$'] },
        { cells: ['$X^6 - 4$', 'Yes', 'Yes', 'No: $(X^3 - 2)(X^3 + 2)$', 'Not $m_\\alpha$; divisible by $m_\\alpha$'], highlight: true },
        { cells: ['$X^4 - 2X$', 'Yes', 'Yes', 'No: $X(X^3 - 2)$', 'Not $m_\\alpha$; divisible by $m_\\alpha$'] },
        { cells: ['$X^3 - 3$', 'Yes', 'No ($2 - 3 = -1$)', 'Yes (Eisenstein, $p = 3$)', 'Does not vanish at $\\sqrt[3]{2}$'] },
      ],
      footer: 'Notice that every polynomial in Rows 1 through 4 that vanishes at $\\sqrt[3]{2}$ is an exact multiple of $X^3 - 2$ in $\\mathbb{Q}[X]$, matching part (b).',
    },
    example: {
      heading: 'Certify $m_{1 + \\sqrt{3}}(X)$ via part (c) and detect divisibility of a quartic via part (b):',
      setupMath: '\\alpha = 1 + \\sqrt{3}, \\qquad Q(X) = X^2 - 2X - 2, \\qquad P(X) = X^4 + X^3 - 9X^2 - 4X + 2',
      branches: [
        {
          pillMath: '(\\alpha - 1)^2 = 3 \\implies Q(\\alpha) = 0; \\quad 2 \\nmid 1,\\; 2 \\mid (-2),\\; 4 \\nmid (-2) \\xRightarrow{\\text{Thm 10.15}} Q \\text{ irred} \\implies m_\\alpha(X) = X^2 - 2X - 2',
          pillTone: 'blue',
          label: 'verifying monic + $Q(\\alpha) = 0$ + Eisenstein at $p = 2$ certifies $m_{1 + \\sqrt{3}}(X) = X^2 - 2X - 2$ by part (c)',
        },
        {
          pillMath: '\\alpha^2 = 2\\alpha + 2 \\implies \\alpha^3 = 6\\alpha + 4,\\; \\alpha^4 = 16\\alpha + 12 \\implies P(\\alpha) = (16 + 6 - 18 - 4)\\alpha + (12 + 4 - 18 + 2) = 0',
          pillTone: 'gold',
          label: 'since $P(\\alpha) = 0$, part (b) guarantees $(X^2 - 2X - 2) \\mid P(X)$ (confirmed by $P(X) = (X^2 - 2X - 2)(X^2 + 3X - 1)$)',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'm_{1 + \\sqrt{3}}(X) = X^2 - 2X - 2 \\;\\mid\\; (X^4 + X^3 - 9X^2 - 4X + 2)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Let $\\alpha = \\sqrt[3]{3}$, whose minimal polynomial is $m_\\alpha(X) = X^3 - 3$ (irreducible by Eisenstein at $p = 3$). If $P(X) = X^5 - 2X^3 - 3X^2 + c$ satisfies $P(\\alpha) = 0$, compute the integer $c$:',
        inputPrefix: '$c =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: substituting $\\alpha^3 = 3$ gives $P(\\alpha) = 3\\alpha^2 - 6 - 3\\alpha^2 + c = c - 6 = 0$, so $c = 6$ (and indeed $X^5 - 2X^3 - 3X^2 + 6 = (X^3 - 3)(X^2 - 2)$).',
        wrongFeedback: 'Replace $\\alpha^3$ with $3$ (so $\\alpha^5 = 3\\alpha^2$) in $P(\\alpha) = 0$, or divide $P(X)$ by $X^3 - 3$ and set the remainder to $0$.',
        revealAnswer: 'Answer: $6$. Using $\\alpha^3 = 3$ gives $P(\\alpha) = 3\\alpha^2 - 2(3) - 3\\alpha^2 + c = c - 6 = 0$, forcing $c = 6$.',
      },
    },
    proof: {
      eyebrow: 'Euclidean Division in $\\mathbb{Q}[X]$ (Thm 10.2) + Zero-Divisor Freedom in $\\mathbb{C}$',
      title: 'Proof of Uniqueness, Divisibility, Irreducibility, and the Converse Test',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove divisibility (b): $P(\\alpha) = 0 \\iff m_\\alpha \\mid P$ in $\\mathbb{Q}[X]$',
          whyMove: 'Divide any annihilator $P$ by a minimal-degree monic annihilator $m_\\alpha$ in $\\mathbb{Q}[X]$: the remainder $R$ inherits $R(\\alpha) = 0$ with degree strictly below $\\deg m_\\alpha$.',
          lines: [
            {
              math: 'm_\\alpha \\mid P \\implies P(X) = m_\\alpha(X)Q(X) \\implies P(\\alpha) = m_\\alpha(\\alpha)Q(\\alpha) = 0',
              reason: 'The backward direction is immediate by substituting $X = \\alpha$.',
            },
            {
              math: 'P(\\alpha) = 0:\\quad P(X) = m_\\alpha(X)Q(X) + R(X) \\quad (Q, R \\in \\mathbb{Q}[X],\\; \\deg R < \\deg m_\\alpha)',
              reason: 'Apply Euclidean division (Thm 10.2(a)) over the field $\\mathbb{Q}$.',
            },
            {
              math: 'R(\\alpha) = P(\\alpha) - m_\\alpha(\\alpha)Q(\\alpha) = 0 - 0 = 0 \\implies R \\equiv 0 \\implies m_\\alpha \\mid P',
              reason: 'If $R \\neq 0$, then $R \\in \\mathbb{Q}[X]$ would vanish at $\\alpha$ with strictly smaller degree than $m_\\alpha$, contradicting minimality of $\\deg m_\\alpha$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Deduce uniqueness (a) and irreducibility in (c)',
          whyMove: 'Apply part (b) to any competing minimal polynomial for uniqueness, and use $\\mathbb{C}$ having no zero divisors to rule out proper factorizations of $m_\\alpha$.',
          lines: [
            {
              math: 'm_1, m_2 \\text{ monic min-deg} \\xRightarrow{\\text{Part (b)}} m_1 \\mid m_2 \\;\\land\\; \\deg m_1 = \\deg m_2 \\implies m_2 = \\operatorname{lc}(m_2)\\, m_1 = m_1',
              reason: 'Equal degrees force the quotient to be a nonzero constant, and matching leading coefficients $1 = 1$ proves uniqueness.',
            },
            {
              math: 'm_\\alpha = P_1 P_2 \\; (P_1, P_2 \\in \\mathbb{Q}[X],\\; 1 \\le \\deg P_1, \\deg P_2 < \\deg m_\\alpha) \\implies P_1(\\alpha)P_2(\\alpha) = m_\\alpha(\\alpha) = 0',
              reason: 'Any proper factorization in $\\mathbb{Q}[X]$ splits $m_\\alpha(\\alpha) = 0$ into a product of two complex numbers.',
            },
            {
              math: '\\mathbb{C} \\text{ is a field} \\implies P_1(\\alpha) = 0 \\;\\lor\\; P_2(\\alpha) = 0 \\quad (\\bot \\text{ to minimality of } \\deg m_\\alpha)',
              reason: 'At least one factor of strictly smaller degree would vanish at $\\alpha$, proving $m_\\alpha$ is irreducible in $\\mathbb{Q}[X]$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove the converse identification criterion in (c)',
          lines: [
            {
              math: 'P \\in \\mathbb{Q}[X] \\text{ monic, irreducible, } P(\\alpha) = 0 \\xRightarrow{\\text{Part (b)}} P(X) = m_\\alpha(X)Q(X)',
              reason: 'Because $P$ vanishes at $\\alpha$, part (b) forces $m_\\alpha \\mid P$ in $\\mathbb{Q}[X]$ with $\\deg m_\\alpha \\ge 1$.',
            },
            {
              math: 'P \\text{ irreducible} \\;\\land\\; \\deg m_\\alpha \\ge 1 \\implies \\deg Q = 0 \\xRightarrow{\\text{both monic}} Q(X) = 1 \\implies P = m_\\alpha',
              reason: 'Irreducibility forbids $\\deg Q \\ge 1$, so $Q$ is a nonzero constant, and comparing leading coefficients $1 = 1 \\cdot \\operatorname{lc}(Q)$ forces $Q = 1$ and $P = m_\\alpha$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1018-sameconj',
        label: 'Shared minimal polynomial of conjugates:',
        prompt: 'Suppose $\\beta \\in \\mathbb{C}$ is another root of $m_\\alpha(X)$. Why must $m_\\beta(X)$ equal $m_\\alpha(X)$?',
        answer: 'The polynomial $m_\\alpha(X)$ is monic, irreducible in $\\mathbb{Q}[X]$ (by Thm 10.18(c)), and vanishes at $\\beta$. By the converse in Theorem 10.18(c), those three properties uniquely identify $m_\\alpha$ as the minimal polynomial $m_\\beta$ of $\\beta$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: can two distinct algebraic numbers $\\alpha \\neq \\beta$ share the same minimal polynomial, and can an algebraic number $\\alpha$ have two distinct minimal polynomials?',
      answer: 'Two distinct conjugates can and do share the same minimal polynomial (for example, $\\sqrt{2}$ and $-\\sqrt{2}$ both have $m(X) = X^2 - 2$), because an irreducible polynomial of degree $d$ has $d$ distinct roots in $\\mathbb{C}$. By contrast, a given $\\alpha$ has only one minimal polynomial $m_\\alpha$ by Theorem 10.18(a).',
    },
  },

  '10/thm-10.19': {
    intuition: {
      kind: 'key-tip',
      text: 'Algebraic integers form a well-behaved ring inside $\\mathbb{C}$ whose rational slice is precisely $\\mathbb{Z}$. First, Gauss’s Lemma stops fractions from sneaking into the minimal polynomial $m_\\alpha$ of any $\\alpha \\in \\overline{\\mathbb{Z}}$, immediately forcing $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$. Second, representing multiplication by $\\alpha \\pm \\beta$ or $\\alpha\\beta$ on the finite integer grid of power products of $\\alpha$ and $\\beta$ turns ring closure into the monic characteristic polynomial of an integer matrix.',
    },
    statementFlow: {
      label: 'Structure Theorem for Algebraic Integers (Thm 10.19):',
      subtitle: 'integrality criterion, rational intersection, and subring closure',
      rows: [
        {
          badge: '(a)',
          title: 'Minimal Polynomial Integrality',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\alpha \\in \\overline{\\mathbb{Z}}', tone: 'blue' },
            { type: 'connector', text: 'iff', tone: 'accent' },
            { type: 'pill', math: 'm_\\alpha(X) \\in \\mathbb{Z}[X]', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Rational Algebraic Integers',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}', tone: 'gold' },
            { type: 'connector', text: 'so any $\\alpha \\in \\overline{\\mathbb{Z}} \\setminus \\mathbb{Z}$ is irrational', tone: 'accent' },
          ],
        },
        {
          badge: '(c)',
          title: 'Ring Closure of $\\overline{\\mathbb{Z}}$ & Field Closure of $\\overline{\\mathbb{Q}}$',
          parts: [
            { type: 'pill', math: '\\alpha, \\beta \\in \\overline{\\mathbb{Z}}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\alpha + \\beta,\\; \\alpha - \\beta,\\; \\alpha\\beta \\in \\overline{\\mathbb{Z}}', tone: 'violet' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\overline{\\mathbb{Q}} \\text{ is a subfield of } \\mathbb{C}', tone: 'green' },
          ],
        },
      ],
      caption: 'Closure under division holds in $\\overline{\\mathbb{Q}}$ (for $\\alpha \\neq 0$), whereas $\\overline{\\mathbb{Z}}$ is only a ring ($2 \\in \\overline{\\mathbb{Z}}$ yet $1/2 \\notin \\overline{\\mathbb{Z}}$).',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Concrete matrix proof of ring closure for $\\gamma = \\sqrt{3} + \\sqrt{5}$ on $\\mathcal{B} = \\{1, \\sqrt{3}, \\sqrt{5}, \\sqrt{15}\\}$',
      caption: 'Multiplying each basis vector $v_r \\in \\mathcal{B}$ by $\\gamma = \\sqrt{3} + \\sqrt{5}$ produces an integer combination of $\\mathcal{B}$, building a $4 \\times 4$ integer matrix $C$ whose characteristic polynomial is monic in $\\mathbb{Z}[X]$.',
      headers: ['Basis vector $v_r$', 'Product $\\gamma v_r = (\\sqrt{3} + \\sqrt{5}) v_r$', 'Reduced in $\\mathbb{Z}\\mathcal{B}$', 'Row $r$ of integer matrix $C$'],
      rows: [
        { cells: ['$v_1 = 1$', '$\\sqrt{3} + \\sqrt{5}$', '$0 \\cdot 1 + 1 \\cdot \\sqrt{3} + 1 \\cdot \\sqrt{5} + 0 \\cdot \\sqrt{15}$', '$(0,\\; 1,\\; 1,\\; 0)$'] },
        { cells: ['$v_2 = \\sqrt{3}$', '$3 + \\sqrt{15}$', '$3 \\cdot 1 + 0 \\cdot \\sqrt{3} + 0 \\cdot \\sqrt{5} + 1 \\cdot \\sqrt{15}$', '$(3,\\; 0,\\; 0,\\; 1)$'], highlight: true },
        { cells: ['$v_3 = \\sqrt{5}$', '$\\sqrt{15} + 5$', '$5 \\cdot 1 + 0 \\cdot \\sqrt{3} + 0 \\cdot \\sqrt{5} + 1 \\cdot \\sqrt{15}$', '$(5,\\; 0,\\; 0,\\; 1)$'] },
        { cells: ['$v_4 = \\sqrt{15}$', '$3\\sqrt{5} + 5\\sqrt{3}$', '$0 \\cdot 1 + 5 \\cdot \\sqrt{3} + 3 \\cdot \\sqrt{5} + 0 \\cdot \\sqrt{15}$', '$(0,\\; 5,\\; 3,\\; 0)$'], highlight: true },
      ],
      footer: 'Since $(\\gamma I_4 - C)v = 0$ with $v = (1, \\sqrt{3}, \\sqrt{5}, \\sqrt{15})^T \\neq 0$, expanding the determinant yields $\\det(X I_4 - C) = X^4 - 16X^2 + 4 \\in \\mathbb{Z}[X]$, certifying $\\sqrt{3} + \\sqrt{5} \\in \\overline{\\mathbb{Z}}$.',
    },
    example: {
      heading: 'Use parts (b) and (c) to prove $\\cos(2\\pi/7)$ is irrational and confirm $i + \\sqrt{3} \\in \\overline{\\mathbb{Z}}$:',
      setupMath: '\\text{(1) } u := 2\\cos\\!\\left(\\frac{2\\pi}{7}\\right) = \\zeta_7 + \\zeta_7^{-1} \\; (\\zeta_7 = e^{2\\pi i/7}); \\qquad \\text{(2) } \\alpha = i,\\; \\beta = \\sqrt{3} \\in \\overline{\\mathbb{Z}}',
      branches: [
        {
          pillMath: '\\zeta_7, \\zeta_7^{-1} \\in \\overline{\\mathbb{Z}} \\xRightarrow{\\text{(c)}} u \\in \\overline{\\mathbb{Z}}; \\quad u^3 + u^2 - 2u - 1 = 0,\\; \\pm 1 \\text{ not roots} \\xRightarrow{\\text{(b)}} u \\notin \\mathbb{Q}',
          pillTone: 'blue',
          label: 'by part (c), $u$ is an algebraic integer; if $u \\in \\mathbb{Q}$, part (b) forces $u \\in \\mathbb{Z}$ dividing $-1$, ruled out by testing $u = \\pm 1$',
        },
        {
          pillMath: '\\alpha^2 = -1,\\; \\beta^2 = 3 \\implies (i + \\sqrt{3})^2 = 2 + 2i\\sqrt{3} \\implies (i + \\sqrt{3})^4 - 4(i + \\sqrt{3})^2 + 16 = 0',
          pillTone: 'gold',
          label: 'both $i$ and $\\sqrt{3}$ lie in $\\overline{\\mathbb{Z}}$, and their sum satisfies the monic integer quartic $X^4 - 4X^2 + 16 = 0$ from the $4$-element basis $\\{1, i, \\sqrt{3}, i\\sqrt{3}\\}$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: '\\cos\\!\\left(\\frac{2\\pi}{7}\\right) \\notin \\mathbb{Q}, \\qquad i + \\sqrt{3} \\in \\overline{\\mathbb{Z}}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In the proof of Theorem 10.19(c), $\\alpha = \\sqrt{2}$ has $\\deg m_\\alpha = 2$ and $\\beta = \\sqrt[3]{2}$ has $\\deg m_\\beta = 3$. How many products $\\alpha^\\mu \\beta^\\nu$ ($0 \\le \\mu < 2$, $0 \\le \\nu < 3$) form the spanning set $\\mathcal{B}$?',
        inputPrefix: '$|\\mathcal{B}| =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $|\\mathcal{B}| = (\\deg m_\\alpha)(\\deg m_\\beta) = 2 \\cdot 3 = 6$, namely $\\mathcal{B} = \\{1, \\sqrt[3]{2}, \\sqrt[3]{4}, \\sqrt{2}, \\sqrt{2}\\sqrt[3]{2}, \\sqrt{2}\\sqrt[3]{4}\\}$, giving a $6 \\times 6$ integer matrix $C$ for $\\alpha + \\beta$ and $\\alpha\\beta$.',
        wrongFeedback: 'Count the pairs $(\\mu, \\nu)$ with $0 \\le \\mu < 2$ and $0 \\le \\nu < 3$, i.e. $(\\deg m_\\alpha)(\\deg m_\\beta)$.',
        revealAnswer: 'Answer: $6$. The spanning set $\\{\\alpha^\\mu \\beta^\\nu : 0 \\le \\mu < 2,\\; 0 \\le \\nu < 3\\}$ contains $2 \\cdot 3 = 6$ elements.',
      },
    },
    proof: {
      eyebrow: 'Gauss’s Lemma (Lem 10.14) + Finite Integer Spanning Set + Determinant Criterion',
      title: 'Proof of the Structure Theorem for Algebraic Integers',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove part (a): $\\alpha \\in \\overline{\\mathbb{Z}} \\iff m_\\alpha \\in \\mathbb{Z}[X]$ via Gauss’s Lemma',
          whyMove: 'Factor a monic integer annihilator as $P = m_\\alpha P_1$ in $\\mathbb{Q}[X]$ and transfer it to $\\mathbb{Z}[X]$ by Gauss’s Lemma (Lem 10.14(c)); monicity then locks the scaling constants to $\\pm 1$.',
          lines: [
            {
              math: 'm_\\alpha \\in \\mathbb{Z}[X] \\implies \\alpha \\in \\overline{\\mathbb{Z}} \\text{ (since } m_\\alpha \\text{ is monic)}; \\qquad P(\\alpha) = 0 \\; (P \\text{ monic} \\in \\mathbb{Z}[X]) \\xRightarrow{\\text{Thm 10.18(b)}} P = m_\\alpha P_1',
              reason: 'Since both $P$ and $m_\\alpha$ are monic, comparing leading terms shows the quotient $P_1 \\in \\mathbb{Q}[X]$ is monic as well.',
            },
            {
              math: 'P = m_\\alpha P_1 \\text{ in } \\mathbb{Q}[X] \\xRightarrow{\\text{Lem 10.14(c)}} \\exists\\, \\lambda, \\mu \\in \\mathbb{Q}^\\times:\\; \\lambda\\mu = 1,\\; \\lambda m_\\alpha \\in \\mathbb{Z}[X],\\; \\mu P_1 \\in \\mathbb{Z}[X]',
              reason: 'Gauss’s Lemma clears all rational denominators by reciprocal rational rescaling of the two factors.',
            },
            {
              math: '\\operatorname{lc}(\\lambda m_\\alpha) = \\lambda \\in \\mathbb{Z},\\; \\operatorname{lc}(\\mu P_1) = \\mu \\in \\mathbb{Z},\\; \\lambda\\mu = 1 \\implies \\lambda = \\pm 1 \\implies m_\\alpha = \\pm(\\lambda m_\\alpha) \\in \\mathbb{Z}[X]',
              reason: 'Because $m_\\alpha$ and $P_1$ are monic, both $\\lambda$ and $\\mu$ are integers whose product is $1$, forcing $\\lambda = \\pm 1$ and $m_\\alpha \\in \\mathbb{Z}[X]$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Deduce part (b): $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$',
          lines: [
            {
              math: '\\alpha \\in \\mathbb{Z} \\implies \\alpha \\text{ satisfies } X - \\alpha = 0 \\implies \\mathbb{Z} \\subseteq \\overline{\\mathbb{Z}} \\cap \\mathbb{Q}',
              reason: 'Every ordinary integer $\\alpha$ satisfies the monic linear integer polynomial $X - \\alpha$.',
            },
            {
              math: '\\alpha \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} \\implies m_\\alpha(X) = X - \\alpha \\xRightarrow{\\text{Part (a)}} X - \\alpha \\in \\mathbb{Z}[X] \\implies \\alpha \\in \\mathbb{Z}',
              reason: 'The minimal polynomial of any rational $\\alpha$ is $X - \\alpha$, so part (a) (or Thm 10.6(c)) forces $\\alpha \\in \\mathbb{Z}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove part (c): subring closure of $\\overline{\\mathbb{Z}}$ via an integer matrix',
          whyMove: 'Letting $\\gamma \\in \\{\\alpha \\pm \\beta, \\alpha\\beta\\}$ act by multiplication on the finite $\\mathbb{Z}$-spanning vector $v$ of power products $\\alpha^\\mu \\beta^\\nu$ encodes $\\gamma$ as an eigenvalue of an integer matrix $C$, whose monic characteristic polynomial $\\det(X I - C)$ certifies $\\gamma \\in \\overline{\\mathbb{Z}}$.',
          lines: [
            {
              math: 'm_\\alpha, m_\\beta \\in \\mathbb{Z}[X] \\text{ monic (Part (a))}, \\qquad \\mathcal{B} := \\{\\alpha^\\mu \\beta^\\nu : 0 \\le \\mu < \\deg m_\\alpha,\\; 0 \\le \\nu < \\deg m_\\beta\\}',
              reason: 'Reducing powers $\\ge \\deg m_\\alpha$ of $\\alpha$ and $\\ge \\deg m_\\beta$ of $\\beta$ via $m_\\alpha(\\alpha) = 0$ and $m_\\beta(\\beta) = 0$ keeps every product $\\alpha^\\mu \\beta^\\nu$ inside the $\\mathbb{Z}$-span of the $(\\deg m_\\alpha)(\\deg m_\\beta)$ generators in $\\mathcal{B}$.',
            },
            {
              math: 'v := (\\text{column vector of } \\mathcal{B}) \\neq 0 \\; (1 \\in \\mathcal{B}); \\qquad \\gamma \\in \\{\\alpha + \\beta,\\; \\alpha - \\beta,\\; \\alpha\\beta\\} \\implies \\exists\\text{ integer matrix } C:\\; \\gamma v = C v',
              reason: 'Multiplying each entry of $v$ by $\\gamma$ and reducing back into the $\\mathbb{Z}$-span of $\\mathcal{B}$ builds a square integer matrix $C$ satisfying $(\\gamma I - C)v = 0$.',
            },
            {
              math: '(\\gamma I - C) v = 0,\\; v \\neq 0 \\implies \\det(\\gamma I - C) = 0, \\qquad \\det(X I - C) \\in \\mathbb{Z}[X] \\text{ monic} \\implies \\gamma \\in \\overline{\\mathbb{Z}}',
              reason: 'A homogeneous linear system with a nonzero vector $v$ in its kernel has vanishing determinant, so $\\gamma$ is a root of the monic integer polynomial $\\det(X I - C)$.',
              highlight: true,
            },
            {
              math: '\\text{Over } \\mathbb{Q}:\\; \\text{rational } C \\text{ closes } \\overline{\\mathbb{Q}} \\text{ under } +, -, \\times; \\qquad \\alpha \\neq 0 \\implies m_\\alpha(0) \\neq 0 \\implies X^{\\deg m_\\alpha} m_\\alpha(1/X) \\in \\mathbb{Q}[X] \\text{ vanishes at } 1/\\alpha',
              reason: 'The same matrix argument with rational entries closes $\\overline{\\mathbb{Q}}$ under $+, -, \\times$; for $\\alpha \\neq 0$, irreducibility prevents $X \\mid m_\\alpha$ (else $m_\\alpha = X$ and $\\alpha = 0$), so $m_\\alpha(0) \\neq 0$ and reversing $m_\\alpha$ puts $1/\\alpha \\in \\overline{\\mathbb{Q}}$, making $\\overline{\\mathbb{Q}}$ a subfield of $\\mathbb{C}$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm1019-detmonic',
        label: 'Why $\\det(X I - C)$ is always monic in $\\mathbb{Z}[X]$:',
        prompt: 'In Step 3, how do we know the polynomial $\\det(X I - C)$ is monic of degree $N = (\\deg m_\\alpha)(\\deg m_\\beta)$ with integer coefficients for every $N \\times N$ integer matrix $C$?',
        answer: 'In the Leibniz expansion of $\\det(X I - C)$, every entry lies in $\\mathbb{Z}[X]$, so the determinant stays in $\\mathbb{Z}[X]$. The identity permutation multiplies the $N$ diagonal entries $(X - c_{11})\\cdots(X - c_{NN}) = X^N + \\dots$, whereas every non-identity permutation fixes at most $N - 2$ diagonal entries and therefore has degree at most $N - 2$, leaving leading term $+1 \\cdot X^N$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: $\\sqrt{2} \\in \\overline{\\mathbb{Z}}$ and $2 \\in \\overline{\\mathbb{Z}}$, yet is their quotient $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ in $\\overline{\\mathbb{Z}}$? Which nonzero algebraic integers $\\alpha \\in \\overline{\\mathbb{Z}}$ do have inverses $1/\\alpha \\in \\overline{\\mathbb{Z}}$?',
      answer: 'No: $1/\\sqrt{2}$ has minimal polynomial $X^2 - \\frac{1}{2} \\notin \\mathbb{Z}[X]$, so by Theorem 10.19(a) it is not an algebraic integer. For any nonzero $\\alpha \\in \\overline{\\mathbb{Z}}$, reversing $m_\\alpha(X) = X^d + c_{d-1} X^{d-1} + \\dots + c_0 \\in \\mathbb{Z}[X]$ ($c_0 \\neq 0$) shows $m_{1/\\alpha}(X) = X^d + \\frac{c_1}{c_0} X^{d-1} + \\dots + \\frac{1}{c_0}$ lies in $\\mathbb{Z}[X]$ precisely when the constant term satisfies $c_0 = \\pm 1$ (these are the algebraic units, such as $\\frac{1 + \\sqrt{5}}{2}$ with $c_0 = -1$).',
    },
  },
};
