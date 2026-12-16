import assert from 'node:assert/strict';
import test from 'node:test';
import { computePanelLayout } from './math/core.ts';
import { getPalette } from './roughEngine.ts';
import {
  circleOrbitPoint,
  computeGridLayout,
  computeStageBox,
  createPlotFrame,
  drawCellGrid,
  drawLegendRow,
  drawModularWheel,
  drawNumberLine,
  drawPillBar,
  drawPlotGridAndAxes,
  findHitRegion,
  hitTestRegion,
  resolveToneColors,
  type CanvasTone,
} from './canvasUi.ts';
import type { InteractiveHitRegion, PanelLayout } from '../types/proof.ts';

const CHECKED_NUMERIC_METHODS = new Set([
  'moveTo',
  'lineTo',
  'quadraticCurveTo',
  'bezierCurveTo',
  'rect',
  'roundRect',
  'fillRect',
  'strokeRect',
  'arc',
  'ellipse',
  'translate',
  'scale',
]);

interface MockCanvasState {
  ctx: CanvasRenderingContext2D;
  calls: Array<{ method: string; args: unknown[] }>;
}

function createMockCanvasContext(label: string, withMeasureText = true): MockCanvasState {
  const calls: Array<{ method: string; args: unknown[] }> = [];
  const gradientStub = { addColorStop: () => {} };
  const target: Record<string, unknown> = {
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    globalAlpha: 1,
    font: '14px sans-serif',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    shadowColor: 'transparent',
    shadowBlur: 0,
    createLinearGradient: () => gradientStub,
    createRadialGradient: () => gradientStub,
    createPattern: () => ({}),
  };

  if (withMeasureText) {
    target.measureText = (text: string) => ({ width: String(text).length * 7 });
  }

  const ctx = new Proxy(target, {
    get(obj, prop) {
      if (prop in obj) return obj[prop as string];
      const name = String(prop);
      return (...args: unknown[]) => {
        if (CHECKED_NUMERIC_METHODS.has(name)) {
          const checkCount =
            name === 'arc' ? 5 : name === 'ellipse' ? 7 : name === 'roundRect' ? 4 : args.length;
          for (let i = 0; i < Math.min(args.length, checkCount); i++) {
            const val = args[i];
            if (typeof val === 'number' && !Number.isFinite(val)) {
              throw new Error(`Non-finite canvas arg ${val} passed to ${name}() in ${label}`);
            }
          }
          if ((name === 'arc' || name === 'ellipse') && typeof args[2] === 'number' && args[2] <= 0) {
            throw new Error(`Non-positive radius ${args[2]} passed to ${name}() in ${label}`);
          }
        } else if (name === 'fillText' || name === 'strokeText') {
          if (typeof args[1] === 'number' && !Number.isFinite(args[1])) {
            throw new Error(`Non-finite x=${args[1]} passed to ${name}() in ${label}`);
          }
          if (typeof args[2] === 'number' && !Number.isFinite(args[2])) {
            throw new Error(`Non-finite y=${args[2]} passed to ${name}() in ${label}`);
          }
        }
        calls.push({ method: name, args });
        return undefined;
      };
    },
  }) as unknown as CanvasRenderingContext2D;

  return { ctx, calls };
}

function assertValidRegions(regions: ReadonlyArray<InteractiveHitRegion>, label: string): void {
  for (const reg of regions) {
    assert.ok(
      Number.isFinite(reg.x) &&
        Number.isFinite(reg.y) &&
        Number.isFinite(reg.w) &&
        Number.isFinite(reg.h) &&
        reg.w > 0 &&
        reg.h > 0,
      `Invalid hit region in ${label}: ${JSON.stringify(reg)}`
    );
  }
}

