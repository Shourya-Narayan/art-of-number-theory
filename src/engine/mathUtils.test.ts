import assert from 'node:assert/strict';
import test from 'node:test';
import {
  carmichaelLambda,
  computeAlternatingBlockMod13,
  computeBalancedTernaryScale,
  computeBeattyPartition,
  computeCRT15,
  computeCarromTrajectory,
  computeChebyshevStage,
  computeContinuedFractionSqrt,
  computeCrtLatticeBlock,
  computeDigitSumCarry,
  computeDirichletHyperbola,
  computeDivisorInvolutionGrid,
  computeDivisorTelescope,
  computeDivisorTensor,
  computeEisensteinNewtonPolygon,
  computeEisensteinQR,
  computeEqualSetsMap,
  computeEuclidPrimorial,
  computeEuclidTiling,
  computeEulerLasso,
  computeEulerPowerTower,
  computeFermatDescentStep,
  computeFiniteDiffRows,
  computeFrobenius,
  computeGaussLattice,
  computeGaussQrLemma,
  computeGreedyApSequence,
  computeHarmonicInterval,
  computeHenselLiftTree,
  computeHermiteJumps,
  computeIdealRuler,
  computeJosephusCircle,
  computeKorseltCheck,
  computeKummerCarries,
  computeLatticeTriangleCount,
  computeLegendreBase2,
  computeLegendreBaseP,
  computeLinearDiophantineLattice,
  computeMod13Cycle,
  computeMod30Wheel,
  computeOffsetFloorDescent,
  computePadicTowers,
  computePandigitalBlocks,
  computePanelLayout,
  computePellLadder,
  computePolyDivOrbit,
  computePrimitiveRootCycle,
  computeQrMirrorSymmetry,
  computeRepeatingBlock6,
  computeSquareSqueezing,
  computeThueGrid,
  computeTotientBuckets,
  computeUltrametricOddHarmonic,
  computeVectorCone,
  computeVietaChain,
  computeWilsonPairs,
  computeZsigmondyChart,
  digitSumBaseP,
  eulerPhi,
  findFundamentalFrobeniusRep,
  formatHash,
  gcd,
  getDivisors,
  isBinomOdd,
  jacobiSymbol,
  lcm,
  mobius,
  primeFactorization,
  mulberry32,
  parseHash,
} from './mathUtils';

test('mulberry32 is strictly deterministic for a given seed', () => {
  const r1 = mulberry32(42);
  const r2 = mulberry32(42);
  const seq1 = Array.from({ length: 10 }, () => r1());
  const seq2 = Array.from({ length: 10 }, () => r2());
  assert.deepEqual(seq1, seq2);
});

test('panelLayout guarantees zero overlap at 1440x900 and 1080x760', () => {
  for (const [w, h] of [
    [1440, 900],
    [1080, 760],
  ]) {
    const withSlider = computePanelLayout(w, h, true);
    assert.ok(withSlider.safeTop >= 82, `safeTop >= 82 at ${w}x${h}`);
    assert.ok(withSlider.safeBot <= h - 208, `safeBot <= h - 208 at ${w}x${h}`);
    assert.ok(withSlider.cardY >= 126, `cardY >= 126 with slider at ${w}x${h}`);
    assert.ok(withSlider.cardY + withSlider.cardH <= withSlider.safeBot + 1);
    assert.ok(withSlider.leftX + withSlider.leftW < withSlider.cardX);

    const noSlider = computePanelLayout(w, h, false);
    assert.ok(noSlider.cardY >= 102, `cardY >= 102 without slider at ${w}x${h}`);
  }
});

test('panelLayout stacks cleanly inside viewport bounds on narrow mobile screens (< 640px)', () => {
  for (const [w, h] of [
    [360, 720],
    [375, 667],
    [390, 844],
    [460, 700],
  ]) {
    for (const hasSlider of [true, false]) {
      const layout = computePanelLayout(w, h, hasSlider);
      assert.ok(layout.leftX >= 8, `leftX >= 8 at ${w}x${h}`);
      assert.ok(layout.leftX + layout.leftW <= w - 8, `diagram fits inside width at ${w}x${h}`);
      assert.ok(layout.cardX >= 8, `cardX >= 8 at ${w}x${h}`);
      assert.ok(
        layout.cardX + layout.cardW <= w - 8,
        `summary card fits inside width at ${w}x${h} (${layout.cardX + layout.cardW} <= ${w - 8})`
      );
      assert.ok(layout.cardY >= layout.safeBot, `summary card stacks below diagram at ${w}x${h}`);
      assert.ok(layout.cardY + layout.cardH <= h - 16, `summary card fits above viewport bottom at ${w}x${h}`);
    }
  }
});

test('Ch.1 Euclid tiling & Frobenius mirror match nt.pdf values', () => {
  const euclid = computeEuclidTiling(56, 21);
  assert.equal(euclid.gcdVal, 7);
  assert.equal(euclid.steps.length, 3);
  assert.equal(euclid.steps[0].count, 2);
  assert.equal(euclid.steps[0].rem, 14);
  assert.equal(euclid.steps[1].rem, 7);
  assert.equal(euclid.steps[2].rem, 0);

  const frob = computeFrobenius(4, 7);
  assert.equal(frob.g, 17);
  assert.equal(frob.nonRep.length, 9);
  assert.deepEqual(frob.nonRep, [1, 2, 3, 5, 6, 9, 10, 13, 17]);
  for (let n = 0; n <= frob.g; n++) {
    assert.notEqual(frob.isRep(n), frob.isRep(frob.g - n));
  }
});

