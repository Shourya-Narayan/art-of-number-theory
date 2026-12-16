import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { act, createElement, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  WhiteboardCanvas,
  type WhiteboardCanvasHandle,
} from '../src/components/WhiteboardCanvas';
import {
  createScopedInkStorage,
  getInkStorageKey,
  normalizeInkOwnerUid,
  resolveInkStorage,
  useScribbleInk,
} from '../src/hooks/useScribbleInk';
import {
  LOCAL_INK_STORAGE_KEY,
  MAX_INK_PROOFS,
  saveProofInk,
  type StorageLike,
} from '../src/lib/localStudyStore';
import { hookHarness, memoryStorage } from './helpers/hookHarness';

interface CanvasSpy {
  element: HTMLCanvasElement;
  getDrawnStrokeCount: () => number;
  getClearCount: () => number;
  isPointerCaptured: (pointerId: number) => boolean;
}

function createCanvasSpy(width = 1200, height = 800): CanvasSpy {
  let strokeCalls = 0;
  let clearCalls = 0;
  const capturedPointers = new Set<number>();

  const ctx = {
    save() {},
    restore() {},
    setTransform() {},
    clearRect() {
      clearCalls += 1;
    },
    scale() {},
    translate() {},
    beginPath() {},
    moveTo() {},
    quadraticCurveTo() {},
    lineTo() {},
    stroke() {
      strokeCalls += 1;
    },
    strokeStyle: '',
    lineCap: 'round',
    lineJoin: 'round',
    lineWidth: 1,
    globalAlpha: 1,
  };

  const element = {
    width,
    height,
    style: {},
    getContext(kind: string) {
      return kind === '2d' ? ctx : null;
    },
    getBoundingClientRect() {
      return { left: 0, top: 0, width, height, right: width, bottom: height };
    },
    setPointerCapture(pointerId: number) {
      capturedPointers.add(pointerId);
    },
    hasPointerCapture(pointerId: number) {
      return capturedPointers.has(pointerId);
    },
    releasePointerCapture(pointerId: number) {
      capturedPointers.delete(pointerId);
    },
  } as unknown as HTMLCanvasElement;

  return {
    element,
    getDrawnStrokeCount: () => strokeCalls,
    getClearCount: () => clearCalls,
    isPointerCaptured: (pointerId: number) => capturedPointers.has(pointerId),
  };
}

function pointerEvent(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
  pointerId = 1,
  button = 0
): React.PointerEvent<HTMLCanvasElement> {
  return {
    button,
    clientX,
    clientY,
    pointerId,
    currentTarget: canvas,
    preventDefault() {},
  } as unknown as React.PointerEvent<HTMLCanvasElement>;
}

function drawStroke(
  ink: ReturnType<typeof useScribbleInk>,
  canvas: HTMLCanvasElement,
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  pointerId = 1
): void {
  ink.handleScribbleDown(pointerEvent(canvas, startX, startY, pointerId));
  ink.handleScribbleMove(pointerEvent(canvas, endX, endY, pointerId));
  ink.handleScribbleUp(pointerEvent(canvas, endX, endY, pointerId));
}

function readStoredMap(storage: StorageLike, key: string): Record<string, { updatedAtMs: number; strokes: unknown[] }> {
  const raw = storage.getItem(key);
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, { updatedAtMs: number; strokes: unknown[] }>;
}

function createStrictIncognitoGuard(
  delegate: StorageLike,
  isIncognito: () => boolean
): { storage: StorageLike; getIoCalls: () => number; resetIoCalls: () => void } {
  let ioCalls = 0;
  const check = (op: string, key: string) => {
    ioCalls += 1;
    if (isIncognito()) {
      throw new Error(`Unexpected storage ${op}("${key}") during incognito`);
    }
  };
  return {
    storage: {
      getItem: (key) => {
        check('getItem', key);
        return delegate.getItem(key);
      },
      setItem: (key, value) => {
        check('setItem', key);
        delegate.setItem(key, value);
      },
      removeItem: (key) => {
        check('removeItem', key);
        delegate.removeItem(key);
      },
    },
    getIoCalls: () => ioCalls,
    resetIoCalls: () => {
      ioCalls = 0;
    },
  };
}

