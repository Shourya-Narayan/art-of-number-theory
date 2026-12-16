import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import {
  act,
  createElement,
  Suspense,
  type ComponentType,
  type ReactNode,
} from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ChunkBoundary,
  ChunkFallbackNotice,
  createRetryableLazy,
} from '../src/components/ChunkBoundary';
import { ErrorBoundary } from '../src/components/ErrorBoundary';
import { LiveModeToggle } from '../src/components/LiveModeToggle';
import { StoryDock } from '../src/components/StoryDock';
import { WorkspaceOverlays } from '../src/components/WorkspaceOverlays';
import { DEFAULT_INITIAL_ITEM, ITEMS_BY_CHAPTER } from '../src/data/catalogIndex';
import { loadProof } from '../src/data/loadProof';
import type { FloatingIslandController } from '../src/hooks/useFloatingIsland';
import type { LoadedProof } from '../src/hooks/useProofNavigation';
import { DEFAULT_PERSONALIZATION } from '../src/engine/personalization';
import {
  isFallbackUnavailableError,
  loadInitialProofWithRecovery,
  markFallbackUnavailableError,
  resolveStartupTarget,
} from '../src/lib/initialProofRecovery';

const noOp = () => {};

const baseIslandController: FloatingIslandController = {
  movableToolbar: false,
  globalOpacity: 1,
  islands: {},
  previewIslandId: null,
  onAutoActivateMovable: noOp,
  onCommitPosition: noOp,
  onOpenContextMenu: noOp,
  onSnapSideChange: noOp,
};

interface MockElement {
  nodeType: number;
  tagName: string;
  nodeName: string;
  ownerDocument: unknown;
  namespaceURI: string;
  attributes: Map<string, string>;
  listeners: Map<string, Set<(event: unknown) => void>>;
  style: Record<string, string>;
  children: MockNode[];
  parentNode: MockElement | null;
  textContent: string;
  className: string;
  id: string;
  disabled?: boolean;
  type?: string;
  appendChild: <T extends MockNode>(child: T) => T;
  insertBefore: <T extends MockNode>(child: T, refNode: MockNode | null) => T;
  removeChild: <T extends MockNode>(child: T) => T;
  setAttribute: (name: string, value: string) => void;
  getAttribute: (name: string) => string | null;
  removeAttribute: (name: string) => void;
  addEventListener: (type: string, fn: (event: unknown) => void) => void;
  removeEventListener: (type: string, fn: (event: unknown) => void) => void;
  dispatchEvent: (event: Record<string, unknown>) => boolean;
}

type MockNode = MockElement | { nodeType: 3 | 8; textContent: string; parentNode: MockElement | null };

function collectText(node: MockNode): string {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType === 8) return '';
  return (node as MockElement).children.map(collectText).join('');
}

function findElements(node: MockNode, pred: (el: MockElement) => boolean, out: MockElement[] = []): MockElement[] {
  if (node.nodeType !== 1) return out;
  const el = node as MockElement;
  if (pred(el)) out.push(el);
  for (const child of el.children) findElements(child, pred, out);
  return out;
}