test('hitTestRegion supports both rect bounds and center-anchored circle/ellipse bounds', () => {
  const rect = { id: 'r1', x: 10, y: 20, w: 30, h: 15 };
  assert.equal(hitTestRegion(rect, 10, 20), true);
  assert.equal(hitTestRegion(rect, 40, 35), true);
  assert.equal(hitTestRegion(rect, 9.9, 25), false);
  assert.equal(hitTestRegion(rect, 25, 35.1), false);

  // Center-anchored circle at (100, 100) with diameter 20 (radius 10)
  const circle = { id: 'c1', x: 100, y: 100, w: 20, h: 20, shape: 'circle' as const };
  assert.equal(hitTestRegion(circle, 100, 100), true);
  assert.equal(hitTestRegion(circle, 92, 100), true); // Left half of circle works!
  assert.equal(hitTestRegion(circle, 100, 91), true); // Top half of circle works!
  assert.equal(hitTestRegion(circle, 108, 108), false); // 8^2 + 8^2 = 128 > 100

  assert.equal(hitTestRegion({ id: 'bad-w', x: 0, y: 0, w: 0, h: 10 }, 0, 0), false);
  assert.equal(hitTestRegion({ id: 'nan-pt', x: 0, y: 0, w: 10, h: 10 }, Number.NaN, 5), false);
});

test('resolveToneColors resolves all CanvasTone variants and default fallback across themes', () => {
  const tones: CanvasTone[] = ['blue', 'gold', 'green', 'red', 'violet', 'accent', 'ink', 'muted'];
  for (const theme of ['light', 'dark'] as const) {
    const pal = getPalette(theme);
    for (const tone of tones) {
      const resolved = resolveToneColors(pal, tone);
      assert.ok(resolved.soft.length > 0);
      assert.ok(resolved.stroke.length > 0);
    }
    assert.deepEqual(resolveToneColors(pal), { soft: pal.goldSoft, stroke: pal.gold });
    assert.deepEqual(resolveToneColors(pal, 'accent'), { soft: pal.violetSoft, stroke: pal.accent });
    assert.deepEqual(resolveToneColors(pal, 'ink'), { soft: pal.cardBg, stroke: pal.ink });
    assert.deepEqual(resolveToneColors(pal, 'muted'), { soft: pal.cardBg, stroke: pal.muted });
  }
});

test('drawPillBar handles empty array, narrow-panel width clamping, and hoverTag forwarding', () => {
  const pal = getPalette('light');
  const layout = computePanelLayout(1280, 800, true);

  // Empty array guard
  {
    const { ctx, calls } = createMockCanvasContext('pill-empty');
    const regions: InteractiveHitRegion[] = [];
    const res = drawPillBar(ctx, pal, layout, [], (r) => regions.push(r), { y: 120 });
    assert.deepEqual(res, { y: 120, bottomY: 120, pillW: 0 });
    assert.equal(regions.length, 0);
    assert.equal(calls.length, 0);
  }

  // Narrow-panel width clamping and minimum pill bounds
  {
    const narrowLayout: PanelLayout = {
      ...layout,
      leftX: 10,
      leftW: 160,
      leftCx: 90,
    };
    const { ctx } = createMockCanvasContext('pill-narrow');
    const regions: InteractiveHitRegion[] = [];
    const pills = [1, 2, 3, 4, 5].map((n) => ({
      id: `p-${n}`,
      label: `n=${n}`,
      active: n === 2,
      tone: 'blue' as const,
      hoverTag: `tag-${n}`,
      onClick: () => {},
    }));
    const res = drawPillBar(ctx, pal, narrowLayout, pills, (r) => regions.push(r), {
      pillW: 80,
      gap: 8,
      seedStep: 11,
      activeLw: 2.5,
      inactiveLw: 1,
      inactiveFill: pal.bg,
      inactiveColor: pal.ink,
    });
    assert.ok(res.pillW >= 8 && res.pillW < 80, `Expected clamped pillW, got ${res.pillW}`);
    assert.equal(res.bottomY - res.y, 24);
    assert.equal(regions.length, 5);
    assertValidRegions(regions, 'pill-narrow');
    assert.equal(regions[1].hoverTag, 'tag-2');
    assert.equal(regions[1].cursor, 'pointer');

    // Extreme narrow + tiny requested dimensions still clamp to pillW >= 8 and pillH >= 10
    const tinyLayout: PanelLayout = { ...narrowLayout, leftW: 20, leftCx: 20 };
    const tinyRegions: InteractiveHitRegion[] = [];
    const tinyRes = drawPillBar(ctx, pal, tinyLayout, pills, (r) => tinyRegions.push(r), {
      pillW: 2,
      pillH: 3,
    });
    assert.equal(tinyRes.pillW, 8);
    assert.equal(tinyRes.bottomY - tinyRes.y, 10);
    assertValidRegions(tinyRegions, 'pill-tiny');
  }
});