function mountWhiteboardCanvasHarness(t: TestContext, storage = memoryStorage()) {
  const canvasDomElements: Array<Record<string, unknown>> = [];

  const makeMockDomElement = (tagName: string) => {
    const spy = createCanvasSpy(1200, 800);
    const props = spy.element as unknown as Record<string, unknown>;
    const el: Record<string, unknown> = {
      tagName: tagName.toUpperCase(),
      nodeName: tagName.toUpperCase(),
      nodeType: 1,
      style: {},
      children: [] as unknown[],
      appendChild(child: unknown) {
        (this.children as unknown[]).push(child);
        return child;
      },
      removeChild(child: unknown) {
        const list = this.children as unknown[];
        const idx = list.indexOf(child);
        if (idx >= 0) list.splice(idx, 1);
        return child;
      },
      addEventListener() {},
      removeEventListener() {},
      setAttribute() {},
      removeAttribute() {},
      ...props,
    };
    if (tagName.toLowerCase() === 'canvas') {
      canvasDomElements.push(el);
    }
    return el;
  };

  const win = Object.assign(new EventTarget(), {
    innerWidth: 1200,
    innerHeight: 800,
    devicePixelRatio: 1,
    HTMLIFrameElement: class {},
    HTMLElement: class {},
    localStorage: storage,
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
  });
  const doc = Object.assign(new EventTarget(), {
    nodeType: 9,
    defaultView: win,
    activeElement: null,
    body: null,
    visibilityState: 'visible',
    createElement: (tag: string) => makeMockDomElement(tag),
    createTextNode: (text: string) => ({ nodeType: 3, textContent: text }),
  });
  Object.assign(win, { document: doc });

  const container = Object.assign(makeMockDomElement('div'), {
    ownerDocument: doc,
    namespaceURI: 'http://www.w3.org/1999/xhtml',
  });

  const previous = new Map<string, PropertyDescriptor | undefined>();
  const globals = {
    window: win,
    document: doc,
    navigator: { onLine: true },
    requestAnimationFrame: win.requestAnimationFrame,
    cancelAnimationFrame: win.cancelAnimationFrame,
    IS_REACT_ACT_ENVIRONMENT: true,
  };
  for (const [key, value] of Object.entries(globals)) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }

  const root = createRoot(container as unknown as HTMLElement);
  t.after(async () => {
    try {
      await act(async () => root.unmount());
    } finally {
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      }
    }
  });

  return {
    storage,
    canvasDomElements,
    async render(node: React.ReactNode) {
      await act(async () => root.render(node));
    },
    async update(cb: () => void | Promise<void>) {
      await act(cb);
    },
  };
}

test('storage key and adapter scoping isolate UIDs, preserve legacy guest key, and block incognito I/O', () => {
  assert.equal(normalizeInkOwnerUid(undefined), undefined);
  assert.equal(normalizeInkOwnerUid(''), undefined);
  assert.equal(normalizeInkOwnerUid('   '), undefined);
  assert.equal(normalizeInkOwnerUid('alice'), 'alice');

  assert.equal(getInkStorageKey(undefined), LOCAL_INK_STORAGE_KEY);
  assert.equal(getInkStorageKey(''), LOCAL_INK_STORAGE_KEY);
  assert.equal(getInkStorageKey('local'), `${LOCAL_INK_STORAGE_KEY}:uid:local`);
  assert.equal(getInkStorageKey('alice'), `${LOCAL_INK_STORAGE_KEY}:uid:alice`);
  assert.equal(getInkStorageKey('bob'), `${LOCAL_INK_STORAGE_KEY}:uid:bob`);
  assert.notEqual(getInkStorageKey('a:b'), getInkStorageKey('a/b'));

  let incognito = true;
  const backing = memoryStorage();
  const guard = createStrictIncognitoGuard(backing, () => incognito);

  assert.equal(resolveInkStorage(false, 'alice', guard.storage), null);
  assert.equal(resolveInkStorage(false, undefined, guard.storage), null);
  assert.equal(guard.getIoCalls(), 0);

  incognito = false;
  const aliceStorage = createScopedInkStorage('alice', guard.storage)!;
  const guestStorage = createScopedInkStorage(undefined, guard.storage)!;
  assert.ok(aliceStorage);
  assert.ok(guestStorage);

  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'gold', points: [{ x: 10, y: 20 }, { x: 30, y: 40 }] }],
    1000,
    500,
    { nowMs: 1000, storage: aliceStorage }
  );
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'highlight', color: 'blue', points: [{ x: 50, y: 60 }, { x: 70, y: 80 }] }],
    1000,
    500,
    { nowMs: 2000, storage: guestStorage }
  );

  const aliceRaw = readStoredMap(backing, getInkStorageKey('alice'));
  const guestRaw = readStoredMap(backing, LOCAL_INK_STORAGE_KEY);
  assert.deepEqual(Object.keys(aliceRaw), ['ch1_thm-1_10']);
  assert.deepEqual(Object.keys(guestRaw), ['ch1_thm-1_10']);
  assert.equal((aliceRaw['ch1_thm-1_10'].strokes[0] as { color: string }).color, 'gold');
  assert.equal((guestRaw['ch1_thm-1_10'].strokes[0] as { color: string }).color, 'blue');
});

