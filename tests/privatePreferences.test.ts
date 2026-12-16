import assert from 'node:assert/strict';
import test from 'node:test';
import { StrictMode, act, createElement, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  DEFAULT_PERSONALIZATION,
  PERSONALIZATION_STORAGE_KEY,
  loadPersonalizationSettings,
  savePersonalizationSettings,
  type PersonalizationSettings,
} from '../src/engine/personalization';
import { usePersonalization } from '../src/hooks/usePersonalization';
import type { ThemeMode } from '../src/types/proof';
import { hookHarness, memoryStorage } from './helpers/hookHarness';

interface DomSpy {
  attributes: Map<string, string>;
  styles: Map<string, string>;
  metaThemeColor: string | null;
  writes: Array<{ kind: 'attr' | 'style' | 'meta'; name: string; value: string }>;
  clearWrites: () => void;
}

function attachDomSpy(doc: Record<string, unknown>): DomSpy {
  const attributes = new Map<string, string>();
  const styles = new Map<string, string>();
  const writes: DomSpy['writes'] = [];
  let metaThemeColor: string | null = null;

  const metaEl = {
    setAttribute(name: string, value: string) {
      if (name === 'content') {
        metaThemeColor = value;
      }
      writes.push({ kind: 'meta', name, value });
    },
    getAttribute(name: string) {
      return name === 'content' ? metaThemeColor : null;
    },
  };

  doc.documentElement = {
    setAttribute(name: string, value: string) {
      attributes.set(name, value);
      writes.push({ kind: 'attr', name, value });
    },
    getAttribute(name: string) {
      return attributes.get(name) ?? null;
    },
    style: {
      setProperty(name: string, value: string) {
        styles.set(name, value);
        writes.push({ kind: 'style', name, value });
      },
      getPropertyValue(name: string) {
        return styles.get(name) ?? '';
      },
    },
  };

  doc.querySelector = (selector: string) =>
    selector === 'meta[name="theme-color"]' ? metaEl : null;

  return {
    attributes,
    styles,
    get metaThemeColor() {
      return metaThemeColor;
    },
    writes,
    clearWrites: () => {
      writes.length = 0;
    },
  };
}

function createStrictStorageGuard(
  delegate: Storage,
  isIncognito: () => boolean
): {
  storage: Storage;
  getIoCalls: () => number;
  getWriteCalls: () => number;
  resetCounts: () => void;
} {
  let ioCalls = 0;
  let writeCalls = 0;

  const guard = (op: string, key?: string) => {
    ioCalls += 1;
    if (isIncognito()) {
      throw new Error(`Unexpected localStorage.${op}(${key ?? ''}) during Incognito`);
    }
  };

  return {
    storage: {
      get length() {
        guard('length');
        return delegate.length;
      },
      key(index: number) {
        guard('key', String(index));
        return delegate.key(index);
      },
      getItem(key: string) {
        guard('getItem', key);
        return delegate.getItem(key);
      },
      setItem(key: string, value: string) {
        writeCalls += 1;
        guard('setItem', key);
        delegate.setItem(key, value);
      },
      removeItem(key: string) {
        writeCalls += 1;
        guard('removeItem', key);
        delegate.removeItem(key);
      },
      clear() {
        writeCalls += 1;
        guard('clear');
        delegate.clear();
      },
    },
    getIoCalls: () => ioCalls,
    getWriteCalls: () => writeCalls,
    resetCounts: () => {
      ioCalls = 0;
      writeCalls = 0;
    },
  };
}

function snapshotStorage(storage: Storage): Array<[string, string | null]> {
  return Array.from({ length: storage.length }, (_, i) => {
    const key = storage.key(i)!;
    return [key, storage.getItem(key)];
  });
}

