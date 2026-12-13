import { carmichaelLambda, digitSumBaseP, extendedGcd, gcd, getDivisors, lcm, mod, modInverse, vp, isPrimeInt, eulerPhi, primeFactorization, type PrimePower } from './numberTheory';

export interface EuclidStep {
  x: number;
  y: number;
  w: number;
  h: number;
  side: number;
  count: number;
  rem: number;
  orientation: 'horizontal' | 'vertical';
  dividend: number;
  divisor: number;
  squares: Array<{ x: number; y: number; side: number }>;
}

export function computeEuclidTiling(a: number, b: number): {
  steps: EuclidStep[];
  gcdVal: number;
} {
  let rx = 0;
  let ry = 0;
  let rw = Math.max(1, Math.round(a));
  let rh = Math.max(1, Math.round(b));
  const steps: EuclidStep[] = [];
  let guard = 0;

  while (rw > 0 && rh > 0 && guard < 24) {
    guard++;
    if (rw >= rh) {
      const side = rh;
      const count = Math.floor(rw / side);
      const rem = rw - count * side;
      const squares: Array<{ x: number; y: number; side: number }> = [];
      for (let i = 0; i < count; i++) {
        squares.push({ x: rx + i * side, y: ry, side });
      }
      steps.push({
        x: rx,
        y: ry,
        w: rw,
        h: rh,
        side,
        count,
        rem,
        orientation: 'horizontal',
        dividend: rw,
        divisor: side,
        squares,
      });
      rx += count * side;
      rw = rem;
    } else {
      const side = rw;
      const count = Math.floor(rh / side);
      const rem = rh - count * side;
      const squares: Array<{ x: number; y: number; side: number }> = [];
      for (let i = 0; i < count; i++) {
        squares.push({ x: rx, y: ry + i * side, side });
      }
      steps.push({
        x: rx,
        y: ry,
        w: rw,
        h: rh,
        side,
        count,
        rem,
        orientation: 'vertical',
        dividend: rh,
        divisor: side,
        squares,
      });
      ry += count * side;
      rh = rem;
    }
  }

  return { steps, gcdVal: gcd(a, b) };
}

/** Ch. 1: Frobenius coin problem for coprime (a, b) */
export interface FrobeniusData {
  a: number;
  b: number;
  coprime: boolean;
  g: number; // ab - a - b
  nonRep: number[];
  repUpToG: number[];
  isRep: (n: number) => boolean;
}

export function computeFrobenius(a: number, b: number): FrobeniusData {
  const d = gcd(a, b);
  const coprime = d === 1 && a > 0 && b > 0;
  const g = coprime ? a * b - a - b : Number.POSITIVE_INFINITY;
  const repSet = new Set<number>();
  const finiteBound = coprime ? g : Math.max(0, a * b);
  const maxCheck = finiteBound + Math.max(1, a) + Math.max(1, b) + 4;
  if (a > 0 && b > 0) {
    for (let x = 0; x * a <= maxCheck; x++) {
      for (let y = 0; x * a + y * b <= maxCheck; y++) {
        repSet.add(x * a + y * b);
      }
    }
  }
  const nonRep: number[] = [];
  const repUpToG: number[] = [];
  for (let n = 0; n <= finiteBound; n++) {
    if (repSet.has(n)) repUpToG.push(n);
    else nonRep.push(n);
  }
  return {
    a,
    b,
    coprime,
    g,
    nonRep,
    repUpToG,
    isRep: (n: number) => {
      if (n < 0 || !Number.isInteger(n)) return false;
      if (coprime) return n > g || repSet.has(n);
      if (d === 0 || n % d !== 0) return false;
      const ap = a / d;
      const bp = b / d;
      const np = n / d;
      const gp = ap * bp - ap - bp;
      if (np > gp) return true;
      return repSet.has(n);
    },
  };
}

/** Unique fundamental representation n = a*x + b*y with 0 <= x < b for coprime (a, b). */
export function findFundamentalFrobeniusRep(
  a: number,
  b: number,
  n: number
): { x: number; y: number; reachable: boolean } {
  const safeA = Math.max(1, Math.round(a));
  const safeB = Math.max(1, Math.round(b));
  const target = Math.round(n);
  const inv = modInverse(safeA, safeB);
  if (inv < 0) return { x: 0, y: 0, reachable: false };
  const x = mod(inv * target, safeB);
  const y = (target - safeA * x) / safeB;
  return { x, y, reachable: y >= 0 };
}

export interface PadicTower {
  p: number;
  va: number;
  vb: number;
  minV: number;
  maxV: number;
}

export function computePadicTowers(a: number, b: number, primes = [2, 3, 5, 7]): PadicTower[] {
  return primes.map((p) => {
    const va = vp(a, p);
    const vb = vp(b, p);
    return { p, va, vb, minV: Math.min(va, vb), maxV: Math.max(va, vb) };
  });
}

/** Ch. 3: Powers of 10 mod 13 and alternating 3-digit block test */
export function computeMod13Cycle(): Array<{ k: number; rem: number; signed: number }> {
  const out: Array<{ k: number; rem: number; signed: number }> = [];
  let r = 1;
  for (let k = 0; k < 6; k++) {
    const signed = r > 6 ? r - 13 : r;
    out.push({ k, rem: r, signed });
    r = (r * 10) % 13;
  }
  return out;
}

export function computeAlternatingBlockMod13(N: number): {
  A: number;
  B: number;
  blocks: number[];
  diff: number;
  rem: number;
  divisible: boolean;
} {
  const absN = Math.abs(Math.trunc(N));
  const B = absN % 1000;
  const A = Math.floor(absN / 1000);
  const blocks: number[] = [];
  let tmp = absN;
  if (tmp === 0) {
    blocks.push(0);
  } else {
    while (tmp > 0) {
      blocks.push(tmp % 1000);
      tmp = Math.floor(tmp / 1000);
    }
  }
  let diff = 0;
  for (let i = 0; i < blocks.length; i++) {
    diff += i % 2 === 0 ? blocks[i] : -blocks[i];
  }
  const rem = mod(diff, 13);
  return { A, B, blocks, diff, rem, divisible: rem === 0 };
}

/** Ch. 4: CRT Grid Z/15Z ≅ Z/5Z × Z/3Z */
export function computeCRT15(x: number): {
  x: number;
  a: number; // x mod 5
  b: number; // x mod 3
  reconstructed: number;
} {
  const xMod = mod(Math.round(x), 15);
  const a = xMod % 5;
  const b = xMod % 3;
  // e_5 = 6 ≡ (1, 0), e_3 = 10 ≡ (0, 1)
  const reconstructed = mod(6 * a + 10 * b, 15);
  return { x: xMod, a, b, reconstructed };
}

/** Ch. 5: Wilson's Inverse-Pairing Wheel */
export function computeWilsonPairs(p: number): {
  poles: [number, number];
  pairs: Array<[number, number]>;
} {
  const seen = new Set<number>([1, p - 1]);
  const pairs: Array<[number, number]> = [];
  for (let a = 2; a <= p - 2; a++) {
    if (seen.has(a)) continue;
    const inv = modInverse(a, p);
    if (inv > 0 && inv !== a) {
      seen.add(a);
      seen.add(inv);
      pairs.push([a, inv]);
    }
  }
  return { poles: [1, p - 1], pairs };
}

export interface DiophantineLatticePoint {
  x: number;
  y: number;
  t: number;
  nonneg: boolean;
}

