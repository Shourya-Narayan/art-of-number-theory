import { useCallback, useEffect, useRef, useState } from 'react';
import type { SettingsTabId } from '../components/SettingsModal';
import type { AtlasFilterTag } from '../data/types';

/** Owns workspace drawers, settings dialog, command palette, shortcuts help, search filters, and transient toast state. */
export function useWorkspaceOverlays(learnerKey?: string) {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [depsPopoverOpen, setDepsPopoverOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTabId>('appearance');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterTag, setFilterTag] = useState<AtlasFilterTag>('All');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [owner, setOwner] = useState(learnerKey);
  if (learnerKey !== owner) {
    setOwner(learnerKey);
    setDrawerOpen(false);
    setNotesOpen(false);
    setDepsPopoverOpen(false);
    setCommandPaletteOpen(false);
    setShortcutsOpen(false);
    setFocusMode(false);
    setSearchQuery('');
    setFilterTag('All');
    setToastMsg(null);
  }

  const focusAtlasSearch = useRef(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const prevNarrowRef = useRef(typeof window !== 'undefined' && window.innerWidth < 768);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 1900);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const isNarrow = window.innerWidth < 768;
      if (prevNarrowRef.current && !isNarrow) {
        setDockCollapsed(false);
      }
      prevNarrowRef.current = isNarrow;
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, [learnerKey]);

  useEffect(() => {
    if (!drawerOpen) focusAtlasSearch.current = false;
  }, [drawerOpen]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const handleOpenSettings = useCallback((tab: SettingsTabId = 'appearance') => {
    setDrawerOpen(false);
    setNotesOpen(false);
    setDepsPopoverOpen(false);
    setCommandPaletteOpen(false);
    setShortcutsOpen(false);
    setSettingsTab(tab);
    setSettingsOpen(true);
  }, []);

  const handleOpenCommandPalette = useCallback(() => {
    setSettingsOpen(false);
    setShortcutsOpen(false);
    setDepsPopoverOpen(false);
    setCommandPaletteOpen(true);
  }, []);

  const handleOpenShortcuts = useCallback(() => {
    setCommandPaletteOpen(false);
    setSettingsOpen(false);
    setDepsPopoverOpen(false);
    setShortcutsOpen(true);
  }, []);

  const handleFocusAtlasSearch = useCallback(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
      searchInputRef.current.select();
    } else {
      focusAtlasSearch.current = true;
      setDrawerOpen(true);
    }
  }, []);

  const resetSearchFilters = useCallback(() => {
    setSearchQuery('');
    setFilterTag('All');
  }, []);

  return {
    drawerOpen,
    setDrawerOpen,
    notesOpen,
    setNotesOpen,
    depsPopoverOpen,
    setDepsPopoverOpen,
    settingsOpen,
    setSettingsOpen,
    settingsTab,
    commandPaletteOpen,
    setCommandPaletteOpen,
    shortcutsOpen,
    setShortcutsOpen,
    focusMode,
    setFocusMode,
    dockCollapsed,
    setDockCollapsed,
    searchQuery,
    setSearchQuery,
    filterTag,
    setFilterTag,
    toastMsg,
    focusAtlasSearch,
    searchInputRef,
    showToast,
    closeDrawer,
    handleOpenSettings,
    handleOpenCommandPalette,
    handleOpenShortcuts,
    handleFocusAtlasSearch,
    resetSearchFilters,
  };
}