test('Incognito edits to speed, theme, grid, ink, islands and settings never flush on exit and restore pre-Incognito state', async (t) => {
  const backing = memoryStorage();
  let incognitoGuardActive = false;
  const guard = createStrictStorageGuard(backing, () => incognitoGuardActive);

  const savedRemotePrefs: Array<{ theme?: ThemeMode }> = [];
  const toasts: string[] = [];

  interface HarnessProps {
    incognito: boolean;
    profileTheme?: ThemeMode;
    initialTheme?: ThemeMode;
  }

  const app = hookHarness(
    t,
    ({ incognito, profileTheme, initialTheme = 'light' }: HarnessProps) => {
      const [theme, setTheme] = useState<ThemeMode>(initialTheme);
      const pref = usePersonalization({
        theme,
        setTheme,
        profileTheme,
        incognito,
        savePreferences: async (prefs) => {
          savedRemotePrefs.push(prefs);
        },
        showToast: (msg) => {
          toasts.push(msg);
        },
      });
      return { theme, setTheme, ...pref };
    },
    guard.storage
  );

  const domSpy = attachDomSpy(app.doc as unknown as Record<string, unknown>);

  // 1. Mount in normal mode and customize persisted + ephemeral preferences
  await app.render({ incognito: false });
  assert.equal(app.current.theme, 'light');

  await app.update(() => {
    app.current.handleSelectSurfaceTheme('slate');
    app.current.handleUpdatePersonalization({
      accentPalette: 'emerald',
      gridPattern: 'graph',
      defaultInk: 'blue',
      defaultSpeed: 1.5,
      penWidth: 'bold',
      fontId: 'georgia',
      readingScale: 1.15,
      mathScale: 1.2,
      reducedMotion: true,
      movableToolbar: true,
      toolbarOpacity: 0.72,
    });
    app.current.handleUpdateIsland('nav', {
      x: 42,
      y: 88,
      tone: 'cobalt',
      opacity: 0.6,
      orientation: 'vertical',
    });
  });

  // Also set ephemeral normal deviations that differ from personalization defaults
  await app.update(() => {
    app.current.setSpeed(1.25);
    app.current.handleToggleGrid(); // toggles showGrid off while keeping gridPattern = 'graph'
    app.current.setInkColor('green');
  });

  assert.equal(app.current.theme, 'dark');
  assert.equal(app.current.speed, 1.25);
  assert.equal(app.current.showGrid, false);
  assert.equal(app.current.inkColor, 'green');
  assert.equal(app.current.personalization.gridPattern, 'graph');
  assert.deepEqual(savedRemotePrefs, [{ theme: 'dark' }]);

  const normalStorageBefore = snapshotStorage(backing);
  const normalSaved = loadPersonalizationSettings(backing);
  assert.equal(normalSaved.surfaceTheme, 'slate');
  assert.equal(normalSaved.accentPalette, 'emerald');
  assert.equal(normalSaved.defaultSpeed, 1.5);
  assert.equal(normalSaved.fontId, 'georgia');

  // 2. Enter Incognito: zero localStorage I/O or remote profile syncs allowed
  savedRemotePrefs.length = 0;
  guard.resetCounts();
  incognitoGuardActive = true;

  await app.render({ incognito: true });
  assert.equal(guard.getIoCalls(), 0);
  assert.deepEqual(savedRemotePrefs, []);

  // 3. Mutate every setting during Incognito
  await app.update(() => {
    app.current.handleSelectSurfaceTheme('paper');
    app.current.handleToggleLightDark();
    app.current.handleToggleLightDark(); // back to light ('paper')
    app.current.handleUpdatePersonalization({
      accentPalette: 'rose',
      gridPattern: 'none',
      defaultInk: 'red',
      defaultSpeed: 2.0,
      penWidth: 'thin',
      fontId: 'courier',
      readingScale: 0.85,
      mathScale: 0.9,
      reducedMotion: false,
      movableToolbar: false,
      toolbarOpacity: 0.35,
    });
    app.current.handleUpdateIsland('nav', {
      x: 300,
      y: 400,
      tone: 'rose',
      opacity: 0.4,
      orientation: 'horizontal',
    });
    app.current.handleUpdateIsland('dock', { x: 120, y: 500, tone: 'amber' });
    app.current.islandController.onAutoActivateMovable();
    app.current.islandController.onCommitPosition('tools', {
      x: 50,
      y: 60,
      orientation: 'vertical',
    });
    app.current.handleResetSingleIsland('nav');
    app.current.handleResetIslandStyle('all');
    app.current.handleResetAllIslandLayouts();
    app.current.islandController.onOpenContextMenu('nav', 15, 25);
    app.current.islandController.onSnapSideChange('left');
    app.current.setSettingsPreviewIsland('dock');
  });

  await app.update(() => {
    app.current.handleToggleGrid(); // turns showGrid ON and switches 'none' -> 'dots'
    app.current.setSpeed(0.25);
    app.current.setInkColor('red');
  });

  assert.equal(app.current.theme, 'light');
  assert.equal(app.current.speed, 0.25);
  assert.equal(app.current.showGrid, true);
  assert.equal(app.current.inkColor, 'red');
  assert.equal(app.current.personalization.surfaceTheme, 'paper');
  assert.equal(app.current.personalization.accentPalette, 'rose');
  assert.equal(app.current.personalization.gridPattern, 'dots');
  assert.equal(app.current.personalization.fontId, 'courier');
  assert.equal(guard.getIoCalls(), 0);
  assert.deepEqual(savedRemotePrefs, []);
  assert.deepEqual(snapshotStorage(backing), normalStorageBefore);

  // 4. Exit Incognito: pre-Incognito state must restore before any save or visible DOM write
  incognitoGuardActive = false;
  guard.resetCounts();
  domSpy.clearWrites();

  await app.render({ incognito: false });

  assert.equal(app.current.theme, 'dark');
  assert.equal(app.current.speed, 1.25);
  assert.equal(app.current.showGrid, false);
  assert.equal(app.current.inkColor, 'green');
  assert.equal(app.current.islandContextMenu, null);
  assert.equal(app.current.islandSnapSide, null);
  assert.equal(app.current.islandController.previewIslandId, null);

  assert.deepEqual(app.current.personalization, normalSaved);
  assert.deepEqual(snapshotStorage(backing), normalStorageBefore);
  assert.equal(guard.getWriteCalls(), 0);
  assert.deepEqual(savedRemotePrefs, []);

  // Verify DOM writes after exit never touched Incognito theme/surface/accent/font values
  for (const w of domSpy.writes) {
    if (w.kind === 'attr' && w.name === 'data-theme') assert.equal(w.value, 'dark');
    if (w.kind === 'attr' && w.name === 'data-surface') assert.equal(w.value, 'slate');
    if (w.kind === 'attr' && w.name === 'data-accent') assert.equal(w.value, 'emerald');
    if (w.kind === 'attr' && w.name === 'data-reduced-motion') assert.equal(w.value, 'true');
    if (w.kind === 'style' && w.name === '--toolbar-opacity') assert.equal(w.value, '0.72');
    if (w.kind === 'style' && w.name === '--reading-scale') assert.equal(w.value, '1.15');
    if (w.kind === 'style' && w.name === '--math-scale') assert.equal(w.value, '1.2');
    if (w.kind === 'style' && w.name === '--font-ui') assert.match(w.value, /Georgia/);
  }
  assert.equal(domSpy.attributes.get('data-theme'), 'dark');
  assert.equal(domSpy.attributes.get('data-surface'), 'slate');
  assert.equal(domSpy.attributes.get('data-accent'), 'emerald');
  assert.equal(domSpy.metaThemeColor, '#0f1722');

  // 5. Verify subsequent normal-mode edit persists cleanly
  await app.update(() => {
    app.current.handleUpdatePersonalization({ accentPalette: 'cobalt' });
  });
  assert.equal(loadPersonalizationSettings(backing).accentPalette, 'cobalt');
});

