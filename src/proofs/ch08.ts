import {
  clamp,
  computeKummerCarries,
  computeLegendreBaseP,
  easeOutCubic,
  vp,
} from '../engine/mathUtils';
import {
  drawSummaryCard,
  hachureRect,
  handLabel,
  roughArrow,
  roughRoundRect,
} from '../engine/roughEngine';
import type { ProofModule, SummaryLine } from '../types/proof';

// =========================================================================
// 10. Ch. 8: Thm 8.5: Legendre Layer-Cake (n ∈ [6..25], p ∈ {2, 3, 5})
// =========================================================================
const LEG_PRIMES = [2, 3, 5];

export const legendreKummerProof: ProofModule = {
  id: 'legendre-kummer',
  chapter: 8,
  badge: 'Thm 8.5',
  title: 'Legendre Layer-Cake Formula',
  stage: 'Thm',
  hint: 'Slide n ∈ [6..25] or click prime p ∈ {2, 3, 5}',
  slider: {
    label: 'Factorial n!',
    min: 6,
    max: 25,
    step: 1,
    defaultValue: 12,
    formatValue: (v) => `n = ${Math.round(v)}`,
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Column Towers vₚ(m)',
      duration: 2400,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        return [
          { text: `v_${p}(${n}!) = ∑_{m=1}^{${n}} v_${p}(m)`, tag: 'cols', tone: 'blue' },
          { text: `Tower height = v_${p}(m)`, tag: 'cols', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Horizontal Layers',
      duration: 2600,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const leg = computeLegendreBaseP(n, p);
        return [
          {
            text: leg.layers.map((l) => `⌊${n}/${l.power}⌋`).join(' + '),
            tag: 'rows',
            tone: 'gold',
          },
          { text: `= ${leg.layers.map((l) => l.count).join(' + ')} = ${leg.total}`, tag: 'rows', tone: 'green' },
        ];
      },
    },
    {
      label: '3 · Base-p Digit Form',
      duration: 2600,
      isResult: true,
      chips: (val, extra) => {
        const n = clamp(Math.round(val), 6, 25);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const leg = computeLegendreBaseP(n, p);
        return [
          { text: `${n} = (${leg.digits})_${p},  S_${p}(${n}) = ${leg.digitSum}`, tag: 'binary', tone: 'violet' },
          { text: `v_${p}(${n}!) = (${n} − ${leg.digitSum})/${p - 1} = ${leg.total}`, tag: 'binary', tone: 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const n = clamp(Math.round(param), 6, 25);
    const pIdx = clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1);
    const prime = LEG_PRIMES[pIdx];
    const leg = computeLegendreBaseP(n, prime);
    const prog = easeOutCubic(t);

    // Clickable prime p ∈ {2, 3, 5} pills
    const pillW = 62;
    const pillH = 24;
    const pillY = layout.safeTop + 6;
    const pillStartX = layout.leftCx - ((LEG_PRIMES.length * (pillW + 8)) - 8) / 2;
    LEG_PRIMES.forEach((pv, idx) => {
      const bx = pillStartX + idx * (pillW + 8);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.blueSoft : pal.cardBg,
        stroke: active ? pal.blue : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 11020 + idx * 17,
      });
      handLabel(ctx, `p = ${pv}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 14,
        color: active ? pal.blue : pal.muted,
      });
      registerRegion({
        id: `leg-prime-${pv}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('primeIdx', idx),
      });
    });

    const numLayers = leg.layers.length;
    const gridW = Math.min(layout.leftW - 92, 540);
    const colW = gridW / n;
    const rowH = clamp(Math.min((layout.safeH - 165) / Math.max(3, numLayers), 42), 26, 42);
    const gx = layout.leftCx - gridW / 2 + 18;
    const baseY = layout.leftCy + (numLayers * rowH) / 2 + 14;

    const layerColors = [pal.blue, pal.gold, pal.violet, pal.red, pal.green];
    const layerSofts = [pal.blueSoft, pal.goldSoft, pal.violetSoft, pal.redSoft, pal.greenSoft];

    // Draw indicator matrix rows (power = 2, 4, 8, 16)
    leg.layers.forEach((layer, rIdx) => {
      const ry = baseY - (rIdx + 1) * rowH;
      const col = layerColors[rIdx % layerColors.length];
      const soft = layerSofts[rIdx % layerSofts.length];

      // Row band outline in Step 1+
      if (stepIdx >= 1) {
        const rowSpot = hoverTag === 'rows';
        roughRoundRect(ctx, gx - 4, ry + 2, gridW + 8, rowH - 4, 6, {
          stroke: col,
          lw: rowSpot ? 2.6 : 1.3,
          dash: [5, 5],
          alpha: (stepIdx === 1 ? prog : 1) * (hoverTag && !rowSpot ? 0.25 : 0.72),
          seed: 11100 + rIdx * 37,
        });
      }

      handLabel(ctx, `${prime}^${rIdx + 1}|m`, gx - 12, ry + rowH / 2, {
        size: 16,
        color: col,
        align: 'right',
      });

      if (stepIdx >= 1) {
        handLabel(ctx, `= ${layer.count}`, gx + gridW + 14, ry + rowH / 2, {
          size: 19,
          color: col,
          align: 'left',
          alpha: stepIdx === 1 ? prog : 1,
        });
      }

      for (let m = 1; m <= n; m++) {
        const cx = gx + (m - 1) * colW;
        const active = m % layer.power === 0;
        if (!active) continue;

        const reveal =
          stepIdx === 0
            ? clamp(prog * n - (m - 1) * 0.65, 0, 1)
            : 1;
        if (reveal <= 0.01) continue;

        const colSpot = hoverTag === 'cols';
        roughRoundRect(ctx, cx + 2, ry + 4, colW - 4, rowH - 8, 4, {
          fill: soft,
          stroke: col,
          lw: colSpot ? 2.6 : 1.7,
          alpha: reveal,
          seed: 11300 + rIdx * 97 + m * 13,
        });
        hachureRect(ctx, cx + 3, ry + 5, colW - 6, rowH - 10, {
          stroke: col,
          gap: 7,
          alpha: 0.28 * reveal,
          seed: 11500 + rIdx * 61 + m * 7,
        });
      }
    });

    // Column labels 1..n along bottom
    for (let m = 1; m <= n; m++) {
      const cx = gx + (m - 1) * colW + colW / 2;
      if (n <= 16 || m % prime === 0 || m === 1) {
        handLabel(ctx, `${m}`, cx, baseY + 16, {
          size: n > 18 ? 13 : 16,
          color: m % prime === 0 ? pal.ink : pal.muted,
        });
      }
    }

    const summary: SummaryLine[] = [
      { text: `n = ${n} = (${leg.digits})_${prime}`, color: pal.violet, tag: 'binary' },
      { text: `S_${prime}(${n}) = ${leg.digitSum}`, color: pal.ink, size: 18, tag: 'binary' },
      ...leg.layers.map((l, i) => ({
        text: `⌊${n}/${l.power}⌋ = ${l.count}`,
        color: layerColors[i % layerColors.length],
        size: 18,
        tag: 'rows',
      })),
      {
        text: `v_${prime}(${n}!) = (${n}−${leg.digitSum})/${prime - 1} = ${leg.total}`,
        color: pal.green,
        divider: true,
        tag: 'binary',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];

    drawSummaryCard(
      ctx,
      pal,
      layout.cardX,
      layout.cardY,
      layout.cardW,
      layout.cardH,
      `LEGENDRE (p = ${prime})`,
      summary,
      hoverTag,
      11900
    );
  },
};

// =========================================================================
// 26. Ch. 8: Thm 8.6 (Fig 8.3): Dedicated Kummer Base-p Carry Engine
// =========================================================================
export const kummerCarriesProof: ProofModule = {
  id: 'kummer-carries',
  chapter: 8,
  badge: 'Thm 8.6',
  title: "Kummer's Base-p Carry Engine",
  stage: 'Thm',
  hint: 'Slide k ∈ [1..99] in C(100, k) or switch base p ∈ {2, 3, 5}',
  slider: {
    label: 'Choose k in C(100,k)',
    min: 1,
    max: 99,
    step: 1,
    defaultValue: 37,
    formatValue: (v) => `C(100, ${Math.round(v)})`,
  },
  defaultExtra: { primeIdx: 0 },
  steps: [
    {
      label: '1 · Split N = k + (N − k) in Base p',
      duration: 2300,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        return [
          { text: `${k} + ${100 - k} = 100`, tag: 'digits', tone: 'blue' },
          { text: `Base p = ${p}`, tag: 'digits', tone: 'violet' },
        ];
      },
    },
    {
      label: '2 · Track Column Carries cᵢ ∈ {0, 1}',
      duration: 2600,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const kum = computeKummerCarries(100, k, p);
        return [
          { text: `Carries = ${kum.totalCarries}`, tag: 'carries', tone: 'red' },
          { text: `Each carry drops S_${p} by ${p - 1}`, tag: 'carries', tone: 'gold' },
        ];
      },
    },
    {
      label: '3 · Exact Valuation vₚ(C(100, k))',
      duration: 2800,
      isResult: true,
      chips: (val, extra) => {
        const k = clamp(Math.round(val), 1, 99);
        const p = LEG_PRIMES[clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1)];
        const kum = computeKummerCarries(100, k, p);
        return [
          { text: `v_${p}(C(100,${k})) = ${kum.totalCarries}`, tag: 'carries', tone: 'green' },
          { text: kum.totalCarries === 0 ? `${p} ∤ C(100,${k}) (Lucas!)` : `${p}^${kum.totalCarries} ∥ C(100,${k})`, tag: 'carries', tone: 'blue' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, extra, hoverTag, registerRegion, setExtra }) => {
    const k = clamp(Math.round(param), 1, 99);
    const pIdx = clamp(Math.round(extra.primeIdx ?? 0), 0, LEG_PRIMES.length - 1);
    const p = LEG_PRIMES[pIdx];
    const kum = computeKummerCarries(100, k, p);
    const prog = easeOutCubic(t);

    const pillW = 62;
    const pillH = 24;
    const pillY = layout.safeTop + 6;
    const pillStartX = layout.leftCx - ((LEG_PRIMES.length * (pillW + 8)) - 8) / 2;
    LEG_PRIMES.forEach((pv, idx) => {
      const bx = pillStartX + idx * (pillW + 8);
      const active = idx === pIdx;
      roughRoundRect(ctx, bx, pillY, pillW, pillH, 8, {
        fill: active ? pal.violetSoft : pal.cardBg,
        stroke: active ? pal.violet : pal.cardBorder,
        lw: active ? 2 : 1.2,
        seed: 26020 + idx * 17,
      });
      handLabel(ctx, `p = ${pv}`, bx + pillW / 2, pillY + pillH / 2, {
        size: 14,
        color: active ? pal.violet : pal.muted,
      });
      registerRegion({
        id: `kum-prime-${pv}`,
        x: bx,
        y: pillY,
        w: pillW,
        h: pillH,
        cursor: 'pointer',
        onClick: () => setExtra?.('primeIdx', idx),
      });
    });

    // Draw base-p column addition table (most significant digit on left)
    const cols = kum.digitsSum.length;
    const cellW = clamp(Math.min((layout.leftW - 110) / cols, 56), 34, 56);
    const totalW = cols * cellW;
    const startX = layout.leftCx - totalW / 2 + 16;
    const carryY = layout.leftCy - 72;
    const row1Y = layout.leftCy - 24;
    const row2Y = layout.leftCy + 20;
    const sumY = layout.leftCy + 74;

    handLabel(ctx, `carry`, startX - 18, carryY, { size: 15, color: pal.red, align: 'right' });
    handLabel(ctx, `${k} =`, startX - 18, row1Y, { size: 17, color: pal.blue, align: 'right' });
    handLabel(ctx, `+ ${100 - k} =`, startX - 18, row2Y, { size: 17, color: pal.violet, align: 'right' });
    handLabel(ctx, `100 =`, startX - 18, sumY, { size: 17, color: pal.green, align: 'right' });

    // Horizontal addition bar
    roughRoundRect(ctx, startX - 6, row2Y + 24, totalW + 12, 3, 2, {
      fill: pal.ink,
      stroke: pal.ink,
      lw: 1,
      seed: 26100,
    });

    for (let pos = 0; pos < cols; pos++) {
      const colIdx = cols - 1 - pos; // pos = 0 is units (rightmost)
      const cx = startX + colIdx * cellW + cellW / 2;
      const dA = kum.digitsK[pos];
      const dB = kum.digitsRest[pos];
      const dS = kum.digitsSum[pos];
      const carryOut = kum.carries[pos];
      const carryIn = pos > 0 ? kum.carries[pos - 1] : 0;

      // Place value header
      handLabel(ctx, `${p}^${pos}`, cx, carryY - 28, { size: 13, color: pal.muted });

      // Carry-in badge above column
      if (stepIdx >= 1 && carryIn === 1) {
        const rev = stepIdx === 1 ? clamp(prog * cols - (pos - 1) * 0.7, 0, 1) : 1;
        roughRoundRect(ctx, cx - 14, carryY - 14, 28, 28, 7, {
          fill: pal.redSoft,
          stroke: pal.red,
          lw: hoverTag === 'carries' ? 3 : 2,
          alpha: rev,
          seed: 26200 + pos * 19,
        });
        handLabel(ctx, `+1`, cx, carryY, { size: 15, color: pal.red, alpha: rev });
      }

      // Digit boxes
      roughRoundRect(ctx, cx - 16, row1Y - 16, 32, 32, 6, {
        fill: pal.blueSoft,
        stroke: pal.blue,
        lw: 1.6,
        seed: 26300 + pos * 11,
      });
      handLabel(ctx, `${dA}`, cx, row1Y, { size: 19, color: pal.ink });

      roughRoundRect(ctx, cx - 16, row2Y - 16, 32, 32, 6, {
        fill: pal.violetSoft,
        stroke: pal.violet,
        lw: 1.6,
        seed: 26400 + pos * 13,
      });
      handLabel(ctx, `${dB}`, cx, row2Y, { size: 19, color: pal.ink });

      roughRoundRect(ctx, cx - 16, sumY - 16, 32, 32, 6, {
        fill: carryOut && stepIdx >= 1 ? pal.goldSoft : pal.greenSoft,
        stroke: carryOut && stepIdx >= 1 ? pal.gold : pal.green,
        lw: carryOut && stepIdx >= 1 ? 2.4 : 1.7,
        seed: 26500 + pos * 17,
      });
      handLabel(ctx, `${dS}`, cx, sumY, { size: 19, color: pal.ink });

      // Curved carry arrow to next left column
      if (stepIdx >= 1 && carryOut === 1 && colIdx > 0) {
        const nextCx = startX + (colIdx - 1) * cellW + cellW / 2;
        roughArrow(ctx, cx - 6, row1Y - 18, nextCx + 10, carryY + 12, {
          stroke: pal.red,
          lw: 1.8,
          headSize: 6,
          alpha: stepIdx === 1 ? prog : 0.9,
          seed: 26600 + pos * 23,
        });
      }
    }

    const sK = kum.digitsK.reduce((a, b) => a + b, 0);
    const sR = kum.digitsRest.reduce((a, b) => a + b, 0);
    const sN = kum.digitsSum.reduce((a, b) => a + b, 0);
    const summary: SummaryLine[] = [
      { text: `C(100, ${k}) in base p = ${p}`, color: pal.blue, tag: 'digits' },
      { text: `S_${p}(${k}) = ${sK},  S_${p}(${100 - k}) = ${sR}`, color: pal.violet, size: 17, tag: 'digits' },
      { text: `S_${p}(100) = ${sN}`, color: pal.ink, size: 17, tag: 'digits' },
      { text: `(${sK} + ${sR} − ${sN}) / ${p - 1} = ${kum.totalCarries}`, color: pal.gold, size: 18, divider: true, tag: 'carries' },
      {
        text: `v_${p}(C(100,${k})) = ${kum.totalCarries} carries`,
        color: pal.green,
        divider: true,
        tag: 'carries',
        highlight: stepIdx === 2 ? pal.green : undefined,
      },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'KUMMER CARRIES', summary, hoverTag, 26900);
  },
};

// =========================================================================
// 27. Ch. 8: Thm 8.9 (Fig 8.4): LTE Valuation Tower & p = 2 Tie-Breaker
// =========================================================================
interface LtePreset {
  label: string;
  p: number;
  x: number;
  y: number;
  n: number;
  note: string;
}

const LTE_PRESETS: LtePreset[] = [
  { label: 'p=3: 7³−1³ (odd p, a=1)', p: 3, x: 7, y: 1, n: 3, note: 'Unique min at k=1 ⇒ +1 lift!' },
  { label: 'p=5: 11⁵−1⁵ (odd p, a=1)', p: 5, x: 11, y: 1, n: 5, note: 'Unique min at k=1 ⇒ +1 lift!' },
  { label: 'p=2: 3²−1² (TIE at a=1!)', p: 2, x: 3, y: 1, n: 2, note: 'k=1 & k=2 TIE at v₂=2 ⇒ jump to 3!' },
  { label: 'p=2: 5²−1² (4|x−y, a=2)', p: 2, x: 5, y: 1, n: 2, note: '4 | x−y breaks tie ⇒ +1 lift!' },
];

export const lteTowerProof: ProofModule = {
  id: 'lte-tower',
  chapter: 8,
  badge: 'Thm 8.9',
  title: 'LTE Valuation Tower & p=2 Tie',
  stage: 'Thm',
  hint: 'Compare odd p (unique min) vs p=2 tie at v₂(x−y)=1',
  slider: {
    label: 'LTE Case',
    min: 0,
    max: LTE_PRESETS.length - 1,
    step: 1,
    defaultValue: 0,
    formatValue: (v) => LTE_PRESETS[clamp(Math.round(v), 0, LTE_PRESETS.length - 1)].label,
  },
  steps: [
    {
      label: '1 · Binomial Expansion (y + d)ᵖ − yᵖ',
      duration: 2300,
      chips: (idx) => {
        const pr = LTE_PRESETS[clamp(Math.round(idx), 0, LTE_PRESETS.length - 1)];
        const a = vp(pr.x - pr.y, pr.p);
        return [
          { text: `d = ${pr.x} − ${pr.y} = ${pr.x - pr.y},  a = v_${pr.p}(d) = ${a}`, tag: 'base', tone: 'blue' },
          { text: `Expand (y + d)^${pr.p} − y^${pr.p}`, tag: 'terms', tone: 'ink' },
        ];
      },
    },
    {
      label: '2 · Compare Term Valuations k=1 vs k≥2',
      duration: 2600,
      chips: (idx) => {
        const pr = LTE_PRESETS[clamp(Math.round(idx), 0, LTE_PRESETS.length - 1)];
        const a = vp(pr.x - pr.y, pr.p);
        const isTie = pr.p === 2 && a === 1;
        return [
          { text: `k=1: v_${pr.p}(p·y^{p−1}·d) = ${a + 1}`, tag: 'k1', tone: 'gold' },
          { text: `k=${pr.p}: v_${pr.p}(d^${pr.p}) = ${pr.p * a}`, tag: 'kp', tone: isTie ? 'red' : 'violet' },
        ];
      },
    },
    {
      label: '3 · Unique Min Lock vs. p=2 Jump',
      duration: 2800,
      isResult: true,
      chips: (idx) => {
        const pr = LTE_PRESETS[clamp(Math.round(idx), 0, LTE_PRESETS.length - 1)];
        const actual = vp(Math.pow(pr.x, pr.p) - Math.pow(pr.y, pr.p), pr.p);
        const a = vp(pr.x - pr.y, pr.p);
        const isTie = pr.p === 2 && a === 1;
        return [
          { text: `v_${pr.p}(${pr.x}^${pr.p}−${pr.y}^${pr.p}) = ${actual}`, tag: 'result', tone: isTie ? 'red' : 'green' },
          { text: isTie ? `TIE breaks +1 rule (need 4 | x−y)!` : `= v_${pr.p}(x−y) + 1 = ${a + 1} ✓`, tag: 'result', tone: isTie ? 'red' : 'green' },
          { text: `□`, tone: 'green' },
        ];
      },
    },
  ],
  render: ({ ctx, pal, layout, stepIdx, t, param, hoverTag }) => {
    const pr = LTE_PRESETS[clamp(Math.round(param), 0, LTE_PRESETS.length - 1)];
    const d = pr.x - pr.y;
    const a = vp(d, pr.p);
    const isTie = pr.p === 2 && a === 1;
    const actualVal = vp(Math.pow(pr.x, pr.p) - Math.pow(pr.y, pr.p), pr.p);
    const prog = easeOutCubic(t);

    // Build binomial term valuations for k = 1..p
    const terms: Array<{ k: number; label: string; val: number }> = [];
    for (let k = 1; k <= pr.p; k++) {
      const val = k < pr.p ? 1 + k * a : pr.p * a;
      terms.push({
        k,
        label: k === 1 ? `p·y^${pr.p - 1}d` : k === pr.p ? `d^${pr.p}` : `C(${pr.p},${k})d^${k}`,
        val,
      });
    }

    const maxVal = Math.max(5, ...terms.map((tm) => tm.val), actualVal);
    const chartW = Math.min(layout.leftW - 92, 430);
    const chartH = Math.min(layout.safeH - 120, 260);
    const ox = layout.leftCx - chartW / 2 + 12;
    const oy = layout.leftCy + chartH / 2 + 18;
    const barSlot = chartW / (terms.length + 1);
    const barW = Math.min(68, barSlot * 0.68);

    // Baseline & Y-axis
    roughRoundRect(ctx, ox - 8, oy, chartW + 16, 3, 2, { fill: pal.ink, stroke: pal.ink, lw: 1, seed: 27100 });
    handLabel(ctx, `v_${pr.p}(term)`, ox - 16, oy - chartH - 16, { size: 16, color: pal.muted });

    // Horizontal threshold line at a + 1
    const minY = oy - ((a + 1) / maxVal) * chartH;
    roughRoundRect(ctx, ox - 4, minY - 1, chartW + 8, 2, 1, {
      fill: isTie ? pal.red : pal.gold,
      stroke: isTie ? pal.red : pal.gold,
      lw: 1,
      alpha: stepIdx >= 1 ? 0.6 : 0.25,
      seed: 27150,
    });
    handLabel(ctx, `a+1 = ${a + 1}`, ox - 14, minY, {
      size: 14,
      color: isTie ? pal.red : pal.gold,
      align: 'right',
    });

    terms.forEach((tm, idx) => {
      const bx = ox + idx * barSlot + (barSlot - barW) / 2;
      const fullH = (tm.val / maxVal) * chartH;
      const curH = fullH * (stepIdx === 0 ? prog : 1);
      const isMin = tm.val === a + 1;
      const col = isMin ? (isTie ? pal.red : pal.gold) : pal.violet;
      const soft = isMin ? (isTie ? pal.redSoft : pal.goldSoft) : pal.violetSoft;
      roughRoundRect(ctx, bx, oy - curH, barW, curH, 6, {
        fill: soft,
        stroke: col,
        lw: isMin ? 2.8 : 1.8,
        seed: 27200 + idx * 31,
      });
      hachureRect(ctx, bx + 2, oy - curH + 2, barW - 4, Math.max(2, curH - 4), {
        stroke: col,
        gap: 9,
        alpha: 0.24,
        seed: 27250 + idx * 31,
      });
      handLabel(ctx, `v=${tm.val}`, bx + barW / 2, oy - curH - 14, {
        size: 16,
        color: col,
        halo: pal.halo,
      });
      handLabel(ctx, `k=${tm.k}`, bx + barW / 2, oy + 16, { size: 15, color: pal.ink });
      handLabel(ctx, tm.label, bx + barW / 2, oy + 34, { size: 12, color: pal.muted });
    });

    // Final sum tower bar on the right in Step 2
    if (stepIdx >= 2) {
      const bx = ox + terms.length * barSlot + (barSlot - barW) / 2;
      const fullH = (actualVal / maxVal) * chartH * prog;
      const col = isTie ? pal.red : pal.green;
      const soft = isTie ? pal.redSoft : pal.greenSoft;
      roughRoundRect(ctx, bx, oy - fullH, barW, fullH, 6, {
        fill: soft,
        stroke: col,
        lw: 3,
        seed: 27500,
      });
      handLabel(ctx, `v=${actualVal}`, bx + barW / 2, oy - fullH - 14, {
        size: 17,
        color: col,
        halo: pal.halo,
      });
      handLabel(ctx, `SUM`, bx + barW / 2, oy + 16, { size: 15, color: col });
      handLabel(ctx, isTie ? `JUMP!` : `LOCKED`, bx + barW / 2, oy + 34, { size: 12, color: col });
    }

    const summary: SummaryLine[] = [
      { text: `p = ${pr.p},  x = ${pr.x},  y = ${pr.y}`, color: pal.blue, tag: 'base' },
      { text: `a = v_${pr.p}(x − y) = ${a}`, color: pal.ink, tag: 'base' },
      { text: `k = 1 term: v_${pr.p} = a + 1 = ${a + 1}`, color: pal.gold, size: 18, divider: true, tag: 'k1' },
      { text: `k = ${pr.p} term: v_${pr.p} = ${pr.p}a = ${pr.p * a}`, color: isTie ? pal.red : pal.violet, size: 18, tag: 'kp' },
      {
        text: isTie ? `TIE (${a + 1} = ${pr.p * a}) ⇒ cancels to v₂ = ${actualVal}!` : `Unique min ⇒ v_${pr.p}(x^${pr.p}−y^${pr.p}) = ${actualVal}`,
        color: isTie ? pal.red : pal.green,
        size: 17,
        divider: true,
        tag: 'result',
        highlight: stepIdx === 2 ? (isTie ? pal.red : pal.green) : undefined,
      },
      { text: pr.note, color: pal.muted, size: 15, tag: 'result' },
    ];
    drawSummaryCard(ctx, pal, layout.cardX, layout.cardY, layout.cardW, layout.cardH, 'LTE VALUATION TOWER', summary, hoverTag, 27900);
  },
};
