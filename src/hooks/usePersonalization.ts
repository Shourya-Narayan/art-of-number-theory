import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import {
  DEFAULT_PERSONALIZATION,
  FLOATING_ISLANDS,
  getFontPreset,
  getSurfaceTheme,
  getSurfaceThemeForPolarity,
  loadPersonalizationSettings,
  resetAllIslandLayouts,
  resetSingleIsland,
  resetSingleIslandStyle,
  savePersonalizationSettings,
  updateFloatingIslandConfig,
  type FloatingIslandConfig,
  type FloatingIslandId,
  type IslandOrientation,
  type PersonalizationSettings,
  type SurfaceThemeId,
} from '../engine/personalization';
import { setCanvasFontStacks } from '../engine/roughEngine';
import type { FloatingIslandController } from './useFloatingIsland';
import type { InkColor, ThemeMode } from '../types/proof';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface IslandContextMenuState {
  id: FloatingIslandId;
  x: number;
  y: number;
}

interface UsePersonalizationOptions {
  theme: ThemeMode;
  setTheme: Dispatch<SetStateAction<ThemeMode>>;
  profileTheme: ThemeMode | undefined;
  incognito: boolean;
  savePreferences: (prefs: { theme?: ThemeMode }) => Promise<void>;
  showToast: (msg: string) => void;
}

interface PersonalizationSnapshot {
  sourcePersonalization: PersonalizationSettings | null;
  personalization: PersonalizationSettings;
  theme: ThemeMode;
  speed: number;
  showGrid: boolean;
  inkColor: InkColor;
}

function createDefaultPersonalization(): PersonalizationSettings {
  return { ...DEFAULT_PERSONALIZATION, islands: {} };
}

function clonePersonalization(settings: PersonalizationSettings): PersonalizationSettings {
  const islands: Partial<Record<FloatingIslandId, FloatingIslandConfig>> = {};
  for (const key of Object.keys(settings.islands) as FloatingIslandId[]) {
    const cfg = settings.islands[key];
    if (cfg) {
      islands[key] = { ...cfg };
    }
  }
  return {
    ...settings,
    islands,
  };
}

/**
 * Manages studio personalization settings, DOM CSS variables / data attributes,
 * floating island positioning/styling, and default board preferences (grid, ink, speed).
 */
