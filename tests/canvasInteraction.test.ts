import assert from 'node:assert/strict';
import test from 'node:test';
import { LIVE_PROOF_ITEMS } from '../src/data/catalogIndex.ts';
import { loadRenderer } from '../src/data/loadProof.ts';
import { findHitRegion, hitTestRegion } from '../src/engine/canvasUi.ts';
import { computePanelLayout } from '../src/engine/math/core.ts';
import { getPalette } from '../src/engine/roughEngine.ts';
import type { InteractiveHitRegion, ProofModule } from '../src/types/proof.ts';

function createMockCanvasContext(label: string): CanvasRenderingContext2D {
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
    measureText: (text: string) => ({ width: String(text).length * 7 }),
    createLinearGradient: () => gradientStub,
    createRadialGradient: () => gradientStub,
    createPattern: () => ({}),
  };

  return new Proxy(target, {
    get(obj, prop) {
      if (prop in obj) return obj[prop as string];
      const name = String(prop);
      return (...args: unknown[]) => {
        if (name === 'fillText' || name === 'strokeText') {
          if (typeof args[1] === 'number' && !Number.isFinite(args[1])) {
            throw new Error(`Non-finite x=${args[1]} passed to ${name}() in ${label}`);
          }
          if (typeof args[2] === 'number' && !Number.isFinite(args[2])) {
            throw new Error(`Non-finite y=${args[2]} passed to ${name}() in ${label}`);
          }
        }
        return undefined;
      };
    },
  }) as unknown as CanvasRenderingContext2D;
}

function regionCenter(r: InteractiveHitRegion): [number, number] {
  if (r.shape === 'circle') return [r.x, r.y];
  return [r.x + r.w / 2, r.y + r.h / 2];
}

function directReverseHitClickable(
  regions: ReadonlyArray<InteractiveHitRegion>,
  x: number,
  y: number
): InteractiveHitRegion | null {
  for (let i = regions.length - 1; i >= 0; i--) {
    const r = regions[i];
    if (!r.onClick) continue;
    if (hitTestRegion(r, x, y)) return r;
  }
  return null;
}

function renderProof(
  mod: ProofModule,
  opts: {
    w: number;
    h: number;
    stepIdx: number;
    param: number;
    extra?: Record<string, number>;
    theme?: 'light' | 'dark';
    setParam?: (v: number) => void;
    setExtra?: (k: string, v: number) => void;
  }
): InteractiveHitRegion[] {
  const layout = computePanelLayout(opts.w, opts.h, Boolean(mod.slider));
  const pal = getPalette(opts.theme ?? 'light');
  const label = `${mod.id} (${opts.w}x${opts.h}, step=${opts.stepIdx}, param=${opts.param})`;
  const ctx = createMockCanvasContext(label);
  const regions: InteractiveHitRegion[] = [];

  mod.render({
    ctx,
    pal,
    layout,
    stepIdx: opts.stepIdx,
    t: opts.stepIdx === 0 ? 0.5 : 1,
    param: opts.param,
    extra: opts.extra ?? mod.defaultExtra ?? {},
    hoverTag: null,
    pointer: mod.usesPointerHover ? { x: layout.leftCx, y: layout.leftCy } : null,
    registerHandle: () => {},
    registerRegion: (r) => regions.push(r),
    setParam: opts.setParam ?? (() => {}),
    setExtra: opts.setExtra ?? (() => {}),
    navigateToProof: () => {},
  });

  return regions;
}

function uniqueSliderParams(mod: ProofModule): number[] {
  if (!mod.slider) return [0];
  return Array.from(new Set([mod.slider.min, mod.slider.defaultValue, mod.slider.max]));
}