export function computeLinearDiophantineLattice(
  a: number,
  b: number,
  c: number
): {
  a: number;
  b: number;
  c: number;
  d: number;
  solvable: boolean;
  dx: number;
  dy: number;
  x0: number;
  y0: number;
  nonnegSolutions: Array<[number, number]>;
  latticePoints: DiophantineLatticePoint[];
  intervalLen: number;
  floorLen: number;
  xIntercept: number;
  yIntercept: number;
} {
  const d = gcd(a, b);
  const solvable = c % d === 0;
  const ap = a / d;
  const bp = b / d;
  const cp = c / d;
  const dx = bp;
  const dy = -ap;
  const xIntercept = c / a;
  const yIntercept = c / b;
  const intervalLen = cp / (ap * bp);
  const floorLen = Math.floor(intervalLen);

  if (!solvable) {
    return {
      a,
      b,
      c,
      d,
      solvable: false,
      dx,
      dy,
      x0: 0,
      y0: 0,
      nonnegSolutions: [],
      latticePoints: [],
      intervalLen,
      floorLen,
      xIntercept,
      yIntercept,
    };
  }

  // Find smallest x >= 0 solving ap * x ≡ cp (mod bp)
  let baseX = 0;
  const targetMod = ((cp % bp) + bp) % bp;
  for (let x = 0; x < bp; x++) {
    if ((ap * x) % bp === targetMod) {
      baseX = x;
      break;
    }
  }
  const baseY = (cp - ap * baseX) / bp;

  // All nonnegative solutions start at t = 0 while y >= 0
  const maxT = baseY >= 0 ? Math.floor(baseY / ap) : -1;
  const nonnegSolutions: Array<[number, number]> = [];
  for (let t = 0; t <= maxT; t++) {
    nonnegSolutions.push([baseX + bp * t, baseY - ap * t]);
  }

  // Include 1 out-of-quadrant neighbor on each side (matching Fig 1.2)
  const startT = -1;
  const endT = Math.max(maxT + 1, 1);
  const latticePoints: DiophantineLatticePoint[] = [];
  for (let t = startT; t <= endT; t++) {
    const px = baseX + bp * t;
    const py = baseY - ap * t;
    latticePoints.push({ x: px, y: py, t, nonneg: px >= 0 && py >= 0 });
  }

  return {
    a,
    b,
    c,
    d,
    solvable: true,
    dx,
    dy,
    x0: baseX,
    y0: baseY,
    nonnegSolutions,
    latticePoints,
    intervalLen,
    floorLen,
    xIntercept,
    yIntercept,
  };
}

/** Ch. 1 (Fig 1.7 · CMI 2018 B6): Carrom Board Folded vs. Unfolded Billiard Ray */
export function foldUnitCoord(u: number): number {
  const fl = Math.floor(u);
  const frac = u - fl;
  return ((fl % 2) + 2) % 2 === 0 ? frac : 1 - frac;
}

export interface CarromCrossing {
  s: number;
  X: number;
  Y: number;
  fx: number;
  fy: number;
  kind: 'vertical' | 'horizontal' | 'corner';
}

export interface CarromTrajectoryResult {
  p: number;
  q: number;
  gcdVal: number;
  reducedP: number;
  reducedQ: number;
  x0: number;
  y0: number;
  unfoldedEnd: [number, number];
  crossings: CarromCrossing[];
  foldedPoints: Array<[number, number]>;
  verticalBounces: number;
  horizontalBounces: number;
  totalBounces: number;
  returnTime: number;
  firstEdge: 'vertical' | 'horizontal' | 'corner';
  firstBounceTime: number;
  firstBounceVelocity: [number, number] | null;
  hitCorner: boolean;
  cornerPoint: [number, number] | null;
  cornerUnfolded: [number, number] | null;
  bouncesBeforeCorner: number;
  cornerToCornerBounces: number;
}

export function computeCarromTrajectory(
  p: number,
  q: number,
  x0 = 0.2,
  y0 = 0.3
): CarromTrajectoryResult {
  const safeP = Math.max(0, Math.round(p));
  const safeQ = Math.max(0, Math.round(q));
  const g = Math.max(1, gcd(safeP, safeQ));
  const reducedP = safeP / g;
  const reducedQ = safeQ / g;
  const vx = 2 * reducedP;
  const vy = 2 * reducedQ;
  const returnTime = 2 / g;
  const unfoldedEnd: [number, number] = [x0 + vx, y0 + vy];

  // Part (a): exact first edge hit & velocity right after first bounce
  const tRight = safeP > 0 ? (1 - x0) / safeP : Number.POSITIVE_INFINITY;
  const tTop = safeQ > 0 ? (1 - y0) / safeQ : Number.POSITIVE_INFINITY;
  let firstEdge: 'vertical' | 'horizontal' | 'corner';
  let firstBounceTime: number;
  let firstBounceVelocity: [number, number] | null;
  if (!Number.isFinite(tRight) && !Number.isFinite(tTop)) {
    firstEdge = 'corner';
    firstBounceTime = Number.POSITIVE_INFINITY;
    firstBounceVelocity = null;
  } else if (Math.abs(tRight - tTop) < 1e-7) {
    firstEdge = 'corner';
    firstBounceTime = tRight;
    firstBounceVelocity = null;
  } else if (tRight < tTop) {
    firstEdge = 'vertical';
    firstBounceTime = tRight;
    firstBounceVelocity = [-safeP, safeQ];
  } else {
    firstEdge = 'horizontal';
    firstBounceTime = tTop;
    firstBounceVelocity = [safeP, -safeQ];
  }

  const raw: Array<{ s: number; kind: 'vertical' | 'horizontal' }> = [];
  for (let i = 1; i <= vx; i++) {
    const s = (i - x0) / vx;
    if (s > 1e-9 && s < 1 - 1e-9) raw.push({ s, kind: 'vertical' });
  }
  for (let j = 1; j <= vy; j++) {
    const s = (j - y0) / vy;
    if (s > 1e-9 && s < 1 - 1e-9) raw.push({ s, kind: 'horizontal' });
  }
  raw.sort((a, b) => a.s - b.s);

  const allCrossings: CarromCrossing[] = [];
  for (const item of raw) {
    const X = x0 + vx * item.s;
    const Y = y0 + vy * item.s;
    const fx = foldUnitCoord(X);
    const fy = foldUnitCoord(Y);
    const prev = allCrossings[allCrossings.length - 1];
    if (prev && Math.abs(prev.s - item.s) < 1e-6) {
      prev.kind = 'corner';
      prev.X = Math.round(prev.X);
      prev.Y = Math.round(prev.Y);
      prev.fx = foldUnitCoord(prev.X);
      prev.fy = foldUnitCoord(prev.Y);
    } else {
      allCrossings.push({ s: item.s, X, Y, fx, fy, kind: item.kind });
    }
  }

  const cornerIdx = allCrossings.findIndex((c) => c.kind === 'corner');
  const hitCorner = cornerIdx !== -1;
  const crossings = hitCorner ? allCrossings.slice(0, cornerIdx + 1) : allCrossings;
  const cornerCrossing = hitCorner ? allCrossings[cornerIdx] : null;

  const foldedPoints: Array<[number, number]> = hitCorner
    ? [[x0, y0], ...crossings.map((c) => [c.fx, c.fy] as [number, number])]
    : [
        [x0, y0],
        ...crossings.map((c) => [c.fx, c.fy] as [number, number]),
        [foldUnitCoord(unfoldedEnd[0]), foldUnitCoord(unfoldedEnd[1])],
      ];

  return {
    p: safeP,
    q: safeQ,
    gcdVal: g,
    reducedP,
    reducedQ,
    x0,
    y0,
    unfoldedEnd,
    crossings,
    foldedPoints,
    verticalBounces: vx,
    horizontalBounces: vy,
    totalBounces: vx + vy,
    returnTime,
    firstEdge,
    firstBounceTime,
    firstBounceVelocity,
    hitCorner,
    cornerPoint: cornerCrossing ? [cornerCrossing.fx, cornerCrossing.fy] : null,
    cornerUnfolded: cornerCrossing ? [cornerCrossing.X, cornerCrossing.Y] : null,
    bouncesBeforeCorner: hitCorner ? cornerIdx : vx + vy,
    cornerToCornerBounces: Math.max(0, reducedP + reducedQ - 2),
  };
}