function createDomHarness(
  t: TestContext,
  opts: { initialHash?: string; isOnline?: boolean; onReload?: () => void } = {}
) {
  let currentHash = opts.initialHash ?? '';
  let reloadCalls = 0;
  const replaceStateHistory: string[] = [];

  const doc = Object.assign(new EventTarget(), {
    nodeType: 9,
    activeElement: null as MockElement | null,
    body: null as MockElement | null,
    visibilityState: 'visible',
  });

  const makeElement = (tagName: string): MockElement => {
    const upper = tagName.toUpperCase();
    const el: MockElement = {
      nodeType: 1,
      tagName: upper,
      nodeName: upper,
      ownerDocument: doc,
      namespaceURI: 'http://www.w3.org/1999/xhtml',
      attributes: new Map(),
      listeners: new Map(),
      style: {},
      children: [],
      parentNode: null,
      className: '',
      id: '',
      get textContent() {
        return el.children.map(collectText).join('');
      },
      set textContent(value: string) {
        const text = value == null ? '' : String(value);
        el.children = text
          ? [{ nodeType: 3, textContent: text, parentNode: el }]
          : [];
      },
      appendChild(child) {
        if (child.parentNode) child.parentNode.removeChild(child);
        child.parentNode = el;
        el.children.push(child);
        return child;
      },
      insertBefore(child, refNode) {
        if (child.parentNode) child.parentNode.removeChild(child);
        child.parentNode = el;
        if (!refNode) {
          el.children.push(child);
          return child;
        }
        const idx = el.children.indexOf(refNode);
        if (idx >= 0) el.children.splice(idx, 0, child);
        else el.children.push(child);
        return child;
      },
      removeChild(child) {
        const idx = el.children.indexOf(child);
        if (idx >= 0) el.children.splice(idx, 1);
        child.parentNode = null;
        return child;
      },
      setAttribute(name, value) {
        el.attributes.set(name, String(value));
        if (name === 'id') el.id = String(value);
        if (name === 'class') el.className = String(value);
      },
      getAttribute(name) {
        if (name === 'id' && el.id) return el.id;
        return el.attributes.get(name) ?? null;
      },
      removeAttribute(name) {
        el.attributes.delete(name);
        if (name === 'id') el.id = '';
        if (name === 'class') el.className = '';
      },
      addEventListener(type, fn) {
        let set = el.listeners.get(type);
        if (!set) {
          set = new Set();
          el.listeners.set(type, set);
        }
        set.add(fn);
      },
      removeEventListener(type, fn) {
        el.listeners.get(type)?.delete(fn);
      },
      dispatchEvent(event) {
        let stopped = false;
        const evt: Record<string, unknown> = {
          bubbles: true,
          cancelable: true,
          defaultPrevented: false,
          ...event,
          target: event.target ?? el,
          preventDefault() {
            evt.defaultPrevented = true;
          },
          stopPropagation() {
            stopped = true;
          },
        };
        let curr: MockElement | null = el;
        while (curr && !stopped) {
          evt.currentTarget = curr;
          const listeners = curr.listeners.get(String(evt.type));
          if (listeners) {
            for (const fn of [...listeners]) fn(evt);
          }
          curr = curr.parentNode;
        }
        return !evt.defaultPrevented;
      },
    };
    return el;
  };

  Object.assign(doc, {
    createElement: (tag: string) => makeElement(tag),
    createElementNS: (_ns: string, tag: string) => makeElement(tag),
    createTextNode: (text: string): MockNode => ({
      nodeType: 3,
      textContent: String(text),
      parentNode: null,
    }),
    createComment: (text: string): MockNode => ({
      nodeType: 8,
      textContent: String(text),
      parentNode: null,
    }),
  });

  const location = {
    origin: 'https://example.test',
    get hash() {
      return currentHash;
    },
    set hash(value: string) {
      currentHash = value.startsWith('#') || value === '' ? value : `#${value}`;
    },
    reload() {
      reloadCalls += 1;
      opts.onReload?.();
    },
  };

  const history = {
    replaceState(_state: unknown, _title: string, url?: string | URL | null) {
      if (typeof url === 'string') {
        const hashIdx = url.indexOf('#');
        const nextHash = hashIdx >= 0 ? url.slice(hashIdx) : '';
        currentHash = nextHash;
        replaceStateHistory.push(nextHash);
      }
    },
  };

  const win = Object.assign(new EventTarget(), {
    document: doc,
    location,
    history,
    innerWidth: 1280,
    innerHeight: 800,
    HTMLElement: class {},
    HTMLIFrameElement: class {},
    Element: class {},
  });
  Object.assign(doc, { defaultView: win });

  const container = makeElement('div');
  const nav = { onLine: opts.isOnline ?? true };
  const previous = new Map<string, PropertyDescriptor | undefined>();
  const globals = {
    window: win,
    document: doc,
    navigator: nav,
    Element: win.Element,
    IS_REACT_ACT_ENVIRONMENT: true,
  };
  for (const [key, value] of Object.entries(globals)) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }

  const root = createRoot(container as unknown as HTMLElement);
  t.after(async () => {
    try {
      await act(async () => {
        root.unmount();
      });
    } finally {
      for (const [key, desc] of previous) {
        if (desc) Object.defineProperty(globalThis, key, desc);
        else Reflect.deleteProperty(globalThis, key);
      }
    }
  });

  return {
    container,
    win,
    nav,
    get hash() {
      return currentHash;
    },
    set hash(next: string) {
      currentHash = next;
    },
    get reloadCalls() {
      return reloadCalls;
    },
    replaceStateHistory,
    async render(node: ReactNode) {
      await act(async () => {
        root.render(node);
      });
    },
    async update(fn: () => void | Promise<void>) {
      await act(fn);
    },
    text() {
      return collectText(container);
    },
    findButton(label: string): MockElement | undefined {
      return findElements(
        container,
        (el) => el.tagName === 'BUTTON' && collectText(el).trim() === label
      )[0];
    },
    findById(id: string): MockElement | undefined {
      return findElements(container, (el) => el.id === id)[0];
    },
    click(el: MockElement) {
      el.dispatchEvent({ type: 'click', bubbles: true, cancelable: true });
    },
  };
}

