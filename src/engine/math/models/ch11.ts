import { clamp } from '../core';

/** Ch. 11: Vieta Jumping Descent Staircase on a^2 + b^2 = k(ab + 1) */
export function computeVietaChain(k: number, steps = 4): Array<[number, number]> {
  if (!Number.isInteger(k) || k < 1) return [];
  const c = Math.round(Math.sqrt(k));
  if (c * c !== k) return [];
  // Ascend from base (c, 0) using (a, b) -> (k*a - b, a) so we can show descending staircase
  const asc: Array<[number, number]> = [[c, 0]];
  let a = c;
  let b = 0;
  for (let i = 0; i < steps; i++) {
    const nextA = k * a - b;
    const nextB = a;
    asc.push([nextA, nextB]);
    a = nextA;
    b = nextB;
  }
  return asc.reverse();
}


/** Ch. 11 (Fig 11.5 · Thm 11.15): Pell Hyperbolas x^2 - d y^2 = ±1 & Unified Power Ladder */
export interface PellLadderStep {
  m: number;
  x: number;
  y: number;
  norm: 1 | -1;
}

export function computePellLadder(
  maxM: number,
  d = 2,
  u1 = 1,
  v1 = 1
): {
  d: number;
  u1: number;
  v1: number;
  steps: PellLadderStep[];
} {
  const M = Math.max(0, Math.round(maxM));
  const steps: PellLadderStep[] = [{ m: 0, x: 1, y: 0, norm: 1 }];
  let x = 1;
  let y = 0;
  for (let m = 1; m <= M; m++) {
    const nx = x * u1 + d * y * v1;
    const ny = x * v1 + y * u1;
    const norm: 1 | -1 = nx * nx - d * ny * ny === 1 ? 1 : -1;
    steps.push({ m, x: nx, y: ny, norm });
    x = nx;
    y = ny;
  }
  return { d, u1, v1, steps };
}

export interface SquareSqueezingModel {
  presetIdx: number;
  label: string;
  n: number;
  parity: 'even' | 'odd';
  qExprLabel: string;
  qVal: number;
  qSq: number;
  pVal: number;
  qNextSq: number;
  isExactSquare: boolean;
  isStrictlySqueezed: boolean;
  lowerGap: number;
  upperGap: number;
  threshold: number;
}

const SQUEEZE_LABELS = [
  'P(n) = n^4 + 2n^3 + 2n^2 + 2n + 1',
  'P(n) = n^4 + n^3 + 2n^2 + n + 1 (Parity Split)',
  'P(n) = n^2 + 3n + 5',
] as const;

export function computeSquareSqueezing(presetIdxIn: number, nIn: number): SquareSqueezingModel {
  const presetIdx = clamp(Math.round(presetIdxIn), 0, SQUEEZE_LABELS.length - 1);
  const n = clamp(Math.round(nIn), 0, 10);
  const parity: 'even' | 'odd' = n % 2 === 0 ? 'even' : 'odd';

  let pVal: number;
  let qVal: number;
  let qExprLabel: string;
  let threshold: number;

  if (presetIdx === 0) {
    pVal = n ** 4 + 2 * n ** 3 + 2 * n ** 2 + 2 * n + 1;
    qVal = n * n + n;
    qExprLabel = 'Q(n) = n^2 + n';
    threshold = 1;
  } else if (presetIdx === 1) {
    pVal = n ** 4 + n ** 3 + 2 * n ** 2 + n + 1;
    if (parity === 'even') {
      qVal = n * n + n / 2;
      qExprLabel = 'Q(2k) = 4k^2 + k';
      threshold = 2;
    } else {
      qVal = n * n + (n + 1) / 2;
      qExprLabel = 'Q(2k+1) = 4k^2 + 5k + 2';
      threshold = 1;
    }
  } else {
    pVal = n * n + 3 * n + 5;
    qVal = n + 1;
    qExprLabel = 'Q(n) = n + 1';
    threshold = 2;
  }

  const qSq = qVal * qVal;
  const qNextSq = (qVal + 1) * (qVal + 1);
  const root = Math.round(Math.sqrt(pVal));
  const isExactSquare = root * root === pVal;
  const isStrictlySqueezed = qSq < pVal && pVal < qNextSq;

  return {
    presetIdx,
    label: SQUEEZE_LABELS[presetIdx],
    n,
    parity,
    qExprLabel,
    qVal,
    qSq,
    pVal,
    qNextSq,
    isExactSquare,
    isStrictlySqueezed,
    lowerGap: pVal - qSq,
    upperGap: qNextSq - pVal,
    threshold,
  };
}

/** Ch. 11 (Thm 11.9, Fig 11.3): Fermat descent stage from nested Pythagorean generator (p, q). */
export interface FermatDescentModel {
  presetIdx: number;
  label: string;
  p: number;
  q: number;
  s: number;
  t: number;
  y0: number;
  z0: number;
  x0SqHypothetical: number;
  z1UpperBound: number;
  pIsSquare: boolean;
  qIsSquare: boolean;
  sIsSquare: boolean;
  obstruction: string;
}

const FERMAT_DESCENT_PRESETS: Array<{ p: number; q: number; label: string }> = [
  { p: 4, q: 3, label: '(p, q) = (4, 3): p=2^2, s=5^2 square; only q=3 blocks!' },
  { p: 9, q: 4, label: '(p, q) = (9, 4): p=3^2, q=2^2 give 3^4+2^4=97; s=97 blocks!' },
  { p: 2, q: 1, label: '(p, q) = (2, 1): smallest PPT seed (y_0=3, s=5, z_0=41)' },
  { p: 25, q: 4, label: '(p, q) = (25, 4): 5^4+2^4=641; prime s=641 blocks!' },
];

function isIntSquare(x: number): boolean {
  if (x <= 0) return false;
  const r = Math.round(Math.sqrt(x));
  return r * r === x;
}

export function computeFermatDescentStep(presetIdxIn: number): FermatDescentModel {
  const presetIdx = clamp(Math.round(presetIdxIn), 0, FERMAT_DESCENT_PRESETS.length - 1);
  const { p, q, label } = FERMAT_DESCENT_PRESETS[presetIdx];
  const s = p * p + q * q;
  const t = 2 * p * q;
  const y0 = p * p - q * q;
  const z0 = s * s + t * t;
  const x0SqHypothetical = 2 * s * t;
  const pIsSquare = isIntSquare(p);
  const qIsSquare = isIntSquare(q);
  const sIsSquare = isIntSquare(s);
  const z1UpperBound = Number(Math.sqrt(s).toFixed(2));

  const missing: string[] = [];
  if (!pIsSquare) missing.push(`p=${p} not square`);
  if (!qIsSquare) missing.push(`q=${q} not square`);
  if (!sIsSquare) missing.push(`s=${s} not square`);

  return {
    presetIdx,
    label,
    p,
    q,
    s,
    t,
    y0,
    z0,
    x0SqHypothetical,
    z1UpperBound,
    pIsSquare,
    qIsSquare,
    sIsSquare,
    obstruction: missing.length > 0 ? missing.join(', ') : 'strict descent z_1 < z_0',
  };
}

// Unused helper imports check: modInverse & primeFactorization kept in shared header if needed