test('Direct Incognito mount with seeded preferences performs zero persistence reads/writes and restores them on exit', async (t) => {
  const seeded = memoryStorage();
  const persistedNormal: PersonalizationSettings = {
    ...DEFAULT_PERSONALIZATION,
    islands: { tools: { x: 18, y: 120, orientation: 'vertical', tone: 'emerald' } },
    surfaceTheme: 'slate',
    accentPalette: 'cobalt',
    gridPattern: 'ruled',
    defaultInk: 'green',
    defaultSpeed: 1.75,
    fontId: 'times',
    readingScale: 1.1,
    mathScale: 1.15,
    reducedMotion: true,
    penWidth: 'bold',
    movableToolbar: true,
    toolbarOpacity: 0.8,
  };
  savePersonalizationSettings(persistedNormal, seeded);
  const seededBefore = snapshotStorage(seeded);

  let guardOn = true;
  const guard = createStrictStorageGuard(seeded, () => guardOn);
  const savedRemote: Array<{ theme?: ThemeMode }> = [];

  const app = hookHarness(
    t,
    ({ incognito, profileTheme }: { incognito: boolean; profileTheme?: ThemeMode }) => {
      const [theme, setTheme] = useState<ThemeMode>('light');
      const pref = usePersonalization({
        theme,
        setTheme,
        profileTheme,
        incognito,
        savePreferences: async (p) => {
          savedRemote.push(p);
        },
        showToast: () => {},
      });
      return { theme, ...pref };
    },
    guard.storage
  );
  const domSpy = attachDomSpy(app.doc as unknown as Record<string, unknown>);

  // Mount directly in Incognito with profileTheme passed: must ignore profileTheme and do zero storage I/O
  await app.render({ incognito: true, profileTheme: 'dark' });
  assert.equal(guard.getIoCalls(), 0);
  assert.equal(app.current.theme, 'light');
  assert.equal(app.current.personalization.surfaceTheme, DEFAULT_PERSONALIZATION.surfaceTheme);
  assert.equal(app.current.speed, DEFAULT_PERSONALIZATION.defaultSpeed);
  assert.equal(app.current.inkColor, DEFAULT_PERSONALIZATION.defaultInk);

  // Edit settings during Incognito
  await app.update(() => {
    app.current.handleSelectSurfaceTheme('ivory');
    app.current.handleUpdatePersonalization({
      accentPalette: 'rose',
      gridPattern: 'none',
      defaultInk: 'red',
      defaultSpeed: 0.25,
      fontId: 'courier',
    });
  });
  assert.equal(guard.getIoCalls(), 0);
  assert.deepEqual(savedRemote, []);

  // Exit Incognito: loads persisted normal preferences and restores theme/speed/grid/ink before any save
  guardOn = false;
  guard.resetCounts();
  domSpy.clearWrites();

  await app.render({ incognito: false, profileTheme: undefined });

  assert.equal(app.current.theme, 'dark');
  assert.equal(app.current.speed, 1.75);
  assert.equal(app.current.showGrid, true);
  assert.equal(app.current.inkColor, 'green');
  assert.deepEqual(app.current.personalization, persistedNormal);
  assert.deepEqual(snapshotStorage(seeded), seededBefore);
  assert.equal(guard.getWriteCalls(), 0);
  assert.equal(domSpy.attributes.get('data-theme'), 'dark');
  assert.equal(domSpy.attributes.get('data-surface'), 'slate');
});

