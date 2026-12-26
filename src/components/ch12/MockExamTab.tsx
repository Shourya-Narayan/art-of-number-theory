import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import type { ContentId } from '../../data/contentIdentity';
import { loadProof } from '../../data/loadProof';
import type { ProofItemData, ProofSummary } from '../../data/types';
import type { LearningEventInput } from '../../engine/learningHistory';
import type { ItemMasteryState } from '../../engine/mastery';
import {
  buildMockExamReport,
  createMockExamSession,
  gradeMockExamQuestion,
  markMockExamResultsCommitted,
  MOCK_EXAM_PRESET_SPECS,
  revealMockExamHint,
  submitMockExam,
  switchMockExamQuestion,
  tickMockExamTimer,
  toggleMockExamFlag,
  toggleMockExamPause,
  updateMockExamScratchpad,
  type MockExamGrade,
  type MockExamPresetId,
  type MockExamSessionState,
} from '../../engine/mockExam';
import type { ProofGraphIndex } from '../../engine/proofGraph';
import type { AdaptiveRevisionPlan, RevisionPyqRef } from '../../engine/revisionPlanner';
import type { CreateCustomGuidedSessionParams } from '../../engine/sessionLifecycle';
import { MathBlock, MathText } from '../MathText';
import { StatementDiagram } from '../StatementDiagram';
import { StructuredMathText } from '../StructuredMathText';

interface MockExamTabProps {
  studyItems: readonly ProofSummary[];
  pyqEntries: readonly RevisionPyqRef[];
  revisionPlan: AdaptiveRevisionPlan;
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>;
  graph: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey' | 'usedByByKey'>;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onRecordExamEvents?: (events: readonly LearningEventInput[]) => void;
  onJumpTo: (chapter: number, id: string) => void;
}

