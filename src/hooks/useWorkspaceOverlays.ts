import { useCallback, useEffect, useRef, useState } from 'react';
import type { SettingsTabId } from '../components/SettingsModal';
import type { AtlasFilterTag } from '../data/types';

/** Owns workspace drawers, settings dialog, search filters, snap indicators, and transient toast state. */
export function useWorkspaceOverlays(learnerKey?: string) {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [depsPopoverOpen, setDepsPopoverOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTabId>('appearance');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth <= 640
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
    setSearchQuery('');
    setFilterTag('All');
    setToastMsg(null);
  }

  const focusAtlasSearch = useRef(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 1900);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setDockCollapsed(false);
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
    if (!drawerOpen) focusAtlasSearch.current = false;
  }, [drawerOpen]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const handleOpenSettings = useCallback((tab: SettingsTabId = 'appearance') => {
    setDrawerOpen(false);
    setNotesOpen(false);
    setDepsPopoverOpen(false);
    setSettingsTab(tab);
    setSettingsOpen(true);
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
    handleFocusAtlasSearch,
    resetSearchFilters,
  };
}