test('Direct Incognito mount with empty storage never writes Incognito settings on exit and saves subsequent normal edits', async (t) => {
  const emptyBacking = memoryStorage();
  let emptyGuardOn = true;
  const emptyGuard = createStrictStorageGuard(emptyBacking, () => emptyGuardOn);

  const emptyApp = hookHarness(
    t,
    ({ incognito }: { incognito: boolean }) => {
      const [theme, setTheme] = useState<ThemeMode>('light');
      const pref = usePersonalization({
        theme,
        setTheme,
        profileTheme: undefined,
        incognito,
        savePreferences: async () => {},
        showToast: () => {},
      });
      return { theme, ...pref };
    },
    emptyGuard.storage
  );

  await emptyApp.render({ incognito: true });
  await emptyApp.update(() => {
    emptyApp.current.handleSelectSurfaceTheme('obsidian');
    emptyApp.current.handleUpdatePersonalization({
      accentPalette: 'amber',
      gridPattern: 'none',
      defaultInk: 'red',
      defaultSpeed: 2.0,
    });
  });
  assert.equal(emptyGuard.getIoCalls(), 0);

  emptyGuardOn = false;
  await emptyApp.render({ incognito: false });
  assert.equal(emptyApp.current.theme, 'light');
  assert.equal(emptyApp.current.speed, DEFAULT_PERSONALIZATION.defaultSpeed);
  assert.equal(emptyApp.current.showGrid, true);
  assert.equal(emptyApp.current.inkColor, DEFAULT_PERSONALIZATION.defaultInk);
  assert.deepEqual(emptyApp.current.personalization, {
    ...DEFAULT_PERSONALIZATION,
    islands: {},
  });
  assert.equal(emptyBacking.getItem(PERSONALIZATION_STORAGE_KEY), null);

  // Subsequent normal-mode change saves normally
  await emptyApp.update(() => {
    emptyApp.current.handleUpdatePersonalization({ accentPalette: 'emerald' });
  });
  assert.equal(loadPersonalizationSettings(emptyBacking).accentPalette, 'emerald');
});