test('computeStageBox computes geometry and clamps minimum bounds on degenerate layouts', () => {
  const layout = computePanelLayout(1440, 900, true);
  const box = computeStageBox(layout, {
    topY: 160,
    bottomPad: 20,
    sidePad: 24,
    maxW: 420,
    maxH: 300,
    centerShiftX: 12,
    centerShiftY: -8,
  });
  assert.equal(box.w, 420);
  assert.equal(box.h, 300);
  assert.equal(box.cx, layout.leftCx + 12);
  assert.equal(box.right, box.x + box.w);
  assert.equal(box.bottom, box.y + box.h);

  const degenerate: PanelLayout = {
    ...layout,
    leftX: Number.NaN,
    leftW: 12,
    leftCx: 100,
    safeTop: 400,
    safeBot: 200,
    safeH: -50,
  };
  const clamped = computeStageBox(degenerate, {
    maxW: 10,
    maxH: Number.NaN,
    sidePad: 80,
  });
  assert.ok(clamped.w >= 40 && Number.isFinite(clamped.w));
  assert.ok(clamped.h >= 40 && Number.isFinite(clamped.h));
  assert.ok(Number.isFinite(clamped.x) && Number.isFinite(clamped.y));
  assert.ok(Number.isFinite(clamped.right) && Number.isFinite(clamped.bottom));
});

test('circleOrbitPoint computes clockwise top-anchored points and guards non-finite or zero count', () => {
  const [topX, topY] = circleOrbitPoint(100, 200, 50, 0, 4);
  assert.ok(Math.abs(topX - 100) < 1e-9);
  assert.ok(Math.abs(topY - 150) < 1e-9);

  const [rightX, rightY] = circleOrbitPoint(100, 200, 50, 1, 4);
  assert.ok(Math.abs(rightX - 150) < 1e-9);
  assert.ok(Math.abs(rightY - 200) < 1e-9);

  const [customX, customY] = circleOrbitPoint(0, 0, 10, 0, 4, 0);
  assert.ok(Math.abs(customX - 10) < 1e-9);
  assert.ok(Math.abs(customY) < 1e-9);

  const [safeX, safeY] = circleOrbitPoint(Number.NaN, 20, -10, 1, 0);
  assert.ok(Number.isFinite(safeX) && Number.isFinite(safeY));
});

test('drawModularWheel renders circle and dot nodes, struck-out X marks, outer labels, and circle hit regions', () => {
  const pal = getPalette('dark');
  let clickedId = '';
  const nodes = [
    {
      id: 'n0',
      slot: 0,
      label: '1',
      outerLabel: 'g^0',
      tone: 'gold' as const,
      hoverTag: 'unit-1',
      onClick: () => {
        clickedId = 'n0';
      },
    },
    {
      id: 'n1',
      slot: 1,
      label: '2',
      outerLabel: 'elim',
      tone: 'red' as const,
      struckOut: true,
      hoverTag: 'unit-2',
    },
    {
      id: 'n2',
      slot: 2,
      label: '3',
    },
  ];

  const { ctx } = createMockCanvasContext('wheel-circle');
  const regions: InteractiveHitRegion[] = [];
  const positions = drawModularWheel(ctx, pal, nodes, (r) => regions.push(r), {
    cx: 240,
    cy: 220,
    radius: 90,
    slotCount: 4,
    nodeRadius: 14,
    hitRadius: 18,
  });

  assert.equal(positions.length, 3);
  assert.ok(Math.abs(positions[0].x - 240) < 1e-9);
  assert.ok(Math.abs(positions[0].y - 130) < 1e-9);
  assert.ok(Math.abs(positions[1].x - 330) < 1e-9);
  assert.ok(Math.abs(positions[1].y - 220) < 1e-9);

  // Only n0 and n1 have onClick or hoverTag
  assert.equal(regions.length, 2);
  assertValidRegions(regions, 'wheel-circle');
  assert.equal(regions[0].shape, 'circle');
  assert.equal(regions[0].w, 36);
  assert.equal(regions[0].h, 36);
  assert.equal(regions[0].hoverTag, 'unit-1');
  assert.equal(hitTestRegion(regions[0], 240, 130), true);
  regions[0].onClick?.();
  assert.equal(clickedId, 'n0');

  // Dot style and zero-radius degenerate wheel guard
  const dotMock = createMockCanvasContext('wheel-dot');
  const dotRegions: InteractiveHitRegion[] = [];
  const dotPos = drawModularWheel(
    dotMock.ctx,
    pal,
    [{ id: 'd0', slot: 0, outerLabel: 'origin', hoverTag: 'd0', hitRadius: Number.NaN }],
    (r) => dotRegions.push(r),
    {
      cx: 150,
      cy: 150,
      radius: 0,
      nodeStyle: 'dot',
      nodeRadius: 6,
      hitRadius: 15,
    }
  );
  assert.equal(dotPos.length, 1);
  assert.deepEqual(dotPos[0], { id: 'd0', x: 150, y: 150, slot: 0 });
  assert.equal(dotRegions.length, 1);
  assert.equal(dotRegions[0].w, 30);
  assertValidRegions(dotRegions, 'wheel-dot');
});

