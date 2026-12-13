import { gcd, lcm, mod, modInverse, extendedGcd, vp } from '../numberTheory';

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

