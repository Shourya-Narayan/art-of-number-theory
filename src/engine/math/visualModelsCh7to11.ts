import { clamp } from './core';
import { gcd, isPrimeInt, mod, modInverse, digitSumBaseP, popcount, primeFactorization } from './numberTheory';

export function computeGaussLattice(p: number, q: number): {
  below: number;
  above: number;
  onDiagonal: number;
  total: number;
} {
  const d = gcd(p, q);
  const onDiagonal = Math.max(0, d - 1);
  let below = 0;
  for (let k = 1; k <= p - 1; k++) {
    // Strictly below y = (q/p)x (points on diagonal counted separately in onDiagonal)
    const exact = (k * q) % p === 0;
    below += Math.floor((k * q) / p) - (exact ? 1 : 0);
  }
  let above = 0;
  for (let j = 1; j <= q - 1; j++) {
    const exact = (j * p) % q === 0;
    above += Math.floor((j * p) / q) - (exact ? 1 : 0);
  }
  return { below, above, onDiagonal, total: (p - 1) * (q - 1) };
}

export function computeDirichletHyperbola(N: number): {
  s: number;
  wingCount: number;
  overlap: number;
  totalDivisorSum: number;
} {
  const s = Math.floor(Math.sqrt(N));
  let wingCount = 0;
  for (let d = 1; d <= s; d++) {
    wingCount += Math.floor(N / d);
  }
  const overlap = s * s;
  return { s, wingCount, overlap, totalDivisorSum: 2 * wingCount - overlap };
}

/** Ch. 8: Legendre Layer-Cake & Kummer carries (p=2) */
export function computeLegendreBase2(n: number): {
  layers: Array<{ power: number; count: number; multiples: number[] }>;
  total: number;
  digitSum: number;
  carriesHalf: number;
} {
  const layers: Array<{ power: number; count: number; multiples: number[] }> = [];
  let power = 2;
  let total = 0;
  while (power <= n) {
    const count = Math.floor(n / power);
    const multiples: number[] = [];
    for (let m = power; m <= n; m += power) multiples.push(m);
    layers.push({ power, count, multiples });
    total += count;
    power *= 2;
  }
  const digitSum = popcount(n);
  // Carries when adding k + (n-k) in base 2 for k = floor(n/2)
  const k = Math.floor(n / 2);
  const m = n - k;
  let carriesHalf = 0;
  let carry = 0;
  let a = k;
  let b = m;
  while (a > 0 || b > 0 || carry > 0) {
    const sum = (a & 1) + (b & 1) + carry;
    carry = sum >= 2 ? 1 : 0;
    if (carry) carriesHalf++;
    a >>>= 1;
    b >>>= 1;
  }
  return { layers, total, digitSum, carriesHalf };
}

/** Ch. 9: Eisenstein Lattice for Quadratic Reciprocity */
export function computeEisensteinQR(p: number, q: number): {
  halfP: number;
  halfQ: number;
  muQP: number; // sum_{x=1}^{(p-1)/2} floor(q*x/p)
  muPQ: number; // sum_{y=1}^{(q-1)/2} floor(p*y/q)
  totalPts: number;
  sign: 1 | -1;
} {
  const halfP = (p - 1) / 2;
  const halfQ = (q - 1) / 2;
  let muQP = 0;
  for (let x = 1; x <= halfP; x++) muQP += Math.floor((q * x) / p);
  let muPQ = 0;
  for (let y = 1; y <= halfQ; y++) muPQ += Math.floor((p * y) / q);
  const totalPts = halfP * halfQ;
  const sign: 1 | -1 = totalPts % 2 === 0 ? 1 : -1;
  return { halfP, halfQ, muQP, muPQ, totalPts, sign };
}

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

// =========================================================================
// Pure math helpers for the 8 newly upgraded LIVE textbook figures
// =========================================================================