export interface Mod30Slot {
  val: number;
  residue: number;
  status: 'div2' | 'div3' | 'div5' | 'prime' | 'coprime-composite';
  coprime30: boolean;
  isPrime: boolean;
}

export function computeMod30Wheel(n: number): {
  n: number;
  items: Mod30Slot[];
  div2Count: number;
  div3OnlyCount: number;
  div5OnlyCount: number;
  coprimeCount: number;
  primeCount: number;
  coprimeSurvivors: number[];
  primeSurvivors: number[];
} {
  const start = Math.max(1, Math.round(n)) + 5; // n+6 .. n+35
  const items: Mod30Slot[] = [];
  let div2Count = 0;
  let div3OnlyCount = 0;
  let div5OnlyCount = 0;
  const coprimeSurvivors: number[] = [];
  const primeSurvivors: number[] = [];

  for (let k = 1; k <= 30; k++) {
    const val = start + k;
    const residue = val % 30;
    const isP = isPrimeInt(val);
    let status: Mod30Slot['status'];
    if (val % 2 === 0) {
      status = 'div2';
      div2Count++;
    } else if (val % 3 === 0) {
      status = 'div3';
      div3OnlyCount++;
    } else if (val % 5 === 0) {
      status = 'div5';
      div5OnlyCount++;
    } else if (isP) {
      status = 'prime';
      coprimeSurvivors.push(val);
      primeSurvivors.push(val);
    } else {
      status = 'coprime-composite';
      coprimeSurvivors.push(val);
    }

    items.push({
      val,
      residue,
      status,
      coprime30: gcd(val, 30) === 1,
      isPrime: isP,
    });
  }

  return {
    n: Math.max(1, Math.round(n)),
    items,
    div2Count,
    div3OnlyCount,
    div5OnlyCount,
    coprimeCount: coprimeSurvivors.length,
    primeCount: primeSurvivors.length,
    coprimeSurvivors,
    primeSurvivors,
  };
}

/** Ch. 3 (Fig 3.5 · ISI UGA 2020 Q9): Power-of-2 Josephus Circle & Binary Left-Rotation */
export interface JosephusRound {
  round: number;
  startList: number[];
  deleted: number[];
  survivors: number[];
  startedWithSkip: boolean;
}

export function computeJosephusCircle(n: number): {
  n: number;
  m: number;
  pow2: number;
  ell: number;
  survivor: number;
  formulaSurvivor: number;
  binaryN: string;
  binaryRotated: string;
  rounds: JosephusRound[];
  eliminationOrder: number[];
} {
  const N = Math.max(1, Math.round(n));
  const m = Math.floor(Math.log2(N));
  const pow2 = 1 << m;
  const ell = N - pow2;
  const formulaSurvivor = 2 * ell + 1;

  let alive = Array.from({ length: N }, (_, i) => i + 1);
  const rounds: JosephusRound[] = [];
  const eliminationOrder: number[] = [];
  let skipNext = true; // First action: skip 1, delete 2
  let roundNum = 1;

  while (alive.length > 1) {
    const startList = [...alive];
    const startedWithSkip = skipNext;
    const deleted: number[] = [];
    const nextAlive: number[] = [];

    for (const x of alive) {
      if (skipNext) {
        nextAlive.push(x);
      } else {
        deleted.push(x);
        eliminationOrder.push(x);
      }
      skipNext = !skipNext;
    }

    rounds.push({
      round: roundNum++,
      startList,
      deleted,
      survivors: nextAlive,
      startedWithSkip,
    });
    alive = nextAlive;
  }

  return {
    n: N,
    m,
    pow2,
    ell,
    survivor: alive[0],
    formulaSurvivor,
    binaryN: N.toString(2),
    binaryRotated: formulaSurvivor.toString(2),
    rounds,
    eliminationOrder,
  };
}

export function computeEulerLasso(a: number, n: number): {
  a: number;
  n: number;
  phiN: number;
  preperiod: number;
  period: number;
  tail: Array<{ k: number; val: number }>;
  cycle: Array<{ k: number; val: number }>;
  evalMod: (k: number) => number;
  reducedExp: (k: number) => number;
} {
  const phiN = eulerPhi(n);
  const seen = new Map<number, number>();
  const seq: number[] = [];
  let cur = 1 % n;
  let k = 0;

  while (!seen.has(cur)) {
    seen.set(cur, k);
    seq.push(cur);
    cur = (cur * a) % n;
    k++;
  }

  const preperiod = seen.get(cur)!;
  const period = k - preperiod;

  const tail = seq.slice(0, preperiod).map((val, idx) => ({ k: idx, val }));
  const cycle = seq.slice(preperiod).map((val, idx) => ({ k: preperiod + idx, val }));

  const evalMod = (exp: number): number => {
    if (exp < preperiod) return seq[exp];
    return seq[preperiod + ((exp - preperiod) % period)];
  };

  const reducedExp = (exp: number): number => {
    if (exp < phiN) return exp;
    return phiN + (exp % phiN);
  };

  return { a, n, phiN, preperiod, period, tail, cycle, evalMod, reducedExp };
}

export interface LatticeTrianglePoint {
  x: number;
  y: number;
  S: number; // ax + by
  z: number; // ab - ax - by (positive iff below)
  region: 'below' | 'on' | 'above';
  partnerX: number; // b - x
  partnerY: number; // a - y
  partnerS: number; // 2ab - S
}

export function computeLatticeTriangleCount(
  aIn: number,
  bIn: number
): {
  a: number;
  b: number;
  ab: number;
  d: number;
  u: number; // a / d
  v: number; // b / d
  totalBox: number; // (a - 1)(b - 1)
  onLineCount: number; // d - 1
  belowCount: number; // ((a-1)(b-1) - (d-1)) / 2
  aboveCount: number;
  points: LatticeTrianglePoint[];
  onLinePoints: Array<{ k: number; x: number; y: number }>;
} {
  const a = Math.max(1, Math.round(aIn));
  const b = Math.max(1, Math.round(bIn));
  const ab = a * b;
  const d = gcd(a, b);
  const u = a / d;
  const v = b / d;
  const points: LatticeTrianglePoint[] = [];

  for (let x = 1; x < b; x++) {
    for (let y = 1; y < a; y++) {
      const S = a * x + b * y;
      const z = ab - S;
      const region: 'below' | 'on' | 'above' = z > 0 ? 'below' : z === 0 ? 'on' : 'above';
      points.push({
        x,
        y,
        S,
        z,
        region,
        partnerX: b - x,
        partnerY: a - y,
        partnerS: 2 * ab - S,
      });
    }
  }

  const onLinePoints: Array<{ k: number; x: number; y: number }> = [];
  for (let k = 1; k < d; k++) {
    onLinePoints.push({ k, x: k * v, y: (d - k) * u });
  }

  const totalBox = (a - 1) * (b - 1);
  const onLineCount = d - 1;
  const belowCount = (totalBox - onLineCount) / 2;

  return {
    a,
    b,
    ab,
    d,
    u,
    v,
    totalBox,
    onLineCount,
    belowCount,
    aboveCount: belowCount,
    points,
    onLinePoints,
  };
}

// =========================================================================
// Pure math helpers for upgraded LIVE visuals & curriculum theorems (Phases 2-3)
// =========================================================================

/** Ch. 4 (Fig 4.2 · Lem 4.9): Equal Sets scaling map x -> a*x (mod m) */
export function computeEqualSetsMap(a: number, m: number): {
  a: number;
  m: number;
  d: number;
  isBijection: boolean;
  mapping: Array<{ x: number; y: number }>;
  image: number[];
  fiberSize: number;
} {
  const modM = Math.max(1, Math.round(m));
  const d = gcd(a, modM);
  const mapping: Array<{ x: number; y: number }> = [];
  const imgSet = new Set<number>();
  for (let x = 0; x < modM; x++) {
    const y = mod(a * x, modM);
    mapping.push({ x, y });
    imgSet.add(y);
  }
  return {
    a,
    m: modM,
    d,
    isBijection: d === 1,
    mapping,
    image: [...imgSet].sort((u, v) => u - v),
    fiberSize: d,
  };
}