test('Ch.2 p-adic towers satisfy min + max = v_p(a) + v_p(b) and gcd*lcm = ab', () => {
  const towers = computePadicTowers(600, 90);
  for (const tw of towers) {
    assert.equal(tw.minV + tw.maxV, tw.va + tw.vb);
  }
  assert.equal(gcd(600, 90), 30);
  assert.equal(lcm(600, 90), 1800);
  assert.equal(gcd(600, 90) * lcm(600, 90), 600 * 90);
});

test('Ch.3 mod 13 cycle has period 6 with 10^3 = -1 and alternating block test', () => {
  const cyc = computeMod13Cycle();
  assert.deepEqual(
    cyc.map((c) => c.rem),
    [1, 10, 9, 12, 3, 4]
  );
  assert.equal(cyc[3].signed, -1);
  const b1 = computeAlternatingBlockMod13(143026);
  assert.equal(b1.divisible, true);
});

test('Ch.4 CRT 5x3 bijection reconstructs every x in 0..14', () => {
  const seen = new Set<string>();
  for (let x = 0; x < 15; x++) {
    const r = computeCRT15(x);
    assert.equal(r.reconstructed, x);
    seen.add(`${r.a},${r.b}`);
  }
  assert.equal(seen.size, 15);
});

test('Ch.5 Wilson inverse pairing and Lucas mod 2 parity', () => {
  const w11 = computeWilsonPairs(11);
  assert.equal(w11.pairs.length, 4);
  for (const [a, inv] of w11.pairs) {
    assert.equal((a * inv) % 11, 1);
  }
  // Row 7 and row 15 are completely odd
  for (let k = 0; k <= 15; k++) {
    assert.equal(isBinomOdd(15, k), true);
  }
  assert.equal(isBinomOdd(10, 3), false);
  assert.equal(isBinomOdd(10, 2), true);
});

test('Ch.6 Hasse divisors of 36 and Mobius sum = 0', () => {
  const divs = getDivisors(36);
  assert.deepEqual(divs, [1, 2, 3, 4, 6, 9, 12, 18, 36]);
  const sumMu = divs.reduce((acc, d) => acc + mobius(d), 0);
  assert.equal(sumMu, 0);
});

test('Ch.7 Gauss lattice (7,5) & Dirichlet hyperbola (N=12)', () => {
  const g = computeGaussLattice(7, 5);
  assert.equal(g.below, 12);
  assert.equal(g.above, 12);
  assert.equal(g.below + g.above, g.total);

  const d = computeDirichletHyperbola(12);
  assert.equal(d.s, 3);
  assert.equal(d.overlap, 9);
  assert.equal(d.totalDivisorSum, 35);
});

test('Ch.8 Legendre v_2(12!) = 10 = 12 - s_2(12) and Kummer carries', () => {
  const leg = computeLegendreBase2(12);
  assert.equal(leg.total, 10);
  assert.equal(leg.digitSum, 2);
  assert.equal(leg.total, 12 - leg.digitSum);
  assert.equal(leg.carriesHalf, 2); // 6 + 6 = 12 in binary: 0110 + 0110 has 2 carries
});

test('Ch.9 Eisenstein QR for (7, 11)', () => {
  const qr = computeEisensteinQR(7, 11);
  assert.equal(qr.muQP, 8);
  assert.equal(qr.muPQ, 7);
  assert.equal(qr.muQP + qr.muPQ, 15);
  assert.equal(qr.sign, -1);
});

test('Ch.10 Finite Difference rows collapse to constant a at depth 2', () => {
  for (let a = 1; a <= 5; a++) {
    const rows = computeFiniteDiffRows(a, 6);
    assert.ok(rows[2].every((v) => v === a));
    assert.ok(rows[3].every((v) => v === 0));
  }
});

test('Ch.11 Vieta Jumping chain lies on a^2 + b^2 = k(ab + 1) and descends to (sqrt(k), 0)', () => {
  for (const k of [4, 9]) {
    const chain = computeVietaChain(k, 3);
    for (const [a, b] of chain) {
      assert.equal(a * a + b * b, k * (a * b + 1));
    }
    const last = chain[chain.length - 1];
    assert.deepEqual(last, [Math.sqrt(k), 0]);
  }
});

