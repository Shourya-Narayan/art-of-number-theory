import { useCallback, useEffect, useMemo, useState } from 'react';
import type { DockStepSummary } from '../components/StoryDock';
import type { WhiteboardCanvasHandle } from '../components/WhiteboardCanvas';
import type { LiveViewMode, ProofItemData } from '../data/types';
import { clamp } from '../engine/math/core';
import type { ProofModule } from '../types/proof';
import { shouldDefaultPracticeMode, type LoadedProof } from './useProofNavigation';

const SPEED_PRESETS = [0.25, 0.5, 1, 1.5, 2];

interface UsePlaybackControllerOptions {
  initial: LoadedProof;
  learnerKey?: string;
  activeItem: ProofItemData;
  liveModule: ProofModule | null;
  liveViewMode: LiveViewMode;
  altSolIdx: number;
  param: number;
  extra: Record<string, number>;
  showGeometryCanvas: boolean;
  speed: number;
  setSpeed: React.Dispatch<React.SetStateAction<number>>;
  canvasRef: React.RefObject<WhiteboardCanvasHandle | null>;
  setPlayProgressDom: (p: number) => void;
}

export function usePlaybackController({
  initial,
  learnerKey,
  activeItem,
  liveModule,
  liveViewMode,
  altSolIdx,
  param,
  extra,
  showGeometryCanvas,
  speed,
  setSpeed,
  canvasRef,
  setPlayProgressDom,
}: UsePlaybackControllerOptions) {
  const [stepIdx, setStepIdx] = useState<number>(initial.stepIdx);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [replayNonce, setReplayNonce] = useState<number>(0);
  const [sessionResetKey, setSessionResetKey] = useState<number>(0);

  // Practice Mode state (ON by default for WE/L1/L2/L3, OFF for Def/Thm/Lem/Ref)
  const [practiceMode, setPracticeMode] = useState<boolean>(() =>
    shouldDefaultPracticeMode(initial.item)
  );
  const [keyIdeaVisible, setKeyIdeaVisible] = useState<boolean>(false);
  const [solutionRevealed, setSolutionRevealed] = useState<boolean>(initial.stepIdx > 0);
  const [revealAllSteps, setRevealAllSteps] = useState<boolean>(false);
  const [previousLearner, setPreviousLearner] = useState(learnerKey);

  // Start a fresh attempt before rendering another learner's board. The initial
  // Firebase session restore must preserve the step from the incoming deep link.
  if (learnerKey !== previousLearner) {
    setPreviousLearner(learnerKey);
    if (previousLearner !== undefined || learnerKey === 'private') {
      setStepIdx(0);
      setIsPlaying(false);
      setPracticeMode(shouldDefaultPracticeMode(activeItem));
      setKeyIdeaVisible(false);
      setSolutionRevealed(false);
      setRevealAllSteps(false);
      setSessionResetKey((key) => key + 1);
    }
  }

  const isLiveItem = liveModule !== null;

  // Active algebraic steps (main solution vs alt solution)
  const activeAlgebraicSteps = useMemo(() => {
    if (altSolIdx > 0 && activeItem.altSolutions?.[altSolIdx - 1]) {
      return activeItem.altSolutions[altSolIdx - 1].steps;
    }
    return activeItem.steps;
  }, [activeItem, altSolIdx]);

  // Unified StoryDock steps: canvas steps in LIVE Visual mode, algebraic steps in Algebraic/Split mode
  const useCanvasSteps = isLiveItem && liveViewMode === 'visual';
  const dockSteps: DockStepSummary[] = useMemo(() => {
    if (useCanvasSteps && liveModule) {
      return liveModule.steps.map((s) => ({
        label: s.label,
        isResult: s.isResult,
        chips: s.chips(param, extra),
      }));
    }
    return activeAlgebraicSteps.map((s, idx) => ({
      label: s.label,
      isResult: idx === activeAlgebraicSteps.length - 1,
      chips: s.chips || [],
      fallbackLatex: s.math?.[0],
      tag: s.tag,
    }));
  }, [useCanvasSteps, liveModule, param, extra, activeAlgebraicSteps]);

  const totalSteps = Math.max(1, dockSteps.length);
  const clampedStepIdx = clamp(stepIdx, 0, totalSteps - 1);

  // Playback timer for Algebraic / Split mode (when canvas RAF isn't driving steps)
  useEffect(() => {
    if (!isPlaying || useCanvasSteps) return;
    const baseMs = activeAlgebraicSteps[clampedStepIdx]?.duration ?? 2800;
    const durMs = Math.max(500, baseMs / Math.max(0.25, speed));
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const frac = clamp((now - start) / durMs, 0, 1);
      setPlayProgressDom(clamp((clampedStepIdx + frac) / totalSteps, 0, 1));
      if (frac >= 1) {
        if (clampedStepIdx < totalSteps - 1) {
          setSolutionRevealed(true);
          setStepIdx((prev) => Math.min(totalSteps - 1, prev + 1));
        } else {
          setIsPlaying(false);
        }
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    isPlaying,
    useCanvasSteps,
    clampedStepIdx,
    totalSteps,
    speed,
    activeAlgebraicSteps,
    setPlayProgressDom,
  ]);

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const resetForProof = useCallback(
    (nextItem: ProofItemData, nextStepIdx: number) => {
      setStepIdx(nextStepIdx);
      setPracticeMode(shouldDefaultPracticeMode(nextItem));
      setKeyIdeaVisible(false);
      setSolutionRevealed(nextStepIdx > 0);
      setRevealAllSteps(false);
      setIsPlaying(false);
      setPlayProgressDom(0);
      setSessionResetKey((k) => k + 1);
    },
    [setPlayProgressDom]
  );

  const jumpToStep = useCallback(
    (targetIdx: number) => {
      const clamped = clamp(targetIdx, 0, totalSteps - 1);
      if (!useCanvasSteps && practiceMode && !solutionRevealed) {
        setSolutionRevealed(true);
      }
      if (clamped === clampedStepIdx) return;
      const isAdjacentForward = clamped === clampedStepIdx + 1;
      if (!isAdjacentForward && showGeometryCanvas) {
        canvasRef.current?.snapshotForTransition(200);
      }
      setStepIdx(clamped);
      setIsPlaying(false);
    },
    [
      useCanvasSteps,
      totalSteps,
      clampedStepIdx,
      showGeometryCanvas,
      practiceMode,
      solutionRevealed,
      canvasRef,
    ]
  );

  const handlePrevStep = useCallback(() => {
    if (clampedStepIdx > 0) jumpToStep(clampedStepIdx - 1);
  }, [clampedStepIdx, jumpToStep]);

  const handleNextStep = useCallback(() => {
    if (!useCanvasSteps && practiceMode && !solutionRevealed) {
      setSolutionRevealed(true);
      setStepIdx(0);
      return;
    }
    if (clampedStepIdx < totalSteps - 1) jumpToStep(clampedStepIdx + 1);
  }, [
    useCanvasSteps,
    practiceMode,
    solutionRevealed,
    clampedStepIdx,
    totalSteps,
    jumpToStep,
  ]);

  const handleTogglePlay = useCallback(() => {
    if (!useCanvasSteps && practiceMode && !solutionRevealed) {
      setSolutionRevealed(true);
      setStepIdx(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => {
      if (!prev && clampedStepIdx >= totalSteps - 1) {
        if (showGeometryCanvas) canvasRef.current?.snapshotForTransition(200);
        setStepIdx(0);
        setReplayNonce((n) => n + 1);
      }
      return !prev;
    });
  }, [
    useCanvasSteps,
    practiceMode,
    solutionRevealed,
    clampedStepIdx,
    totalSteps,
    showGeometryCanvas,
    canvasRef,
  ]);

  const handleReplay = useCallback(() => {
    if (showGeometryCanvas) canvasRef.current?.snapshotForTransition(200);
    if (!useCanvasSteps) setSolutionRevealed(true);
    setStepIdx(0);
    setReplayNonce((n) => n + 1);
    setIsPlaying(true);
  }, [useCanvasSteps, showGeometryCanvas, canvasRef]);

  const handleStepAutoAdvance = useCallback(() => {
    setStepIdx((prev) => Math.min(totalSteps - 1, prev + 1));
  }, [totalSteps]);

  const handlePlaybackDone = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleTogglePractice = useCallback(() => {
    setPracticeMode((prev) => {
      const next = !prev;
      if (next) {
        setSolutionRevealed(false);
        setRevealAllSteps(false);
        setKeyIdeaVisible(false);
        setStepIdx(0);
        setIsPlaying(false);
      }
      return next;
    });
  }, []);

  const handleCycleSpeed = useCallback(() => {
    setSpeed((curr) => {
      const idx = SPEED_PRESETS.findIndex((s) => Math.abs(s - curr) < 0.02);
      return SPEED_PRESETS[(idx + 1) % SPEED_PRESETS.length];
    });
  }, [setSpeed]);

  const handleNudgeSpeed = useCallback(
    (delta: number) => {
      setSpeed((curr) => clamp(Math.round((curr + delta) * 100) / 100, 0.25, 2));
    },
    [setSpeed]
  );

  const handleStartStepping = useCallback(() => {
    setSolutionRevealed(true);
    setStepIdx(0);
  }, []);

  const handleRevealAll = useCallback(() => {
    setKeyIdeaVisible(true);
    setSolutionRevealed(true);
    setRevealAllSteps(true);
    setStepIdx(totalSteps - 1);
  }, [totalSteps]);

  const resetPlayback = useCallback(() => {
    setStepIdx(0);
    setIsPlaying(false);
    setReplayNonce((n) => n + 1);
  }, []);

  return {
    stepIdx,
    setStepIdx,
    clampedStepIdx,
    totalSteps,
    isPlaying,
    setIsPlaying,
    replayNonce,
    sessionResetKey,
    practiceMode,
    keyIdeaVisible,
    setKeyIdeaVisible,
    solutionRevealed,
    revealAllSteps,
    activeAlgebraicSteps,
    useCanvasSteps,
    dockSteps,
    stopPlayback,
    resetForProof,
    resetPlayback,
    jumpToStep,
    handlePrevStep,
    handleNextStep,
    handleTogglePlay,
    handleReplay,
    handleStepAutoAdvance,
    handlePlaybackDone,
    handleTogglePractice,
    handleCycleSpeed,
    handleNudgeSpeed,
    handleStartStepping,
    handleRevealAll,
  };
}
