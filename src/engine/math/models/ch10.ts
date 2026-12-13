import { clamp } from '../core';

/** Ch. 10: Finite Difference Tree for P(n) = a * C(n, 2) + n + 1 */
export function computeFiniteDiffRows(a: number, count = 6): number[][] {
  const row0: number[] = [];
  for (let n = 0; n < count; n++) {
    row0.push((a * n * (n - 1)) / 2 + n + 1);
  }
  const rows: number[][] = [row0];
  let curr = row0;
  for (let d = 0; d < 3; d++) {
    const next: number[] = [];
    for (let i = 0; i < curr.length - 1; i++) {
      next.push(curr[i + 1] - curr[i]);
    }
    rows.push(next);
    curr = next;
  }
  return rows;
}

/** Ch. 10 (Thm 10.5, Fig 10.1): Circular divisibility in Z[X] orbit of length k >= 2 with step gap d. */
export function computePolyDivOrbit(
  kIn: number,
  dIn = 2,
): {
  k: number;
  d: number;
  realizable: boolean;
  monotonicVertices: number[];
  telescopingGap: number;
  flippedVertices: number[];
  collisionIdx: number | null;
  realizingSum: number | null;
} {
  const k = clamp(Math.round(kIn), 2, 5);
  const d = clamp(Math.round(dIn), 1, 5);
  const realizable = k <= 2;
  const monotonicVertices = Array.from({ length: k }, (_, i) => 1 + i * d);
  const telescopingGap = d * k;
  // Build an orbit that flips sign immediately after the first +d step (a0 -> a0+d -> a0)
  const flippedVertices: number[] = [1];
  for (let i = 1; i < k; i++) {
    flippedVertices.push(i % 2 === 1 ? 1 + d : 1);
  }
  const collisionIdx = k >= 3 ? 2 : null;
  const realizingSum = realizable ? monotonicVertices[0] + monotonicVertices[1] : null;
  return {
    k,
    d,
    realizable,
    monotonicVertices,
    telescopingGap,
    flippedVertices,
    collisionIdx,
    realizingSum,
  };
}

/** Lower convex hull + p-adic valuation profile for Ch. 10 (Thm 10.15, Fig 10.4). */
export interface EisensteinNewtonModel {
  presetIdx: number;
  label: string;
  p: number;
  coeffsAsc: number[];
  points: Array<{ deg: number; coeff: number; vp: number | null }>;
  hull: Array<{ deg: number; vp: number }>;
  eisensteinValid: boolean;
  failureReason: string | null;
}

const EISENSTEIN_PRESETS: Array<{ label: string; p: number; coeffsAsc: number[] }> = [
  { label: 'X^4 + 6X^3 + 12X^2 + 18X + 6 (p=3)', p: 3, coeffsAsc: [6, 18, 12, 6, 1] },
  { label: 'Phi_5(T+1): T^4 + 5T^3 + 10T^2 + 10T + 5 (p=5)', p: 5, coeffsAsc: [5, 10, 10, 5, 1] },
  { label: '2X^3 + 7X^2 + 14X + 7 (p=7)', p: 7, coeffsAsc: [7, 14, 7, 2] },
  { label: 'X^4 + 4 (p=2, fails p^2|a_0!)', p: 2, coeffsAsc: [4, 0, 0, 0, 1] },
  { label: 'X^5 + 2X + 2 (p=2, missing terms ok)', p: 2, coeffsAsc: [2, 2, 0, 0, 0, 1] },
];

function vpCount(n: number, p: number): number | null {
  if (n === 0) return null;
  let v = 0;
  let x = Math.abs(n);
  while (x % p === 0) {
    v++;
    x = Math.floor(x / p);
  }
  return v;
}

export function computeEisensteinNewtonPolygon(presetIdxIn: number): EisensteinNewtonModel {
  const presetIdx = clamp(Math.round(presetIdxIn), 0, EISENSTEIN_PRESETS.length - 1);
  const { label, p, coeffsAsc } = EISENSTEIN_PRESETS[presetIdx];
  const n = coeffsAsc.length - 1;
  const points = coeffsAsc.map((coeff, deg) => ({ deg, coeff, vp: vpCount(coeff, p) }));

  // Lower convex hull of points with finite p-adic valuation
  const finitePts = points
    .filter((pt): pt is { deg: number; coeff: number; vp: number } => pt.vp !== null)
    .map((pt) => ({ deg: pt.deg, vp: pt.vp }));
  const hull: Array<{ deg: number; vp: number }> = [];
  for (const pt of finitePts) {
    while (hull.length >= 2) {
      const a = hull[hull.length - 2];
      const b = hull[hull.length - 1];
      const cross = (b.deg - a.deg) * (pt.vp - a.vp) - (b.vp - a.vp) * (pt.deg - a.deg);
      if (cross <= 0) hull.pop();
      else break;
    }
    hull.push(pt);
  }

  let failureReason: string | null = null;
  if (coeffsAsc[n] % p === 0) {
    failureReason = `p=${p} divides leading coeff a_${n}=${coeffsAsc[n]}`;
  } else if (coeffsAsc.slice(0, n).some((c) => c % p !== 0)) {
    failureReason = `A non-leading coefficient avoids divisibility by p=${p}`;
  } else if (coeffsAsc[0] % (p * p) === 0) {
    failureReason = `p^2=${p * p} divides a_0=${coeffsAsc[0]} (v_${p}(a_0) >= 2)`;
  }

  return {
    presetIdx,
    label,
    p,
    coeffsAsc,
    points,
    hull,
    eisensteinValid: failureReason === null,
    failureReason,
  };
}

/** Ch. 11 (Thm 11.4, Fig 11.2): Polynomial Square-Squeezing Q(n)^2 < P(n) < (Q(n)+1)^2. */