test('cold offline unavailable chapter deep link recovers to DEFAULT_INITIAL_ITEM with honest notice', async () => {
  const ch1Loaded = await loadProof(DEFAULT_INITIAL_ITEM, {});
  let fallbackCalls = 0;
  let shellRecoverCalls = 0;

  const result = await loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      throw new TypeError('Failed to fetch dynamically imported module: https://example.test/assets/ch07.js');
    },
    loadFallback: async () => {
      fallbackCalls += 1;
      return ch1Loaded;
    },
    recoverStaleShell: async () => {
      shellRecoverCalls += 1;
      return false;
    },
    isOffline: () => true,
  });

  assert.equal(fallbackCalls, 1);
  assert.equal(shellRecoverCalls, 0);
  assert.equal(result.status, 'recovered');
  if (result.status !== 'recovered') assert.fail('Expected recovered result');
  assert.equal(result.loaded.item.chapter, DEFAULT_INITIAL_ITEM.chapter);
  assert.equal(result.loaded.item.id, DEFAULT_INITIAL_ITEM.id);
  assert.equal(result.requestedItem.chapter, 7);
  assert.equal(result.requestedItem.id, 'thm-7.4');
  assert.match(result.notice, /Ch\. 7 \(Thm 7\.4\)/);
  assert.match(result.notice, /unavailable offline/i);
  assert.match(result.notice, /Ch\. 1 \(Thm 1\.10\)/);
  assert.match(result.notice, /Atlas/i);
});

test('online chunk load failure recovers cleanly without falsely claiming offline and preserves valid hash on success', async () => {
  const ch4Entry = ITEMS_BY_CHAPTER[4].find((item) => item.mode === 'live') ?? ITEMS_BY_CHAPTER[4][0];
  assert.ok(ch4Entry);
  const ch4Loaded = await loadProof(ch4Entry, { step: 2, view: 'split' });
  const ch1Loaded = await loadProof(DEFAULT_INITIAL_ITEM, {});

  // 1. Valid hash on success keeps exact proof, position, and zero fallback calls
  let fallbackCalls = 0;
  const okResult = await loadInitialProofWithRecovery(`#ch4/${ch4Entry.id}@2?view=split`, {
    loadPrimary: async () => ch4Loaded,
    loadFallback: async () => {
      fallbackCalls += 1;
      return ch1Loaded;
    },
    isOffline: () => true,
  });
  assert.equal(fallbackCalls, 0);
  assert.equal(okResult.status, 'ok');
  if (okResult.status !== 'ok') assert.fail('Expected ok result');
  assert.equal(okResult.notice, null);
  assert.equal(okResult.loaded.item.chapter, 4);
  assert.equal(okResult.loaded.item.id, ch4Entry.id);
  assert.equal(okResult.loaded.stepIdx, 2);
  assert.equal(okResult.loaded.view, 'split');

  // 2. Online chunk error recovers with online-honest phrasing
  const onlineRecovered = await loadInitialProofWithRecovery(`#ch4/${ch4Entry.id}`, {
    loadPrimary: async () => {
      throw new Error('Importing a module script failed.');
    },
    loadFallback: async () => ch1Loaded,
    isOffline: () => false,
  });
  assert.equal(onlineRecovered.status, 'recovered');
  if (onlineRecovered.status !== 'recovered') assert.fail('Expected recovered result');
  assert.match(
    onlineRecovered.notice,
    new RegExp(`Could not load Ch\\. 4 \\(${ch4Entry.badge.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`)
  );
  assert.doesNotMatch(onlineRecovered.notice, /offline/i);
});