/** Ch. 1 (Fig 1.4 · Thm 1.15): Additive Subgroups (Ideals) aZ + bZ = gcd(a,b)Z and aZ ∩ bZ = lcm(a,b)Z */
export function computeIdealRuler(
  aIn: number,
  bIn: number,
  limit = 30
): {
  a: number;
  b: number;
  d: number;
  lcmVal: number;
  bezoutX: number;
  bezoutY: number;
  marksA: number[];
  marksB: number[];
  marksSum: number[];
  marksIntersection: number[];
} {
  const a = Math.max(1, Math.round(aIn));
  const b = Math.max(1, Math.round(bIn));
  const { g: d, x: bezoutX, y: bezoutY } = extendedGcd(a, b);
  const lcmVal = lcm(a, b);
  const bound = Math.max(1, Math.round(limit));

  const multiplesIn = (step: number): number[] => {
    const out: number[] = [];
    for (let k = -bound; k <= bound; k++) {
      if (k % step === 0) out.push(k);
    }
    return out;
  };

  return {
    a,
    b,
    d,
    lcmVal,
    bezoutX,
    bezoutY,
    marksA: multiplesIn(a),
    marksB: multiplesIn(b),
    marksSum: multiplesIn(d),
    marksIntersection: multiplesIn(lcmVal),
  };
}

/** Ch. 1 (Fig 1.8 · L2.9 / ISI UGA 2019 Q12): Reachable Lattice Cone from v1=(1,2) and v2=(2,1) */
export function computeVectorCone(
  XIn: number,
  YIn: number
): {
  X: number;
  Y: number;
  numA: number;
  numB: number;
  aExact: number;
  bExact: number;
  sumMod3: number;
  divisible3: boolean;
  inCone: boolean;
  reachable: boolean;
} {
  const X = Math.round(XIn);
  const Y = Math.round(YIn);
  const numA = 2 * Y - X;
  const numB = 2 * X - Y;
  const sumMod3 = mod(X + Y, 3);
  const divisible3 = sumMod3 === 0;
  const inCone = numA >= 0 && numB >= 0;
  return {
    X,
    Y,
    numA,
    numB,
    aExact: numA / 3,
    bExact: numB / 3,
    sumMod3,
    divisible3,
    inCone,
    reachable: divisible3 && inCone,
  };
}

export interface HarmonicTermInfo {
  j: number;
  v2: number;
  oddPart: number;
  isUniqueMax: boolean;
  scaledNum: number;
  scaledDen: number;
}

/** Ch. 1 (Fig 1.12 · L3.4): Non-Integrality of Harmonic Intervals sum_{j=m}^{m+n} 1/j */
export function computeHarmonicInterval(
  mIn: number,
  nIn: number
): {
  m: number;
  n: number;
  end: number;
  kMax: number;
  uniqueMaxJ: number;
  oddLcmB: number;
  multiplierM: number;
  integerSum: number;
  oddNumerator: number;
  terms: HarmonicTermInfo[];
} {
  const m = Math.max(1, Math.round(mIn));
  const n = Math.max(1, Math.round(nIn));
  const end = m + n;

  let kMax = 0;
  let uniqueMaxJ = m;
  let oddLcmB = 1;
  const raw: Array<{ j: number; v2: number; oddPart: number }> = [];

  for (let j = m; j <= end; j++) {
    const e2 = vp(j, 2);
    const oddPart = j / (1 << e2);
    oddLcmB = lcm(oddLcmB, oddPart);
    if (e2 > kMax) {
      kMax = e2;
      uniqueMaxJ = j;
    }
    raw.push({ j, v2: e2, oddPart });
  }

  const multiplierM = (1 << Math.max(0, kMax - 1)) * oddLcmB;
  let integerSum = 0;
  let oddNumerator = 1;

  const terms: HarmonicTermInfo[] = raw.map((r) => {
    const isUniqueMax = r.j === uniqueMaxJ;
    const bOverOdd = oddLcmB / r.oddPart;
    if (isUniqueMax) {
      oddNumerator = bOverOdd;
      return {
        ...r,
        isUniqueMax: true,
        scaledNum: bOverOdd,
        scaledDen: 2,
      };
    }
    const twoPow = 1 << Math.max(0, kMax - 1 - r.v2);
    const val = twoPow * bOverOdd;
    integerSum += val;
    return {
      ...r,
      isUniqueMax: false,
      scaledNum: val,
      scaledDen: 1,
    };
  });

  return {
    m,
    n,
    end,
    kMax,
    uniqueMaxJ,
    oddLcmB,
    multiplierM,
    integerSum,
    oddNumerator,
    terms,
  };
}

// =========================================================================
// Chapter 2 Visual Proof Models (Euclid Primorial, Involution, Chebyshev, IMO 98 P3)
// =========================================================================
export interface EuclidFactorInfo extends PrimePower {
  isNew: boolean;
}

export function computeEuclidPrimorial(primesIn: number[]): {
  primes: number[];
  primorial: number;
  shifted: number;
  isPrime: boolean;
  remainders: Array<{ p: number; rem: number }>;
  factors: EuclidFactorInfo[];
  smallestNewPrime: number;
} {
  const primes = primesIn.length ? [...primesIn] : [2];
  let primorial = 1;
  for (const p of primes) primorial *= p;
  const shifted = primorial + 1;
  const remainders = primes.map((p) => ({ p, rem: shifted % p }));
  const listed = new Set(primes);
  const rawFactors = primeFactorization(shifted);
  const factors: EuclidFactorInfo[] = rawFactors.map((f) => ({
    ...f,
    isNew: !listed.has(f.p),
  }));
  return {
    primes,
    primorial,
    shifted,
    isPrime: factors.length === 1 && factors[0].exp === 1,
    remainders,
    factors,
    smallestNewPrime: factors[0]?.p ?? shifted,
  };
}

export type DivisorCellCategory =
  | 'center'
  | 'proper-n'
  | 'below-nondiv'
  | 'above-mirrored'
  | 'upper-ge';

export interface DivisorGridCell {
  x: number;
  y: number;
  twinX: number;
  twinY: number;
  dividesN: boolean;
  relation: 'less' | 'equal' | 'greater';
  category: DivisorCellCategory;
  val: number;
}

export function computeDivisorInvolutionGrid(
  aIn: number,
  bIn: number,
  p = 2,
  q = 3
): {
  p: number;
  q: number;
  a: number;
  b: number;
  nVal: number;
  tauN2: number;
  tauN: number;
  lessThanN: number;
  properDivisorsOfN: number;
  targetCount: number;
  cells: DivisorGridCell[];
} {
  const a = Math.max(1, Math.min(4, Math.round(aIn)));
  const b = Math.max(1, Math.min(4, Math.round(bIn)));
  const logP = Math.log(p);
  const logQ = Math.log(q);
  const cells: DivisorGridCell[] = [];

  for (let x = 0; x <= 2 * a; x++) {
    for (let y = 0; y <= 2 * b; y++) {
      const twinX = 2 * a - x;
      const twinY = 2 * b - y;
      const dividesN = x <= a && y <= b;
      let relation: DivisorGridCell['relation'];
      if (x === a && y === b) {
        relation = 'equal';
      } else {
        const diff = (x - a) * logP + (y - b) * logQ;
        relation = diff < 0 ? 'less' : 'greater';
      }

      let category: DivisorCellCategory;
      if (relation === 'equal') {
        category = 'center';
      } else if (dividesN) {
        category = 'proper-n';
      } else if (relation === 'less') {
        category = 'below-nondiv';
      } else if (x < a || y < b) {
        category = 'above-mirrored';
      } else {
        category = 'upper-ge';
      }

      cells.push({
        x,
        y,
        twinX,
        twinY,
        dividesN,
        relation,
        category,
        val: p ** x * q ** y,
      });
    }
  }

  const tauN2 = (2 * a + 1) * (2 * b + 1);
  const tauN = (a + 1) * (b + 1);
  return {
    p,
    q,
    a,
    b,
    nVal: p ** a * q ** b,
    tauN2,
    tauN,
    lessThanN: (tauN2 - 1) / 2,
    properDivisorsOfN: tauN - 1,
    targetCount: a * b,
    cells,
  };
}