test('scribbles stay isolated across guest legacy ink, login, account switch, logout, and re-login', async (t) => {
  const storage = memoryStorage();
  // Seed legacy unsuffixed guest ink before mount
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'green', points: [{ x: 120, y: 80 }, { x: 240, y: 160 }] }],
    1200,
    800,
    { nowMs: 500, storage }
  );

  const canvasSpy = createCanvasSpy(1200, 800);
  const canvasRef = { current: canvasSpy.element };
  const counts: number[] = [];

  const app = hookHarness(
    t,
    ({
      inkOwnerUid,
      persistInk = true,
      itemKey = 'ch1_thm-1_10',
    }: {
      inkOwnerUid?: string;
      persistInk?: boolean;
      itemKey?: string;
    }) =>
      useScribbleInk({
        scribbleCanvasRef: canvasRef,
        activeItemId: '1/thm-1.10',
        activeItemKey: itemKey,
        inkOwnerUid,
        persistInk,
        visibleGeometry: true,
        pan: { x: 0, y: 0 },
        theme: 'light',
        tool: 'pen',
        inkColor: 'gold',
        penWidthPx: 3,
        onScribbleCountChange: (c) => counts.push(c),
        moveMiddlePan: () => false,
        endMiddlePan: () => false,
        startMiddlePan: () => false,
      }),
    storage
  );

  // 1. Guest sees legacy unsuffixed ink
  await app.render({ inkOwnerUid: undefined });
  assert.equal(counts[counts.length - 1], 1);
  const drawnOnGuestMount = canvasSpy.getDrawnStrokeCount();
  assert.equal(drawnOnGuestMount, 1);

  // 2. Guest logs in as Alice: canvas clears immediately, zero guest-to-Alice transfer
  await app.render({ inkOwnerUid: 'alice' });
  assert.equal(counts[counts.length - 1], 0);
  assert.equal(canvasSpy.getDrawnStrokeCount(), drawnOnGuestMount);
  assert.equal(storage.getItem(getInkStorageKey('alice')), null);
  assert.ok(readStoredMap(storage, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10']);

  // Alice draws 2 strokes (saved under Alice's UID key with canonical itemKey)
  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 10, 10, 100, 100);
    drawStroke(app.current, canvasSpy.element, 20, 20, 200, 200);
  });
  assert.equal(counts[counts.length - 1], 2);
  assert.equal(readStoredMap(storage, getInkStorageKey('alice'))['ch1_thm-1_10'].strokes.length, 2);
  assert.equal(readStoredMap(storage, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10'].strokes.length, 1);

  // 3. Switch directly from Alice to Bob: Alice's strokes cleared from memory, zero Alice-to-Bob transfer
  const drawnBeforeBob = canvasSpy.getDrawnStrokeCount();
  await app.render({ inkOwnerUid: 'bob' });
  assert.equal(counts[counts.length - 1], 0);
  assert.equal(canvasSpy.getDrawnStrokeCount(), drawnBeforeBob);
  assert.equal(storage.getItem(getInkStorageKey('bob')), null);

  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 50, 50, 150, 150);
  });
  assert.equal(counts[counts.length - 1], 1);
  assert.equal(readStoredMap(storage, getInkStorageKey('bob'))['ch1_thm-1_10'].strokes.length, 1);

  // 4. Logout (Bob -> Guest): Bob's drawing cleared, Guest's legacy stroke restored
  await app.render({ inkOwnerUid: undefined });
  assert.equal(counts[counts.length - 1], 1);
  assert.equal(readStoredMap(storage, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10'].strokes.length, 1);
  assert.equal(readStoredMap(storage, getInkStorageKey('bob'))['ch1_thm-1_10'].strokes.length, 1);

  // 5. Re-login as Alice: Alice's 2 strokes return intact
  await app.render({ inkOwnerUid: 'alice' });
  assert.equal(counts[counts.length - 1], 2);
});