test('computeGridLayout and drawCellGrid handle square grids, labels, subLabels, and tight bounds', () => {
  const layout = computePanelLayout(1200, 800, false);
  const pal = getPalette('light');

  const grid = computeGridLayout(layout, 3, 5, {
    topY: 130,
    maxCellW: 72,
    maxCellH: 72,
    square: true,
    gapX: 6,
    gapY: 6,
  });
  assert.equal(grid.rows, 3);
  assert.equal(grid.cols, 5);
  assert.ok(grid.cellW > 0 && grid.cellW <= 72);
  assert.equal(grid.cellW, grid.cellH);
  const [c00x, c00y] = grid.cellCenter(0, 0);
  const [c12x, c12y] = grid.cellCenter(1, 2);
  assert.ok(Math.abs(c12x - c00x - 2 * (grid.cellW + 6)) < 1e-9);
  assert.ok(Math.abs(c12y - c00y - (grid.cellH + 6)) < 1e-9);

  const { ctx } = createMockCanvasContext('cell-grid');
  const regions: InteractiveHitRegion[] = [];
  drawCellGrid(
    ctx,
    pal,
    grid,
    [
      { id: 'c-0-0', row: 0, col: 0, label: '6', subLabel: 'e₅', tone: 'blue', active: true, hoverTag: 'e5', onClick: () => {} },
      { id: 'c-1-2', row: 1, col: 2, label: '11', tone: 'green' },
    ],
    (r) => regions.push(r),
    { inset: 4 }
  );
  assert.equal(regions.length, 1);
  assertValidRegions(regions, 'cell-grid');
  assert.equal(regions[0].shape, 'rect');
  assert.equal(regions[0].hoverTag, 'e5');

  // Degenerate row/col and oversized inset guard
  const degGrid = computeGridLayout({ ...layout, leftW: 45 }, 0, -4, {
    minCellW: 6,
    minCellH: 6,
  });
  assert.ok(degGrid.rows === 1 && degGrid.cols === 1);
  assert.ok(degGrid.cellW >= 6 && degGrid.cellH >= 6);
  const degRegions: InteractiveHitRegion[] = [];
  drawCellGrid(
    ctx,
    pal,
    degGrid,
    [{ id: 'tiny', row: 0, col: 0, label: 'x', hoverTag: 'tiny' }],
    (r) => degRegions.push(r),
    { inset: 50 }
  );
  assert.equal(degRegions.length, 1);
  assertValidRegions(degRegions, 'cell-grid-tiny');
});

test('createPlotFrame and drawPlotGridAndAxes map coordinates and guard zero-span domains', () => {
  const pal = getPalette('light');
  const frame = createPlotFrame(
    { x: 100, y: 50, w: 200, h: 100 },
    { xMin: -2, xMax: 8, yMin: 0, yMax: 10 }
  );
  assert.deepEqual(frame.toXY(-2, 0), [100, 150]);
  assert.deepEqual(frame.toXY(8, 10), [300, 50]);
  assert.deepEqual(frame.toXY(3, 5), [200, 100]);

  const { ctx } = createMockCanvasContext('plot-axes');
  drawPlotGridAndAxes(ctx, pal, frame, {
    xGridStep: 2,
    yGridStep: 2,
    xAxisLabel: 'x',
    yAxisLabel: 'y',
  });

  // Zero-span and inverted domain guard + tiny step guard
  const degenerateFrame = createPlotFrame(
    { x: 40, y: 60, w: 120, h: 80 },
    { xMin: 5, xMax: 5, yMin: 10, yMax: 10 }
  );
  const [cx, cy] = degenerateFrame.toXY(5, 10);
  assert.ok(Number.isFinite(cx) && Number.isFinite(cy));
  assert.equal(cx, 100);
  assert.equal(cy, 100);
  assert.ok(Number.isFinite(degenerateFrame.toX(Number.NaN)));
  assert.ok(Number.isFinite(degenerateFrame.toY(Number.POSITIVE_INFINITY)));

  drawPlotGridAndAxes(ctx, pal, degenerateFrame, {
    xGridStep: 1e-9,
    yTicks: [10],
  });
});