function binomExact(n: number, k: number): number {
  const kk = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= kk; i++) {
    res = Math.round((res * (n - kk + i)) / i);
  }
  return res;
}

function primorialUpTo(n: number): { primorial: number; primes: number[] } {
  const primes: number[] = [];
  let prod = 1;
  for (let i = 2; i <= n; i++) {
    if (isPrimeInt(i)) {
      primes.push(i);
      prod *= i;
    }
  }
  return { primorial: prod, primes };
}

export function computeChebyshevStage(nIn: number): {
  n: number;
  isOdd: boolean;
  m: number;
  primorialN: number;
  bound4n: number;
  primesUpToN: number[];
  leftCutoff: number;
  leftPrimorial: number;
  leftBound: number;
  midPrimes: number[];
  midPrimeProd: number;
  centralBinom: number;
  binomialQuotient: number;
  pow4m: number;
  rowSum2m1: number;
  history: Array<{ k: number; pK: number; bound4k: number; isNewPrime: boolean }>;
} {
  const n = Math.max(1, Math.min(13, Math.round(nIn)));
  const isOdd = n >= 3 && n % 2 === 1;
  const m = isOdd ? (n - 1) / 2 : Math.floor(n / 2);

  const full = primorialUpTo(n);
  const leftCutoff = isOdd ? m + 1 : Math.max(1, n - 1);
  const left = primorialUpTo(leftCutoff);

  const midPrimes = isOdd ? full.primes.filter((p) => p > m + 1) : [];
  const midPrimeProd = midPrimes.reduce((acc, p) => acc * p, 1);
  const centralBinom = isOdd ? binomExact(2 * m + 1, m) : 1;

  const history: Array<{ k: number; pK: number; bound4k: number; isNewPrime: boolean }> = [];
  let running = 1;
  for (let k = 1; k <= n; k++) {
    const newP = isPrimeInt(k);
    if (newP) running *= k;
    history.push({
      k,
      pK: running,
      bound4k: 4 ** k,
      isNewPrime: newP,
    });
  }

  return {
    n,
    isOdd,
    m,
    primorialN: full.primorial,
    bound4n: 4 ** n,
    primesUpToN: full.primes,
    leftCutoff,
    leftPrimorial: left.primorial,
    leftBound: 4 ** leftCutoff,
    midPrimes,
    midPrimeProd,
    centralBinom,
    binomialQuotient: Math.round(centralBinom / Math.max(1, midPrimeProd)),
    pow4m: 4 ** m,
    rowSum2m1: 2 ** (2 * m + 1),
    history,
  };
}

export interface TelescopeStepFactor {
  prime: number;
  exp: number;
  num: number;
  den: number;
}

export interface TelescopeLevel {
  targetK: number;
  m: number;
  nextU: number;
  a: number;
  blockRatioNum: number;
  blockRatioDen: number;
  factors: TelescopeStepFactor[];
}

const SMALL_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];

export function computeDivisorTelescope(kIn: number): {
  k: number;
  levels: TelescopeLevel[];
  terms: TelescopeStepFactor[];
  tauN2RatioCheck: number;
} {
  let k = Math.max(1, Math.round(kIn));
  if (k % 2 === 0) k += 1;

  const levels: TelescopeLevel[] = [];
  const terms: TelescopeStepFactor[] = [];
  let primeCursor = 0;
  let cur = k;

  while (cur > 1) {
    const m = vp(cur + 1, 2);
    const nextU = (cur + 1) / (1 << m);
    const a = ((1 << m) - 1) * nextU - 1;
    const factors: TelescopeStepFactor[] = [];

    for (let j = 0; j < m; j++) {
      const exp = a * (1 << j);
      const prime = SMALL_PRIMES[primeCursor % SMALL_PRIMES.length];
      primeCursor++;
      const factor: TelescopeStepFactor = {
        prime,
        exp,
        num: 2 * exp + 1,
        den: exp + 1,
      };
      factors.push(factor);
      terms.push(factor);
    }

    const g = gcd(cur, nextU);
    levels.push({
      targetK: cur,
      m,
      nextU,
      a,
      blockRatioNum: cur / g,
      blockRatioDen: nextU / g,
      factors,
    });
    cur = nextU;
  }

  let prodNum = 1;
  let prodDen = 1;
  for (const term of terms) {
    prodNum *= term.num;
    prodDen *= term.den;
    const g = gcd(prodNum, prodDen);
    prodNum /= g;
    prodDen /= g;
  }

  return {
    k,
    levels,
    terms,
    tauN2RatioCheck: prodDen === 1 ? prodNum : prodNum / prodDen,
  };
}

// =========================================================================
// Chapter 3 Visual Proof Models (Digit Sum/Carry, Pandigital, 10101 Block, Ternary Scale, Greedy AP)
// =========================================================================
export interface CarryColumn {
  col: number; // 0 = units column
  dx: number;
  dy: number;
  dz: number;
  carryIn: number;
  carryOut: number;
}

export function computeDigitSumCarry(
  mIn: number,
  nIn: number,
  baseIn = 10
): {
  m: number;
  n: number;
  sum: number;
  prod: number;
  base: number;
  columns: CarryColumn[]; // least-significant index 0 upwards
  carryCount: number;
  sM: number;
  sN: number;
  sSum: number;
  sProd: number;
  legendreM: number | null;
} {
  const base = Math.max(2, Math.min(16, Math.round(baseIn)));
  const m = Math.max(0, Math.round(mIn));
  const n = Math.max(0, Math.round(nIn));
  const sum = m + n;
  const prod = m * n;

  const columns: CarryColumn[] = [];
  let rm = m;
  let rn = n;
  let carryIn = 0;
  let col = 0;
  let carryCount = 0;

  while (rm > 0 || rn > 0 || carryIn > 0 || col === 0) {
    const dx = rm % base;
    const dy = rn % base;
    const raw = dx + dy + carryIn;
    const dz = raw % base;
    const carryOut = raw >= base ? 1 : 0;
    carryCount += carryOut;
    columns.push({ col, dx, dy, dz, carryIn, carryOut });
    rm = Math.floor(rm / base);
    rn = Math.floor(rn / base);
    carryIn = carryOut;
    col++;
  }

  const sM = digitSumBaseP(m, base);
  const sN = digitSumBaseP(n, base);
  const sSum = digitSumBaseP(sum, base);
  const sProd = digitSumBaseP(prod, base);
  const legendreM = isPrimeInt(base) ? Math.round((m - sM) / (base - 1)) : null;

  return {
    m,
    n,
    sum,
    prod,
    base,
    columns,
    carryCount,
    sM,
    sN,
    sSum,
    sProd,
    legendreM,
  };
}