export function computeBeattyPartition(N: number): {
  N: number;
  seqA: number[];
  seqB: number[];
  goldenCells: Array<{ k: number; owner: 'A' | 'B'; nIndex: number }>;
  rationalA: number[];
  rationalB: number[];
  rationalCells: Array<{
    k: number;
    inA: boolean;
    inB: boolean;
    status: 'A' | 'B' | 'collision' | 'gap';
  }>;
  collisions: number[];
  gaps: number[];
} {
  const limit = Math.max(5, Math.round(N));
  const phi = (1 + Math.sqrt(5)) / 2;
  const phi2 = phi + 1;

  const seqA: number[] = [];
  const mapA = new Map<number, number>();
  for (let n = 1; ; n++) {
    const v = Math.floor(n * phi);
    if (v > limit) break;
    seqA.push(v);
    mapA.set(v, n);
  }

  const seqB: number[] = [];
  const mapB = new Map<number, number>();
  for (let n = 1; ; n++) {
    const v = Math.floor(n * phi2);
    if (v > limit) break;
    seqB.push(v);
    mapB.set(v, n);
  }

  const goldenCells: Array<{ k: number; owner: 'A' | 'B'; nIndex: number }> = [];
  for (let k = 1; k <= limit; k++) {
    if (mapA.has(k)) {
      goldenCells.push({ k, owner: 'A', nIndex: mapA.get(k)! });
    } else {
      goldenCells.push({ k, owner: 'B', nIndex: mapB.get(k) || 0 });
    }
  }

  // Rational trap: alpha = 3/2, beta = 3
  const rationalA: number[] = [];
  const setRA = new Set<number>();
  for (let n = 1; ; n++) {
    const v = Math.floor((3 * n) / 2);
    if (v > limit) break;
    rationalA.push(v);
    setRA.add(v);
  }

  const rationalB: number[] = [];
  const setRB = new Set<number>();
  for (let n = 1; ; n++) {
    const v = 3 * n;
    if (v > limit) break;
    rationalB.push(v);
    setRB.add(v);
  }

  const rationalCells: Array<{
    k: number;
    inA: boolean;
    inB: boolean;
    status: 'A' | 'B' | 'collision' | 'gap';
  }> = [];
  const collisions: number[] = [];
  const gaps: number[] = [];

  for (let k = 1; k <= limit; k++) {
    const inA = setRA.has(k);
    const inB = setRB.has(k);
    let status: 'A' | 'B' | 'collision' | 'gap';
    if (inA && inB) {
      status = 'collision';
      collisions.push(k);
    } else if (!inA && !inB) {
      status = 'gap';
      gaps.push(k);
    } else if (inA) {
      status = 'A';
    } else {
      status = 'B';
    }
    rationalCells.push({ k, inA, inB, status });
  }

  return {
    N: limit,
    seqA,
    seqB,
    goldenCells,
    rationalA,
    rationalB,
    rationalCells,
    collisions,
    gaps,
  };
}

/** Ch. 9 (Fig 9.5 · Lem 9.17): Thue's Pigeonhole Grid {0, ..., k}^2 */
export interface ThueCell {
  x: number;
  y: number;
  r: number;
}

export interface ThueCollision {
  r: number;
  p1: [number, number];
  p2: [number, number];
  x0: number;
  y0: number;
  sumSq: number;
}