test('Resetting settings inside Incognito stays in memory and still restores pre-Incognito preferences on exit', async (t) => {
  const backing = memoryStorage();
  let guardOn = false;
  const guard = createStrictStorageGuard(backing, () => guardOn);
  const remoteSaves: Array<{ theme?: ThemeMode }> = [];

  const app = hookHarness(
    t,
    ({ incognito }: { incognito: boolean }) => {
      const [theme, setTheme] = useState<ThemeMode>('light');
      const pref = usePersonalization({
        theme,
        setTheme,
        profileTheme: undefined,
        incognito,
        savePreferences: async (p) => {
          remoteSaves.push(p);
        },
        showToast: () => {},
      });
      return { theme, ...pref };
    },
    guard.storage
  );

  await app.render({ incognito: false });
  await app.update(() => {
    app.current.handleSelectSurfaceTheme('obsidian');
    app.current.handleUpdatePersonalization({
      accentPalette: 'amber',
      gridPattern: 'graph',
      defaultInk: 'blue',
      defaultSpeed: 1.5,
    });
  });
  const savedBefore = snapshotStorage(backing);

  // Capture stale pre-Incognito callback before entering Incognito
  const preIncognitoToggle = app.current.handleToggleLightDark;
  remoteSaves.length = 0;

  guardOn = true;
  guard.resetCounts();
  await app.render({ incognito: true });

  // Even a stale callback invoked during Incognito must not trigger savePreferences
  await app.update(() => {
    preIncognitoToggle();
  });
  assert.deepEqual(remoteSaves, []);
  assert.equal(guard.getIoCalls(), 0);

  // Full reset during Incognito only resets the temporary session
  await app.update(() => {
    app.current.handleResetPersonalization();
  });
  assert.equal(app.current.theme, 'light');
  assert.equal(app.current.personalization.surfaceTheme, 'paper');
  assert.equal(app.current.personalization.accentPalette, 'indigo');
  assert.equal(app.current.speed, DEFAULT_PERSONALIZATION.defaultSpeed);
  assert.equal(guard.getIoCalls(), 0);
  assert.deepEqual(remoteSaves, []);

  // Exit restores the pre-Incognito customized state
  guardOn = false;
  await app.render({ incognito: false });
  assert.equal(app.current.theme, 'dark');
  assert.equal(app.current.personalization.surfaceTheme, 'obsidian');
  assert.equal(app.current.personalization.accentPalette, 'amber');
  assert.equal(app.current.personalization.gridPattern, 'graph');
  assert.equal(app.current.inkColor, 'blue');
  assert.equal(app.current.speed, 1.5);
  assert.deepEqual(snapshotStorage(backing), savedBefore);
});

test('Remote profileTheme sync pauses in Incognito, survives multiple cycles, and flushes unpersisted batched normal edits on exit', async (t) => {
  const backing = memoryStorage();
  let guardOn = false;
  const guard = createStrictStorageGuard(backing, () => guardOn);
  const remoteSaves: Array<{ theme?: ThemeMode }> = [];

  const app = hookHarness(
    t,
    ({
      incognito,
      profileTheme,
    }: {
      incognito: boolean;
      profileTheme?: ThemeMode;
    }) => {
      const [theme, setTheme] = useState<ThemeMode>('light');
      const pref = usePersonalization({
        theme,
        setTheme,
        profileTheme,
        incognito,
        savePreferences: async (p) => {
          remoteSaves.push(p);
        },
        showToast: () => {},
      });
      return { theme, ...pref };
    },
    guard.storage
  );

  // 1. Signed-in user starts with dark profileTheme
  await app.render({ incognito: false, profileTheme: 'dark' });
  assert.equal(app.current.theme, 'dark');
  assert.equal(app.current.personalization.surfaceTheme, 'obsidian');

  // 2. Enter Incognito (profile cleared), switch to light, verify profileTheme changes during Incognito are ignored
  guard.resetCounts();
  guardOn = true;
  await app.render({ incognito: true, profileTheme: undefined });
  await app.update(() => {
    app.current.handleSelectSurfaceTheme('paper');
  });
  await app.render({ incognito: true, profileTheme: 'light' });
  assert.equal(guard.getIoCalls(), 0);
  assert.deepEqual(remoteSaves, []);

  // 3. Exit Incognito as guest (profileTheme undefined): restores pre-Incognito dark obsidian
  guardOn = false;
  await app.render({ incognito: false, profileTheme: undefined });
  assert.equal(app.current.theme, 'dark');
  assert.equal(app.current.personalization.surfaceTheme, 'obsidian');

  // 4. Enter Incognito #2, change settings, then exit directly into a new signed-in profileTheme ('light')
  guardOn = true;
  await app.render({ incognito: true, profileTheme: undefined });
  await app.update(() => {
    app.current.handleUpdatePersonalization({ accentPalette: 'rose', defaultSpeed: 2.0 });
    app.current.handleSelectSurfaceTheme('slate');
  });
  guardOn = false;
  await app.render({ incognito: false, profileTheme: 'light' });
  assert.equal(app.current.theme, 'light');
  assert.equal(app.current.personalization.surfaceTheme, 'paper');
  assert.equal(app.current.personalization.accentPalette, 'indigo');
  assert.equal(app.current.speed, DEFAULT_PERSONALIZATION.defaultSpeed);
  assert.equal(loadPersonalizationSettings(backing).surfaceTheme, 'paper');
  assert.equal(loadPersonalizationSettings(backing).accentPalette, 'indigo');

  // 5. Repeated Incognito cycle restores updated normal-mode preference
  await app.update(() => {
    app.current.handleUpdatePersonalization({ accentPalette: 'violet' });
  });
  guardOn = true;
  await app.render({ incognito: true, profileTheme: undefined });
  await app.update(() => {
    app.current.handleUpdatePersonalization({ accentPalette: 'rose' });
  });
  guardOn = false;
  await app.render({ incognito: false, profileTheme: undefined });
  assert.equal(app.current.personalization.accentPalette, 'violet');
  assert.equal(loadPersonalizationSettings(backing).accentPalette, 'violet');
});