test('8 newly upgraded LIVE textbook figures: pure math helpers match exact textbook values', () => {
  // 1. Fig 1.2: 3x + 5y = 43 stepped by v = (5, -3)
  const dio = computeLinearDiophantineLattice(3, 5, 43);
  assert.equal(dio.solvable, true);
  assert.equal(dio.dx, 5);
  assert.equal(dio.dy, -3);
  assert.deepEqual(dio.nonnegSolutions, [
    [1, 8],
    [6, 5],
    [11, 2],
  ]);
  for (const [x, y] of dio.nonnegSolutions) {
    assert.equal(3 * x + 5 * y, 43);
  }
  assert.ok(
    dio.nonnegSolutions.length === dio.floorLen || dio.nonnegSolutions.length === dio.floorLen + 1
  );

  // 2. CMI 2018 Part B Q6: Carrom Striker Bounce Number (Parts a-d & examples)
  const carrom = computeCarromTrajectory(2, 1, 0.2, 0.3);
  assert.equal(carrom.verticalBounces, 4);
  assert.equal(carrom.horizontalBounces, 2);
  assert.equal(carrom.totalBounces, 6);
  assert.equal(carrom.returnTime, 2);
  assert.equal(carrom.hitCorner, false);
  assert.equal(carrom.crossings.length, 6);
  assert.deepEqual(carrom.unfoldedEnd, [4.2, 2.3]);
  // End point folds right back to start (x0, y0)
  const lastFolded = carrom.foldedPoints[carrom.foldedPoints.length - 1];
  assert.ok(Math.abs(lastFolded[0] - 0.2) < 1e-9);
  assert.ok(Math.abs(lastFolded[1] - 0.3) < 1e-9);

  // CMI 2018 Ex. 1: [(0.5, 0.5); (1, 0)] -> bounce number 2, return time 2
  const ex1 = computeCarromTrajectory(1, 0, 0.5, 0.5);
  assert.equal(ex1.totalBounces, 2);
  assert.equal(ex1.returnTime, 2);
  assert.equal(ex1.firstEdge, 'vertical');
  assert.deepEqual(ex1.firstBounceVelocity, [-1, 0]);
  assert.equal(ex1.hitCorner, false);

  // CMI 2018 Ex. 2: [(0.25, 0.75); (1, 1)] -> bounce number 4, return time 2
  const ex2 = computeCarromTrajectory(1, 1, 0.25, 0.75);
  assert.equal(ex2.totalBounces, 4);
  assert.equal(ex2.returnTime, 2);
  assert.equal(ex2.firstEdge, 'horizontal');
  assert.deepEqual(ex2.firstBounceVelocity, [1, -1]);
  assert.equal(ex2.hitCorner, false);

  // Part (a): from (0.5, 0.5), p > q >= 0 hits vertical (-p, q); q > p >= 0 hits horizontal (p, -q)
  const partAVert = computeCarromTrajectory(3, 1, 0.5, 0.5);
  assert.equal(partAVert.firstEdge, 'vertical');
  assert.deepEqual(partAVert.firstBounceVelocity, [-3, 1]);
  const partAHoriz = computeCarromTrajectory(1, 3, 0.5, 0.5);
  assert.equal(partAHoriz.firstEdge, 'horizontal');
  assert.deepEqual(partAHoriz.firstBounceVelocity, [1, -3]);

  // Part (c): [(x, y); (p, 0)] returns in 2/p time units with bounce number 2
  const partC = computeCarromTrajectory(4, 0, 0.3, 0.7);
  assert.equal(partC.totalBounces, 2);
  assert.ok(Math.abs(partC.returnTime - 0.5) < 1e-9);
  assert.equal(partC.hitCorner, false);

  // Corner-pocket disappearance: [(0.5, 0.5); (1, 1)] hits corner (1, 1) immediately
  const cornerHit = computeCarromTrajectory(1, 1, 0.5, 0.5);
  assert.equal(cornerHit.hitCorner, true);
  assert.equal(cornerHit.firstEdge, 'corner');
  assert.equal(cornerHit.firstBounceVelocity, null);
  assert.deepEqual(cornerHit.cornerPoint, [1, 1]);
  assert.equal(cornerHit.bouncesBeforeCorner, 0);

  // 3. Fig 2.4: Mod-30 primorial wheel sieve (ISI UGA 2024 Q11)
  const w1 = computeMod30Wheel(1);
  assert.equal(w1.items.length, 30);
  assert.equal(w1.div2Count, 15);
  assert.equal(w1.div3OnlyCount, 5);
  assert.equal(w1.div5OnlyCount, 2);
  assert.equal(w1.coprimeCount, 8);
  assert.equal(w1.primeCount, 8);
  assert.deepEqual(w1.primeSurvivors, [7, 11, 13, 17, 19, 23, 29, 31]);
  // Never exceeds 8 primes for any n >= 1
  for (let n = 1; n <= 25; n++) {
    const wn = computeMod30Wheel(n);
    assert.equal(wn.coprimeCount, 8);
    assert.ok(wn.primeCount <= 8);
  }

  // 4. Fig 3.5: Power-of-2 Josephus Circle (ISI UGA 2020 Q9)
  const j8 = computeJosephusCircle(8);
  assert.equal(j8.survivor, 1);
  assert.equal(j8.formulaSurvivor, 1);
  assert.equal(j8.rounds.length, 3);
  assert.deepEqual(j8.rounds[0].survivors, [1, 3, 5, 7]);
  assert.equal(computeJosephusCircle(128).survivor, 1);
  for (let n = 1; n <= 25; n++) {
    const j = computeJosephusCircle(n);
    assert.equal(j.survivor, j.formulaSurvivor);
  }

  // 5. Fig 5.4: Non-Coprime Euler Lasso (6^k mod 100)
  assert.equal(eulerPhi(100), 40);
  const lasso = computeEulerLasso(6, 100);
  assert.equal(lasso.preperiod, 2);
  assert.equal(lasso.period, 5);
  assert.deepEqual(
    lasso.tail.map((t) => t.val),
    [1, 6]
  );
  assert.deepEqual(
    lasso.cycle.map((c) => c.val),
    [36, 16, 96, 76, 56]
  );
  // Lemma 5.15 identity: a^k === a^(phi(n) + (k mod phi(n))) (mod n) for all k >= phi(n)
  for (const k of [40, 41, 100, 2025]) {
    assert.equal(lasso.evalMod(k), lasso.evalMod(lasso.reducedExp(k)));
  }
  assert.equal(lasso.evalMod(2025), 76);

  // 6. Fig 7.5: Golden Beatty Partition vs. Rational Trap (3/2, 3)
  const beatty = computeBeattyPartition(13);
  assert.deepEqual(beatty.seqA, [1, 3, 4, 6, 8, 9, 11, 12]);
  assert.deepEqual(beatty.seqB, [2, 5, 7, 10, 13]);
  assert.equal(beatty.seqA.length + beatty.seqB.length, 13);
  assert.deepEqual(beatty.collisions, [3, 6, 9, 12]);
  assert.deepEqual(beatty.gaps, [2, 5, 8, 11]);

  // 7. Fig 9.5: Thue Pigeonhole Grid (p=13, a=5)
  const thue = computeThueGrid(13, 5);
  assert.equal(thue.k, 3);
  assert.equal(thue.totalCells, 16);
  assert.ok(thue.totalCells > thue.p);
  assert.ok(thue.collisions.length >= 2);
  for (const c of thue.collisions) {
    assert.ok(c.x0 >= 1 && c.x0 < Math.sqrt(13));
    assert.ok(Math.abs(c.y0) >= 1 && Math.abs(c.y0) < Math.sqrt(13));
    assert.equal((((5 * c.x0 - c.y0) % 13) + 13) % 13, 0);
    assert.equal(c.sumSq % 13, 0);
  }
  assert.ok(thue.collisions.some((c) => c.sumSq === 13));

  // 8. Fig 11.5: Pell Hyperbolas x^2 - 2y^2 = +-1 Unified Power Ladder
  const pell = computePellLadder(5, 2, 1, 1);
  assert.deepEqual(
    pell.steps.map((s) => [s.x, s.y, s.norm]),
    [
      [1, 0, 1],
      [1, 1, -1],
      [3, 2, 1],
      [7, 5, -1],
      [17, 12, 1],
      [41, 29, -1],
    ]
  );
});