test('unrelated errors stay visible and never trigger fallback or stale-shell reload', async () => {
  const ch1Loaded = await loadProof(DEFAULT_INITIAL_ITEM, {});
  let fallbackCalls = 0;
  let shellRecoverCalls = 0;

  const boom = new Error('Corrupt curriculum state in chapter 7');
  const result = await loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      throw boom;
    },
    loadFallback: async () => {
      fallbackCalls += 1;
      return ch1Loaded;
    },
    recoverStaleShell: async () => {
      shellRecoverCalls += 1;
      return true;
    },
    isOffline: () => true,
  });

  assert.equal(fallbackCalls, 0);
  assert.equal(shellRecoverCalls, 0);
  assert.equal(result.status, 'error');
  if (result.status !== 'error') assert.fail('Expected error result');
  assert.equal(result.isChunkError, false);
  assert.equal(result.fallbackAttempted, false);
  assert.equal(result.error, boom);
  assert.equal(isFallbackUnavailableError(result.error), false);
});

test('fallback unavailable handles both default-target and dual-failure cases without looping', async () => {
  let shellRecoverCalls = 0;
  let fallbackCalls = 0;

  // 1. Non-default deep link fails AND fallback fails once (no second retry loop)
  const dualFail = await loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      throw new TypeError('Failed to fetch dynamically imported module: ch07.js');
    },
    loadFallback: async () => {
      fallbackCalls += 1;
      throw new TypeError('Failed to fetch dynamically imported module: ch01.js');
    },
    recoverStaleShell: async () => {
      shellRecoverCalls += 1;
      return false;
    },
    isOffline: () => true,
  });

  assert.equal(fallbackCalls, 1);
  assert.equal(shellRecoverCalls, 1);
  assert.equal(dualFail.status, 'error');
  if (dualFail.status !== 'error') assert.fail('Expected error result');
  assert.equal(dualFail.isChunkError, true);
  assert.equal(dualFail.fallbackAttempted, true);
  assert.equal(isFallbackUnavailableError(dualFail.error), true);

  // 2. Default target (# or #ch1/thm-1.10 or legacy alias) skips fallback altogether (zero loop)
  for (const hash of ['', '#ch1/thm-1.10', '#ch1/euclid-tiling']) {
    const target = resolveStartupTarget(hash);
    assert.equal(target.isDefault, true);
    let defaultFallbackCalls = 0;
    let defaultRecoverCalls = 0;
    const defaultFail = await loadInitialProofWithRecovery(hash, {
      loadPrimary: async () => {
        throw new Error('ChunkLoadError: Loading chunk ch01 failed.');
      },
      loadFallback: async () => {
        defaultFallbackCalls += 1;
        return await loadProof(DEFAULT_INITIAL_ITEM, {});
      },
      recoverStaleShell: async () => {
        defaultRecoverCalls += 1;
        return false;
      },
      isOffline: () => true,
    });
    assert.equal(defaultFallbackCalls, 0);
    assert.equal(defaultRecoverCalls, 1);
    assert.equal(defaultFail.status, 'error');
    if (defaultFail.status !== 'error') assert.fail('Expected error result');
    assert.equal(defaultFail.fallbackAttempted, false);
    assert.equal(isFallbackUnavailableError(defaultFail.error), true);
  }

  // 3. Fallback failing with unrelated error surfaces the unrelated error cleanly
  const unrelatedFallback = await loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      throw new Error('ChunkLoadError: ch07 missing');
    },
    loadFallback: async () => {
      throw new Error('Unexpected invariant violation');
    },
    recoverStaleShell: async () => {
      assert.fail('recoverStaleShell must not run for non-chunk fallback error');
    },
  });
  assert.equal(unrelatedFallback.status, 'error');
  if (unrelatedFallback.status !== 'error') assert.fail('Expected error result');
  assert.equal(unrelatedFallback.isChunkError, false);
  assert.equal(isFallbackUnavailableError(unrelatedFallback.error), false);
});