export function usePersonalization({
  theme,
  setTheme,
  profileTheme,
  incognito,
  savePreferences,
  showToast,
}: UsePersonalizationOptions) {
  const [prevIncognito, setPrevIncognito] = useState<boolean>(incognito);
  const [preIncognitoSnapshot, setPreIncognitoSnapshot] =
    useState<PersonalizationSnapshot | null>(null);
  const [pendingThemeRestore, setPendingThemeRestore] = useState<ThemeMode | null>(null);
  const [skipPersistTarget, setSkipPersistTarget] = useState<PersonalizationSettings | null>(null);

  const [personalization, setPersonalization] = useState<PersonalizationSettings>(() =>
    incognito ? createDefaultPersonalization() : loadPersonalizationSettings()
  );
  const [speed, setSpeed] = useState<number>(() => personalization.defaultSpeed);
  const [showGrid, setShowGridState] = useState<boolean>(
    () => personalization.gridPattern !== 'none'
  );
  const [inkColor, setInkColor] = useState<InkColor>(() => personalization.defaultInk);

  const [islandContextMenu, setIslandContextMenu] = useState<IslandContextMenuState | null>(null);
  const [islandSnapSide, setIslandSnapSide] = useState<'left' | 'right' | null>(null);
  const [settingsPreviewIsland, setSettingsPreviewIsland] = useState<
    FloatingIslandId | 'all' | null
  >(null);

  const lastPersistedRef = useRef<PersonalizationSettings | null>(null);
  const appliedProfileThemeRef = useRef<ThemeMode | undefined>(undefined);

  let activeShowGrid = showGrid;
  let activePendingThemeRestore = pendingThemeRestore;

  // Synchronously snapshot on Incognito entry and restore pre-Incognito or persisted
  // normal preferences on exit before any DOM effect or localStorage save effect runs.
  if (incognito !== prevIncognito) {
    setPrevIncognito(incognito);
    setIslandContextMenu(null);
    setIslandSnapSide(null);
    setSettingsPreviewIsland(null);

    if (incognito) {
      setPreIncognitoSnapshot({
        sourcePersonalization: personalization,
        personalization: clonePersonalization(personalization),
        theme,
        speed,
        showGrid,
        inkColor,
      });
      setPendingThemeRestore(null);
      setSkipPersistTarget(null);
      activePendingThemeRestore = null;
    } else {
      const persisted = preIncognitoSnapshot ? null : loadPersonalizationSettings();
      const restored: PersonalizationSnapshot = preIncognitoSnapshot
        ? {
            sourcePersonalization: preIncognitoSnapshot.sourcePersonalization,
            personalization: clonePersonalization(preIncognitoSnapshot.personalization),
            theme: preIncognitoSnapshot.theme,
            speed: preIncognitoSnapshot.speed,
            showGrid: preIncognitoSnapshot.showGrid,
            inkColor: preIncognitoSnapshot.inkColor,
          }
        : {
            sourcePersonalization: null,
            personalization: persisted!,
            theme: getSurfaceTheme(persisted!.surfaceTheme).polarity,
            speed: persisted!.defaultSpeed,
            showGrid: persisted!.gridPattern !== 'none',
            inkColor: persisted!.defaultInk,
          };

      const alreadyPersisted =
        restored.sourcePersonalization === null ||
        restored.sourcePersonalization === lastPersistedRef.current;
      const nextSkipTarget = alreadyPersisted ? restored.personalization : null;
      const nextPendingTheme = restored.theme !== theme ? restored.theme : null;

      setPreIncognitoSnapshot(null);
      setPersonalization(restored.personalization);
      setSpeed(restored.speed);
      setShowGridState(restored.showGrid);
      setInkColor(restored.inkColor);
      setPendingThemeRestore(nextPendingTheme);
      setSkipPersistTarget(nextSkipTarget);

      activeShowGrid = restored.showGrid;
      activePendingThemeRestore = nextPendingTheme;
    }
  }

  const effectiveTheme =
    !incognito && activePendingThemeRestore !== null ? activePendingThemeRestore : theme;

  const incognitoRef = useRef(incognito);
  incognitoRef.current = incognito;

  const themeRef = useRef<ThemeMode>(effectiveTheme);
  themeRef.current = effectiveTheme;

  const showGridRef = useRef<boolean>(activeShowGrid);
  showGridRef.current = activeShowGrid;

  const setShowGrid: Dispatch<SetStateAction<boolean>> = useCallback((action) => {
    if (typeof action !== 'function') {
      showGridRef.current = action;
      setShowGridState(action);
      return;
    }
    setShowGridState((prev) => {
      const next = action(prev);
      showGridRef.current = next;
      return next;
    });
  }, []);

  // Sync data-theme, data-surface, data-accent, data-reduced-motion, and status bar theme-color
  useIsomorphicLayoutEffect(() => {
    const surface = getSurfaceTheme(personalization.surfaceTheme);
    const rootEl = typeof document !== 'undefined' ? document.documentElement : null;
    if (rootEl) {
      rootEl.setAttribute('data-theme', effectiveTheme);
      rootEl.setAttribute('data-surface', surface.id);
      rootEl.setAttribute('data-accent', personalization.accentPalette);
      rootEl.setAttribute(
        'data-reduced-motion',
        personalization.reducedMotion ? 'true' : 'false'
      );
    }
    const metaTheme =
      typeof document !== 'undefined' && typeof document.querySelector === 'function'
        ? document.querySelector('meta[name="theme-color"]')
        : null;
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        surface.polarity === effectiveTheme
          ? surface.bgHex
          : effectiveTheme === 'dark'
            ? '#121212'
            : '#ffffff'
      );
    }
  }, [
    effectiveTheme,
    personalization.surfaceTheme,
    personalization.accentPalette,
    personalization.reducedMotion,
  ]);

  // Apply personalization CSS variables & canvas fonts synchronously before paint
  useIsomorphicLayoutEffect(() => {
    const preset = getFontPreset(personalization.fontId);
    const rootStyle = typeof document !== 'undefined' ? document.documentElement?.style : null;
    if (rootStyle && typeof rootStyle.setProperty === 'function') {
      rootStyle.setProperty('--toolbar-opacity', String(personalization.toolbarOpacity));
      rootStyle.setProperty('--font-ui', preset.uiStack);
      rootStyle.setProperty('--font-hand', preset.handStack);
      rootStyle.setProperty('--reading-scale', String(personalization.readingScale));
      rootStyle.setProperty('--math-scale', String(personalization.mathScale));
    }
    setCanvasFontStacks(preset.canvasUiStack ?? preset.uiStack, preset.handStack);
  }, [personalization]);

  // Propagate restored theme back to parent App state before paint without mutating parent during render
  useIsomorphicLayoutEffect(() => {
    if (pendingThemeRestore === null) return;
    const targetTheme = pendingThemeRestore;
    setPendingThemeRestore(null);
    if (!incognito && theme !== targetTheme) {
      themeRef.current = targetTheme;
      setTheme(targetTheme);
    }
  }, [pendingThemeRestore, incognito, theme, setTheme]);

  // Persist normal preferences locally (strictly disabled in Incognito and skipped when restoring unchanged state)
  useEffect(() => {
    if (incognito) return;
    if (lastPersistedRef.current === personalization) return;
    if (skipPersistTarget === personalization) {
      lastPersistedRef.current = personalization;
      return;
    }
    savePersonalizationSettings(personalization);
    lastPersistedRef.current = personalization;
  }, [personalization, incognito, skipPersistTarget]);

  // Apply persisted cloud theme preference on sign-in (paused in Incognito)
  useEffect(() => {
    if (!profileTheme) {
      appliedProfileThemeRef.current = undefined;
      return;
    }
    if (incognito) return;
    if (appliedProfileThemeRef.current === profileTheme) return;
    appliedProfileThemeRef.current = profileTheme;
    setPendingThemeRestore(null);
    themeRef.current = profileTheme;
    setTheme(profileTheme);
    setPersonalization((prev) => {
      const nextSurface = getSurfaceThemeForPolarity(prev.surfaceTheme, profileTheme);
      return prev.surfaceTheme === nextSurface ? prev : { ...prev, surfaceTheme: nextSurface };
    });
  }, [profileTheme, incognito, setTheme]);

  const handleSelectSurfaceTheme = useCallback(
    (nextSurface: SurfaceThemeId) => {
      const meta = getSurfaceTheme(nextSurface);
      setPendingThemeRestore(null);
      themeRef.current = meta.polarity;
      setPersonalization((prev) => ({ ...prev, surfaceTheme: meta.id }));
      setTheme(meta.polarity);
      if (!incognito && !incognitoRef.current) {
        void savePreferences({ theme: meta.polarity });
      }
    },
    [incognito, savePreferences, setTheme]
  );

  const handleToggleLightDark = useCallback(() => {
    const next: ThemeMode = themeRef.current === 'light' ? 'dark' : 'light';
    setPendingThemeRestore(null);
    themeRef.current = next;
    setTheme(next);
    setPersonalization((prev) => ({
      ...prev,
      surfaceTheme: getSurfaceThemeForPolarity(prev.surfaceTheme, next),
    }));
    if (!incognito && !incognitoRef.current) {
      void savePreferences({ theme: next });
    }
  }, [incognito, savePreferences, setTheme]);

  const handleToggleGrid = useCallback(() => {
    const next = !showGridRef.current;
    showGridRef.current = next;
    setShowGridState(next);
    if (next) {
      setPersonalization((prev) =>
        prev.gridPattern === 'none' ? { ...prev, gridPattern: 'dots' } : prev
      );
    }
  }, []);

  const handleUpdatePersonalization = useCallback(
    (patch: Partial<PersonalizationSettings>) => {
      setPersonalization((prev) => ({ ...prev, ...patch }));
      if (patch.gridPattern !== undefined) {
        const nextShowGrid = patch.gridPattern !== 'none';
        showGridRef.current = nextShowGrid;
        setShowGridState(nextShowGrid);
      }
      if (patch.defaultInk !== undefined) {
        setInkColor(patch.defaultInk);
      }
      if (patch.defaultSpeed !== undefined) {
        setSpeed(patch.defaultSpeed);
      }
    },
    []
  );

  const handleUpdateIsland = useCallback(
    (id: FloatingIslandId, patch: Partial<FloatingIslandConfig>) => {
      setPersonalization((prev) => updateFloatingIslandConfig(prev, id, patch));
    },
    []
  );

  const handleCommitIslandPosition = useCallback(
    (id: FloatingIslandId, pos: { x: number; y: number; orientation: IslandOrientation }) => {
      setPersonalization((prev) => updateFloatingIslandConfig(prev, id, pos));
    },
    []
  );

  const handleAutoActivateMovable = useCallback(() => {
    setPersonalization((prev) => (prev.movableToolbar ? prev : { ...prev, movableToolbar: true }));
    showToast('Movable Toolbars activated: drag any floating island');
  }, [showToast]);

  const handleResetSingleIsland = useCallback(
    (id: FloatingIslandId) => {
      setPersonalization((prev) => resetSingleIsland(prev, id));
      showToast('Island reset to default');
    },
    [showToast]
  );

  const handleResetIslandStyle = useCallback(
    (target: FloatingIslandId | 'all') => {
      if (target === 'all') {
        setPersonalization((prev) => {
          let next: PersonalizationSettings = { ...prev, toolbarOpacity: 1.0 };
          for (const meta of FLOATING_ISLANDS) {
            next = resetSingleIslandStyle(next, meta.id);
          }
          return next;
        });
        showToast('Reset style for all floating islands');
      } else {
        setPersonalization((prev) => resetSingleIslandStyle(prev, target));
        showToast('Island style reset');
      }
    },
    [showToast]
  );

  const handleResetAllIslandLayouts = useCallback(() => {
    setPersonalization((prev) => resetAllIslandLayouts(prev));
    showToast('Floating islands reset to default layout');
  }, [showToast]);

  const handleOpenIslandContextMenu = useCallback(
    (id: FloatingIslandId, clientX: number, clientY: number) => {
      setIslandContextMenu({ id, x: clientX, y: clientY });
    },
    []
  );

  const handleResetPersonalization = useCallback(() => {
    const defaultPolarity = getSurfaceTheme(DEFAULT_PERSONALIZATION.surfaceTheme).polarity;
    setPersonalization(createDefaultPersonalization());
    setPendingThemeRestore(null);
    themeRef.current = defaultPolarity;
    setTheme(defaultPolarity);
    const defaultGrid = DEFAULT_PERSONALIZATION.gridPattern !== 'none';
    showGridRef.current = defaultGrid;
    setShowGridState(defaultGrid);
    setInkColor(DEFAULT_PERSONALIZATION.defaultInk);
    setSpeed(DEFAULT_PERSONALIZATION.defaultSpeed);
    if (!incognito && !incognitoRef.current) {
      void savePreferences({ theme: defaultPolarity });
    }
    showToast('Personalizations reset to defaults');
  }, [incognito, savePreferences, setTheme, showToast]);

  const islandController: FloatingIslandController = useMemo(
    () => ({
      movableToolbar: personalization.movableToolbar,
      globalOpacity: personalization.toolbarOpacity,
      islands: personalization.islands,
      previewIslandId: islandContextMenu?.id ?? settingsPreviewIsland,
      onAutoActivateMovable: handleAutoActivateMovable,
      onCommitPosition: handleCommitIslandPosition,
      onOpenContextMenu: handleOpenIslandContextMenu,
      onSnapSideChange: setIslandSnapSide,
    }),
    [
      personalization.movableToolbar,
      personalization.toolbarOpacity,
      personalization.islands,
      islandContextMenu?.id,
      settingsPreviewIsland,
      handleAutoActivateMovable,
      handleCommitIslandPosition,
      handleOpenIslandContextMenu,
    ]
  );

  return {
    personalization,
    speed,
    setSpeed,
    showGrid,
    setShowGrid,
    inkColor,
    setInkColor,
    islandContextMenu,
    setIslandContextMenu,
    islandSnapSide,
    setSettingsPreviewIsland,
    islandController,
    handleSelectSurfaceTheme,
    handleToggleLightDark,
    handleToggleGrid,
    handleUpdatePersonalization,
    handleUpdateIsland,
    handleResetSingleIsland,
    handleResetIslandStyle,
    handleResetAllIslandLayouts,
    handleResetPersonalization,
  };
}