test('mid-drag stroke is aborted and never leaks across owner, incognito, or item transitions', async (t) => {
  const storage = memoryStorage();
  const canvasSpy = createCanvasSpy(1200, 800);
  const canvasRef = { current: canvasSpy.element };
  let lastCount = -1;

  const app = hookHarness(
    t,
    ({
      inkOwnerUid,
      persistInk = true,
      itemKey = 'ch1_thm-1_10',
    }: {
      inkOwnerUid?: string;
      persistInk?: boolean;
      itemKey?: string;
    }) =>
      useScribbleInk({
        scribbleCanvasRef: canvasRef,
        activeItemId: '1/thm-1.10',
        activeItemKey: itemKey,
        inkOwnerUid,
        persistInk,
        visibleGeometry: true,
        pan: { x: 0, y: 0 },
        theme: 'dark',
        tool: 'pen',
        inkColor: 'red',
        penWidthPx: 3,
        onScribbleCountChange: (c) => {
          lastCount = c;
        },
        moveMiddlePan: () => false,
        endMiddlePan: () => false,
        startMiddlePan: () => false,
      }),
    storage
  );

  // Seed 1 persisted stroke for Alice
  await app.render({ inkOwnerUid: 'alice', persistInk: true });
  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 10, 10, 50, 50, 1);
  });
  assert.equal(lastCount, 1);

  // Case A: Start mid-drag as Alice (pointerId 7), switch to Bob before pointerup
  await app.update(() => {
    app.current.handleScribbleDown(pointerEvent(canvasSpy.element, 100, 100, 7));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 200, 200, 7));
  });
  assert.equal(canvasSpy.isPointerCaptured(7), true);
  const staleHandlersFromAlice = app.current;

  await app.render({ inkOwnerUid: 'bob', persistInk: true });
  assert.equal(lastCount, 0);

  // Continuing move/up (even via stale pre-transition handler or fresh handler) must be a no-op
  await app.update(() => {
    staleHandlersFromAlice.handleScribbleMove(pointerEvent(canvasSpy.element, 260, 260, 7));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 300, 300, 7));
    staleHandlersFromAlice.handleScribbleUp(pointerEvent(canvasSpy.element, 300, 300, 7));
  });
  assert.equal(lastCount, 0);
  assert.equal(canvasSpy.isPointerCaptured(7), false);
  assert.equal(storage.getItem(getInkStorageKey('bob')), null);
  // Alice still has only her original 1 stroke (not the aborted mid-drag stroke)
  assert.equal(readStoredMap(storage, getInkStorageKey('alice'))['ch1_thm-1_10'].strokes.length, 1);

  // Case B: Aborted pointerId 8 must not interfere with a new stroke on pointerId 9 after switch
  await app.update(() => {
    app.current.handleScribbleDown(pointerEvent(canvasSpy.element, 15, 15, 8));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 35, 35, 8));
  });
  await app.render({ inkOwnerUid: 'alice', persistInk: true });
  assert.equal(lastCount, 1);
  await app.update(() => {
    // Bob's old pointer 8 still down, Alice starts pointer 9, then old pointer 8 lifts
    app.current.handleScribbleDown(pointerEvent(canvasSpy.element, 40, 40, 9));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 80, 80, 9));
    app.current.handleScribbleUp(pointerEvent(canvasSpy.element, 35, 35, 8));
  });
  // Pointer 8 lifting must NOT finalize pointer 9 yet
  assert.equal(lastCount, 1);
  await app.update(() => {
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 120, 120, 9));
    app.current.handleScribbleUp(pointerEvent(canvasSpy.element, 120, 120, 9));
  });
  assert.equal(lastCount, 2);

  // Case C: Start mid-drag as Alice, enter incognito before pointerup
  await app.update(() => {
    app.current.handleScribbleDown(pointerEvent(canvasSpy.element, 200, 200, 10));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 250, 250, 10));
  });
  await app.render({ inkOwnerUid: undefined, persistInk: false });
  assert.equal(lastCount, 0);
  await app.update(() => {
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 300, 300, 10));
    app.current.handleScribbleUp(pointerEvent(canvasSpy.element, 300, 300, 10));
  });
  assert.equal(lastCount, 0);
  assert.equal(storage.getItem(LOCAL_INK_STORAGE_KEY), null);

  // Case D: Start mid-drag in incognito, exit incognito before pointerup
  await app.update(() => {
    app.current.handleScribbleDown(pointerEvent(canvasSpy.element, 300, 300, 11));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 360, 360, 11));
  });
  await app.render({ inkOwnerUid: undefined, persistInk: true });
  assert.equal(lastCount, 0);
  await app.update(() => {
    app.current.handleScribbleUp(pointerEvent(canvasSpy.element, 360, 360, 11));
  });
  assert.equal(lastCount, 0);
  assert.equal(storage.getItem(LOCAL_INK_STORAGE_KEY), null);

  // Case E: Start mid-drag on item A, switch to item B before pointercancel/pointerup
  await app.render({ inkOwnerUid: 'alice', persistInk: true, itemKey: 'ch2_def-2_1' });
  assert.equal(lastCount, 0);
  await app.update(() => {
    app.current.handleScribbleDown(pointerEvent(canvasSpy.element, 50, 50, 12));
    app.current.handleScribbleMove(pointerEvent(canvasSpy.element, 120, 120, 12));
  });
  await app.render({ inkOwnerUid: 'alice', persistInk: true, itemKey: 'ch3_thm-3_1' });
  assert.equal(lastCount, 0);
  await app.update(() => {
    app.current.handleScribbleUp(pointerEvent(canvasSpy.element, 120, 120, 12));
  });
  assert.equal(lastCount, 0);
  assert.equal(readStoredMap(storage, getInkStorageKey('alice'))['ch2_def-2_1'], undefined);
  assert.equal(readStoredMap(storage, getInkStorageKey('alice'))['ch3_thm-3_1'], undefined);
});