test('stale requests are ignored across both primary and async fallback completions', async () => {
  const ch1Loaded = await loadProof(DEFAULT_INITIAL_ITEM, {});

  // 1. Request becomes stale before primary settles
  let stale = false;
  let fallbackCalled = false;
  const stalePrimary = await loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      stale = true;
      throw new Error('ChunkLoadError: stale ch07');
    },
    loadFallback: async () => {
      fallbackCalled = true;
      return ch1Loaded;
    },
    recoverStaleShell: async () => {
      assert.fail('stale request must not trigger shell recovery');
    },
    isStale: () => stale,
  });
  assert.equal(fallbackCalled, false);
  assert.equal(stalePrimary.status, 'stale');

  // 2. Request becomes stale while fallback is in flight (both resolve and reject paths)
  let resolveFallback!: (value: LoadedProof) => void;
  let staleDuringFallback = false;
  const pendingFallback = loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      throw new Error('ChunkLoadError: ch07 missing');
    },
    loadFallback: () =>
      new Promise<LoadedProof>((resolve) => {
        resolveFallback = resolve;
      }),
    isStale: () => staleDuringFallback,
  });
  // Wait a tick for loadPrimary rejection to enter loadFallback
  await new Promise((r) => setTimeout(r, 0));
  staleDuringFallback = true;
  resolveFallback(ch1Loaded);
  assert.equal((await pendingFallback).status, 'stale');

  let rejectFallback!: (err: Error) => void;
  let staleDuringFallbackErr = false;
  const pendingFallbackErr = loadInitialProofWithRecovery('#ch7/thm-7.4', {
    loadPrimary: async () => {
      throw new Error('ChunkLoadError: ch07 missing');
    },
    loadFallback: () =>
      new Promise<LoadedProof>((_resolve, reject) => {
        rejectFallback = reject;
      }),
    recoverStaleShell: async () => {
      assert.fail('stale fallback failure must not trigger shell recovery');
    },
    isStale: () => staleDuringFallbackErr,
  });
  await new Promise((r) => setTimeout(r, 0));
  staleDuringFallbackErr = true;
  rejectFallback(new Error('ChunkLoadError: ch01 missing'));
  assert.equal((await pendingFallbackErr).status, 'stale');
});

