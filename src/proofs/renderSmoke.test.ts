import assert from 'node:assert/strict';
import test from 'node:test';
import { LIVE_PROOF_ITEMS } from '../data/catalogIndex.ts';
import { loadRenderer } from '../data/loadProof.ts';
import { computePanelLayout } from '../engine/math/core.ts';
import { getPalette } from '../engine/roughEngine.ts';
import type { DragHandleHit, InteractiveHitRegion } from '../types/proof.ts';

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
        if (CHECKED_NUMERIC_METHODS.has(name)) {
          const checkCount = name === 'arc' ? 5 : name === 'ellipse' ? 7 : name === 'roundRect' ? 4 : args.length;
          for (let i = 0; i < Math.min(args.length, checkCount); i++) {
            const val = args[i];
            if (typeof val === 'number' && !Number.isFinite(val)) {
              throw new Error(`Non-finite canvas arg ${val} passed to ${name}() in ${label}`);
            }
          }
        } else if (name === 'fillText' || name === 'strokeText') {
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

test('All 56 LIVE ProofModules render cleanly without NaN coordinates across desktop/mobile layouts and steps', async () => {
  const modules = await Promise.all(LIVE_PROOF_ITEMS.map((item) => loadRenderer(item)));
  assert.equal(modules.length, 56);

  const viewports: Array<[number, number, 'light' | 'dark']> = [
    [1440, 900, 'light'],
    [1080, 760, 'dark'],
    [460, 700, 'light'],
  ];

  for (const mod of modules) {
    assert.ok(mod, 'Expected loaded ProofModule');
    const defaultParam = mod.slider?.defaultValue ?? 0;
    const defaultExtra = mod.defaultExtra ?? {};

    // Check chips computation for every step
    for (let sIdx = 0; sIdx < mod.steps.length; sIdx++) {
      const chips = mod.steps[sIdx].chips(defaultParam, defaultExtra);
      assert.ok(Array.isArray(chips) && chips.length >= 1, `Missing chips on ${mod.id} step ${sIdx}`);
    }

    // Check canvas rendering across desktop + narrow split/mobile viewports
    for (const [w, h, theme] of viewports) {
      const layout = computePanelLayout(w, h, Boolean(mod.slider));
      const pal = getPalette(theme);
      const stepIndices = mod.steps.length > 1 ? [0, mod.steps.length - 1] : [0];

      for (const stepIdx of stepIndices) {
        const label = `${mod.id} (${w}x${h}, ${theme}, step=${stepIdx})`;
        const ctx = createMockCanvasContext(label);
        const handles: DragHandleHit[] = [];
        const regions: InteractiveHitRegion[] = [];

        mod.render({
          ctx,
          pal,
          layout,
          stepIdx,
          t: stepIdx === 0 ? 0.5 : 1,
          param: defaultParam,
          extra: defaultExtra,
          hoverTag: null,
          pointer: mod.usesPointerHover ? { x: layout.leftCx, y: layout.leftCy } : null,
          registerHandle: (hdl) => handles.push(hdl),
          registerRegion: (reg) => regions.push(reg),
          setParam: () => {},
          setExtra: () => {},
          navigateToProof: () => {},
        });

        for (const hdl of handles) {
          assert.ok(
            Number.isFinite(hdl.x) && Number.isFinite(hdl.y) && Number.isFinite(hdl.radius) && hdl.radius > 0,
            `Invalid drag handle on ${label}: ${JSON.stringify(hdl)}`
          );
        }
        for (const reg of regions) {
          assert.ok(
            Number.isFinite(reg.x) &&
              Number.isFinite(reg.y) &&
              Number.isFinite(reg.w) &&
              Number.isFinite(reg.h) &&
              reg.w > 0 &&
              reg.h > 0,
            `Invalid hit region on ${label}: ${JSON.stringify(reg)}`
          );
        }
      }
    }
  }
});