test('All 56 LIVE ProofModules have non-overlapping clickable circles and unhijacked centers across desktop and mobile viewports', async () => {
  const modules = await Promise.all(LIVE_PROOF_ITEMS.map((item) => loadRenderer(item)));
  assert.equal(modules.length, 56);

  const viewports: Array<[number, number]> = [
    [1440, 900],
    [1080, 760],
    [460, 700],
    [360, 720],
  ];

  for (const mod of modules) {
    assert.ok(mod, 'Expected loaded ProofModule');
    const stepIndices = mod.steps.length > 1 ? [0, mod.steps.length - 1] : [0];
    const params = uniqueSliderParams(mod);

    for (const [w, h] of viewports) {
      for (const stepIdx of stepIndices) {
        for (const param of params) {
          const label: string = `${mod.id} (${w}x${h}, step=${stepIdx}, param=${param})`;
          const regions = renderProof(mod, { w, h, stepIdx, param });
          const clickable = regions.filter((r) => Boolean(r.onClick));

          for (const r of clickable) {
            const [cx, cy] = regionCenter(r);
            const found = findHitRegion(regions, cx, cy, { clickableOnly: true });
            assert.equal(
              found?.id,
              r.id,
              `findHitRegion center mismatch on ${label}: expected ${r.id}, got ${found?.id ?? 'null'}`
            );
            const rev = directReverseHitClickable(regions, cx, cy);
            assert.equal(
              rev?.id,
              r.id,
              `direct reverse hitTestRegion center mismatch on ${label}: expected ${r.id}, got ${rev?.id ?? 'null'}`
            );
          }

          const circles = clickable.filter((r) => r.shape === 'circle');
          for (let i = 0; i < circles.length; i++) {
            for (let j = i + 1; j < circles.length; j++) {
              const a = circles[i];
              const b = circles[j];
              const dist = Math.hypot(a.x - b.x, a.y - b.y);
              const minDist = a.w / 2 + b.w / 2 - 0.1;
              assert.ok(
                dist >= minDist,
                `Overlapping clickable circles on ${label}: ${a.id} (r=${(a.w / 2).toFixed(2)}) and ${b.id} (r=${(b.w / 2).toFixed(2)}), dist=${dist.toFixed(2)}`
              );
            }
          }
        }
      }
    }
  }
});

test('mod30-wheel selects all 30 distinct spoke slots on mobile viewports', async () => {
  const item = LIVE_PROOF_ITEMS.find((entry) => entry.liveModuleId === 'mod30-wheel');
  assert.ok(item, 'Expected mod30-wheel catalog item');
  const mod = await loadRenderer(item);
  assert.ok(mod, 'Expected mod30-wheel renderer');

  for (const [w, h] of [
    [460, 700],
    [360, 720],
  ] as const) {
    const picked = new Set<number>();
    const regions = renderProof(mod, {
      w,
      h,
      stepIdx: mod.steps.length - 1,
      param: 1,
      setExtra: (k, v) => {
        if (k === 'inspected') picked.add(v);
      },
    });
    const spokes = regions.filter((r) => r.id.startsWith('slot-') && r.onClick);
    assert.equal(spokes.length, 30, `Expected 30 spoke regions at ${w}x${h}`);

    for (const spoke of spokes) {
      const hit = findHitRegion(regions, spoke.x, spoke.y, { clickableOnly: true });
      assert.equal(hit?.id, spoke.id, `Expected ${spoke.id} at ${w}x${h}`);
      hit.onClick?.();
    }

    assert.equal(picked.size, 30, `Expected 30 distinct inspected slots at ${w}x${h}`);
    for (let val = 7; val <= 36; val++) {
      assert.ok(picked.has(val), `Missing inspected slot value ${val} at ${w}x${h}`);
    }
  }
});