test('incognito performs zero storage I/O across mount, draw, undo, clear, and item changes', async (t) => {
  const backing = memoryStorage();
  let incognito = false;
  const guard = createStrictIncognitoGuard(backing, () => incognito);

  // Pre-seed guest and Alice persisted ink
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'blue', points: [{ x: 10, y: 10 }, { x: 40, y: 40 }] }],
    1200,
    800,
    { nowMs: 100, storage: backing }
  );
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'gold', points: [{ x: 15, y: 15 }, { x: 45, y: 45 }] }],
    1200,
    800,
    { nowMs: 200, storage: createScopedInkStorage('alice', backing) }
  );

  const canvasSpy = createCanvasSpy(1200, 800);
  const canvasRef = { current: canvasSpy.element };
  let count = -1;

  const app = hookHarness(
    t,
    ({
      inkOwnerUid,
      persistInk,
      itemKey = 'ch1_thm-1_10',
    }: {
      inkOwnerUid?: string;
      persistInk: boolean;
      itemKey?: string;
    }) =>
      useScribbleInk({
        scribbleCanvasRef: canvasRef,
        activeItemId: '1/thm-1.10',
        activeItemKey: itemKey,
        inkOwnerUid,
        persistInk,
        storage: guard.storage,
        visibleGeometry: true,
        pan: { x: 0, y: 0 },
        theme: 'light',
        tool: 'pen',
        inkColor: 'red',
        penWidthPx: 3,
        onScribbleCountChange: (c) => {
          count = c;
        },
        moveMiddlePan: () => false,
        endMiddlePan: () => false,
        startMiddlePan: () => false,
      }),
    memoryStorage()
  );

  await app.render({ inkOwnerUid: 'alice', persistInk: true });
  assert.equal(count, 1);

  // Enter incognito: guard throws on ANY storage call
  incognito = true;
  guard.resetIoCalls();

  await app.render({ inkOwnerUid: undefined, persistInk: false });
  assert.equal(count, 0);
  assert.equal(guard.getIoCalls(), 0);

  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 10, 10, 80, 80);
    drawStroke(app.current, canvasSpy.element, 20, 20, 90, 90);
  });
  assert.equal(count, 2);
  assert.equal(guard.getIoCalls(), 0);

  await app.update(() => {
    app.current.undoScribble();
  });
  assert.equal(count, 1);
  assert.equal(guard.getIoCalls(), 0);

  await app.update(() => {
    app.current.clearScribbles();
  });
  assert.equal(count, 0);
  assert.equal(guard.getIoCalls(), 0);

  // Switch items in incognito and draw secret stroke
  await app.render({ inkOwnerUid: undefined, persistInk: false, itemKey: 'ch2_def-2_1' });
  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 30, 30, 120, 120);
  });
  assert.equal(count, 1);
  assert.equal(guard.getIoCalls(), 0);

  // Exit incognito back to guest: secret incognito stroke is discarded and never persisted
  incognito = false;
  await app.render({ inkOwnerUid: undefined, persistInk: true, itemKey: 'ch2_def-2_1' });
  assert.equal(count, 0);
  assert.equal(readStoredMap(backing, LOCAL_INK_STORAGE_KEY)['ch2_def-2_1'], undefined);

  await app.render({ inkOwnerUid: undefined, persistInk: true, itemKey: 'ch1_thm-1_10' });
  assert.equal(count, 1);
  assert.equal(readStoredMap(backing, getInkStorageKey('alice'))['ch1_thm-1_10'].strokes.length, 1);
});

