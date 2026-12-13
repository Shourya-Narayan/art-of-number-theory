import { useCallback, useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react';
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
  const [personalization, setPersonalization] = useState<PersonalizationSettings>(() =>
    loadPersonalizationSettings()
  );
  const [speed, setSpeed] = useState<number>(() => personalization.defaultSpeed);
  const [showGrid, setShowGrid] = useState<boolean>(() => personalization.gridPattern !== 'none');
  const [inkColor, setInkColor] = useState<InkColor>(() => personalization.defaultInk);

  const [islandContextMenu, setIslandContextMenu] = useState<IslandContextMenuState | null>(null);
  const [islandSnapSide, setIslandSnapSide] = useState<'left' | 'right' | null>(null);
  const [settingsPreviewIsland, setSettingsPreviewIsland] = useState<
    FloatingIslandId | 'all' | null
  >(null);

  // Sync data-theme, data-surface, data-accent, data-reduced-motion, and status bar theme-color
  useEffect(() => {
    const surface = getSurfaceTheme(personalization.surfaceTheme);
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-surface', surface.id);
    document.documentElement.setAttribute('data-accent', personalization.accentPalette);
    document.documentElement.setAttribute(
      'data-reduced-motion',
      personalization.reducedMotion ? 'true' : 'false'
    );
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        surface.polarity === theme ? surface.bgHex : theme === 'dark' ? '#121212' : '#ffffff'
      );
    }
  }, [theme, personalization.surfaceTheme, personalization.accentPalette, personalization.reducedMotion]);

  // Apply personalization CSS variables & canvas fonts, and persist locally (paused in Incognito)
  useEffect(() => {
    const preset = getFontPreset(personalization.fontId);
    document.documentElement.style.setProperty(
      '--toolbar-opacity',
      String(personalization.toolbarOpacity)
    );
    document.documentElement.style.setProperty('--font-ui', preset.uiStack);
    document.documentElement.style.setProperty('--font-hand', preset.handStack);
    document.documentElement.style.setProperty(
      '--reading-scale',
      String(personalization.readingScale)
    );
    document.documentElement.style.setProperty('--math-scale', String(personalization.mathScale));
    setCanvasFontStacks(preset.uiStack, preset.handStack);
    if (!incognito) {
      savePersonalizationSettings(personalization);
    }
  }, [personalization, incognito]);

  // Apply persisted cloud theme preference on sign-in
  useEffect(() => {
    if (profileTheme) {
      setTheme(profileTheme);
      setPersonalization((prev) => ({
        ...prev,
        surfaceTheme: getSurfaceThemeForPolarity(prev.surfaceTheme, profileTheme),
      }));
    }
  }, [profileTheme, setTheme]);

  const handleSelectSurfaceTheme = useCallback(
    (nextSurface: SurfaceThemeId) => {
      const meta = getSurfaceTheme(nextSurface);
      setPersonalization((prev) => ({ ...prev, surfaceTheme: meta.id }));
      setTheme(meta.polarity);
      if (!incognito) {
        void savePreferences({ theme: meta.polarity });
      }
    },
    [incognito, savePreferences, setTheme]
  );

  const handleToggleLightDark = useCallback(() => {
    setTheme((th) => {
      const next: ThemeMode = th === 'light' ? 'dark' : 'light';
      setPersonalization((prev) => ({
        ...prev,
        surfaceTheme: getSurfaceThemeForPolarity(prev.surfaceTheme, next),
      }));
      if (!incognito) {
        void savePreferences({ theme: next });
      }
      return next;
    });
  }, [incognito, savePreferences, setTheme]);

  const handleToggleGrid = useCallback(() => {
    setShowGrid((g) => {
      const next = !g;
      if (next && personalization.gridPattern === 'none') {
        setPersonalization((prev) => ({ ...prev, gridPattern: 'dots' }));
      }
      return next;
    });
  }, [personalization.gridPattern]);

  const handleUpdatePersonalization = useCallback(
    (patch: Partial<PersonalizationSettings>) => {
      setPersonalization((prev) => ({ ...prev, ...patch }));
      if (patch.gridPattern !== undefined) {
        setShowGrid(patch.gridPattern !== 'none');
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
    setPersonalization({ ...DEFAULT_PERSONALIZATION, islands: {} });
    setTheme(defaultPolarity);
    setShowGrid(DEFAULT_PERSONALIZATION.gridPattern !== 'none');
    setInkColor(DEFAULT_PERSONALIZATION.defaultInk);
    setSpeed(DEFAULT_PERSONALIZATION.defaultSpeed);
    if (!incognito) {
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