export function computePandigitalBlocks(
  topChoicesIn: number[] = [1, 0, 2, 3, 4],
  flippedMask = 0
): {
  topDigits: number[];
  botDigits: number[];
  X: number;
  Y: number;
  fullString: string;
  fullValue: number;
  quotient11111: number;
  quotient99999: number;
  isValid10Digit: boolean;
  hasAllTenDistinct: boolean;
} {
  const baseTop = topChoicesIn.length === 5 ? topChoicesIn : [1, 0, 2, 3, 4];
  const topDigits = baseTop.map((d, idx) => ((flippedMask >> idx) & 1 ? 9 - d : d));
  const botDigits = topDigits.map((d) => 9 - d);
  const X = Number(topDigits.join(''));
  const Y = Number(botDigits.join(''));
  const fullString = `${topDigits.join('')}${botDigits.join('')}`;
  const fullValue = X * 100000 + Y;
  const uniqueCount = new Set([...topDigits, ...botDigits]).size;

  return {
    topDigits,
    botDigits,
    X,
    Y,
    fullString,
    fullValue,
    quotient11111: Math.round(fullValue / 11111),
    quotient99999: X + 1,
    isValid10Digit: topDigits[0] !== 0 && uniqueCount === 10,
    hasAllTenDistinct: uniqueCount === 10,
  };
}

export function computeRepeatingBlock6(
  xIn: number,
  yIn: number
): {
  x: number;
  y: number;
  xy: number;
  nVal: number;
  factors10101: number[];
  nFactors: PrimePower[];
  strandedOddPrimes: number[];
  missingForPower: number[];
} {
  const x = Math.max(1, Math.min(9, Math.round(xIn)));
  const y = Math.max(0, Math.min(9, Math.round(yIn)));
  const xy = 10 * x + y;
  const nVal = xy * 10101;
  const factors10101 = [3, 7, 13, 37];
  const nFactors = primeFactorization(nVal);
  const strandedOddPrimes = nFactors.filter((f) => f.exp === 1).map((f) => f.p);
  const missingForPower = factors10101.filter((p) => xy % p !== 0);

  return {
    x,
    y,
    xy,
    nVal,
    factors10101,
    nFactors,
    strandedOddPrimes,
    missingForPower,
  };
}

export function computeBalancedTernaryScale(signedTritsIn: number[]): {
  weights: number[];
  signedTrits: number[];
  leftSum: number;
  rightSum: number;
  readingW: number;
  offset: number;
  shiftedSum: number;
  base3Digits: number[];
  decodedTrits: number[];
} {
  const len = Math.max(1, Math.min(7, signedTritsIn.length || 5));
  const signedTrits = Array.from({ length: len }, (_, i) => {
    const v = Math.round(signedTritsIn[i] ?? 0);
    return v > 0 ? 1 : v < 0 ? -1 : 0;
  });
  const weights = signedTrits.map((_, i) => 3 ** i);

  let leftSum = 0;
  let rightSum = 0;
  for (let i = 0; i < len; i++) {
    if (signedTrits[i] > 0) leftSum += weights[i];
    else if (signedTrits[i] < 0) rightSum += weights[i];
  }

  const readingW = leftSum - rightSum;
  const offset = (3 ** len - 1) / 2;
  const shiftedSum = readingW + offset;

  const base3Digits: number[] = [];
  let rem = shiftedSum;
  for (let i = 0; i < len; i++) {
    base3Digits.push(rem % 3);
    rem = Math.floor(rem / 3);
  }
  const decodedTrits = base3Digits.map((d) => d - 1);

  return {
    weights,
    signedTrits,
    leftSum,
    rightSum,
    readingW,
    offset,
    shiftedSum,
    base3Digits,
    decodedTrits,
  };
}

function toBaseDigitsMsb(n: number, base: number): number[] {
  if (n === 0) return [0];
  const digits: number[] = [];
  let rem = Math.max(0, Math.trunc(n));
  while (rem > 0) {
    digits.push(rem % base);
    rem = Math.floor(rem / base);
  }
  return digits.reverse();
}

export interface GreedyApTerm {
  n: number;
  basePm1Str: string;
  basePStr: string;
  value: number;
}

export function computeGreedyApSequence(
  pIn: number,
  countIn = 12,
  intruderYIn?: number
): {
  p: number;
  terms: GreedyApTerm[];
  intruderY: number;
  intruderInSet: boolean;
  intruderDigitsP: number[];
  witnessAp: number[];
  witnessDiff: number;
} {
  const p = isPrimeInt(pIn) && pIn >= 3 ? Math.round(pIn) : 3;
  const count = Math.max(3, Math.min(20, Math.round(countIn)));
  const terms: GreedyApTerm[] = [];

  for (let n = 0; n < count; n++) {
    const bm1 = toBaseDigitsMsb(n, p - 1);
    let val = 0;
    for (const d of bm1) val = val * p + d;
    terms.push({
      n,
      basePm1Str: bm1.join(''),
      basePStr: bm1.join(''),
      value: val,
    });
  }

  const intruderY = Math.max(0, Math.round(intruderYIn ?? p - 1));
  const intruderDigitsP = toBaseDigitsMsb(intruderY, p);
  const badIndices = intruderDigitsP
    .map((d, idx) => (d === p - 1 ? idx : -1))
    .filter((idx) => idx >= 0);

  if (badIndices.length === 0) {
    return {
      p,
      terms,
      intruderY,
      intruderInSet: true,
      intruderDigitsP,
      witnessAp: [],
      witnessDiff: 0,
    };
  }

  const witnessAp: number[] = [];
  for (let j = 0; j < p - 1; j++) {
    let val = 0;
    for (const d of intruderDigitsP) {
      val = val * p + (d === p - 1 ? j : d);
    }
    witnessAp.push(val);
  }
  witnessAp.push(intruderY);

  let witnessDiff = 0;
  for (const d of intruderDigitsP) {
    witnessDiff = witnessDiff * p + (d === p - 1 ? 1 : 0);
  }

  return {
    p,
    terms,
    intruderY,
    intruderInSet: false,
    intruderDigitsP,
    witnessAp,
    witnessDiff,
  };
}

function modPowInt(base: number, exp: number, modN: number): number {
  if (modN <= 1) return 0;
  let result = 1 % modN;
  let b = mod(base, modN);
  let e = Math.max(0, Math.trunc(exp));
  while (e > 0) {
    if ((e & 1) === 1) result = Number((BigInt(result) * BigInt(b)) % BigInt(modN));
    b = Number((BigInt(b) * BigInt(b)) % BigInt(modN));
    e = Math.floor(e / 2);
  }
  return result;
}

/** Ch. 4 (Thm 4.16): Hensel Lifting Tree for P(x) = x^2 - c modulo p^k */
export interface HenselNode {
  k: number;
  modulus: number;
  root: number;
  parentRoot: number | null;
  pVal: number;
  deriv: number;
  isSimple: boolean;
  status: 'unique-lift' | 'singular-branch' | 'dead-singular';
  tValues: number[];
  children: number[];
}