test('Deep link hash parsing and formatting', () => {
  assert.deepEqual(parseHash('#ch11/vieta-jumping@3'), {
    chapter: 11,
    id: 'vieta-jumping',
    step: 3,
  });
  assert.deepEqual(parseHash('#ch1/euclid-tiling'), {
    chapter: 1,
    id: 'euclid-tiling',
    step: undefined,
  });
  assert.equal(formatHash(11, 'vieta-jumping', 3), '#ch11/vieta-jumping@3');
  assert.equal(formatHash(1, 'euclid-tiling', 0), '#ch1/euclid-tiling');
});

test('WE 1.26 computeLatticeTriangleCount matches exact positive triple enumeration and pairing symmetry', () => {
  // User worked example: a = 4, b = 6 -> 15 box points, (3, 2) on line, 7 below, 7 above
  const ex = computeLatticeTriangleCount(4, 6);
  assert.equal(ex.totalBox, 15);
  assert.equal(ex.d, 2);
  assert.equal(ex.onLineCount, 1);
  assert.deepEqual(ex.onLinePoints, [{ k: 1, x: 3, y: 2 }]);
  assert.equal(ex.belowCount, 7);
  assert.equal(ex.aboveCount, 7);

  // Brute-force verify formula, pairing symmetry, and on-line count across all 1 <= a, b <= 12
  for (let a = 1; a <= 12; a++) {
    for (let b = 1; b <= 12; b++) {
      const res = computeLatticeTriangleCount(a, b);
      let bruteBelow = 0;
      let bruteOn = 0;
      for (let x = 1; x < b; x++) {
        for (let y = 1; y < a; y++) {
          const z = a * b - a * x - b * y;
          if (z > 0) bruteBelow++;
          else if (z === 0) bruteOn++;
        }
      }
      assert.equal(res.belowCount, bruteBelow, `belowCount mismatch for (${a},${b})`);
      assert.equal(res.onLineCount, bruteOn, `onLineCount mismatch for (${a},${b})`);
      assert.equal(res.onLinePoints.length, bruteOn, `onLinePoints length mismatch for (${a},${b})`);
      for (const pt of res.points) {
        assert.equal(pt.S + pt.partnerS, 2 * a * b, `pairing sum failed for (${a},${b}) at (${pt.x},${pt.y})`);
      }
    }
  }
});

test('Phase 2-3 new math helpers: Equal Sets, Carmichael λ(n), base-p Legendre/Kummer, Jacobi, Primitive Roots & CF(√d)', () => {
  // 1. Equal Sets map (Lem 4.9)
  const eqBij = computeEqualSetsMap(5, 12);
  assert.equal(eqBij.isBijection, true);
  assert.equal(eqBij.fiberSize, 1);
  assert.equal(eqBij.image.length, 12);

  const eqCol = computeEqualSetsMap(4, 12);
  assert.equal(eqCol.isBijection, false);
  assert.equal(eqCol.d, 4);
  assert.equal(eqCol.fiberSize, 4);
  assert.deepEqual(eqCol.image, [0, 4, 8]);

  // 2. Carmichael's reduced totient λ(n) (Thm 5.17)
  assert.equal(carmichaelLambda(1), 1);
  assert.equal(carmichaelLambda(2), 1);
  assert.equal(carmichaelLambda(4), 2);
  assert.equal(carmichaelLambda(8), 2);
  assert.equal(carmichaelLambda(16), 4);
  assert.equal(carmichaelLambda(24), 2);
  assert.equal(carmichaelLambda(1000), 100);
  assert.equal(carmichaelLambda(561), 80); // 80 | 560 (smallest Carmichael number)

  // 3. Base-p digit sum, Legendre & Kummer carries (Thm 8.5 & Thm 8.6)
  assert.equal(digitSumBaseP(100, 5), 4); // 400_5
  const leg5 = computeLegendreBaseP(100, 5);
  assert.equal(leg5.total, 24);
  assert.equal(leg5.total, (100 - leg5.digitSum) / (5 - 1));

  const kum3 = computeKummerCarries(12, 5, 3); // 5 + 7 = 12 in base 3: 12_3 + 21_3 = 110_3 (2 carries)
  assert.equal(kum3.totalCarries, 2);
  assert.equal(kum3.totalCarries, (digitSumBaseP(5, 3) + digitSumBaseP(7, 3) - digitSumBaseP(12, 3)) / 2);

  // 4. Jacobi symbol (Thm 9.20)
  assert.equal(jacobiSymbol(219, 383), 1);
  assert.equal(jacobiSymbol(2, 15), 1); // (-1)*(-1) = +1 despite non-residue mod 15
  assert.equal(jacobiSymbol(-1, 15), -1);
  assert.equal(jacobiSymbol(6, 15), 0);

  // 5. Primitive root cycle (Thm 9.8)
  const pr13 = computePrimitiveRootCycle(13, 2);
  assert.equal(pr13.isPrimitiveRoot, true);
  assert.equal(pr13.order, 12);
  assert.equal(new Set(pr13.powers).size, 12);

  const nonPr13 = computePrimitiveRootCycle(13, 3);
  assert.equal(nonPr13.isPrimitiveRoot, false);
  assert.equal(nonPr13.order, 3);

  // 6. Continued fraction of sqrt(d) & Pell fundamental solutions (Thm 11.16)
  const cf7 = computeContinuedFractionSqrt(7);
  assert.equal(cf7.a0, 2);
  assert.deepEqual(cf7.period, [1, 1, 1, 4]);
  assert.equal(cf7.periodLength, 4);
  assert.deepEqual(cf7.fundamentalPell, [8, 3]);
  assert.equal(cf7.negativePell, null);

  const cf13 = computeContinuedFractionSqrt(13);
  assert.equal(cf13.periodLength, 5);
  assert.deepEqual(cf13.negativePell, [18, 5]);
  assert.deepEqual(cf13.fundamentalPell, [649, 180]);

  const cf34 = computeContinuedFractionSqrt(34);
  assert.deepEqual(cf34.period, [1, 4, 1, 10]);
  assert.deepEqual(cf34.fundamentalPell, [35, 6]);
  assert.equal(cf34.negativePell, null);
});