export function computeThueGrid(
  p: number,
  a: number
): {
  p: number;
  a: number;
  k: number;
  gridSize: number;
  totalCells: number;
  cells: ThueCell[];
  collisions: ThueCollision[];
} {
  const k = Math.floor(Math.sqrt(p));
  const gridSize = k + 1;
  const cells: ThueCell[] = [];
  const byResidue = new Map<number, Array<[number, number]>>();

  for (let x = 0; x <= k; x++) {
    for (let y = 0; y <= k; y++) {
      const r = (((a * x - y) % p) + p) % p;
      cells.push({ x, y, r });
      const list = byResidue.get(r) || [];
      list.push([x, y]);
      byResidue.set(r, list);
    }
  }

  const collisions: ThueCollision[] = [];
  for (const [r, pts] of byResidue.entries()) {
    if (pts.length >= 2) {
      // Normalize so p1 has larger x (giving x0 > 0)
      const [aPt, bPt] = pts[0][0] >= pts[1][0] ? [pts[0], pts[1]] : [pts[1], pts[0]];
      const x0 = aPt[0] - bPt[0];
      const y0 = aPt[1] - bPt[1];
      collisions.push({
        r,
        p1: aPt,
        p2: bPt,
        x0,
        y0,
        sumSq: x0 * x0 + y0 * y0,
      });
    }
  }
  collisions.sort((u, v) => u.r - v.r);

  return {
    p,
    a,
    k,
    gridSize,
    totalCells: gridSize * gridSize,
    cells,
    collisions,
  };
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

export function computeLegendreBaseP(n: number, p: number): {
  n: number;
  p: number;
  layers: Array<{ power: number; count: number; multiples: number[] }>;
  total: number;
  digitSum: number;
  digits: string;
} {
  const N = Math.max(1, Math.round(n));
  const P = Math.max(2, Math.round(p));
  const layers: Array<{ power: number; count: number; multiples: number[] }> = [];
  let power = P;
  let total = 0;
  while (power <= N) {
    const count = Math.floor(N / power);
    const multiples: number[] = [];
    for (let m = power; m <= N; m += power) multiples.push(m);
    layers.push({ power, count, multiples });
    total += count;
    power *= P;
  }
  return {
    n: N,
    p: P,
    layers,
    total,
    digitSum: digitSumBaseP(N, P),
    digits: N.toString(P),
  };
}

export function computeKummerCarries(m: number, k: number, p: number): {
  m: number;
  k: number;
  n: number;
  p: number;
  digitsK: number[];
  digitsRest: number[];
  digitsSum: number[];
  carries: number[];
  totalCarries: number;
} {
  const N = Math.max(0, Math.round(m));
  const K = clamp(Math.round(k), 0, N);
  const R = N - K;
  const P = Math.max(2, Math.round(p));
  const digitsK: number[] = [];
  const digitsRest: number[] = [];
  const digitsSum: number[] = [];
  const carries: number[] = [];
  let a = K;
  let b = R;
  let carry = 0;
  let totalCarries = 0;
  while (a > 0 || b > 0 || carry > 0) {
    const da = a % P;
    const db = b % P;
    const s = da + db + carry;
    const nextCarry = s >= P ? 1 : 0;
    digitsK.push(da);
    digitsRest.push(db);
    digitsSum.push(s % P);
    carries.push(nextCarry);
    totalCarries += nextCarry;
    carry = nextCarry;
    a = Math.floor(a / P);
    b = Math.floor(b / P);
  }
  if (digitsK.length === 0) {
    digitsK.push(0);
    digitsRest.push(0);
    digitsSum.push(0);
    carries.push(0);
  }
  return {
    m: N,
    k: K,
    n: R,
    p: P,
    digitsK,
    digitsRest,
    digitsSum,
    carries,
    totalCarries,
  };
}

export function computePrimitiveRootCycle(p: number, g: number): {
  p: number;
  g: number;
  powers: number[];
  order: number;
  isPrimitiveRoot: boolean;
} {
  const powers: number[] = [];
  let cur = 1;
  for (let k = 0; k < p - 1; k++) {
    powers.push(cur);
    cur = mod(cur * g, p);
    if (cur === 1) break;
  }
  return {
    p,
    g,
    powers,
    order: powers.length,
    isPrimitiveRoot: powers.length === p - 1,
  };
}

/** Ch. 7 (Thm 7.5 · Fig 7.2): Hermite Jump Anatomy */
export interface HermiteShiftTerm {
  k: number;
  offset: number;
  shiftedVal: number;
  jumpsOne: boolean;
  termFloor: 0 | 1;
}

export function computeHermiteJumps(
  nIn: number,
  xIn: number
): {
  n: number;
  x: number;
  floorX: number;
  fracX: number;
  binJ: number;
  terms: HermiteShiftTerm[];
  lhsSum: number;
  rhsFloor: number;
} {
  const n = Math.max(2, Math.min(12, Math.round(nIn)));
  const x = xIn;
  const floorX = Math.floor(x);
  const fracX = x - floorX;
  const eps = 1e-10;
  const binJ = Math.min(n - 1, Math.max(0, Math.floor(n * fracX + eps)));

  const terms: HermiteShiftTerm[] = [];
  let lhsSum = 0;
  for (let k = 0; k < n; k++) {
    const offset = k / n;
    const shifted = fracX + offset;
    const termFloor: 0 | 1 = shifted + eps >= 1 ? 1 : 0;
    terms.push({
      k,
      offset,
      shiftedVal: shifted,
      jumpsOne: termFloor === 1,
      termFloor,
    });
    lhsSum += floorX + termFloor;
  }

  return {
    n,
    x,
    floorX,
    fracX,
    binJ,
    terms,
    lhsSum,
    rhsFloor: Math.floor(n * x + eps),
  };
}

/** Ch. 7 (L2.1 · Fig 7.7 · CMI 2017 B4): Two-Step Offset Descent f(n) = n + floor(sqrt(n)) */
export interface OffsetDescentNode {
  step: number;
  val: number;
  k: number;
  blockLo: number;
  blockHi: number;
  zone: 'square' | 'lower' | 'upper';
  offset: number; // r (0..k) for lower/square, t (1..k) for upper
  nextVal: number | null;
}

export function computeOffsetFloorDescent(startNIn: number): {
  startN: number;
  nodes: OffsetDescentNode[];
  hitSquare: number;
  stepsToSquare: number;
} {
  let cur = Math.max(1, Math.min(500, Math.round(startNIn)));
  const nodes: OffsetDescentNode[] = [];

  for (let step = 0; step < 60; step++) {
    const k = Math.floor(Math.sqrt(cur));
    const sq = k * k;
    const blockHi = (k + 1) * (k + 1) - 1;
    if (cur === sq) {
      nodes.push({
        step,
        val: cur,
        k,
        blockLo: sq,
        blockHi,
        zone: 'square',
        offset: 0,
        nextVal: null,
      });
      return {
        startN: Math.max(1, Math.min(500, Math.round(startNIn))),
        nodes,
        hitSquare: cur,
        stepsToSquare: step,
      };
    }
    const diff = cur - sq;
    const zone: 'lower' | 'upper' = diff <= k ? 'lower' : 'upper';
    const offset = diff <= k ? diff : diff - k;
    const nextVal = cur + k;
    nodes.push({
      step,
      val: cur,
      k,
      blockLo: sq,
      blockHi,
      zone,
      offset,
      nextVal,
    });
    cur = nextVal;
  }

  return {
    startN: Math.max(1, Math.min(500, Math.round(startNIn))),
    nodes,
    hitSquare: cur,
    stepsToSquare: nodes.length,
  };
}

function bigGcdLocal(aIn: bigint, bIn: bigint): bigint {
  let a = aIn < 0n ? -aIn : aIn;
  let b = bIn < 0n ? -bIn : bIn;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function vpBig(valIn: bigint, p: number): number {
  if (valIn === 0n) return 99;
  let x = valIn < 0n ? -valIn : valIn;
  const bp = BigInt(p);
  let e = 0;
  while (x % bp === 0n) {
    x /= bp;
    e++;
  }
  return e;
}

/** Ch. 8 (Lem 8.4 · Fig 8.1): Ultrametric Unique Minimum Principle vs Tie */
export interface UltrametricTerm {
  label: string;
  num: number;
  den: number;
  vpVal: number;
  isUniqueMin: boolean;
}

export function computeUltrametricOddHarmonic(
  mIn: number,
  pIn = 3
): {
  m: number;
  p: number;
  terms: UltrametricTerm[];
  minVp: number;
  minIndices: number[];
  hasUniqueMin: boolean;
  sumNumStr: string;
  sumDenStr: string;
  sumVp: number;
} {
  const m = Math.max(2, Math.min(10, Math.round(mIn)));
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 3;

  let lcmDen = 1n;
  const dens: number[] = [];
  for (let k = 1; k <= m; k++) {
    const d = 2 * k - 1;
    dens.push(d);
    const bd = BigInt(d);
    lcmDen = (lcmDen * bd) / bigGcdLocal(lcmDen, bd);
  }

  let totalNum = 0n;
  for (const d of dens) totalNum += lcmDen / BigInt(d);
  const g = bigGcdLocal(totalNum, lcmDen);
  totalNum /= g;
  const reducedDen = lcmDen / g;

  const vpVals = dens.map((d) => {
    let e = 0;
    let x = d;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    return -e;
  });
  const minVp = Math.min(...vpVals);
  const minIndices = vpVals.map((v, i) => (v === minVp ? i : -1)).filter((i) => i >= 0);
  const hasUniqueMin = minIndices.length === 1;

  const terms: UltrametricTerm[] = dens.map((d, i) => ({
    label: d === 1 ? '1' : `1/${d}`,
    num: 1,
    den: d,
    vpVal: vpVals[i],
    isUniqueMin: hasUniqueMin && i === minIndices[0],
  }));

  return {
    m,
    p,
    terms,
    minVp,
    minIndices,
    hasUniqueMin,
    sumNumStr: totalNum.toString(),
    sumDenStr: reducedDen.toString(),
    sumVp: vpBig(totalNum, p) - vpBig(reducedDen, p),
  };
}

function distinctPrimeFactorsBig(valIn: bigint): number[] {
  let rem = valIn < 0n ? -valIn : valIn;
  const primes: number[] = [];
  if (rem < 2n) return primes;
  let d = 2n;
  while (d * d <= rem) {
    if (rem % d === 0n) {
      primes.push(Number(d));
      while (rem % d === 0n) rem /= d;
    }
    d = d === 2n ? 3n : d + 2n;
  }
  if (rem > 1n) primes.push(Number(rem));
  return primes;
}

/** Ch. 8 (Thm 8.11 · Fig 8.6): Zsigmondy Primitive Prime Birth Chart */
export interface ZsigmondyRow {
  n: number;
  valStr: string;
  primes: Array<{ p: number; isPrimitive: boolean }>;
  isException: boolean;
}

export function computeZsigmondyChart(
  aIn: number,
  bIn: number,
  isSum: boolean,
  maxNIn = 8
): {
  a: number;
  b: number;
  isSum: boolean;
  rows: ZsigmondyRow[];
} {
  const a = Math.max(2, Math.round(aIn));
  const b = Math.max(1, Math.min(a - 1, Math.round(bIn)));
  const maxN = Math.max(2, Math.min(10, Math.round(maxNIn)));
  const seenPrimes = new Set<number>();
  const rows: ZsigmondyRow[] = [];

  for (let n = 1; n <= maxN; n++) {
    const ba = BigInt(a) ** BigInt(n);
    const bb = BigInt(b) ** BigInt(n);
    const val = isSum ? ba + bb : ba - bb;
    const facs = val > 1n ? distinctPrimeFactorsBig(val) : [];
    const primes = facs.map((p) => ({
      p,
      isPrimitive: n >= 2 && !seenPrimes.has(p),
    }));
    for (const p of facs) seenPrimes.add(p);

    const hasPrim = primes.some((pr) => pr.isPrimitive);
    const isException = n >= 2 && !hasPrim;
    rows.push({
      n,
      valStr: val.toString(),
      primes,
      isException,
    });
  }

  return { a, b, isSum, rows };
}

/** Ch. 9 (Thm 9.12 · Fig 9.2): Mirror Symmetry of Quadratic Residues around p/2 */
export interface QrMirrorItem {
  k: number;
  isQR: boolean;
  mirror: number;
  mirrorIsQR: boolean;
}

export function computeQrMirrorSymmetry(pIn: number): {
  p: number;
  half: number;
  pMod4: 1 | 3;
  negOneIsQR: boolean;
  items: QrMirrorItem[];
  qrList: number[];
  qnrList: number[];
} {
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 11;
  const half = (p - 1) / 2;
  const qrSet = new Set<number>();
  for (let x = 1; x <= half; x++) qrSet.add(mod(x * x, p));

  const items: QrMirrorItem[] = [];
  const qrList: number[] = [];
  const qnrList: number[] = [];
  for (let k = 1; k < p; k++) {
    const isQR = qrSet.has(k);
    if (isQR) qrList.push(k);
    else qnrList.push(k);
    items.push({
      k,
      isQR,
      mirror: p - k,
      mirrorIsQR: qrSet.has(p - k),
    });
  }

  return {
    p,
    half,
    pMod4: (p % 4 === 1 ? 1 : 3),
    negOneIsQR: p % 4 === 1,
    items,
    qrList,
    qnrList,
  };
}

/** Ch. 9 (Lem 9.13 · Fig 9.3): Gauss's Lemma Sign-Flip Map */
export interface GaussFlipEntry {
  j: number;
  productModP: number;
  overshoots: boolean;
  foldedVal: number;
}

export function computeGaussQrLemma(
  pIn: number,
  aIn: number
): {
  p: number;
  a: number;
  m: number;
  entries: GaussFlipEntry[];
  overshootCount: number;
  legendreSymbol: 1 | -1;
  isExactPermutation: boolean;
} {
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 11;
  const a = mod(Math.round(aIn), p) || 1;
  const m = (p - 1) / 2;
  const entries: GaussFlipEntry[] = [];
  let overshootCount = 0;

  for (let j = 1; j <= m; j++) {
    const r = mod(j * a, p);
    const overshoots = r > m;
    if (overshoots) overshootCount++;
    const foldedVal = overshoots ? p - r : r;
    entries.push({
      j,
      productModP: r,
      overshoots,
      foldedVal,
    });
  }

  const foldedSet = new Set(entries.map((e) => e.foldedVal));
  const isExactPermutation = foldedSet.size === m && !foldedSet.has(0);

  return {
    p,
    a,
    m,
    entries,
    overshootCount,
    legendreSymbol: overshootCount % 2 === 0 ? 1 : -1,
    isExactPermutation,
  };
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
void modInverse;
void primeFactorization;