export function computeHenselLiftTree(
  cIn: number,
  pIn: number,
  maxKIn = 4
): {
  c: number;
  p: number;
  maxK: number;
  levels: HenselNode[][];
  allNodes: HenselNode[];
} {
  const p = isPrimeInt(pIn) ? Math.round(pIn) : 7;
  const maxK = Math.max(2, Math.min(4, Math.round(maxKIn)));
  const c = Math.trunc(cIn);

  const level1: HenselNode[] = [];
  for (let r = 0; r < p; r++) {
    const pVal = r * r - c;
    if (mod(pVal, p) === 0) {
      const deriv = 2 * r;
      const isSimple = mod(deriv, p) !== 0;
      const tValues: number[] = [];
      for (let t = 0; t < p; t++) {
        const cand = r + t * p;
        if (mod(cand * cand - c, p * p) === 0) tValues.push(t);
      }
      const status: HenselNode['status'] = isSimple
        ? 'unique-lift'
        : tValues.length > 0
          ? 'singular-branch'
          : 'dead-singular';
      level1.push({
        k: 1,
        modulus: p,
        root: r,
        parentRoot: null,
        pVal,
        deriv,
        isSimple,
        status,
        tValues,
        children: tValues.map((t) => r + t * p),
      });
    }
  }

  const levels: HenselNode[][] = [level1];
  for (let k = 2; k <= maxK; k++) {
    const prev = levels[levels.length - 1];
    const pk = Math.pow(p, k);
    const nextMod = pk * p;
    const curLevel: HenselNode[] = [];
    for (const parent of prev) {
      for (const root of parent.children) {
        const pVal = root * root - c;
        const deriv = 2 * root;
        const isSimple = mod(deriv, p) !== 0;
        const tValues: number[] = [];
        if (k < maxK) {
          for (let t = 0; t < p; t++) {
            const cand = root + t * pk;
            if (mod(cand * cand - c, nextMod) === 0) tValues.push(t);
          }
        } else {
          // Inspect one lookahead step to distinguish dying singular leaves
          for (let t = 0; t < p; t++) {
            const cand = root + t * pk;
            if (mod(cand * cand - c, nextMod) === 0) tValues.push(t);
          }
        }
        const status: HenselNode['status'] = isSimple
          ? 'unique-lift'
          : tValues.length > 0
            ? 'singular-branch'
            : 'dead-singular';
        curLevel.push({
          k,
          modulus: pk,
          root,
          parentRoot: parent.root,
          pVal,
          deriv,
          isSimple,
          status,
          tValues,
          children: tValues.map((t) => root + t * pk),
        });
      }
    }
    levels.push(curLevel);
  }

  return {
    c,
    p,
    maxK,
    levels,
    allNodes: levels.flat(),
  };
}

function bigGcd(aIn: bigint, bIn: bigint): bigint {
  let a = aIn < 0n ? -aIn : aIn;
  let b = bIn < 0n ? -bIn : bIn;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function bigModInv(aIn: bigint, mIn: bigint): bigint {
  let a = ((aIn % mIn) + mIn) % mIn;
  let b = mIn;
  let u = 1n;
  let v = 0n;
  while (b !== 0n) {
    const q = a / b;
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  return ((u % mIn) + mIn) % mIn;
}

function solveBigCrt(residues: bigint[], moduli: bigint[]): { x: bigint; M: bigint } {
  const M = moduli.reduce((acc, m) => acc * m, 1n);
  let sum = 0n;
  for (let i = 0; i < moduli.length; i++) {
    const mi = moduli[i];
    const Mi = M / mi;
    const yi = bigModInv(Mi, mi);
    const ri = ((residues[i] % mi) + mi) % mi;
    sum = (sum + ri * Mi * yi) % M;
  }
  return { x: sum === 0n ? M : sum, M };
}

const CRT_GRID_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];

/** Ch. 4 (L3.3 · Fig 4.5): USAMO 1995 CRT Invisible n x n Lattice Square */
export interface CrtLatticeCell {
  row: number;
  col: number;
  prime: number;
  rowValStr: string;
  colValStr: string;
  gcdAtLeastP: boolean;
  exactGcdMin: number;
}

export function computeCrtLatticeBlock(
  nIn: number,
  shuffled = false
): {
  n: number;
  primes: number[][];
  rowProducts: bigint[];
  colProducts: bigint[];
  x0: bigint;
  y0: bigint;
  modulusX: bigint;
  modulusY: bigint;
  cells: CrtLatticeCell[];
  allNonCoprime: boolean;
} {
  const n = Math.max(2, Math.min(4, Math.round(nIn)));
  const pool = CRT_GRID_PRIMES.slice(0, n * n);
  const perm = shuffled && n === 2 ? [2, 7, 5, 3] : shuffled && n === 3 ? [2, 11, 5, 17, 3, 23, 7, 13, 19] : pool;

  const primes: number[][] = [];
  for (let i = 0; i < n; i++) {
    primes.push(perm.slice(i * n, (i + 1) * n));
  }

  const rowProducts: bigint[] = [];
  const rowRes: bigint[] = [];
  for (let i = 0; i < n; i++) {
    const prod = primes[i].reduce((acc, p) => acc * BigInt(p), 1n);
    rowProducts.push(prod);
    rowRes.push(BigInt(-(i + 1)));
  }

  const colProducts: bigint[] = [];
  const colRes: bigint[] = [];
  for (let j = 0; j < n; j++) {
    let prod = 1n;
    for (let i = 0; i < n; i++) prod *= BigInt(primes[i][j]);
    colProducts.push(prod);
    colRes.push(BigInt(-(j + 1)));
  }

  const { x: x0, M: modulusX } = solveBigCrt(rowRes, rowProducts);
  const { x: y0, M: modulusY } = solveBigCrt(colRes, colProducts);

  const cells: CrtLatticeCell[] = [];
  let allNonCoprime = true;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const rx = x0 + BigInt(i + 1);
      const cy = y0 + BigInt(j + 1);
      const g = bigGcd(rx, cy);
      const p = primes[i][j];
      const ok = rx % BigInt(p) === 0n && cy % BigInt(p) === 0n && g >= BigInt(p);
      if (!ok) allNonCoprime = false;
      cells.push({
        row: i,
        col: j,
        prime: p,
        rowValStr: rx.toString(),
        colValStr: cy.toString(),
        gcdAtLeastP: ok,
        exactGcdMin: g > 999999n ? p : Number(g),
      });
    }
  }

  return {
    n,
    primes,
    rowProducts,
    colProducts,
    x0,
    y0,
    modulusX,
    modulusY,
    cells,
    allNonCoprime,
  };
}

function findPrimitiveRootModPrime(p: number): number {
  if (p === 2) return 1;
  const phi = p - 1;
  const facs = primeFactorization(phi);
  for (let g = 2; g < p; g++) {
    if (facs.every((f) => modPowInt(g, phi / f.p, p) !== 1)) {
      return g;
    }
  }
  return 2;
}

/** Ch. 5 (Thm 5.3 · Fig 5.1): Korselt's Criterion & Counter-Witness Generator */
export interface KorseltPrimeCheck {
  p: number;
  exp: number;
  pMinus1: number;
  dividesNMinus1: boolean;
  remainder: number;
}

export function computeKorseltCheck(nIn: number): {
  n: number;
  nMinus1: number;
  isComposite: boolean;
  isSquareFree: boolean;
  allDivide: boolean;
  isCarmichael: boolean;
  primeChecks: KorseltPrimeCheck[];
  witnessBase: number | null;
  witnessPowerModN: number | null;
  witnessReason: 'prime' | 'square-factor' | 'primitive-root-fail' | 'carmichael';
} {
  const n = Math.max(4, Math.round(nIn));
  const nMinus1 = n - 1;
  const isComposite = !isPrimeInt(n);
  const factors = primeFactorization(n);
  const isSquareFree = factors.every((f) => f.exp === 1);
  const primeChecks: KorseltPrimeCheck[] = factors.map((f) => ({
    p: f.p,
    exp: f.exp,
    pMinus1: f.p - 1,
    dividesNMinus1: nMinus1 % (f.p - 1) === 0,
    remainder: nMinus1 % (f.p - 1),
  }));
  const allDivide = primeChecks.every((c) => c.dividesNMinus1);

  if (!isComposite) {
    return {
      n,
      nMinus1,
      isComposite,
      isSquareFree,
      allDivide,
      isCarmichael: false,
      primeChecks,
      witnessBase: null,
      witnessPowerModN: null,
      witnessReason: 'prime',
    };
  }

  const sqFactor = factors.find((f) => f.exp >= 2);
  if (sqFactor) {
    // Witness a = 1 + n / p has gcd(a, n) = 1 and a^p ≡ 1 (mod n), yet p ∤ (n - 1)
    const a = 1 + Math.floor(n / sqFactor.p);
    return {
      n,
      nMinus1,
      isComposite,
      isSquareFree,
      allDivide,
      isCarmichael: false,
      primeChecks,
      witnessBase: a,
      witnessPowerModN: modPowInt(a, nMinus1, n),
      witnessReason: 'square-factor',
    };
  }

  const badDiv = primeChecks.find((c) => !c.dividesNMinus1);
  if (badDiv) {
    const p = badDiv.p;
    const g = findPrimitiveRootModPrime(p);
    const other = Math.floor(n / p);
    const invOther = modInverse(other, p);
    // CRT lift: a ≡ g (mod p), a ≡ 1 (mod n/p)
    const a = other === 1 ? g : mod(1 + (g - 1) * invOther * other, n);
    return {
      n,
      nMinus1,
      isComposite,
      isSquareFree,
      allDivide,
      isCarmichael: false,
      primeChecks,
      witnessBase: a,
      witnessPowerModN: modPowInt(a, nMinus1, n),
      witnessReason: 'primitive-root-fail',
    };
  }

  return {
    n,
    nMinus1,
    isComposite,
    isSquareFree,
    allDivide,
    isCarmichael: true,
    primeChecks,
    witnessBase: null,
    witnessPowerModN: null,
    witnessReason: 'carmichael',
  };
}