test('Ch.1 upgraded helpers: Frobenius fundamental rep, Ideal Ruler, Vector Cone, and Harmonic 2-adic Pole', () => {
  // 1. Fundamental Frobenius strip representation for (4, 7)
  const r17 = findFundamentalFrobeniusRep(4, 7, 17);
  assert.equal(r17.reachable, false);
  assert.equal(4 * r17.x + 7 * r17.y, 17);
  assert.equal(r17.y, -1);
  const r18 = findFundamentalFrobeniusRep(4, 7, 18);
  assert.equal(r18.reachable, true);
  assert.equal(4 * r18.x + 7 * r18.y, 18);

  // 2. Ideal Ruler (Thm 1.15)
  const id610 = computeIdealRuler(6, 10, 30);
  assert.equal(id610.d, 2);
  assert.equal(id610.lcmVal, 30);
  assert.equal(6 * id610.bezoutX + 10 * id610.bezoutY, 2);
  assert.deepEqual(id610.marksIntersection, [-30, 0, 30]);

  // 3. Vector Cone (L2.9 / ISI UGA 2019 Q12)
  assert.equal(computeVectorCone(30, 63).divisible3, true);
  assert.equal(computeVectorCone(30, 63).inCone, false);
  assert.equal(computeVectorCone(30, 63).reachable, false);
  assert.equal(computeVectorCone(100, 100).inCone, true);
  assert.equal(computeVectorCone(100, 100).divisible3, false);
  assert.equal(computeVectorCone(100, 100).reachable, false);
  const hit78 = computeVectorCone(7, 8);
  assert.equal(hit78.reachable, true);
  assert.equal(hit78.aExact, 3);
  assert.equal(hit78.bExact, 2);

  // 4. Harmonic 2-adic interval (L3.4)
  const harm = computeHarmonicInterval(3, 6); // [3..9]
  assert.equal(harm.kMax, 3);
  assert.equal(harm.uniqueMaxJ, 8);
  assert.equal(harm.oddNumerator % 2, 1);
  const nonPeakInts = harm.terms.filter((t) => !t.isUniqueMax).every((t) => t.scaledDen === 1);
  assert.equal(nonPeakInts, true);
});

test('Ch.2 helpers: Euclid primorials, primeFactorization, divisor involution grid, Chebyshev bound, IMO 98 telescope', () => {
  // 1. primeFactorization & Euclid's shifted primorial (Thm 2.9)
  assert.deepEqual(primeFactorization(30031), [
    { p: 59, exp: 1 },
    { p: 509, exp: 1 },
  ]);
  const e6 = computeEuclidPrimorial([2, 3, 5, 7, 11, 13]);
  assert.equal(e6.primorial, 30030);
  assert.equal(e6.shifted, 30031);
  assert.equal(e6.isPrime, false);
  assert.equal(e6.smallestNewPrime, 59);
  assert.ok(e6.remainders.every((r) => r.rem === 1));
  assert.ok(e6.factors.every((f) => f.isNew));

  // 2. Divisor involution grid d <-> n^2/d (WE 2.21 / AIME 1995)
  for (const [a, b] of [
    [1, 1],
    [2, 1],
    [3, 2],
    [4, 3],
  ]) {
    const grid = computeDivisorInvolutionGrid(a, b, 2, 3);
    assert.equal(grid.tauN2, (2 * a + 1) * (2 * b + 1));
    assert.equal(grid.tauN, (a + 1) * (b + 1));
    assert.equal(grid.lessThanN, (grid.tauN2 - 1) / 2);
    const belowNonDiv = grid.cells.filter((c) => c.category === 'below-nondiv').length;
    const aboveMir = grid.cells.filter((c) => c.category === 'above-mirrored').length;
    const properN = grid.cells.filter((c) => c.category === 'proper-n').length;
    assert.equal(belowNonDiv, a * b);
    assert.equal(aboveMir, a * b);
    assert.equal(properN, grid.properDivisorsOfN);
  }

  // 3. Erdos elementary Chebyshev bound P(n) < 4^n (L3.4)
  for (let n = 1; n <= 13; n++) {
    const cheb = computeChebyshevStage(n);
    assert.ok(cheb.primorialN < cheb.bound4n, `Expected P(${n}) < 4^${n}`);
    if (cheb.isOdd) {
      assert.equal(cheb.centralBinom % cheb.midPrimeProd, 0);
      assert.ok(cheb.centralBinom < cheb.pow4m);
      assert.equal(cheb.primorialN, cheb.leftPrimorial * cheb.midPrimeProd);
    }
  }
  const cheb7 = computeChebyshevStage(7);
  assert.deepEqual(cheb7.midPrimes, [5, 7]);
  assert.equal(cheb7.centralBinom, 35);

  // 4. IMO 1998 P3 Binary-exponent telescoping construction (L3.5)
  for (let k = 1; k <= 21; k += 2) {
    const tel = computeDivisorTelescope(k);
    assert.equal(tel.tauN2RatioCheck, k);
  }
  const tel5 = computeDivisorTelescope(5);
  assert.equal(tel5.levels.length, 2);
  assert.equal(tel5.levels[0].a, 2);
  assert.deepEqual(
    tel5.terms.map((t) => t.exp),
    [2, 2, 4]
  );
});