function formatClock(totalSec: number): string {
  const neg = totalSec < 0;
  const abs = Math.abs(Math.trunc(totalSec));
  const mins = Math.floor(abs / 60);
  const secs = abs % 60;
  return `${neg ? '+' : ''}${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatShortDuration(totalSec: number): string {
  const safe = Math.max(0, Math.trunc(totalSec));
  if (safe < 60) return `${safe}s`;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

const GRADE_OPTIONS: ReadonlyArray<{
  value: MockExamGrade;
  label: string;
  points: string;
  activeClass: string;
}> = [
  {
    value: 'solved_independent',
    label: 'Solved Cleanly',
    points: '1.0 pt',
    activeClass: 'bg-[var(--green-soft)] text-[var(--green)] border-[var(--green)]/50',
  },
  {
    value: 'solved_with_hints',
    label: 'Partial / Hints',
    points: '0.5 pt',
    activeClass: 'bg-[var(--gold-soft)] text-[var(--gold)] border-[var(--gold)]/50',
  },
  {
    value: 'revealed_solution',
    label: 'Stuck / Missed',
    points: '0 pt',
    activeClass: 'bg-[var(--red-soft)] text-[var(--red)] border-[var(--red)]/50',
  },
  {
    value: 'skipped',
    label: 'Blank',
    points: '0 pt',
    activeClass: 'bg-[var(--btn-hover)] text-[var(--ink)] border-[var(--island-border)]',
  },
];

export const MockExamTab = memo(function MockExamTab({
  studyItems,
  pyqEntries,
  revisionPlan,
  masteryById,
  graph,
  onStartCustomSession,
  onRecordExamEvents,
  onJumpTo,
}: MockExamTabProps) {
  const [selectedPreset, setSelectedPreset] = useState<MockExamPresetId>('isi_uga_sprint');
  const [paperSeed, setPaperSeed] = useState<number>(1);
  const [session, setSession] = useState<MockExamSessionState | null>(null);
  const [loadedItems, setLoadedItems] = useState<Record<string, ProofItemData>>({});
  const [loadErrors, setLoadErrors] = useState<Record<string, string>>({});
  const [retryNonce, setRetryNonce] = useState<number>(0);

  const sessionRef = useRef<MockExamSessionState | null>(session);
  sessionRef.current = session;
  const loadedItemsRef = useRef<Record<string, ProofItemData>>(loadedItems);
  loadedItemsRef.current = loadedItems;
  const inFlightIdsRef = useRef<Set<string>>(new Set());

  // Tick live exam clock every foreground second while in_progress and unpaused.
  const isClockRunning = Boolean(session && session.phase === 'in_progress' && !session.paused);
  useEffect(() => {
    if (!isClockRunning) return;
    const id = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      setSession((curr) => (curr ? tickMockExamTimer(curr, 1) : curr));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isClockRunning]);

  // Load full ProofItemData for the active question (and all questions in review room).
  // Key strictly on examId, phase, activeQuestionCid, and retryNonce so 1s clock ticks
  // and scratchpad edits never cancel in-flight fetches or trigger offline retry loops.
  const activeQuestion = session ? session.questions[session.activeIndex] ?? null : null;
  const activeQuestionCid = activeQuestion?.contentId ?? null;
  const sessionPhase = session?.phase ?? null;
  const sessionExamId = session?.examId ?? null;

  useEffect(() => {
    const currentSession = sessionRef.current;
    if (!currentSession || !sessionExamId) return;
    let cancelled = false;
    const targets =
      sessionPhase === 'review'
        ? currentSession.questions
        : activeQuestionCid
          ? currentSession.questions.filter((q) => q.contentId === activeQuestionCid)
          : [];

    for (const q of targets) {
      if (loadedItemsRef.current[q.contentId] || inFlightIdsRef.current.has(q.contentId)) {
        continue;
      }
      inFlightIdsRef.current.add(q.contentId);
      loadProof(q.item)
        .then(({ item }) => {
          inFlightIdsRef.current.delete(q.contentId);
          if (cancelled || sessionRef.current?.examId !== sessionExamId) return;
          setLoadedItems((prev) =>
            prev[q.contentId] ? prev : { ...prev, [q.contentId]: item }
          );
          setLoadErrors((prev) => {
            if (!prev[q.contentId]) return prev;
            const next = { ...prev };
            delete next[q.contentId];
            return next;
          });
        })
        .catch(() => {
          inFlightIdsRef.current.delete(q.contentId);
          if (cancelled || sessionRef.current?.examId !== sessionExamId) return;
          setLoadErrors((prev) => ({
            ...prev,
            [q.contentId]: `Unable to load Ch.${q.item.chapter} ${q.item.badge}. Save Chapter ${q.item.chapter} offline or reconnect.`,
          }));
        });
    }

    return () => {
      cancelled = true;
    };
  }, [sessionExamId, sessionPhase, activeQuestionCid, retryNonce]);

  const report = useMemo(() => {
    if (!session || session.phase !== 'review') return null;
    return buildMockExamReport({
      session,
      masteryById,
      graph,
      nowMs: session.submittedAtMs ?? Date.now(),
    });
  }, [session, masteryById, graph]);

  const handleStartExam = () => {
    const next = createMockExamSession({
      preset: selectedPreset,
      items: studyItems,
      pyqEntries,
      pyqPriorities: revisionPlan.pyqPriorities,
      seed: paperSeed,
      nowMs: Date.now(),
    });
    if (next) {
      inFlightIdsRef.current.clear();
      setLoadErrors({});
      setSession(next);
    }
  };

  const handleCommitGrades = () => {
    if (!session || !report || session.resultsCommitted || report.eventsToRecord.length === 0) {
      return;
    }
    onRecordExamEvents?.(report.eventsToRecord);
    setSession((curr) => (curr ? markMockExamResultsCommitted(curr) : curr));
  };

  // 1. Setup Lobby
  if (!session) {
    const activeSpec =
      MOCK_EXAM_PRESET_SPECS.find((s) => s.id === selectedPreset) ??
      MOCK_EXAM_PRESET_SPECS[0];

    return (
      <div className="space-y-3" data-testid="mock-exam-setup">
        <div className="sketch-card px-4 py-3.5 space-y-3">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="proof-badge">Exam Hall</span>
                <span className="text-[11px] font-bold text-[var(--accent)] bg-[var(--accent-soft)] px-2 py-0.5 rounded-md border border-[var(--accent-border)] inline-flex items-center gap-1">
                  <ShieldCheck size={11} />
                  <span>Spoiler-Locked Mode</span>
                </span>
              </div>
              <h3 className="text-[15.5px] font-bold text-[var(--ink)] mt-1 mb-0.5">
                Timed ISI &amp; CMI Mock Paper Simulator
              </h3>
              <p className="text-[12px] text-[var(--muted)] m-0 leading-relaxed">
                Practice real archived problems under exam pacing. Proof steps, key ideas, and
                theorem links stay locked until you submit the paper for honest self-grading.
              </p>
            </div>
          </div>

          {/* 4 Preset Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {MOCK_EXAM_PRESET_SPECS.map((spec) => {
              const isSelected = selectedPreset === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  data-exam-preset={spec.id}
                  onClick={() => setSelectedPreset(spec.id)}
                  className={`text-left rounded-xl p-3 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-soft)]/70 border-[var(--accent)]'
                      : 'bg-[var(--bg)] border-[var(--island-border)] hover:border-[var(--accent-border)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-bold text-[var(--ink)]">{spec.title}</span>
                    <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[var(--island-bg)] text-[var(--accent)] border border-[var(--accent-border)]">
                      {spec.examBadge}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[var(--muted)] mt-1 mb-2 leading-relaxed">
                    {spec.description}
                  </p>
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-[var(--ink)]">
                    <span className="inline-flex items-center gap-1">
                      <Award size={11} className="text-[var(--gold)]" />
                      {spec.questionCount} unique problems
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} className="text-[var(--blue)]" />
                      {spec.durationMinutes} min
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Paper Set Selector & Launch */}
          <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-[var(--island-border)]/70">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11.5px] font-semibold text-[var(--muted)] mr-1">
                Paper Set:
              </span>
              {[1, 2, 3, 4, 5].map((seedNum) => (
                <button
                  key={seedNum}
                  type="button"
                  onClick={() => setPaperSeed(seedNum)}
                  className={`step-pill ${paperSeed === seedNum ? 'active' : ''}`}
                >
                  Set {String.fromCharCode(64 + seedNum)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPaperSeed((prev) => (prev % 25) + 1)}
                className="step-pill"
                title="Cycle to another deterministic problem draw"
              >
                <RefreshCw size={10} />
                <span>Next Draw</span>
              </button>
            </div>

            <button
              type="button"
              id="startMockExamBtn"
              onClick={handleStartExam}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12.5px] font-bold bg-[var(--accent)] text-white shadow-sm cursor-pointer hover:opacity-95 transition-opacity"
            >
              <Play size={13} />
              <span>
                Begin {activeSpec.shortLabel} ({activeSpec.durationMinutes}m)
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Active Timed Exam Hall (Strictly Spoiler-Free)
  if (session.phase === 'in_progress' && activeQuestion) {
    const remainingSec = session.durationSec - session.elapsedTotalSec;
    const isOvertime = remainingSec < 0;
    const isLowTime = !isOvertime && remainingSec <= 300;
    const loadedItem = loadedItems[activeQuestion.contentId];
    const loadErr = loadErrors[activeQuestion.contentId];
    const draftedCount = session.questions.filter((q) => q.scratchpad.trim().length > 0).length;

    return (
      <div className="space-y-3" data-testid="mock-exam-active">
        {/* Sticky Timer & Transport Bar */}
        <div className="sketch-card px-3.5 py-2.5 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="proof-badge">{session.title}</span>
            <span
              data-testid="mock-exam-clock"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[13px] font-bold tabular-nums border ${
                isOvertime
                  ? 'bg-[var(--red-soft)] text-[var(--red)] border-[var(--red)]/40'
                  : isLowTime
                    ? 'bg-[var(--gold-soft)] text-[var(--gold)] border-[var(--gold)]/40'
                    : 'bg-[var(--bg)] text-[var(--ink)] border-[var(--island-border)]'
              }`}
            >
              <Clock size={13} />
              <span>{isOvertime ? `Overtime ${formatClock(remainingSec)}` : formatClock(remainingSec)}</span>
            </span>
            <span className="text-[11px] font-semibold text-[var(--muted)]">
              Drafted {draftedCount}/{session.questions.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              id="pauseMockExamBtn"
              onClick={() => setSession((curr) => (curr ? toggleMockExamPause(curr) : curr))}
              className="step-pill"
            >
              {session.paused ? <Play size={11} /> : <Pause size={11} />}
              <span>{session.paused ? 'Resume Clock' : 'Pause'}</span>
            </button>
            <button
              type="button"
              id="submitMockExamBtn"
              onClick={() => setSession((curr) => (curr ? submitMockExam(curr, Date.now()) : curr))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-bold bg-[var(--accent)] text-white cursor-pointer"
            >
              <Send size={11} />
              <span>Submit Paper &amp; Grade</span>
            </button>
            <button
              type="button"
              onClick={() => setSession(null)}
              className="step-pill text-[var(--muted)]"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Question Strip */}
        <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Exam questions">
          {session.questions.map((q, idx) => {
            const isCur = idx === session.activeIndex;
            const hasDraft = q.scratchpad.trim().length > 0;
            return (
              <button
                key={q.contentId}
                type="button"
                role="tab"
                aria-selected={isCur}
                onClick={() =>
                  setSession((curr) => (curr ? switchMockExamQuestion(curr, idx) : curr))
                }
                className={`step-pill ${isCur ? 'active' : ''}`}
              >
                <span>Q{idx + 1}</span>
                {hasDraft && <span className="text-[var(--green)] font-bold">·</span>}
                {q.hintRevealed && <Lightbulb size={10} className="text-[var(--gold)]" />}
                {q.flagged && <Flag size={10} className="text-[var(--gold)]" />}
              </button>
            );
          })}
        </div>

        {/* Active Problem Card (Zero Spoilers) */}
        <div className="sketch-card px-4 py-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap border-b border-[var(--island-border)]/70 pb-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="proof-badge">
                Question {activeQuestion.index + 1} of {session.questions.length}
              </span>
              <span className="text-[11.5px] font-bold text-[var(--accent)]">
                {activeQuestion.pyqLabel}
              </span>
              <span className="text-[11px] font-semibold text-[var(--muted)] tabular-nums">
                Time on Q{activeQuestion.index + 1}: {formatShortDuration(activeQuestion.elapsedSec)}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setSession((curr) =>
                  curr ? toggleMockExamFlag(curr, activeQuestion.index) : curr
                )
              }
              className={`step-pill ${activeQuestion.flagged ? 'active' : ''}`}
            >
              <Flag size={11} />
              <span>{activeQuestion.flagged ? 'Flagged' : 'Flag for Review'}</span>
            </button>
          </div>

          {session.paused ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-[14px] font-bold text-[var(--ink)] m-0">Exam Clock Paused</p>
              <p className="text-[12px] text-[var(--muted)] m-0">
                Problem statement hidden while paused so timing stays honest.
              </p>
              <button
                type="button"
                onClick={() => setSession((curr) => (curr ? toggleMockExamPause(curr) : curr))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[var(--accent)] text-white cursor-pointer"
              >
                <Play size={12} />
                <span>Resume Exam</span>
              </button>
            </div>
          ) : loadErr ? (
            <div role="alert" className="rounded-xl p-3 bg-[var(--red-soft)]/50 border border-[var(--red)]/30 space-y-2">
              <p className="text-[12px] text-[var(--red)] font-semibold m-0">{loadErr}</p>
              <button
                type="button"
                onClick={() => setRetryNonce((n) => n + 1)}
                className="step-pill"
              >
                Retry Loading Question
              </button>
            </div>
          ) : !loadedItem ? (
            <p role="status" className="text-[12.5px] text-[var(--muted)] py-6 text-center m-0">
              Loading problem statement…
            </p>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl p-3.5 bg-[var(--bg)] border border-[var(--island-border)] text-[14px] text-[var(--ink)] leading-relaxed">
                <StructuredMathText text={loadedItem.statement} disableLinks />
                {loadedItem.statementDiagram && (
                  <StatementDiagram kind={loadedItem.statementDiagram} />
                )}
              </div>

              {loadedItem.hint && (
                activeQuestion.hintRevealed ? (
                  <div
                    data-testid="mock-exam-hint-callout"
                    className="rounded-xl px-3.5 py-2.5 bg-[var(--gold-soft)]/70 border border-[var(--gold)]/40 text-[12.5px] text-[var(--ink)] leading-relaxed space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[var(--gold)]">
                        <Lightbulb size={12} />
                        <span>Opening Hint (Spoiler-Free)</span>
                      </span>
                      <span className="text-[10.5px] font-semibold text-[var(--muted)]">
                        Max grade capped at 0.5 pt
                      </span>
                    </div>
                    <div>
                      <MathText text={loadedItem.hint} disableLinks />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      id="revealMockExamHintBtn"
                      onClick={() =>
                        setSession((curr) =>
                          curr ? revealMockExamHint(curr, activeQuestion.index) : curr
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold bg-[var(--gold-soft)]/70 text-[var(--gold)] border border-[var(--gold)]/40 cursor-pointer hover:opacity-95"
                    >
                      <Lightbulb size={12} />
                      <span>Need a Nudge? Reveal Hint (caps Q at 0.5 pt)</span>
                    </button>
                    <span className="text-[11px] text-[var(--muted)]">
                      Key Idea and full proof remain locked until submission.
                    </span>
                  </div>
                )
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor={`exam-scratchpad-${activeQuestion.index}`}
                  className="block text-[11.5px] font-bold text-[var(--muted)] uppercase tracking-wide"
                >
                  Working Scratchpad (kept in session for grading)
                </label>
                <textarea
                  id={`exam-scratchpad-${activeQuestion.index}`}
                  value={activeQuestion.scratchpad}
                  onChange={(e) =>
                    setSession((curr) =>
                      curr
                        ? updateMockExamScratchpad(curr, activeQuestion.index, e.target.value)
                        : curr
                    )
                  }
                  rows={5}
                  placeholder="Outline your key claim, modulus choice, valuation bound, or final answer here…"
                  className="w-full rounded-xl p-3 text-[12.5px] bg-[var(--bg)] border border-[var(--island-border)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)] resize-y"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--island-border)]/70">
            <button
              type="button"
              disabled={activeQuestion.index === 0}
              onClick={() =>
                setSession((curr) =>
                  curr ? switchMockExamQuestion(curr, activeQuestion.index - 1) : curr
                )
              }
              className="step-pill disabled:opacity-45"
            >
              Previous Question
            </button>
            {activeQuestion.index < session.questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setSession((curr) =>
                    curr ? switchMockExamQuestion(curr, activeQuestion.index + 1) : curr
                  )
                }
                className="step-pill active"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setSession((curr) => (curr ? submitMockExam(curr, Date.now()) : curr))
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-bold bg-[var(--accent)] text-white cursor-pointer"
              >
                <Send size={11} />
                <span>Submit &amp; Reveal Solutions</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. Post-Submission Grading & Diagnostic Report Room
  return (
    <div className="space-y-3" data-testid="mock-exam-review">
      {report && (
        <div className="sketch-card px-4 py-3.5 space-y-3">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="proof-badge">Exam Report</span>
                <span className="text-[12px] font-bold text-[var(--accent)]">{session.title}</span>
              </div>
              <h3 className="text-[15.5px] font-bold text-[var(--ink)] mt-1 mb-0">
                Grade Each Solution Honestly to Update Mastery &amp; Revision Queue
              </h3>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {onRecordExamEvents && (
                <button
                  type="button"
                  id="commitMockExamGradesBtn"
                  disabled={session.resultsCommitted || report.gradedCount === 0}
                  onClick={handleCommitGrades}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-bold bg-[var(--accent)] text-white cursor-pointer disabled:opacity-50"
                >
                  <CheckCircle2 size={12} />
                  <span>
                    {session.resultsCommitted
                      ? 'Saved to Mastery History'
                      : `Save ${report.gradedCount}/${report.totalQuestions} Grades to History`}
                  </span>
                </button>
              )}
              {onStartCustomSession && report.repairSessionInput && (
                <button
                  type="button"
                  id="launchMockExamRepairBtn"
                  onClick={() => onStartCustomSession(report.repairSessionInput!)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-bold bg-[var(--gold-soft)] text-[var(--gold)] border border-[var(--gold)]/40 cursor-pointer"
                >
                  <Sparkles size={12} />
                  <span>Repair Weak Spots ({report.repairSessionInput.entries.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSession(null)}
                className="step-pill"
              >
                <RotateCcw size={11} />
                <span>New Paper</span>
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
              <div className="text-[10.5px] font-bold uppercase text-[var(--muted)]">Score</div>
              <div className="text-[18px] font-bold text-[var(--accent)] tabular-nums">
                {report.earnedPoints}/{report.maxPoints} ({report.scorePct}%)
              </div>
              <div className="text-[10.5px] text-[var(--muted)]">
                {report.gradedCount}/{report.totalQuestions} graded
              </div>
            </div>
            <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
              <div className="text-[10.5px] font-bold uppercase text-[var(--muted)]">Time Used</div>
              <div className="text-[18px] font-bold text-[var(--ink)] tabular-nums">
                {formatShortDuration(report.elapsedTotalSec)}
              </div>
              <div className="text-[10.5px] text-[var(--muted)]">
                Avg {formatShortDuration(report.avgSecPerQuestion)}/Q
              </div>
            </div>
            <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
              <div className="text-[10.5px] font-bold uppercase text-[var(--muted)]">Clean Solves</div>
              <div className="text-[18px] font-bold text-[var(--green)] tabular-nums">
                {report.solvedCleanCount}
              </div>
              <div className="text-[10.5px] text-[var(--muted)]">
                {report.partialHintCount} partial
                {report.hintsUsedCount > 0 ? ` · ${report.hintsUsedCount} hints` : ''}
              </div>
            </div>
            <div className="rounded-xl p-2.5 bg-[var(--bg)] border border-[var(--island-border)]">
              <div className="text-[10.5px] font-bold uppercase text-[var(--muted)]">Needs Repair</div>
              <div className="text-[18px] font-bold text-[var(--red)] tabular-nums">
                {report.missedCount + report.blankCount}
              </div>
              <div className="text-[10.5px] text-[var(--muted)]">
                {report.missedCount} missed · {report.blankCount} blank
              </div>
            </div>
          </div>

          {/* Technique Breakdown */}
          {report.byTechnique.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
                Technique Diagnostic Breakdown
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {report.byTechnique.map((row) => (
                  <div
                    key={row.key}
                    className="rounded-lg px-2.5 py-1.5 bg-[var(--bg)] border border-[var(--island-border)] flex items-center justify-between gap-2 text-[11.5px]"
                  >
                    <span className="font-semibold text-[var(--ink)] truncate">{row.label}</span>
                    <span className="font-bold tabular-nums text-[var(--muted)] shrink-0">
                      {row.graded > 0 ? `${row.accuracyPct}%` : 'Ungraded'} ({row.total}Q)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Individual Question Solutions & Self-Grading */}
      <div className="space-y-2.5">
        {session.questions.map((q) => {
          const loadedItem = loadedItems[q.contentId];
          return (
            <div key={q.contentId} className="sketch-card px-4 py-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap border-b border-[var(--island-border)]/70 pb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="proof-badge">Q{q.index + 1}</span>
                  <span className="text-[12.5px] font-bold text-[var(--ink)]">
                    {q.pyqLabel} · Ch.{q.item.chapter} {q.item.badge}
                  </span>
                  <span className="text-[11px] text-[var(--muted)] tabular-nums">
                    ({formatShortDuration(q.elapsedSec)})
                  </span>
                  {q.hintRevealed && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[var(--gold-soft)] text-[var(--gold)] border border-[var(--gold)]/35">
                      <Lightbulb size={10} />
                      <span>Hint Used</span>
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onJumpTo(q.item.chapter, q.item.id)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] cursor-pointer"
                >
                  <span>Open #ch{q.item.chapter}/{q.item.id}</span>
                  <ExternalLink size={10} />
                </button>
              </div>

              {/* Self-grade selector */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-[var(--muted)] mr-1">Your Grade:</span>
                {GRADE_OPTIONS.map((opt) => {
                  const selected = q.selfGrade === opt.value;
                  const blockedByHint = q.hintRevealed && opt.value === 'solved_independent';
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={session.resultsCommitted || blockedByHint}
                      title={
                        blockedByHint
                          ? 'Hint was revealed during the exam; max grade is Partial / Hints (0.5 pt).'
                          : undefined
                      }
                      onClick={() =>
                        setSession((curr) =>
                          curr ? gradeMockExamQuestion(curr, q.index, opt.value) : curr
                        )
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
                        selected
                          ? opt.activeClass
                          : 'bg-[var(--bg)] text-[var(--muted)] border-[var(--island-border)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {opt.value === 'solved_independent' && <CheckCircle2 size={11} />}
                      {opt.value === 'solved_with_hints' && <HelpCircle size={11} />}
                      {opt.value === 'revealed_solution' && <XCircle size={11} />}
                      {opt.value === 'skipped' && <AlertTriangle size={11} />}
                      <span>{opt.label}</span>
                      <span className="opacity-70">({opt.points})</span>
                    </button>
                  );
                })}
              </div>

              {q.scratchpad.trim() && (
                <div className="rounded-lg px-3 py-2 bg-[var(--btn-hover)]/60 border border-[var(--island-border)]">
                  <div className="text-[10.5px] font-bold uppercase text-[var(--muted)] mb-1">
                    Your Scratchpad
                  </div>
                  <p className="text-[12px] text-[var(--ink)] whitespace-pre-wrap m-0">
                    {q.scratchpad}
                  </p>
                </div>
              )}

              {loadedItem ? (
                <div className="space-y-2.5">
                  <div className="text-[13px] text-[var(--ink)] leading-relaxed">
                    <StructuredMathText text={loadedItem.statement} />
                  </div>
                  {loadedItem.hint && (
                    <div className="rounded-lg px-3 py-2 bg-[var(--gold-soft)]/55 border border-[var(--gold)]/30 text-[12px] text-[var(--ink)]">
                      <strong className="text-[var(--gold)] mr-1">Opening Hint:</strong>
                      <MathText text={loadedItem.hint} />
                    </div>
                  )}
                  <div className="rounded-lg px-3 py-2 bg-[var(--blue)]/8 border border-[var(--blue)]/25 text-[12px] text-[var(--ink)]">
                    <strong className="text-[var(--blue)] mr-1">Key Idea:</strong>
                    <MathText text={loadedItem.keyIdea} />
                  </div>
                  <div className="space-y-1.5">
                    {loadedItem.steps.map((st, sIdx) => (
                      <div
                        key={`${q.contentId}-step-${sIdx}`}
                        className="rounded-lg px-3 py-2 bg-[var(--bg)] border border-[var(--island-border)]/80 text-[12px] space-y-1"
                      >
                        <div className="font-bold text-[var(--ink)]">{st.label}</div>
                        <div className="text-[var(--muted)] leading-relaxed">
                          <MathText text={st.note} />
                        </div>
                        {st.math && st.math.length > 0 && (
                          <div className="space-y-1 pt-0.5">
                            {st.math.map((expr, mIdx) => (
                              <MathBlock key={mIdx} latex={expr} />
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg px-3 py-2 bg-[var(--gold-soft)]/70 border border-[var(--gold)]/30 text-[12px] text-[var(--ink)]">
                    <strong className="text-[var(--gold)] mr-1">Takeaway:</strong>
                    <MathText text={loadedItem.takeaway} />
                  </div>
                </div>
              ) : loadErrors[q.contentId] ? (
                <div role="alert" className="rounded-xl p-3 bg-[var(--red-soft)]/50 border border-[var(--red)]/30 space-y-2">
                  <p className="text-[12px] text-[var(--red)] font-semibold m-0">
                    {loadErrors[q.contentId]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setRetryNonce((n) => n + 1)}
                    className="step-pill"
                  >
                    Retry Loading Solution
                  </button>
                </div>
              ) : (
                <p className="text-[12px] text-[var(--muted)] m-0">Loading official solution…</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});