/** Ch. 5 (WE 5.18 · Fig 5.5): Euler / Carmichael Power Tower Collapse */
export interface PowerTowerTier {
  tier: number;
  base: number;
  modulus: number;
  phi: number;
  lambda: number;
  exactOrder: number;
  expValueModModulus: number;
  result: number;
}

function multOrder(aIn: number, modN: number): number {
  if (modN <= 1) return 1;
  const a = mod(aIn, modN);
  if (gcd(a, modN) !== 1) return 0;
  let cur = a;
  for (let k = 1; k <= modN; k++) {
    if (cur === 1) return k;
    cur = (cur * a) % modN;
  }
  return 0;
}

export function computeEulerPowerTower(
  basesIn: number[],
  modNIn: number
): {
  bases: number[];
  modN: number;
  tiers: PowerTowerTier[];
  finalValue: number;
  coprimeChain: boolean;
} {
  const modN = Math.max(2, Math.round(modNIn));
  const bases = basesIn.map((b) => Math.max(1, Math.round(b)));
  if (bases.length === 0) {
    return { bases: [], modN, tiers: [], finalValue: 1 % modN, coprimeChain: true };
  }

  // Build modulus ladder via working period (exactOrder if coprime, else phi) top-down
  const modLadder: number[] = [modN];
  let coprimeChain = true;
  for (let i = 0; i < bases.length - 1; i++) {
    const m = modLadder[i];
    const b = bases[i];
    if (gcd(b, m) !== 1) coprimeChain = false;
    const ord = multOrder(b, m);
    const phi = eulerPhi(m);
    const nextM = ord > 0 ? ord : phi;
    modLadder.push(Math.max(1, nextM));
  }

  const tierResults = new Array<number>(bases.length);
  tierResults[bases.length - 1] = mod(bases[bases.length - 1], modLadder[bases.length - 1]);

  for (let i = bases.length - 2; i >= 0; i--) {
    const expMod = tierResults[i + 1];
    const m = modLadder[i];
    const b = bases[i];
    if (gcd(b, m) === 1) {
      tierResults[i] = modPowInt(b, expMod, m);
    } else {
      // Lem 5.15 stabilization shift when base and tier modulus share a factor
      const exactSmall = i === bases.length - 2 && bases[i + 1] < modLadder[i + 1] ? bases[i + 1] : null;
      const effectiveExp = exactSmall !== null ? exactSmall : expMod + modLadder[i + 1];
      tierResults[i] = modPowInt(b, effectiveExp, m);
    }
  }

  const tiers: PowerTowerTier[] = bases.map((b, i) => {
    const m = modLadder[i];
    return {
      tier: i,
      base: b,
      modulus: m,
      phi: eulerPhi(m),
      lambda: carmichaelLambda(m),
      exactOrder: multOrder(b, m),
      expValueModModulus: i + 1 < tierResults.length ? tierResults[i + 1] : 1,
      result: tierResults[i],
    };
  });

  return {
    bases,
    modN,
    tiers,
    finalValue: tierResults[0],
    coprimeChain,
  };
}

/** Ch. 6 (Thm 6.9 · Fig 6.2): Coprime Divisor Tensor Bijection d1|m, d2|n <-> d1d2|mn */
export interface DivisorTensorCell {
  row: number;
  col: number;
  d1: number;
  d2: number;
  product: number;
  fD1: number;
  fD2: number;
  fProd: number;
}

export type MultiplicativeFuncId = 'one' | 'id' | 'phi';

function evalMultFunc(mode: MultiplicativeFuncId, n: number): number {
  if (mode === 'one') return 1;
  if (mode === 'id') return n;
  return eulerPhi(n);
}

export function computeDivisorTensor(
  mIn: number,
  nIn: number,
  mode: MultiplicativeFuncId = 'id'
): {
  m: number;
  n: number;
  mn: number;
  coprime: boolean;
  divsM: number[];
  divsN: number[];
  cells: DivisorTensorCell[];
  sumM: number;
  sumN: number;
  sumMN: number;
  isBijection: boolean;
} {
  const m = Math.max(1, Math.round(mIn));
  const n = Math.max(1, Math.round(nIn));
  const mn = m * n;
  const coprime = gcd(m, n) === 1;
  const divsM = getDivisors(m);
  const divsN = getDivisors(n);

  const cells: DivisorTensorCell[] = [];
  const seen = new Set<number>();
  for (let i = 0; i < divsM.length; i++) {
    for (let j = 0; j < divsN.length; j++) {
      const d1 = divsM[i];
      const d2 = divsN[j];
      const prod = d1 * d2;
      seen.add(prod);
      cells.push({
        row: i,
        col: j,
        d1,
        d2,
        product: prod,
        fD1: evalMultFunc(mode, d1),
        fD2: evalMultFunc(mode, d2),
        fProd: evalMultFunc(mode, prod),
      });
    }
  }

  const sumM = divsM.reduce((s, d) => s + evalMultFunc(mode, d), 0);
  const sumN = divsN.reduce((s, d) => s + evalMultFunc(mode, d), 0);
  const divsMN = getDivisors(mn);
  const sumMN = divsMN.reduce((s, d) => s + evalMultFunc(mode, d), 0);

  return {
    m,
    n,
    mn,
    coprime,
    divsM,
    divsN,
    cells,
    sumM,
    sumN,
    sumMN,
    isBijection: coprime && seen.size === divsM.length * divsN.length && seen.size === divsMN.length,
  };
}

/** Ch. 6 (Thm 6.10 · Fig 6.3): Reduced-Fraction Buckets for sum_{d|n} phi(d) = n */
export interface ReducedFractionEntry {
  rawNum: number;
  rawDen: number;
  num: number;
  den: number;
  g: number;
}

export interface TotientBucket {
  d: number;
  g: number;
  phiD: number;
  fractions: ReducedFractionEntry[];
}

export function computeTotientBuckets(nIn: number): {
  n: number;
  buckets: TotientBucket[];
  totalFractions: number;
  sumPhiD: number;
} {
  const n = Math.max(2, Math.round(nIn));
  const divs = getDivisors(n);
  const map = new Map<number, ReducedFractionEntry[]>();
  for (const d of divs) map.set(d, []);

  for (let k = 1; k <= n; k++) {
    const g = gcd(k, n);
    const num = k / g;
    const den = n / g;
    map.get(den)!.push({ rawNum: k, rawDen: n, num, den, g });
  }

  const buckets: TotientBucket[] = divs.map((d) => ({
    d,
    g: n / d,
    phiD: eulerPhi(d),
    fractions: map.get(d)!,
  }));

  const sumPhiD = buckets.reduce((acc, b) => acc + b.phiD, 0);
  return {
    n,
    buckets,
    totalFractions: buckets.reduce((acc, b) => acc + b.fractions.length, 0),
    sumPhiD,
  };
}