test('frobenius-lanes selects every mirror-line dot at 360x720 for param=3 ((4,9), g=23)', async () => {
  const item = LIVE_PROOF_ITEMS.find((entry) => entry.liveModuleId === 'frobenius-lanes');
  assert.ok(item, 'Expected frobenius-lanes catalog item');
  const mod = await loadRenderer(item);
  assert.ok(mod, 'Expected frobenius-lanes renderer');

  const picked = new Set<number>();
  const regions = renderProof(mod, {
    w: 360,
    h: 720,
    stepIdx: mod.steps.length - 1,
    param: 3,
    extra: { sel: -1 },
    setExtra: (k, v) => {
      if (k === 'sel') picked.add(v);
    },
  });

  const dots = regions.filter((r) => r.id.startsWith('frob-dot-') && r.onClick);
  assert.equal(dots.length, 24, 'Expected 24 dot regions (0..23) for FROB_PAIRS[3] = [4, 9]');

  for (const dot of dots) {
    const hit = findHitRegion(regions, dot.x, dot.y, { clickableOnly: true });
    assert.equal(hit?.id, dot.id, `Expected ${dot.id} at 360x720`);
    hit.onClick?.();
  }

  assert.equal(picked.size, 24, 'Expected 24 distinct sel integers 0..23');
  for (let n = 0; n <= 23; n++) {
    assert.ok(picked.has(n), `Missing sel value ${n} at 360x720`);
  }
});

test('lattice-triangle (param=10) selects every interior dot at 360x720', async () => {
  const item = LIVE_PROOF_ITEMS.find((entry) => entry.liveModuleId === 'lattice-triangle');
  assert.ok(item, 'Expected lattice-triangle catalog item');
  const mod = await loadRenderer(item);
  assert.ok(mod, 'Expected lattice-triangle renderer');

  let curX = -1;
  let curY = -1;
  const picked = new Set<string>();
  const regions = renderProof(mod, {
    w: 360,
    h: 720,
    stepIdx: mod.steps.length - 1,
    param: 10,
    extra: { a: 4, selX: 2, selY: 1 },
    setExtra: (k, v) => {
      if (k === 'selX') curX = v;
      if (k === 'selY') {
        curY = v;
        picked.add(`${curX},${curY}`);
      }
    },
  });

  const dots = regions.filter((r) => r.id.startsWith('lat-') && r.onClick);
  assert.equal(dots.length, 27, 'Expected (4-1)*(10-1) = 27 interior dots');

  for (const dot of dots) {
    const hit = findHitRegion(regions, dot.x, dot.y, { clickableOnly: true });
    assert.equal(hit?.id, dot.id, `Expected ${dot.id} at 360x720`);
    hit.onClick?.();
  }

  assert.equal(picked.size, 27, 'Expected 27 distinct lattice points');
  for (let x = 1; x <= 9; x++) {
    for (let y = 1; y <= 3; y++) {
      assert.ok(picked.has(`${x},${y}`), `Missing lattice point (${x},${y})`);
    }
  }
});

test('josephus-circle (param=16) selects all 16 distinct nodes at 360x720', async () => {
  const item = LIVE_PROOF_ITEMS.find((entry) => entry.liveModuleId === 'josephus-circle');
  assert.ok(item, 'Expected josephus-circle catalog item');
  const mod = await loadRenderer(item);
  assert.ok(mod, 'Expected josephus-circle renderer');

  const picked = new Set<number>();
  const regions = renderProof(mod, {
    w: 360,
    h: 720,
    stepIdx: mod.steps.length - 1,
    param: 16,
    extra: { focusNode: 0 },
    setExtra: (k, v) => {
      if (k === 'focusNode') picked.add(v);
    },
  });

  const nodes = regions.filter((r) => r.id.startsWith('jnode-') && r.onClick);
  assert.equal(nodes.length, 16, 'Expected 16 node regions for n=16');

  for (const node of nodes) {
    const hit = findHitRegion(regions, node.x, node.y, { clickableOnly: true });
    assert.equal(hit?.id, node.id, `Expected ${node.id} at 360x720`);
    hit.onClick?.();
  }

  assert.equal(picked.size, 16, 'Expected 16 distinct focusNode values');
  for (let k = 1; k <= 16; k++) {
    assert.ok(picked.has(k), `Missing focusNode ${k}`);
  }
});