test('Ch.3 helpers: digit-sum carry conservation, pandigital 99999 blocks, xyxyxy squarefree block, balanced ternary scale, greedy AP-free', () => {
  // 1. Digit-sum carry conservation S_b(m+n) = S_b(m) + S_b(n) - (b-1)*c (Thm 3.9)
  const dc10 = computeDigitSumCarry(68, 47, 10);
  assert.equal(dc10.sum, 115);
  assert.equal(dc10.carryCount, 2);
  assert.equal(dc10.sM + dc10.sN - 9 * dc10.carryCount, dc10.sSum);
  assert.equal(dc10.legendreM, null);

  const dc2 = computeDigitSumCarry(12, 5, 2);
  assert.equal(dc2.legendreM, 10); // v_2(12!) = (12 - 2)/1 = 10
  assert.equal(dc2.sM + dc2.sN - dc2.carryCount, dc2.sSum);

  // 2. Pandigital X + Y = 99999 (WE 3.22)
  const panValid = computePandigitalBlocks([1, 0, 2, 3, 4], 0);
  assert.equal(panValid.X, 10234);
  assert.equal(panValid.Y, 89765);
  assert.equal(panValid.fullValue % 11111, 0);
  assert.equal(panValid.isValid10Digit, true);

  const panZeroLead = computePandigitalBlocks([0, 1, 2, 3, 4], 0);
  assert.equal(panZeroLead.hasAllTenDistinct, true);
  assert.equal(panZeroLead.isValid10Digit, false);

  // 3. Repeating 6-digit xyxyxy = 10101 * xy (L2.15 / CMI 2013 B3)
  const rep42 = computeRepeatingBlock6(4, 2);
  assert.equal(rep42.nVal, 424242);
  assert.ok(rep42.strandedOddPrimes.includes(13) && rep42.strandedOddPrimes.includes(37));
  assert.deepEqual(rep42.missingForPower, [13, 37]);
  assert.equal(computeRepeatingBlock6(1, 9).missingForPower.length, 4);

  // 4. Balanced ternary scale decoding (L3.4 / St. Petersburg 2000)
  for (const trial of [
    [1, -1, 0, 1, -1],
    [-1, -1, -1, -1, -1], // shifted sum = 0 edge case!
    [0, 1, -1, 0, 1],
  ]) {
    const bt = computeBalancedTernaryScale(trial);
    assert.deepEqual(bt.decodedTrits, trial);
  }

  // 5. Greedy p-term AP-free sequence & intruder AP builder (L3.5 / USAMO 1995)
  const g3 = computeGreedyApSequence(3, 9, 26); // 26 = (222)_3 -> AP d = (111)_3 = 13: (0, 13, 26)
  assert.deepEqual(
    g3.terms.map((t) => t.value),
    [0, 1, 3, 4, 9, 10, 12, 13, 27]
  );
  assert.equal(g3.intruderInSet, false);
  assert.equal(g3.witnessDiff, 13);
  assert.deepEqual(g3.witnessAp, [0, 13, 26]);
});