test('Works with bare hookHarness DOM and flushes unpersisted normal edits batched right before Incognito', async (t) => {
  const storage = memoryStorage();
  let guardOn = false;
  const guard = createStrictStorageGuard(storage, () => guardOn);

  const app = hookHarness(
    t,
    ({ initialTheme = 'light' }: { initialTheme?: ThemeMode }) => {
      const [theme, setTheme] = useState<ThemeMode>(initialTheme);
      const [incognito, setIncognito] = useState<boolean>(false);
      const pref = usePersonalization({
        theme,
        setTheme,
        profileTheme: undefined,
        incognito,
        savePreferences: async () => {},
        showToast: () => {},
      });
      return { theme, incognito, setIncognito, ...pref };
    },
    guard.storage
  );

  // Bare hookHarness has no document.documentElement or document.querySelector
  await app.render({});
  assert.equal(loadPersonalizationSettings(storage).accentPalette, 'indigo');

  // Batch a normal edit AND Incognito entry in the same act() before normal save effect runs
  guard.resetCounts();
  guardOn = true;
  await app.update(() => {
    app.current.handleUpdatePersonalization({ accentPalette: 'emerald', fontId: 'georgia' });
    app.current.setIncognito(true);
  });
  assert.equal(guard.getIoCalls(), 0);
  // Pre-edit was not flushed while Incognito is active
  assert.equal(loadPersonalizationSettings(storage).accentPalette, 'indigo');

  // Edit during Incognito
  await app.update(() => {
    app.current.handleUpdatePersonalization({ accentPalette: 'rose', fontId: 'courier' });
  });
  assert.equal(guard.getIoCalls(), 0);

  // Exit Incognito: restores AND persists the batched pre-Incognito normal edit, never the Incognito edit
  guardOn = false;
  await app.update(() => {
    app.current.setIncognito(false);
  });
  assert.equal(app.current.personalization.accentPalette, 'emerald');
  assert.equal(app.current.personalization.fontId, 'georgia');
  assert.equal(loadPersonalizationSettings(storage).accentPalette, 'emerald');
  assert.equal(loadPersonalizationSettings(storage).fontId, 'georgia');
});