test('ErrorBoundary distinguishes offline chunk errors, unrelated errors, and fallback-unavailable states without reload loops', async (t) => {
  const dom = createDomHarness(t, { initialHash: '#ch12/exam-playbook', isOnline: false });
  const prevError = console.error;
  console.error = () => {};
  t.after(() => {
    console.error = prevError;
  });

  let throwWhat: Error | null = null;
  function Probe() {
    if (throwWhat) throw throwWhat;
    return createElement('main', { id: 'readerOk' }, `Active:${dom.hash}`);
  }

  // 1. Offline chunk error inside reader (fallback NOT marked unavailable) allows escaping to Ch. 1
  throwWhat = new TypeError('Failed to fetch dynamically imported module: ch12.js');
  await dom.render(createElement(ErrorBoundary, { children: createElement(Probe) }));
  assert.match(dom.text(), /Proof unavailable offline/);
  assert.equal(dom.reloadCalls, 0);
  const openCh1Btn = dom.findButton('Open Chapter 1');
  assert.ok(openCh1Btn);

  // Clicking Open Chapter 1 updates hash to #ch1/thm-1.10 and recovers cleanly without reloading
  throwWhat = null;
  await dom.update(() => {
    dom.click(openCh1Btn);
  });
  assert.equal(dom.hash, '#ch1/thm-1.10');
  assert.match(dom.text(), /Active:#ch1\/thm-1\.10/);
  assert.equal(dom.reloadCalls, 0);

  // 2. Startup fallback-unavailable error hides Open Chapter 1 and shows Try Again / Reload Whiteboard
  dom.hash = '#ch7/thm-7.4';
  const fallbackFailedErr = markFallbackUnavailableError(
    new TypeError('Failed to fetch dynamically imported module: ch01.js')
  );
  throwWhat = fallbackFailedErr;
  await dom.render(createElement(ErrorBoundary, { key: 'b2', children: createElement(Probe) }));
  assert.match(dom.text(), /Proof unavailable offline/);
  assert.equal(dom.findButton('Open Chapter 1'), undefined);
  assert.ok(dom.findButton('Try Again'));
  assert.ok(dom.findButton('Reload Whiteboard'));
  assert.equal(dom.reloadCalls, 0);

  // 3. Unrelated error keeps exact message visible
  throwWhat = new Error('Unexpected data format in theorem step');
  await dom.render(createElement(ErrorBoundary, { key: 'b3', children: createElement(Probe) }));
  assert.match(dom.text(), /Something went wrong/);
  assert.match(dom.text(), /Unexpected data format in theorem step/);
  assert.equal(dom.findButton('Open Chapter 1'), undefined);
  assert.ok(dom.findButton('Reload Whiteboard'));
});

test('ChunkBoundary and createRetryableLazy isolate failed lazy accessories without crashing the main reader and recover on retry or reopen', async (t) => {
  const dom = createDomHarness(t, { isOnline: false });
  const prevError = console.error;
  console.error = () => {};
  t.after(() => {
    console.error = prevError;
  });

  let attempts = 0;
  let shouldFail = true;
  const LazyOverlay = createRetryableLazy(async () => {
    attempts += 1;
    if (shouldFail) {
      throw new TypeError('Failed to fetch dynamically imported module: NotesDrawer.js');
    }
    const LoadedPanel: ComponentType<{ onClose: () => void }> = ({ onClose }) =>
      createElement(
        'section',
        { id: 'loadedOverlay' },
        'Loaded Panel',
        createElement('button', { type: 'button', onClick: onClose }, 'Close')
      );
    return { default: LoadedPanel };
  });

  function ReaderShell({ open, onClose }: { open: boolean; onClose: () => void }) {
    return createElement(ErrorBoundary, {
      children: [
        createElement('main', { key: 'main', id: 'mainReader' }, 'Main Chapter 1 Reader'),
        open
          ? createElement(ChunkBoundary, {
              key: 'overlay',
              onReset: LazyOverlay.reset,
              fallback: ({ error, isChunkError, isOffline, retry }) =>
                createElement(ChunkFallbackNotice, {
                  feature: 'Notes',
                  error,
                  isChunkError,
                  isOffline,
                  onRetry: retry,
                  onClose,
                }),
              children: createElement(
                Suspense,
                { fallback: createElement('p', null, 'Loading...') },
                createElement(LazyOverlay, { onClose })
              ),
            })
          : null,
      ],
    });
  }

  // Missing lazy chunk fails locally; main reader stays intact inside ErrorBoundary
  await dom.render(createElement(ReaderShell, { open: true, onClose: noOp }));
  await dom.update(async () => {
    await Promise.resolve();
  });
  assert.match(dom.text(), /Main Chapter 1 Reader/);
  assert.match(dom.text(), /Notes unavailable offline/);
  assert.doesNotMatch(dom.text(), /Something went wrong/);
  assert.equal(attempts, 1);

  // Retry while network returns recovers the lazy component cleanly
  shouldFail = false;
  const retryBtn = dom.findButton('Try again');
  assert.ok(retryBtn);
  await dom.update(async () => {
    dom.click(retryBtn);
    await Promise.resolve();
  });
  assert.match(dom.text(), /Main Chapter 1 Reader/);
  assert.match(dom.text(), /Loaded Panel/);
  assert.equal(attempts, 2);

  // Closing an errored boundary resets the lazy wrapper so reopening retries cleanly
  shouldFail = true;
  LazyOverlay.reset();
  await dom.render(createElement(ReaderShell, { open: true, onClose: noOp }));
  await dom.update(async () => {
    await Promise.resolve();
  });
  assert.match(dom.text(), /Notes unavailable offline/);
  await dom.render(createElement(ReaderShell, { open: false, onClose: noOp }));
  shouldFail = false;
  await dom.render(createElement(ReaderShell, { open: true, onClose: noOp }));
  await dom.update(async () => {
    await Promise.resolve();
  });
  assert.match(dom.text(), /Loaded Panel/);

  // Inline accessory ChunkBoundary (as in StoryDock chips) keeps plain-text fallback without crashing
  const FailingMathChip = createRetryableLazy(async () => {
    throw new TypeError('Failed to fetch dynamically imported module: LazyMath.js');
  });
  await dom.render(
    createElement(ErrorBoundary, {
      children: createElement(
        'div',
        { id: 'formulaStrip' },
        createElement(ChunkBoundary, {
          fallback: createElement('span', null, 'a = bq + r'),
          children: createElement(
            Suspense,
            { fallback: createElement('span', null, 'a = bq + r') },
            createElement(FailingMathChip, {})
          ),
        })
      ),
    })
  );
  await dom.update(async () => {
    await Promise.resolve();
  });
  assert.match(dom.text(), /a = bq \+ r/);
  assert.doesNotMatch(dom.text(), /Something went wrong/);
});

test('LiveModeToggle, StoryDock, and WorkspaceOverlays preserve layout with local ChunkBoundary wrappers', async () => {
  const ch1Loaded = await loadProof(DEFAULT_INITIAL_ITEM, {});

  const toggleHtml = renderToStaticMarkup(
    createElement(LiveModeToggle, {
      activeItem: ch1Loaded.item,
      liveViewMode: 'visual',
      depsPopoverOpen: false,
      islandController: baseIslandController,
      onSelectViewMode: noOp,
      onToggleDepsPopover: noOp,
      onCloseDepsPopover: noOp,
      onNavigateTarget: noOp,
    })
  );
  assert.match(toggleHtml, /id="liveModeToggle"/);
  assert.match(toggleHtml, /id="visualDepsToggleBtn"/);

  const dockHtml = renderToStaticMarkup(
    createElement(StoryDock, {
      badge: ch1Loaded.item.badge,
      title: ch1Loaded.item.title,
      steps: [
        ...ch1Loaded.item.steps.map((s) => ({
          label: s.label,
          chips: s.chips ?? [],
        })),
        {
          label: 'Fallback step',
          chips: [],
          fallbackLatex: 'a = bq + r',
        },
      ],
      stepIdx: ch1Loaded.item.steps.length,
      isPlaying: false,
      progressBarRef: { current: null },
      speed: 0.5,
      hoverTag: null,
      solutionRevealed: true,
      revealAllSteps: true,
      islandController: baseIslandController,
      onSelectStep: noOp,
      onPrevStep: noOp,
      onNextStep: noOp,
      onTogglePlay: noOp,
      onReplay: noOp,
      onCycleSpeed: noOp,
      onChangeSpeed: noOp,
      onHoverTag: noOp,
    })
  );
  assert.match(dockHtml, /id="storyDock"/);
  assert.match(dockHtml, /id="stepPills"/);
  assert.match(dockHtml, /id="formulaStrip"/);
  assert.match(dockHtml, /a = bq \+ r/);

  const overlaysHtml = renderToStaticMarkup(
    createElement(WorkspaceOverlays, {
      activeItem: ch1Loaded.item,
      activeChapterTab: 1,
      notesOpen: false,
      drawerOpen: false,
      settingsOpen: false,
      settingsTab: 'appearance',
      searchQuery: '',
      filterTag: 'All',
      focusSearchOnMount: false,
      searchInputRef: { current: null },
      progressMap: {},
      progressState: 'ready',
      islandSnapSide: null,
      islandContextMenu: null,
      personalization: DEFAULT_PERSONALIZATION,
      theme: 'light',
      toastMsg: 'Test toast',
      onRetryProgress: noOp,
      onProgressUpdated: noOp,
      onSelectChapterTab: noOp,
      onChangeSearch: noOp,
      onChangeFilter: noOp,
      onResetFilters: noOp,
      onCloseNotes: noOp,
      onCloseDrawer: noOp,
      onCloseSettings: noOp,
      onCloseContextMenu: noOp,
      onSelectNoteItem: noOp,
      onSelectAtlasItem: noOp,
      onUpdateSettings: noOp,
      onUpdateIsland: noOp,
      onResetSingleIsland: noOp,
      onResetIslandStyle: noOp,
      onResetAllIslandLayouts: noOp,
      onPreviewIslandChange: noOp,
      onResetSettings: noOp,
      onSelectSurfaceTheme: noOp,
      onOpenAppearanceSettings: noOp,
    })
  );
  assert.match(overlaysHtml, /Test toast/);
});