test('Ch.4 & Ch.5 helpers: Hensel lifting, CRT lattice square, Korselt criterion, Euler power tower', () => {
  // 1. Hensel lifting (Thm 4.16): simple sqrt(2) mod 7^k vs singular sqrt(1) mod 2^k vs dead sqrt(-5) mod 2^k
  const h7 = computeHenselLiftTree(2, 7, 3);
  assert.deepEqual(h7.levels[0].map((n) => n.root), [3, 4]);
  assert.ok(h7.levels[0].every((n) => n.isSimple && n.children.length === 1));
  assert.deepEqual(h7.levels[1].map((n) => n.root), [10, 39]); // 10^2 = 100 = 2 mod 49; 39^2 = 1521 = 2 mod 49
  assert.deepEqual(h7.levels[2].map((n) => n.root), [108, 235]); // 108^2 = 11664 = 34*343 + 2

  const h2 = computeHenselLiftTree(1, 2, 3);
  assert.deepEqual(h2.levels[0].map((n) => n.root), [1]);
  assert.equal(h2.levels[0][0].status, 'singular-branch');
  assert.deepEqual(h2.levels[1].map((n) => n.root), [1, 3]);
  assert.deepEqual(h2.levels[2].map((n) => n.root), [1, 5, 3, 7]);

  const hDead = computeHenselLiftTree(5, 2, 3); // x^2 - 5 has roots mod 4 {1,3}, 0 roots mod 8
  assert.deepEqual(hDead.levels[1].map((n) => n.root), [1, 3]);
  assert.ok(hDead.levels[1].every((n) => n.status === 'dead-singular'));
  assert.equal(hDead.levels[2].length, 0);

  // 2. CRT Invisible Lattice Square (L3.3 / USAMO 1995)
  const crt2 = computeCrtLatticeBlock(2, false);
  assert.equal(crt2.x0, 173n);
  assert.equal(crt2.y0, 19n);
  assert.equal(crt2.allNonCoprime, true);
  assert.equal(computeCrtLatticeBlock(3, false).allNonCoprime, true);
  assert.equal(computeCrtLatticeBlock(3, true).allNonCoprime, true);

  // 3. Korselt Criterion & Counter-Witnesses (Thm 5.3)
  const carm561 = computeKorseltCheck(561);
  assert.equal(carm561.isCarmichael, true);
  assert.equal(carm561.witnessBase, null);

  const carm1105 = computeKorseltCheck(1105);
  assert.equal(carm1105.isCarmichael, true);

  const failSq = computeKorseltCheck(45); // 3^2 * 5 -> a = 1 + 45/3 = 16
  assert.equal(failSq.isCarmichael, false);
  assert.equal(failSq.isSquareFree, false);
  assert.equal(failSq.witnessBase, 16);
  assert.notEqual(failSq.witnessPowerModN, 1);

  const failPrim = computeKorseltCheck(15); // 3 * 5 -> 4 ∤ 14
  assert.equal(failPrim.isCarmichael, false);
  assert.equal(failPrim.isSquareFree, true);
  assert.ok(failPrim.witnessBase !== null && failPrim.witnessPowerModN !== 1);

  // 4. Euler Power Tower (WE 5.18): 7^(7^(7^7)) mod 100 = 43
  const tw = computeEulerPowerTower([7, 7, 7, 7], 100);
  assert.equal(tw.finalValue, 43);
  assert.equal(tw.tiers[0].exactOrder, 4);
  assert.equal(tw.tiers[0].phi, 40);
  assert.equal(tw.tiers[0].lambda, 20);
  assert.equal(tw.coprimeChain, true);

  // Non-coprime chain example: 3^(6^5) mod 20 (gcd(6, phi(20)=8)=2 -> phi(8)=4 -> 6^5 = 7776 = 0 mod 4 -> 3^(4) = 1 mod 20)
  const twNc = computeEulerPowerTower([3, 6, 5], 20);
  assert.equal(twNc.finalValue, 1);
});

test('Ch.6 & Ch.7 helpers: divisor tensor, totient buckets, Hermite jumps, and offset floor descent', () => {
  // 1. Coprime Divisor Tensor (Thm 6.9, Fig 6.2)
  const ten = computeDivisorTensor(4, 9, 'id');
  assert.equal(ten.coprime, true);
  assert.equal(ten.isBijection, true);
  assert.equal(ten.sumM, 7); // sigma(4)
  assert.equal(ten.sumN, 13); // sigma(9)
  assert.equal(ten.sumMN, 91); // sigma(36) = 7 * 13
  assert.ok(ten.cells.every((c) => c.fD1 * c.fD2 === c.fProd));

  const tenNonCoprime = computeDivisorTensor(4, 6, 'phi');
  assert.equal(tenNonCoprime.coprime, false);
  assert.equal(tenNonCoprime.isBijection, false);

  // 2. Reduced-Fraction Totient Buckets (Thm 6.10, Fig 6.3)
  for (const n of [6, 12, 15, 18]) {
    const bk = computeTotientBuckets(n);
    assert.equal(bk.totalFractions, n);
    assert.equal(bk.sumPhiD, n);
    assert.ok(bk.buckets.every((b) => b.fractions.length === b.phiD));
  }

  // 3. Hermite Jump Anatomy (Thm 7.5, Fig 7.2)
  const h5 = computeHermiteJumps(5, 2.7);
  assert.equal(h5.binJ, 3); // 3/5 <= 0.7 < 4/5
  assert.equal(h5.terms.filter((t) => t.jumpsOne).length, 3);
  assert.equal(h5.lhsSum, h5.rhsFloor); // 13 = floor(5 * 2.7)

  const hInt = computeHermiteJumps(4, 3.0);
  assert.equal(hInt.lhsSum, 12);
  assert.equal(hInt.rhsFloor, 12);

  // 4. Iterated f(n) = n + floor(sqrt(n)) Descent (L2.1, Fig 7.7)
  const des15 = computeOffsetFloorDescent(15);
  assert.deepEqual(
    des15.nodes.map((nd) => nd.val),
    [15, 18, 22, 26, 31, 36]
  );
  assert.equal(des15.hitSquare, 36);
  assert.equal(des15.stepsToSquare, 5); // 15 = 3^2 + 3 + 3 -> t = 3 -> 2t - 1 = 5 steps
});