test('drawNumberLine and drawLegendRow render cleanly without NaN and register valid mark regions', () => {
  const pal = getPalette('dark');
  const { ctx } = createMockCanvasContext('number-line-and-legend');
  const regions: InteractiveHitRegion[] = [];

  const { toX } = drawNumberLine(
    ctx,
    pal,
    (r) => regions.push(r),
    {
      x: 80,
      y: 220,
      w: 300,
      min: -5,
      max: 5,
      tickStep: 2.5,
      arrowEnds: true,
      trackLabel: '3Z',
    },
    [
      {
        id: 'mark-0',
        value: 0,
        label: '0',
        subLabel: 'origin',
        tone: 'gold',
        style: 'circle',
        hoverTag: 'origin',
        onClick: () => {},
      },
      {
        id: 'mark-3',
        value: 3,
        label: '3',
        tone: 'blue',
        style: 'dot',
      },
      {
        id: 'mark-neg3',
        value: -3,
        style: 'tick',
        tone: 'red',
      },
    ]
  );

  assert.equal(toX(-5), 80);
  assert.equal(toX(0), 230);
  assert.equal(toX(5), 380);
  assert.equal(regions.length, 1);
  assertValidRegions(regions, 'number-line');
  assert.equal(regions[0].shape, 'circle');
  assert.equal(regions[0].hoverTag, 'origin');

  // Degenerate zero-span number line
  const degRegions: InteractiveHitRegion[] = [];
  const degNl = drawNumberLine(
    ctx,
    pal,
    (r) => degRegions.push(r),
    { x: 50, y: 100, w: -20, min: 4, max: 4 },
    [{ value: Number.NaN, label: 'fallback', hoverTag: 'fb' }]
  );
  assert.ok(Number.isFinite(degNl.toX(4)));
  assertValidRegions(degRegions, 'number-line-deg');

  // Legend row with all swatch types, empty list, maxWidth, and ctx without measureText
  drawLegendRow(ctx, pal, [], 200, 300);
  drawLegendRow(
    ctx,
    pal,
    [
      { label: 'below', tone: 'green', swatch: 'dot' },
      { label: 'boundary', tone: 'gold', swatch: 'line' },
      { label: 'region', tone: 'violet', swatch: 'box' },
    ],
    240,
    300,
    { maxWidth: 180 }
  );

  const noMeasureMock = createMockCanvasContext('legend-no-measure', false);
  drawLegendRow(
    noMeasureMock.ctx,
    pal,
    [
      { label: 'alpha', tone: 'blue' },
      { label: 'beta', tone: 'red', alpha: 0.7 },
    ],
    200,
    260
  );
  assert.ok(noMeasureMock.calls.length > 0);
});