test('Parent-owned theme under React StrictMode restores cleanly on Incognito exit without DOM or storage leaks', async (t) => {
  const storage = memoryStorage();
  let guardOn = false;
  const guard = createStrictStorageGuard(storage, () => guardOn);

  const doc = Object.assign(new EventTarget(), {
    nodeType: 9,
    activeElement: null,
    body: null,
    visibilityState: 'visible',
  }) as unknown as Document & Record<string, unknown>;
  const domSpy = attachDomSpy(doc);
  const win = Object.assign(new EventTarget(), {
    HTMLIFrameElement: class {},
    HTMLElement: class {},
    localStorage: guard.storage,
    document: doc,
  });
  Object.assign(doc, { defaultView: win });
  const container = Object.assign(new EventTarget(), {
    nodeType: 1,
    ownerDocument: doc,
    tagName: 'DIV',
    nodeName: 'DIV',
    namespaceURI: 'http://www.w3.org/1999/xhtml',
  });

  const previous = new Map<string, PropertyDescriptor | undefined>();
  const globals = { window: win, document: doc, navigator: { onLine: true }, IS_REACT_ACT_ENVIRONMENT: true };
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

  let latestChild: ReturnType<typeof usePersonalization> | null = null;
  let latestParentTheme: ThemeMode = 'light';
  let setParentIncognito: ((next: boolean) => void) | null = null;

  function Child({
    theme,
    setTheme,
    incognito,
  }: {
    theme: ThemeMode;
    setTheme: React.Dispatch<React.SetStateAction<ThemeMode>>;
    incognito: boolean;
  }) {
    latestChild = usePersonalization({
      theme,
      setTheme,
      profileTheme: undefined,
      incognito,
      savePreferences: async () => {},
      showToast: () => {},
    });
    return null;
  }

  function ParentApp({ children }: { children?: ReactNode }) {
    const [theme, setTheme] = useState<ThemeMode>('light');
    const [incognito, setIncognito] = useState<boolean>(false);
    latestParentTheme = theme;
    setParentIncognito = setIncognito;
    return createElement(
      StrictMode,
      null,
      createElement(Child, { theme, setTheme, incognito }),
      children
    );
  }

  await act(async () => {
    root.render(createElement(ParentApp));
  });

  await act(async () => {
    latestChild!.handleSelectSurfaceTheme('ivory');
    latestChild!.handleUpdatePersonalization({ defaultSpeed: 1.5, defaultInk: 'blue' });
  });
  assert.equal(latestParentTheme, 'light');
  const beforeStorage = snapshotStorage(storage);

  guardOn = true;
  await act(async () => {
    setParentIncognito!(true);
  });

  await act(async () => {
    latestChild!.handleSelectSurfaceTheme('obsidian');
    latestChild!.setSpeed(2.0);
    latestChild!.setInkColor('red');
    latestChild!.setShowGrid(false);
  });
  assert.equal(latestParentTheme, 'dark');

  guardOn = false;
  domSpy.clearWrites();
  await act(async () => {
    setParentIncognito!(false);
  });

  assert.equal(latestParentTheme, 'light');
  assert.equal(latestChild!.personalization.surfaceTheme, 'ivory');
  assert.equal(latestChild!.speed, 1.5);
  assert.equal(latestChild!.inkColor, 'blue');
  assert.equal(latestChild!.showGrid, true);
  assert.deepEqual(snapshotStorage(storage), beforeStorage);

  const themeAttrWrites = domSpy.writes.filter((w) => w.kind === 'attr' && w.name === 'data-theme');
  assert.ok(themeAttrWrites.length > 0);
  assert.ok(themeAttrWrites.every((w) => w.value === 'light'));
});

test('Incognito does not even read window.localStorage getter on mount or during updates', async (t) => {
  const backing = memoryStorage();
  savePersonalizationSettings({ ...DEFAULT_PERSONALIZATION, accentPalette: 'emerald' }, backing);
  let getterBlocked = true;

  const app = hookHarness(
    t,
    ({ incognito }: { incognito: boolean }) => {
      const [theme, setTheme] = useState<ThemeMode>('light');
      return usePersonalization({
        theme,
        setTheme,
        profileTheme: undefined,
        incognito,
        savePreferences: async () => {},
        showToast: () => {},
      });
    },
    backing
  );

  Object.defineProperty(app.win, 'localStorage', {
    configurable: true,
    get() {
      if (getterBlocked) {
        throw new Error('window.localStorage getter accessed during Incognito');
      }
      return backing;
    },
  });

  await app.render({ incognito: true });
  await app.update(() => {
    app.current.handleSelectSurfaceTheme('obsidian');
    app.current.handleUpdatePersonalization({ defaultSpeed: 2.0, accentPalette: 'rose' });
    app.current.setSpeed(1.75);
    app.current.setInkColor('red');
    app.current.setShowGrid(false);
  });

  getterBlocked = false;
  await app.render({ incognito: false });
  assert.equal(app.current.personalization.accentPalette, 'emerald');
  assert.equal(app.current.speed, DEFAULT_PERSONALIZATION.defaultSpeed);
  assert.equal(app.current.inkColor, DEFAULT_PERSONALIZATION.defaultInk);
  assert.equal(app.current.showGrid, true);
});