test('Ch.8 & Ch.9 helpers: ultrametric unique min, Zsigmondy chart, QR mirror symmetry, Gauss sign-flip', () => {
  // 1. Ultrametric Odd Harmonic (Lem 8.4, Fig 8.1)
  const o4 = computeUltrametricOddHarmonic(4, 3); // 1 + 1/3 + 1/5 + 1/7 = 176/105
  assert.equal(o4.hasUniqueMin, true);
  assert.equal(o4.minVp, -1);
  assert.equal(o4.sumVp, -1);
  assert.equal(o4.sumNumStr, '176');
  assert.equal(o4.sumDenStr, '105');

  const o6 = computeUltrametricOddHarmonic(6, 3); // 1/3 (-1) and 1/9 (-2) -> unique -2 on 1/9
  assert.equal(o6.hasUniqueMin, true);
  assert.equal(o6.minVp, -2);
  assert.equal(o6.sumVp, -2);

  // 2. Zsigmondy Primitive Prime Birth (Thm 8.11, Fig 8.6)
  const zDiff = computeZsigmondyChart(2, 1, false, 8);
  assert.equal(zDiff.rows.find((r) => r.n === 6)?.isException, true); // 2^6 - 1 = 63 = 3^2 * 7
  assert.equal(zDiff.rows.find((r) => r.n === 5)?.isException, false);
  assert.equal(zDiff.rows.find((r) => r.n === 7)?.isException, false);

  const zSum = computeZsigmondyChart(2, 1, true, 6);
  assert.equal(zSum.rows.find((r) => r.n === 3)?.isException, true); // 2^3 + 1 = 9 = 3^2
  assert.equal(zSum.rows.find((r) => r.n === 4)?.isException, false); // 2^4 + 1 = 17

  // 3. QR Mirror Symmetry (Thm 9.12, Fig 9.2)
  const mir11 = computeQrMirrorSymmetry(11);
  assert.equal(mir11.pMod4, 3);
  assert.equal(mir11.negOneIsQR, false);
  assert.ok(mir11.items.every((it) => it.isQR !== it.mirrorIsQR));

  const mir13 = computeQrMirrorSymmetry(13);
  assert.equal(mir13.pMod4, 1);
  assert.equal(mir13.negOneIsQR, true);
  assert.ok(mir13.items.every((it) => it.isQR === it.mirrorIsQR));

  // 4. Gauss's Lemma Sign-Flip (Lem 9.13, Fig 9.3)
  const g11_3 = computeGaussQrLemma(11, 3);
  assert.equal(g11_3.isExactPermutation, true);
  assert.equal(g11_3.overshootCount, 2);
  assert.equal(g11_3.legendreSymbol, 1); // (3/11) = +1

  const g13_2 = computeGaussQrLemma(13, 2);
  assert.equal(g13_2.isExactPermutation, true);
  assert.equal(g13_2.overshootCount, 3);
  assert.equal(g13_2.legendreSymbol, -1); // (2/13) = -1
});

test('Chapters 10-11 visual models: PolyDivOrbit, EisensteinNewton, SquareSqueezing, FermatDescent', () => {
  // 1. Cycle Length <= 2 for Integer Polynomial Orbits (Thm 10.5, Fig 10.1)
  const c2 = computePolyDivOrbit(2, 3);
  assert.equal(c2.realizable, true);
  assert.equal(c2.collisionIdx, null);
  assert.equal(c2.realizingSum, 5); // a_1=1, a_2=4 -> P(X) = 5 - X swaps (1, 4)

  const c3 = computePolyDivOrbit(3, 2);
  assert.equal(c3.realizable, false);
  assert.equal(c3.collisionIdx, 2);
  assert.equal(c3.flippedVertices[0], c3.flippedVertices[2]);
  assert.equal(c3.telescopingGap, 6);

  // 2. Eisenstein Criterion & Newton Polygon (Thm 10.15, Fig 10.4)
  const e0 = computeEisensteinNewtonPolygon(0); // p=3, X^4 + 6X^3 + 12X^2 + 18X + 6
  assert.equal(e0.eisensteinValid, true);
  assert.deepEqual(e0.hull, [
    { deg: 0, vp: 1 },
    { deg: 4, vp: 0 },
  ]);

  const eFail = computeEisensteinNewtonPolygon(3); // X^4 + 4 at p=2 -> v_2(4)=2
  assert.equal(eFail.eisensteinValid, false);
  assert.deepEqual(eFail.hull, [
    { deg: 0, vp: 2 },
    { deg: 4, vp: 0 },
  ]);

  const eGap = computeEisensteinNewtonPolygon(4); // X^5 + 2X + 2 at p=2 (missing terms ok)
  assert.equal(eGap.eisensteinValid, true);
  assert.equal(eGap.points[2].vp, null);

  // 3. Polynomial Square-Squeezing (Thm 11.4, Fig 11.2)
  const sq0At0 = computeSquareSqueezing(0, 0);
  assert.equal(sq0At0.isExactSquare, true);
  assert.equal(sq0At0.pVal, 1);

  const sq0At3 = computeSquareSqueezing(0, 3);
  assert.equal(sq0At3.isStrictlySqueezed, true);
  assert.equal(sq0At3.isExactSquare, false);

  const sqParityOdd = computeSquareSqueezing(1, 3); // n^4+n^3+2n^2+n+1 at n=3 -> 130 between 11^2 and 12^2
  assert.equal(sqParityOdd.parity, 'odd');
  assert.equal(sqParityOdd.pVal, 130);
  assert.equal(sqParityOdd.qSq, 121);
  assert.equal(sqParityOdd.qNextSq, 144);
  assert.equal(sqParityOdd.isStrictlySqueezed, true);

  // 4. Fermat's Last Theorem n=4 Descent Stage (Thm 11.9, Fig 11.3)
  const fd0 = computeFermatDescentStep(0); // (p,q)=(4,3) -> s=25=5^2, t=24, y0=7, z0=1201
  assert.equal(fd0.s, 25);
  assert.equal(fd0.z0, 1201);
  assert.equal(fd0.pIsSquare, true);
  assert.equal(fd0.sIsSquare, true);
  assert.equal(fd0.qIsSquare, false);
  assert.ok(fd0.z1UpperBound < fd0.z0);
});
