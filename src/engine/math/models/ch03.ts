import { mod, isPrimeInt, primeFactorization, digitSumBaseP, type PrimePower } from '../numberTheory';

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