test('LRU eviction, clearScribbles, and undoScribble for one user never affect guest or other UIDs', async (t) => {
  const storage = memoryStorage();
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'green', points: [{ x: 10, y: 10 }, { x: 40, y: 40 }] }],
    1200,
    800,
    { nowMs: 10, storage }
  );
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'blue', points: [{ x: 20, y: 20 }, { x: 60, y: 60 }] }],
    1200,
    800,
    { nowMs: 20, storage: createScopedInkStorage('bob', storage) }
  );

  const canvasSpy = createCanvasSpy(1200, 800);
  const canvasRef = { current: canvasSpy.element };
  let count = 0;

  const app = hookHarness(
    t,
    ({ inkOwnerUid, itemKey }: { inkOwnerUid?: string; itemKey: string }) =>
      useScribbleInk({
        scribbleCanvasRef: canvasRef,
        activeItemId: itemKey,
        activeItemKey: itemKey,
        inkOwnerUid,
        persistInk: true,
        visibleGeometry: true,
        pan: { x: 0, y: 0 },
        theme: 'light',
        tool: 'pen',
        inkColor: 'gold',
        penWidthPx: 3,
        onScribbleCountChange: (c) => {
          count = c;
        },
        moveMiddlePan: () => false,
        endMiddlePan: () => false,
        startMiddlePan: () => false,
      }),
    storage
  );

  // Alice fills 45 proofs (exceeding MAX_INK_PROOFS = 40)
  for (let i = 0; i < MAX_INK_PROOFS + 5; i++) {
    await app.render({ inkOwnerUid: 'alice', itemKey: `ch1_item_${i}` });
    await app.update(() => {
      drawStroke(app.current, canvasSpy.element, 10, 10, 50, 50);
    });
  }

  const aliceMap = readStoredMap(storage, getInkStorageKey('alice'));
  assert.equal(Object.keys(aliceMap).length, MAX_INK_PROOFS);
  assert.equal(aliceMap.ch1_item_0, undefined);
  assert.ok(aliceMap[`ch1_item_${MAX_INK_PROOFS + 4}`]);

  // Guest and Bob entries remain completely intact
  assert.equal(readStoredMap(storage, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10'].strokes.length, 1);
  assert.equal(readStoredMap(storage, getInkStorageKey('bob'))['ch1_thm-1_10'].strokes.length, 1);

  // Alice clears ch1_thm-1_10 and undoes on latest item: neither affects Bob or Guest
  await app.render({ inkOwnerUid: 'alice', itemKey: 'ch1_thm-1_10' });
  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 15, 15, 75, 75);
  });
  assert.equal(count, 1);
  await app.update(() => {
    app.current.clearScribbles();
  });
  assert.equal(count, 0);
  assert.equal(readStoredMap(storage, getInkStorageKey('alice'))['ch1_thm-1_10'], undefined);
  assert.equal(readStoredMap(storage, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10'].strokes.length, 1);
  assert.equal(readStoredMap(storage, getInkStorageKey('bob'))['ch1_thm-1_10'].strokes.length, 1);

  await app.render({ inkOwnerUid: 'alice', itemKey: `ch1_item_${MAX_INK_PROOFS + 4}` });
  assert.equal(count, 1);
  await app.update(() => {
    app.current.undoScribble();
  });
  assert.equal(count, 0);
  assert.equal(readStoredMap(storage, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10'].strokes.length, 1);
  assert.equal(readStoredMap(storage, getInkStorageKey('bob'))['ch1_thm-1_10'].strokes.length, 1);
});

test('WhiteboardCanvas forwards inkOwnerUid and persistInk through component rerenders and ref handle', async (t) => {
  const backing = memoryStorage();
  let incognito = false;
  const guard = createStrictIncognitoGuard(backing, () => incognito);
  const harness = mountWhiteboardCanvasHarness(t, guard.storage as unknown as Storage);
  const canvasHandleRef = createRef<WhiteboardCanvasHandle>();
  const counts: number[] = [];

  const renderBoard = (inkOwnerUid: string | undefined, persistInk: boolean) =>
    harness.render(
      createElement(WhiteboardCanvas, {
        ref: canvasHandleRef,
        proof: null,
        activeItemId: '1/thm-1.10',
        activeItemKey: 'ch1_thm-1_10',
        inkOwnerUid,
        persistInk,
        visibleGeometry: false,
        stepIdx: 0,
        isPlaying: false,
        speed: 1,
        param: 0,
        extra: {},
        theme: 'light',
        tool: 'pen',
        inkColor: 'gold',
        hoverTag: null,
        replayNonce: 0,
        onStepAutoAdvance: () => {},
        onPlaybackDone: () => {},
        onPlayProgress: () => {},
        onSetParam: () => {},
        onSetExtra: () => {},
        onScribbleCountChange: (c: number) => counts.push(c),
        onNavigateProof: () => {},
      })
    );

  await renderBoard('alice', true);
  assert.equal(counts[counts.length - 1], 0);
  const scribbleCanvas = harness.canvasDomElements[1] as unknown as HTMLCanvasElement &
    Record<string, unknown>;
  assert.ok(scribbleCanvas);

  const getScribbleProps = () => {
    const propsKey = Object.keys(scribbleCanvas).find((k) => k.startsWith('__reactProps$'));
    assert.ok(propsKey, 'Expected React __reactProps$ on scribbleCanvas');
    return scribbleCanvas[propsKey] as {
      onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => void;
      onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => void;
      onPointerUp: (e: React.PointerEvent<HTMLCanvasElement>) => void;
      onPointerCancel: (e: React.PointerEvent<HTMLCanvasElement>) => void;
    };
  };

  // Draw a stroke as Alice through WhiteboardCanvas pointer props
  await harness.update(() => {
    const handlers = getScribbleProps();
    handlers.onPointerDown(pointerEvent(scribbleCanvas, 10, 10, 1));
    handlers.onPointerMove(pointerEvent(scribbleCanvas, 90, 90, 1));
    handlers.onPointerUp(pointerEvent(scribbleCanvas, 90, 90, 1));
  });
  assert.equal(counts[counts.length - 1], 1);
  assert.equal(readStoredMap(backing, getInkStorageKey('alice'))['ch1_thm-1_10'].strokes.length, 1);

  // Start another stroke as Alice mid-drag, switch to Bob before pointercancel, verify Bob gets 0 strokes
  await harness.update(() => {
    const handlers = getScribbleProps();
    handlers.onPointerDown(pointerEvent(scribbleCanvas, 20, 20, 2));
    handlers.onPointerMove(pointerEvent(scribbleCanvas, 60, 60, 2));
  });
  await renderBoard('bob', true);
  assert.equal(counts[counts.length - 1], 0);
  await harness.update(() => {
    getScribbleProps().onPointerCancel(pointerEvent(scribbleCanvas, 70, 70, 2));
  });
  assert.equal(counts[counts.length - 1], 0);
  assert.equal(backing.getItem(getInkStorageKey('bob')), null);

  // Seed Guest legacy ink, draw as Bob via pointer props, and verify clearScribbles isolation
  saveProofInk(
    'ch1_thm-1_10',
    [{ tool: 'pen', color: 'green', points: [{ x: 20, y: 20 }, { x: 90, y: 90 }] }],
    1200,
    800,
    { nowMs: 200, storage: backing }
  );
  await harness.update(() => {
    const handlers = getScribbleProps();
    handlers.onPointerDown(pointerEvent(scribbleCanvas, 10, 10, 3));
    handlers.onPointerMove(pointerEvent(scribbleCanvas, 80, 80, 3));
    handlers.onPointerUp(pointerEvent(scribbleCanvas, 80, 80, 3));
  });
  assert.equal(counts[counts.length - 1], 1);
  assert.equal(readStoredMap(backing, getInkStorageKey('bob'))['ch1_thm-1_10'].strokes.length, 1);

  // Clearing as Bob via WhiteboardCanvasHandle clears Bob only, never Guest or Alice
  await harness.update(() => {
    canvasHandleRef.current?.clearScribbles();
  });
  assert.equal(counts[counts.length - 1], 0);
  assert.equal(readStoredMap(backing, getInkStorageKey('bob'))['ch1_thm-1_10'], undefined);
  assert.equal(readStoredMap(backing, getInkStorageKey('alice'))['ch1_thm-1_10'].strokes.length, 1);
  assert.equal(readStoredMap(backing, LOCAL_INK_STORAGE_KEY)['ch1_thm-1_10'].strokes.length, 1);

  // Switching to guest hydrates legacy guest stroke
  await renderBoard(undefined, true);
  assert.equal(counts[counts.length - 1], 1);

  // Switching to incognito clears count to 0 and even rejects window.localStorage property access
  incognito = true;
  guard.resetIoCalls();
  await renderBoard(undefined, false);
  assert.equal(counts[counts.length - 1], 0);
  assert.equal(guard.getIoCalls(), 0);
});

test('incognito does not even access window.localStorage getter', async (t) => {
  const canvasSpy = createCanvasSpy(1200, 800);
  const canvasRef = { current: canvasSpy.element };
  let count = -1;

  const app = hookHarness(
    t,
    ({ persistInk }: { persistInk: boolean }) =>
      useScribbleInk({
        scribbleCanvasRef: canvasRef,
        activeItemId: '1/thm-1.10',
        activeItemKey: 'ch1_thm-1_10',
        inkOwnerUid: 'alice',
        persistInk,
        visibleGeometry: true,
        pan: { x: 0, y: 0 },
        theme: 'light',
        tool: 'pen',
        inkColor: 'gold',
        penWidthPx: 3,
        onScribbleCountChange: (c) => {
          count = c;
        },
        moveMiddlePan: () => false,
        endMiddlePan: () => false,
        startMiddlePan: () => false,
      })
  );

  Object.defineProperty(app.win, 'localStorage', {
    configurable: true,
    get() {
      throw new Error('window.localStorage getter must not be accessed during incognito');
    },
  });

  await app.render({ persistInk: false });
  assert.equal(count, 0);
  await app.update(() => {
    drawStroke(app.current, canvasSpy.element, 10, 10, 60, 60);
    app.current.undoScribble();
    app.current.clearScribbles();
  });
  assert.equal(count, 0);
});