test('findHitRegion handles rect/circle z-order, nearest center, tie-breaking, and clickableOnly', () => {
  const lowerRect: InteractiveHitRegion = {
    id: 'lower-rect',
    x: 0,
    y: 0,
    w: 100,
    h: 100,
    shape: 'rect',
    onClick: () => {},
  };
  const topRect: InteractiveHitRegion = {
    id: 'top-rect',
    x: 20,
    y: 20,
    w: 40,
    h: 40,
    shape: 'rect',
    onClick: () => {},
  };
  const c1: InteractiveHitRegion = {
    id: 'c1',
    x: 40,
    y: 40,
    w: 40,
    h: 40,
    shape: 'circle',
    onClick: () => {},
  };
  const c2: InteractiveHitRegion = {
    id: 'c2',
    x: 56,
    y: 40,
    w: 40,
    h: 40,
    shape: 'circle',
    onClick: () => {},
  };
  const cTie: InteractiveHitRegion = {
    id: 'c-tie',
    x: 40,
    y: 40,
    w: 40,
    h: 40,
    shape: 'circle',
    onClick: () => {},
  };
  const hoverOnlyRect: InteractiveHitRegion = {
    id: 'hover-rect',
    x: 0,
    y: 0,
    w: 100,
    h: 100,
    shape: 'rect',
    hoverTag: 'bg',
  };

  // Non-finite coordinates return null
  assert.equal(findHitRegion([lowerRect], Number.NaN, 10), null);
  assert.equal(findHitRegion([lowerRect], 10, Number.POSITIVE_INFINITY), null);

  // Topmost rect beats circle underneath
  assert.equal(findHitRegion([lowerRect, c1, topRect], 35, 35)?.id, 'top-rect');

  // Circle beats lower rect
  assert.equal(findHitRegion([lowerRect, c1], 35, 35)?.id, 'c1');

  // Nearest center wins among overlapping circles (even when c2 is registered later)
  assert.equal(findHitRegion([lowerRect, c1, c2], 42, 40)?.id, 'c1');
  assert.equal(findHitRegion([lowerRect, c1, c2], 54, 40)?.id, 'c2');

  // Occluding rect stops scanning below it so a closer circle below lowerRect is not selected over c2
  assert.equal(findHitRegion([c1, lowerRect, c2], 40, 40)?.id, 'c2');

  // Later-registered breaks exact center ties
  assert.equal(findHitRegion([c1, cTie], 40, 40)?.id, 'c-tie');

  // clickableOnly ignores hover-only overlapping region
  assert.equal(findHitRegion([c1, hoverOnlyRect], 40, 40)?.id, 'hover-rect');
  assert.equal(findHitRegion([c1, hoverOnlyRect], 40, 40, { clickableOnly: true })?.id, 'c1');
});

test('drawModularWheel clamps 30-slot narrow wheel hit circles to remain strictly disjoint', () => {
  const pal = getPalette('light');
  const { ctx } = createMockCanvasContext('wheel-30-narrow');
  const regions: InteractiveHitRegion[] = [];
  const nodes = Array.from({ length: 30 }, (_, i) => ({
    id: `slot-${i}`,
    slot: i,
    radius: 4,
    hitRadius: 14,
    onClick: () => {},
  }));

  drawModularWheel(ctx, pal, nodes, (r) => regions.push(r), {
    cx: 180,
    cy: 180,
    radius: 65,
    slotCount: 30,
    nodeStyle: 'dot',
  });

  assert.equal(regions.length, 30);
  assertValidRegions(regions, 'wheel-30-narrow');
  for (let i = 0; i < regions.length; i++) {
    for (let j = i + 1; j < regions.length; j++) {
      const a = regions[i];
      const b = regions[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(
        dist > a.w / 2 + b.w / 2,
        `Expected disjoint wheel regions ${a.id} and ${b.id}: dist=${dist}, rSum=${a.w / 2 + b.w / 2}`
      );
    }
    const r = regions[i];
    assert.equal(findHitRegion(regions, r.x, r.y, { clickableOnly: true })?.id, r.id);
  }
});

test('drawNumberLine clamps dense 48-mark hit circles to remain strictly disjoint', () => {
  const pal = getPalette('dark');
  const { ctx } = createMockCanvasContext('number-line-48-dense');
  const regions: InteractiveHitRegion[] = [];
  const marks = Array.from({ length: 48 }, (_, i) => ({
    id: `m-${i}`,
    value: i,
    hitRadius: 8,
    onClick: () => {},
  }));

  drawNumberLine(
    ctx,
    pal,
    (r) => regions.push(r),
    { x: 30, y: 120, w: 300, min: 0, max: 47 },
    marks
  );

  assert.equal(regions.length, 48);
  assertValidRegions(regions, 'number-line-48-dense');
  for (let i = 0; i < regions.length; i++) {
    for (let j = i + 1; j < regions.length; j++) {
      const a = regions[i];
      const b = regions[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(
        dist > a.w / 2 + b.w / 2,
        `Expected disjoint number line regions ${a.id} and ${b.id}: dist=${dist}, rSum=${a.w / 2 + b.w / 2}`
      );
    }
    const r = regions[i];
    assert.equal(findHitRegion(regions, r.x, r.y, { clickableOnly: true })?.id, r.id);
  }
});
