import { gcd } from '../numberTheory';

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
