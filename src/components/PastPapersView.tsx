import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Columns2,
  ExternalLink,
  FileText,
  Paperclip,
  RefreshCw,
  SlidersHorizontal,
  Timer,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import {
  estimateGrade,
  estimateGradeFromPct,
  getDefaultBoundaries,
  getGradeToneClass,
  makePaperAttemptId,
  type GradeThreshold,
} from '../lib/gradeBoundaries';
import { SimpleExamTimer } from './SimpleExamTimer';
import { StopwatchSticker } from './StudyDoodleStickers';
import type {
  ExamBoard,
  PaperAttemptRecord,
  PaperAttemptStatus,
  PaperLinkSource,
  PaperVariantLinks,
  PastPaperResponse,
  SubjectKey,
} from '../types/study';

interface ActiveExamDoc {
  year: number;
  series: string;
  variant: string;
  qpInline: string;
  msInline: string;
  inInline?: string;
  qpFallback: string;
  msFallback: string;
  inFallback?: string;
  activeDoc: 'qp' | 'ms' | 'in';
  splitMode: boolean;
  rightDoc: 'ms' | 'in';
}

export function PastPapersView() {
  const {
    user,
    activeBoard,
    getSubjectBoard,
    activeSubject,
    enrolledSubjects,
    setActiveBoard,
    setActiveSubject,
    setEnrolledSubjects,
    paperAttempts,
    savePaperAttemptEntry,
    deletePaperAttemptEntry,
  } = useStudy();

  const mySubjects = SUBJECTS_CATALOG.filter((item) =>
    enrolledSubjects.includes(item.key)
  );
  const otherSubjects = SUBJECTS_CATALOG.filter(
    (item) => !enrolledSubjects.includes(item.key)
  );
  const subjectMeta = getSubjectMeta(activeSubject);
  const [useOLevelCode, setUseOLevelCode] = useState(false);
  const [paper, setPaper] = useState<string>('1');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [source, setSource] = useState<PaperLinkSource>(
    activeBoard === 'EDX' ? 'PMT (Physics & Maths Tutor)' : 'PapaCambridge'
  );
  const [catalog, setCatalog] = useState<PastPaperResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>({
    2026: true,
    2025: true,
  });

  // Same-site PDF Exam Room & Mock Timer state
  const [activeExam, setActiveExam] = useState<ActiveExamDoc | null>(null);
  const [showMockTimer, setShowMockTimer] = useState(false);

  // Grade Boundary Calculator state
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcScore, setCalcScore] = useState<string>('62');
  const [calcMax, setCalcMax] = useState<string>('80');
  const [calcBoard, setCalcBoard] = useState<ExamBoard>(activeBoard);
  const [showCustomBounds, setShowCustomBounds] = useState(false);
  const [customBounds, setCustomBounds] = useState<GradeThreshold[]>(() =>
    getDefaultBoundaries(activeBoard)
  );

  // Score logger modal state
  const [logTarget, setLogTarget] = useState<{
    year: number;
    series: string;
    variant: string;
    paper: string;
    board: ExamBoard;
    subjectKey: SubjectKey;
    subjectCode: string;
  } | null>(null);
  const [logStatus, setLogStatus] = useState<PaperAttemptStatus>('completed');
  const [logScore, setLogScore] = useState<string>('60');
  const [logMax, setLogMax] = useState<string>('80');
  const [logNotes, setLogNotes] = useState<string>('');
  const [savingLog, setSavingLog] = useState(false);

  const availablePapers =
    activeBoard === 'EDX' ? subjectMeta.edxPapers : subjectMeta.caiePapers;

  const effectiveCode =
    activeBoard === 'EDX'
      ? subjectMeta.edxCode
      : useOLevelCode && subjectMeta.caieOLevelCode
      ? subjectMeta.caieOLevelCode
      : subjectMeta.caieCode;

  useEffect(() => {
    const validIds = availablePapers.map((p) => p.id);
    if (!validIds.includes(paper)) {
      setPaper(validIds[0] ?? '1');
    }
  }, [availablePapers, paper]);

  useEffect(() => {
    if (activeBoard === 'EDX') {
      setSource('PMT (Physics & Maths Tutor)');
      setUseOLevelCode(false);
    } else if (source === 'PMT (Physics & Maths Tutor)') {
      setSource('PapaCambridge');
    }
  }, [activeBoard, source]);

  useEffect(() => {
    if (!subjectMeta.caieOLevelCode) {
      setUseOLevelCode(false);
    }
  }, [subjectMeta.caieOLevelCode]);

  useEffect(() => {
    setCalcBoard(activeBoard);
    setCustomBounds(getDefaultBoundaries(activeBoard));
  }, [activeBoard]);

  const openLogModal = (target: {
    year: number;
    series: string;
    variant: string;
    paper?: string;
  }) => {
    const targetPaper = target.paper ?? paper;
    const id = makePaperAttemptId({
      board: activeBoard,
      subjectCode: effectiveCode,
      paper: targetPaper,
      year: target.year,
      series: target.series,
      variant: target.variant,
    });
    const existing = paperAttempts[id];
    setLogTarget({
      year: target.year,
      series: target.series,
      variant: target.variant,
      paper: targetPaper,
      board: activeBoard,
      subjectKey: activeSubject,
      subjectCode: effectiveCode,
    });
    setLogStatus(existing?.status ?? 'completed');
    setLogScore(existing ? String(existing.score) : '60');
    setLogMax(existing ? String(existing.maxScore) : '80');
    setLogNotes(existing?.notes ?? '');
  };

  const handleSaveLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTarget) return;
    const maxVal = Math.max(1, Math.min(300, Math.round(Number(logMax) || 80)));
    const scoreVal = Math.max(0, Math.min(maxVal, Math.round(Number(logScore) || 0)));
    const id = makePaperAttemptId({
      board: logTarget.board,
      subjectCode: logTarget.subjectCode,
      paper: logTarget.paper,
      year: logTarget.year,
      series: logTarget.series,
      variant: logTarget.variant,
    });
    const bounds =
      logTarget.board === calcBoard ? customBounds : getDefaultBoundaries(logTarget.board);
    const est = estimateGrade(scoreVal, maxVal, logTarget.board, bounds);
    setSavingLog(true);
    try {
      await savePaperAttemptEntry({
        id,
        board: logTarget.board,
        subjectKey: logTarget.subjectKey,
        subjectCode: logTarget.subjectCode,
        paper: logTarget.paper,
        year: logTarget.year,
        series: logTarget.series,
        variant: logTarget.variant,
        status: logStatus,
        score: scoreVal,
        maxScore: maxVal,
        grade: logStatus === 'completed' ? est.grade : '',
        notes: logNotes.trim().slice(0, 400),
        completedAtMs: Date.now(),
      });
      setLogTarget(null);
    } finally {
      setSavingLog(false);
    }
  };

  const subjectAttempts = useMemo(() => {
    return Object.values(paperAttempts)
      .filter((a) => a.subjectKey === activeSubject && a.board === activeBoard)
      .sort((a, b) => b.completedAtMs - a.completedAtMs);
  }, [paperAttempts, activeSubject, activeBoard]);

  const completedAttempts = useMemo(
    () => subjectAttempts.filter((a) => a.status === 'completed' && a.maxScore > 0),
    [subjectAttempts]
  );

  const avgPct = useMemo(() => {
    if (completedAttempts.length === 0) return null;
    const sum = completedAttempts.reduce((acc, a) => acc + (a.score / a.maxScore) * 100, 0);
    return Math.round(sum / completedAttempts.length);
  }, [completedAttempts]);

  const avgGradeEst = useMemo(() => {
    if (avgPct === null) return null;
    return estimateGradeFromPct(avgPct, activeBoard);
  }, [avgPct, activeBoard]);

  const calcResult = useMemo(() => {
    const s = Number(calcScore);
    const m = Number(calcMax);
    if (!Number.isFinite(s) || !Number.isFinite(m) || m <= 0) {
      return { pct: 0, grade: 'U', nextGrade: null, pctToNext: 0 };
    }
    return estimateGrade(s, m, calcBoard, customBounds);
  }, [calcScore, calcMax, calcBoard, customBounds]);

  const logPreview = useMemo(() => {
    if (!logTarget) return null;
    const m = Math.max(1, Math.min(300, Number(logMax) || 80));
    const s = Math.max(0, Math.min(m, Number(logScore) || 0));
    const bounds =
      logTarget.board === calcBoard ? customBounds : getDefaultBoundaries(logTarget.board);
    return estimateGrade(s, m, logTarget.board, bounds);
  }, [logTarget, logScore, logMax, calcBoard, customBounds]);

  const loadCatalog = useCallback(
    async (forceSync = false) => {
      if (forceSync) {
        setSyncing(true);
        setSyncNotice(null);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const params = new URLSearchParams({
          board: activeBoard,
          subjectKey: activeSubject,
          subjectCode: effectiveCode,
          paper,
          source,
          ...(forceSync ? { sync: 'true', _t: String(Date.now()) } : {}),
        });
        const res = await fetch(`/api/past-papers?${params.toString()}`, {
          cache: 'no-store',
        });
        if (!res.ok) throw new Error('Failed to load past papers directory.');
        const data = (await res.json()) as PastPaperResponse;
        setCatalog(data);
        if (data.years.length > 0) {
          setExpandedYears((prev) => ({
            ...prev,
            [data.years[0].year]: true,
            ...(data.years[1] ? { [data.years[1].year]: true } : {}),
          }));
        }
        if (forceSync) {
          const newestYear = data.years[0];
          const newestSeries = newestYear?.series[0]?.series;
          if (newestYear && newestSeries) {
            setSyncNotice(
              data.newlyDiscoveredCount > 0
                ? `Synced · Found ${data.newlyDiscoveredCount} new · Latest: ${newestSeries} ${newestYear.year}`
                : `Up to date · Latest: ${newestSeries} ${newestYear.year}`
            );
          } else {
            setSyncNotice('Sync check finished');
          }
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Unable to fetch past paper links.'
        );
      } finally {
        setLoading(false);
        setSyncing(false);
      }
    },
    [activeBoard, activeSubject, effectiveCode, paper, source]
  );

  useEffect(() => {
    void loadCatalog(false);
  }, [loadCatalog]);

  const toggleYear = (year: number) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const openPaperInSite = (
    year: number,
    series: string,
    v: PaperVariantLinks,
    docType: 'qp' | 'ms' | 'in'
  ) => {
    setActiveExam({
      year,
      series,
      variant: v.variant,
      qpInline: v.qpInlineUrl || v.qpUrl,
      msInline: v.msInlineUrl || v.msUrl,
      inInline: v.inInlineUrl || v.inUrl,
      qpFallback: v.qpUrl,
      msFallback: v.msUrl,
      inFallback: v.inUrl,
      activeDoc: docType,
      splitMode: false,
      rightDoc: docType === 'in' ? 'in' : 'ms',
    });
  };

  const visibleYears = (catalog?.years ?? []).filter(
    (y) => selectedYear === 'all' || String(y.year) === selectedYear
  );

  const selectedPaperSpec =
    availablePapers.find((p) => p.id === paper) ?? availablePapers[0];

  const externalSites: Array<{ label: string; url: string }> = [
    activeBoard === 'CAIE'
      ? {
          label: 'Cambridge International (official)',
          url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/subjects/',
        }
      : {
          label: 'Pearson Edexcel (official)',
          url: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses.html',
        },
    {
      label: 'PapaCambridge',
      url: 'https://pastpapers.papacambridge.com/directories/CAIE/IGCSE',
    },
    {
      label: 'Dynamic Papers (password: 159357)',
      url:
        activeBoard === 'EDX'
          ? 'https://dynamicpapers.com/past-papers/edexcel-past-papers/international-gcse/'
          : 'https://dynamicpapers.com/past-papers/cambridge-past-papers/igcse-subjects/',
    },
    {
      label: 'Physics & Maths Tutor',
      url: 'https://www.physicsandmathstutor.com/past-papers/',
    },
  ];

  const logModalNode = logTarget ? (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface border border-hairline rounded-2xl shadow-2xl p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-accent">
              Log Past Paper Attempt
            </p>
            <h3 className="text-base font-bold text-ink mt-0.5">
              {subjectMeta.name} ({logTarget.subjectCode}) · Paper {logTarget.paper}
            </h3>
            <p className="text-xs text-ink-muted">
              {logTarget.series} {logTarget.year} · Variant {logTarget.variant}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLogTarget(null)}
            aria-label="Close logger"
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover-bg-subtle cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSaveLog(e)} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'completed', label: 'Completed' },
                { id: 'in_progress', label: 'In progress' },
              ] as Array<{ id: PaperAttemptStatus; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLogStatus(opt.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  logStatus === opt.id
                    ? 'btn-accent'
                    : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="block text-xs font-semibold text-ink">Your marks</span>
              <input
                type="number"
                min={0}
                max={300}
                value={logScore}
                onChange={(e) => setLogScore(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm font-bold text-ink tabular-nums focus:outline-none focus:border-accent"
              />
            </label>
            <label className="space-y-1">
              <span className="block text-xs font-semibold text-ink">Out of</span>
              <input
                type="number"
                min={1}
                max={300}
                value={logMax}
                onChange={(e) => setLogMax(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm font-bold text-ink tabular-nums focus:outline-none focus:border-accent"
              />
            </label>
          </div>

          {logPreview && logStatus === 'completed' && (
            <div
              className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between text-xs ${getGradeToneClass(
                logPreview.grade
              )}`}
            >
              <span className="font-semibold tabular-nums">
                Estimated score: {logPreview.pct}%
              </span>
              <span className="font-bold text-sm">
                Grade {logPreview.grade}
              </span>
            </div>
          )}

          <label className="block space-y-1">
            <span className="block text-xs font-semibold text-ink">
              Notes <span className="text-ink-muted font-normal">(optional)</span>
            </span>
            <textarea
              rows={2}
              maxLength={400}
              value={logNotes}
              onChange={(e) => setLogNotes(e.target.value)}
              placeholder="e.g. Review Q4 organic mechanisms and time management..."
              className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
            />
          </label>

          <div className="flex items-center justify-between gap-2 pt-1">
            {(() => {
              const id = makePaperAttemptId({
                board: logTarget.board,
                subjectCode: logTarget.subjectCode,
                paper: logTarget.paper,
                year: logTarget.year,
                series: logTarget.series,
                variant: logTarget.variant,
              });
              if (!paperAttempts[id]) return <span />;
              return (
                <button
                  type="button"
                  onClick={() => {
                    void deletePaperAttemptEntry(id);
                    setLogTarget(null);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[color:var(--danger-text)] hover:bg-[color:var(--danger-bg)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              );
            })()}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLogTarget(null)}
                className="px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink-2 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingLog}
                className="px-4 py-2 rounded-lg btn-accent text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingLog ? 'Saving...' : user ? 'Save & sync' : 'Save locally'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  ) : null;

  if (activeExam) {
    const leftSrc =
      activeExam.activeDoc === 'ms'
        ? activeExam.msInline
        : activeExam.activeDoc === 'in' && activeExam.inInline
        ? activeExam.inInline
        : activeExam.qpInline;

    const rightSrc =
      activeExam.rightDoc === 'in' && activeExam.inInline
        ? activeExam.inInline
        : activeExam.msInline;

    const activeFallbackUrl =
      activeExam.activeDoc === 'ms'
        ? activeExam.msFallback
        : activeExam.activeDoc === 'in' && activeExam.inFallback
        ? activeExam.inFallback
        : activeExam.qpFallback;

    return (
      <div className="space-y-4">
        <section className="bg-surface border border-hairline rounded-xl p-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Papers
            </button>

            <div>
              <h1 className="text-base font-bold text-ink">
                {subjectMeta.name} ({effectiveCode}) · {activeExam.series} {activeExam.year} ·
                Variant {activeExam.variant}
              </h1>
              <p className="text-xs text-ink-muted">
                OpenRevise Exam Room · Read Question Paper, Mark Scheme, or Split-Screen side by side
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
              <button
                type="button"
                onClick={() =>
                  setActiveExam((prev) =>
                    prev ? { ...prev, activeDoc: 'qp', splitMode: false } : prev
                  )
                }
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  !activeExam.splitMode && activeExam.activeDoc === 'qp'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                Question Paper
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveExam((prev) =>
                    prev ? { ...prev, activeDoc: 'ms', splitMode: false } : prev
                  )
                }
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  !activeExam.splitMode && activeExam.activeDoc === 'ms'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                Mark Scheme
              </button>
              {activeExam.inInline && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveExam((prev) =>
                      prev ? { ...prev, activeDoc: 'in', splitMode: false } : prev
                    )
                  }
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    !activeExam.splitMode && activeExam.activeDoc === 'in'
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  Insert
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setActiveExam((prev) =>
                    prev ? { ...prev, splitMode: !prev.splitMode } : prev
                  )
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeExam.splitMode
                    ? 'btn-accent shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                Split View
              </button>
            </div>

            {activeExam.splitMode && activeExam.inInline && (
              <select
                value={activeExam.rightDoc}
                onChange={(e) =>
                  setActiveExam((prev) =>
                    prev
                      ? { ...prev, rightDoc: e.target.value as 'ms' | 'in' }
                      : prev
                  )
                }
                aria-label="Right split pane document"
                className="px-2.5 py-1.5 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
              >
                <option value="ms">Right: Mark Scheme</option>
                <option value="in">Right: Insert</option>
              </select>
            )}

            <SimpleExamTimer compact defaultMinutes={0} />
            <button
              type="button"
              onClick={() =>
                openLogModal({
                  year: activeExam.year,
                  series: activeExam.series,
                  variant: activeExam.variant,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg btn-accent text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Log Score
            </button>
          </div>
        </section>
        {logModalNode}

        {activeExam.splitMode ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-surface border border-hairline rounded-xl overflow-hidden flex flex-col">
              <div className="px-4 py-2 bg-subtle border-b border-hairline flex items-center justify-between text-xs font-semibold text-ink-2">
                <span>Question Paper (QP)</span>
                <span className="font-mono text-ink-muted tabular-nums">
                  Variant {activeExam.variant}
                </span>
              </div>
              <iframe
                src={activeExam.qpInline}
                title={`Question Paper ${activeExam.variant}`}
                className="w-full h-[76vh] min-h-[580px] border-0 bg-subtle"
              />
            </div>

            <div className="bg-surface border border-hairline rounded-xl overflow-hidden flex flex-col">
              <div className="px-4 py-2 bg-subtle border-b border-hairline flex items-center justify-between text-xs font-semibold text-ink-2">
                <span>
                  {activeExam.rightDoc === 'in' ? 'Insert (IN)' : 'Mark Scheme (MS)'}
                </span>
                <span className="font-mono text-ink-muted tabular-nums">
                  Variant {activeExam.variant}
                </span>
              </div>
              <iframe
                src={rightSrc}
                title={`${activeExam.rightDoc.toUpperCase()} ${activeExam.variant}`}
                className="w-full h-[76vh] min-h-[580px] border-0 bg-subtle"
              />
            </div>
          </div>
        ) : (
          <div className="bg-surface border border-hairline rounded-xl overflow-hidden">
            <iframe
              src={leftSrc}
              title={`${subjectMeta.name} ${activeExam.year} ${activeExam.activeDoc.toUpperCase()}`}
              className="w-full h-[78vh] min-h-[620px] border-0 bg-subtle"
            />
          </div>
        )}

        <footer className="bg-subtle border border-hairline rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-ink-2">
          <p className="leading-relaxed">
            <span className="font-semibold text-ink">Resource Attribution: </span>
            {catalog?.attribution}
          </p>
          <a
            href={activeFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:opacity-80 whitespace-nowrap shrink-0"
          >
            Source PDF
            <ExternalLink className="w-3 h-3" />
          </a>
        </footer>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-4">
      {/* Header */}
      <header className="pb-5 border-b border-hairline flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-surface border border-hairline shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-center shrink-0 mt-0.5">
            <StopwatchSticker className="w-8 h-8 -rotate-6" />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
              <span>{activeBoard === 'EDX' ? 'Pearson Edexcel' : 'Cambridge CAIE'}</span>
              <span aria-hidden="true" className="opacity-40">/</span>
              <span className="text-accent">
                {subjectMeta.name} {effectiveCode}
              </span>
            </div>
            <h1 className="font-serif-display text-2xl sm:text-[32px] font-bold text-[color:var(--ink-strong)] leading-tight tracking-tight">
              Past Papers
            </h1>
            <p className="text-xs sm:text-[13.5px] text-ink-2 leading-relaxed max-w-2xl">
              Browse Cambridge (CAIE IGCSE &amp; O Level) and Pearson Edexcel past papers across your enrolled subjects. Open any Question Paper, Mark Scheme, or Insert inline with split-screen review and a mock exam timer.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 self-start lg:self-end shrink-0">
          <button
            type="button"
            onClick={() => setShowCalculator((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 ${
              showCalculator
                ? 'btn-accent shadow-xs'
                : 'bg-surface border-hairline text-ink hover:border-[var(--accent-soft-border)] hover-bg-subtle shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            {showCalculator ? 'Hide Grade Calculator' : 'Grade Calculator'}
          </button>
          <button
            type="button"
            onClick={() => setShowMockTimer((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 ${
              showMockTimer
                ? 'btn-accent shadow-xs'
                : 'bg-surface border-hairline text-ink hover:border-[var(--accent-soft-border)] hover-bg-subtle shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
            }`}
          >
            <Timer className="w-3.5 h-3.5 shrink-0" />
            {showMockTimer ? 'Hide Mock Timer' : 'Mock Exam Timer'}
          </button>
        </div>
      </header>

      {/* Progress Dashboard */}
      <section
        aria-label="Past paper progress summary"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
      >
        <div className="or-glass or-glass-sheen border border-hairline rounded-2xl p-4 sm:p-5 transition-colors hover:border-[var(--accent-soft-border)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted truncate">
              {subjectMeta.name} papers completed
            </p>
            <span className="w-8 h-8 rounded-lg bg-accent-soft border border-[color:var(--accent-soft-border)] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-accent" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[28px] leading-none font-bold text-ink tabular-nums tracking-tight">
              {completedAttempts.length}
            </p>
            <span className="text-[11px] font-medium text-ink-muted">
              {completedAttempts.length === 1 ? 'paper logged' : 'papers logged'}
            </span>
          </div>
        </div>

        <div className="or-glass or-glass-sheen border border-hairline rounded-2xl p-4 sm:p-5 transition-colors hover:border-[var(--accent-soft-border)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
              Average score
            </p>
            <span className="w-8 h-8 rounded-lg bg-subtle border border-hairline flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4 text-ink-2" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[28px] leading-none font-bold text-ink tabular-nums tracking-tight">
              {avgPct !== null ? `${avgPct}%` : '—'}
            </p>
            <span className="text-[11px] font-medium text-ink-muted px-2 py-0.5 rounded-md bg-subtle border border-hairline">
              {user?.emailVerified ? 'Synced' : 'Local'}
            </span>
          </div>
        </div>

        <div className="or-glass or-glass-sheen border border-hairline rounded-2xl p-4 sm:p-5 transition-colors hover:border-[var(--accent-soft-border)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
              Estimated grade
            </p>
            <span className="w-8 h-8 rounded-lg bg-subtle border border-hairline flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-ink-2" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <p className="text-[28px] leading-none font-bold text-ink tabular-nums tracking-tight">
              {avgGradeEst ? `Grade ${avgGradeEst.grade}` : '—'}
            </p>
            {avgGradeEst && avgGradeEst.nextGrade && (
              <span className="text-[11px] font-semibold text-accent tabular-nums px-2 py-0.5 rounded-md bg-accent-soft border border-[color:var(--accent-soft-border)]">
                +{avgGradeEst.pctToNext}% to {avgGradeEst.nextGrade}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Grade Boundary Calculator Panel */}
      {showCalculator && (
        <section className="bg-surface border border-hairline rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="px-5 py-3.5 bg-subtle/45 border-b border-hairline flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-ink">Grade Boundary Calculator</h2>
              <p className="text-xs text-ink-muted mt-0.5">
                Enter your mark to estimate your grade using typical indicative thresholds — customize them to match any official grade threshold sheet.
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-surface border border-hairline rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              {(['CAIE', 'EDX'] as ExamBoard[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setCalcBoard(b);
                    setCustomBounds(getDefaultBoundaries(b));
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    calcBoard === b ? 'btn-accent' : 'text-ink-2 hover:text-ink hover-bg-subtle'
                  }`}
                >
                  {b === 'CAIE' ? 'CAIE (A*–G)' : 'Edexcel (9–1)'}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <label className="space-y-1.5">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Marks scored
                </span>
                <input
                  type="number"
                  min={0}
                  max={300}
                  value={calcScore}
                  onChange={(e) => setCalcScore(e.target.value)}
                  className="w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm font-bold text-ink tabular-nums focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
                />
              </label>
              <label className="space-y-1.5">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Total paper marks
                </span>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={calcMax}
                  onChange={(e) => setCalcMax(e.target.value)}
                  className="w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm font-bold text-ink tabular-nums focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
                />
              </label>
              <div
                className={`rounded-xl border px-4 py-3 flex items-center justify-between ${getGradeToneClass(
                  calcResult.grade
                )}`}
              >
                <div>
                  <p className="text-[11px] font-semibold opacity-80">Estimated Grade</p>
                  <p className="text-2xl font-bold tabular-nums leading-tight mt-0.5">
                    {calcResult.grade}
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-lg font-bold">{calcResult.pct}%</p>
                  <p className="text-[11px] opacity-85">
                    {calcResult.nextGrade
                      ? `${calcResult.pctToNext}% to ${calcResult.nextGrade}`
                      : 'Top grade!'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-hairline space-y-2.5">
              <button
                type="button"
                onClick={() => setShowCustomBounds((v) => !v)}
                className="text-xs font-semibold text-accent hover:underline cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
              >
                {showCustomBounds ? 'Hide boundary thresholds' : 'Customize percentage thresholds'}
              </button>

              {showCustomBounds && (
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2">
                  {customBounds.map((b, idx) => (
                    <label key={b.grade} className="space-y-1 text-center">
                      <span className="block text-[11px] font-bold text-ink">{b.grade}</span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={b.minPct}
                        onChange={(e) => {
                          const val = Math.max(1, Math.min(100, Number(e.target.value) || 1));
                          setCustomBounds((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, minPct: val } : row))
                          );
                        }}
                        className="w-full rounded-md border border-hairline bg-surface px-1.5 py-1.5 text-xs text-center font-semibold text-ink tabular-nums focus:outline-none focus:border-accent"
                      />
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {showMockTimer && <SimpleExamTimer defaultMinutes={45} />}

      {/* Unified Premium Filter Toolbar */}
      <section
        aria-label="Filter past papers"
        className="or-glass border border-hairline rounded-2xl overflow-hidden"
      >
        <div className="px-4 sm:px-5 py-3 border-b border-hairline bg-subtle/35 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink">
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
            <span>Filter papers</span>
            <span className="hidden sm:inline text-ink-muted font-normal">
              · {activeBoard === 'EDX' ? 'Edexcel' : 'CAIE'} {effectiveCode} · {selectedPaperSpec?.label ?? `Paper ${paper}`}
              {selectedYear !== 'all' ? ` · ${selectedYear}` : ''}
            </span>
          </div>

          <button
            type="button"
            onClick={() => void loadCatalog(true)}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-hairline bg-surface hover:border-[var(--accent-soft-border)] hover-bg-subtle text-xs font-semibold text-ink transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-accent ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Checking Archives...' : 'Sync Latest Exams'}
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Primary Dropdown Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="board-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
              >
                Board
              </label>
              <div className="relative">
                <select
                  id="board-select"
                  value={activeBoard}
                  onChange={(e) => setActiveBoard(e.target.value as ExamBoard)}
                  className="appearance-none w-full h-9 pl-3 pr-8 text-xs font-semibold bg-surface border border-hairline rounded-lg text-ink cursor-pointer transition-colors hover:border-[var(--accent-soft-border)] focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-soft)]"
                >
                  <option value="CAIE">Cambridge (CAIE)</option>
                  <option value="EDX">Pearson Edexcel (IGCSE)</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-ink-muted pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="subject-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
              >
                Subject
              </label>
              <div className="relative">
                <select
                  id="subject-select"
                  value={activeSubject}
                  onChange={(e) => {
                    const next = e.target.value as SubjectKey;
                    if (!enrolledSubjects.includes(next)) {
                      setEnrolledSubjects([...enrolledSubjects, next]);
                    }
                    setActiveSubject(next);
                  }}
                  className="appearance-none w-full h-9 pl-3 pr-8 text-xs font-semibold bg-surface border border-hairline rounded-lg text-ink cursor-pointer transition-colors hover:border-[var(--accent-soft-border)] focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-soft)]"
                >
                  <optgroup label="Your courses">
                    {mySubjects.map((item) => {
                      const sb = getSubjectBoard(item.key);
                      return (
                        <option key={item.key} value={item.key}>
                          {item.name} · {sb === 'EDX' ? `EDX ${item.edxCode}` : `CIE ${item.caieCode}`}
                        </option>
                      );
                    })}
                  </optgroup>
                  {otherSubjects.length > 0 && (
                    <optgroup label="All other subjects">
                      {otherSubjects.map((item) => {
                        const sb = getSubjectBoard(item.key);
                        return (
                          <option key={item.key} value={item.key}>
                            {item.name} · {sb === 'EDX' ? `EDX ${item.edxCode}` : `CIE ${item.caieCode}`}
                          </option>
                        );
                      })}
                    </optgroup>
                  )}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-ink-muted pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="year-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
              >
                Year
              </label>
              <div className="relative">
                <select
                  id="year-select"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="appearance-none w-full h-9 pl-3 pr-8 text-xs font-semibold bg-surface border border-hairline rounded-lg text-ink cursor-pointer transition-colors hover:border-[var(--accent-soft-border)] focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-soft)]"
                >
                  <option value="all">All years</option>
                  {(catalog?.years ?? []).map((y) => (
                    <option key={y.year} value={String(y.year)}>
                      {y.year}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-ink-muted pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="source-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted"
              >
                Link source
              </label>
              <div className="relative">
                {activeBoard === 'EDX' ? (
                  <select
                    id="source-select"
                    value="PMT (Physics & Maths Tutor)"
                    disabled
                    className="appearance-none w-full h-9 pl-3 pr-8 text-xs font-medium bg-subtle border border-hairline rounded-lg text-ink-2"
                  >
                    <option value="PMT (Physics & Maths Tutor)">
                      PMT (Physics &amp; Maths Tutor)
                    </option>
                  </select>
                ) : (
                  <select
                    id="source-select"
                    value={source}
                    onChange={(e) => setSource(e.target.value as PaperLinkSource)}
                    className="appearance-none w-full h-9 pl-3 pr-8 text-xs font-semibold bg-surface border border-hairline rounded-lg text-ink cursor-pointer transition-colors hover:border-[var(--accent-soft-border)] focus:outline-none focus:border-accent focus:ring-2 focus:ring-[var(--accent-soft)]"
                  >
                    <option value="PapaCambridge">PapaCambridge</option>
                    <option value="BestExamHelp">BestExamHelp</option>
                    <option value="Dynamic Papers">Dynamic Papers</option>
                  </select>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-ink-muted pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Paper Selector & Syllabus Code Segmented Controls */}
          <div className="pt-3 border-t border-hairline flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted mr-1">
                Paper
              </span>
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-subtle border border-hairline">
                {availablePapers.map((p) => {
                  const isActive = paper === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaper(p.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        isActive
                          ? 'btn-accent shadow-xs'
                          : 'text-ink-2 hover:text-ink hover:bg-surface/70'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeBoard === 'CAIE' && subjectMeta.caieOLevelCode && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted mr-1">
                  Syllabus
                </span>
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-subtle border border-hairline">
                  <button
                    type="button"
                    onClick={() => setUseOLevelCode(false)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      !useOLevelCode
                        ? 'btn-accent shadow-xs'
                        : 'text-ink-2 hover:text-ink hover:bg-surface/70'
                    }`}
                  >
                    {subjectMeta.key === 'english' ? 'First Lang' : 'IGCSE'} {subjectMeta.caieCode}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseOLevelCode(true)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      useOLevelCode
                        ? 'btn-accent shadow-xs'
                        : 'text-ink-2 hover:text-ink hover:bg-surface/70'
                    }`}
                  >
                    {subjectMeta.key === 'english' ? 'ESL' : 'O Level'} {subjectMeta.caieOLevelCode}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Past Papers Directory */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-1">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-ink leading-tight">
              {selectedPaperSpec?.label ?? `Paper ${paper}`}
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              {selectedPaperSpec?.description} · {subjectMeta.name} {effectiveCode} (
              {activeBoard === 'EDX' ? 'Pearson Edexcel' : 'Cambridge CAIE'})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {syncNotice && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-soft border border-[color:var(--accent-soft-border)] text-[11px] font-semibold text-accent">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                {syncNotice}
              </span>
            )}
            {catalog && (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted tabular-nums">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                Last checked {new Date(catalog.lastSyncedAt).toLocaleString()} · {catalog.source}
              </span>
            )}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-20 rounded-2xl border border-hairline bg-surface p-5 flex items-center justify-between animate-pulse"
              >
                <div className="h-5 w-24 rounded-md bg-subtle" />
                <div className="h-4 w-32 rounded-md bg-subtle" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="border status-danger rounded-2xl p-5 text-xs font-medium">
            {error}
          </div>
        ) : catalog?.archiveNote && visibleYears.length === 0 ? (
          <div className="border bg-accent-soft rounded-2xl p-6 space-y-1.5 text-xs text-ink-2 leading-relaxed">
            <p className="font-bold text-sm text-ink">Archive Availability Note</p>
            <p>{catalog.archiveNote}</p>
          </div>
        ) : visibleYears.length === 0 ? (
          <div className="border border-hairline bg-surface rounded-2xl p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-ink">No matching papers yet</p>
            <p className="text-xs text-ink-muted">
              No verified papers matched this filter yet. Click Sync Latest Exams or choose a different paper/source.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {visibleYears.map((yearGroup) => {
              const isOpen =
                selectedYear !== 'all' || Boolean(expandedYears[yearGroup.year]);
              const variantTotal = yearGroup.series.reduce(
                (acc, s) => acc + s.variants.length,
                0
              );

              return (
                <div
                  key={yearGroup.year}
                  className="bg-surface border border-hairline rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-[var(--accent-soft-border)]"
                >
                  {/* Year Accordion Header */}
                  <button
                    type="button"
                    onClick={() => toggleYear(yearGroup.year)}
                    aria-expanded={isOpen}
                    className={`w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${
                      isOpen ? 'bg-subtle/35 border-b border-hairline' : 'hover:bg-subtle/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'bg-accent-soft text-accent'
                            : 'bg-subtle text-ink-muted'
                        }`}
                      >
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </span>
                      <span className="font-serif-display text-lg font-bold text-ink tabular-nums tracking-tight">
                        {yearGroup.year}
                      </span>
                      {yearGroup.year === catalog?.years?.[0]?.year && (
                        <span className="px-2 py-0.5 rounded-md bg-accent-soft border border-[color:var(--accent-soft-border)] text-[10px] font-bold uppercase tracking-wider text-accent">
                          Latest
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-medium text-ink-muted tabular-nums">
                      <span>
                        {yearGroup.series.length} {yearGroup.series.length === 1 ? 'session' : 'sessions'}
                      </span>
                      <span aria-hidden="true" className="opacity-35">·</span>
                      <span className="hidden sm:inline">
                        {variantTotal} {variantTotal === 1 ? 'variant' : 'variants'}
                      </span>
                    </div>
                  </button>

                  {/* Examination Sessions */}
                  {isOpen && (
                    <div className="divide-y divide-[color:var(--border-hairline)]">
                      {yearGroup.series.map((row) => (
                        <div key={row.series}>
                          {/* Session Subheader */}
                          <div className="px-5 py-2 bg-subtle/20 border-b border-hairline flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-[0.07em] text-ink-2">
                              {row.series} {yearGroup.year}
                            </span>
                            <span className="text-[11px] text-ink-muted tabular-nums">
                              {row.variants.length} {row.variants.length === 1 ? 'paper' : 'papers'}
                            </span>
                          </div>

                          {/* Variant Rows */}
                          <div className="divide-y divide-[color:var(--border-hairline)]">
                            {row.variants.map((v) => {
                              const attemptId = makePaperAttemptId({
                                board: activeBoard,
                                subjectCode: effectiveCode,
                                paper,
                                year: yearGroup.year,
                                series: row.series,
                                variant: v.variant,
                              });
                              const attempt: PaperAttemptRecord | undefined =
                                paperAttempts[attemptId];
                              const attemptPct =
                                attempt && attempt.maxScore > 0
                                  ? Math.round((attempt.score / attempt.maxScore) * 100)
                                  : 0;
                              const isCompleted = attempt?.status === 'completed';
                              const isInProgress = attempt?.status === 'in_progress';

                              return (
                                <div
                                  key={v.variant}
                                  className="px-4 sm:px-5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 transition-colors hover:bg-subtle/35"
                                >
                                  {/* Variant Identity */}
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span
                                      className={`w-2 h-2 rounded-full shrink-0 ${
                                        isCompleted
                                          ? 'bg-emerald-500'
                                          : isInProgress
                                            ? 'bg-amber-400'
                                            : 'bg-[var(--border-hairline)]'
                                      }`}
                                      aria-hidden="true"
                                    />
                                    <span className="font-mono text-xs sm:text-[13px] font-semibold text-ink tabular-nums">
                                      Variant {v.variant}
                                    </span>
                                    <span className="hidden md:inline text-[11px] text-ink-muted">
                                      {effectiveCode} · {row.series}
                                    </span>
                                  </div>

                                  {/* Resource Actions */}
                                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openPaperInSite(
                                          yearGroup.year,
                                          row.series,
                                          v,
                                          'qp'
                                        )
                                      }
                                      title={`Open ${yearGroup.year} ${row.series} Variant ${v.variant} Question Paper inside OpenRevise`}
                                      aria-label={`Open ${yearGroup.year} ${row.series} Variant ${v.variant} Question Paper`}
                                      className="group inline-flex items-center justify-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-lg border border-hairline bg-surface hover:bg-accent-soft hover:border-[var(--accent-soft-border)] hover:text-accent text-xs font-semibold text-ink transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                                    >
                                      <FileText className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                                      <span className="hidden sm:inline">Question Paper</span>
                                      <span className="sm:hidden">QP</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        openPaperInSite(
                                          yearGroup.year,
                                          row.series,
                                          v,
                                          'ms'
                                        )
                                      }
                                      title={`Open ${yearGroup.year} ${row.series} Variant ${v.variant} Mark Scheme inside OpenRevise`}
                                      aria-label={`Open ${yearGroup.year} ${row.series} Variant ${v.variant} Mark Scheme`}
                                      className="inline-flex items-center justify-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-lg border border-hairline bg-surface hover:status-success text-xs font-semibold text-ink transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                                    >
                                      <ClipboardCheck className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                                      <span className="hidden sm:inline">Mark Scheme</span>
                                      <span className="sm:hidden">MS</span>
                                    </button>

                                    {(v.inInlineUrl || v.inUrl) && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          openPaperInSite(
                                            yearGroup.year,
                                            row.series,
                                            v,
                                            'in'
                                          )
                                        }
                                        title={`Open ${yearGroup.year} ${row.series} Variant ${v.variant} Insert PDF inside OpenRevise`}
                                        aria-label={`Open ${yearGroup.year} ${row.series} Variant ${v.variant} Insert`}
                                        className="inline-flex items-center justify-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink-2 hover:text-ink transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                                      >
                                        <Paperclip className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                                        <span className="hidden sm:inline">Insert</span>
                                        <span className="sm:hidden">IN</span>
                                      </button>
                                    )}

                                    <span
                                      aria-hidden="true"
                                      className="hidden sm:block h-4 w-px bg-[var(--border-hairline)] mx-0.5"
                                    />

                                    <button
                                      type="button"
                                      onClick={() =>
                                        openLogModal({
                                          year: yearGroup.year,
                                          series: row.series,
                                          variant: v.variant,
                                        })
                                      }
                                      title={
                                        attempt
                                          ? 'Update logged score for this paper'
                                          : 'Mark paper done & log your score'
                                      }
                                      className={`inline-flex items-center justify-center gap-1.5 h-8 min-w-[74px] px-2.5 rounded-lg border text-[11px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                                        isCompleted
                                          ? getGradeToneClass(attempt.grade)
                                          : isInProgress
                                            ? 'status-warn'
                                            : 'border-hairline bg-subtle/60 text-ink-2 hover:text-accent hover:bg-accent-soft hover:border-[var(--accent-soft-border)]'
                                      }`}
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                      {isCompleted
                                        ? `${attemptPct}%${attempt.grade ? ` · ${attempt.grade}` : ''}`
                                        : isInProgress
                                          ? 'Doing'
                                          : 'Log'}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Attempt History */}
      {subjectAttempts.length > 0 && (
        <section className="bg-surface border border-hairline rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="px-5 py-3.5 bg-subtle/35 border-b border-hairline flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-ink">
              Your {subjectMeta.name} attempt history
            </h2>
            <span className="text-[11px] font-semibold text-ink-muted tabular-nums px-2 py-0.5 rounded-md bg-surface border border-hairline">
              {subjectAttempts.length}
            </span>
          </div>
          <div className="divide-y divide-[color:var(--border-hairline)]">
            {subjectAttempts.slice(0, 12).map((a) => {
              const pct = a.maxScore > 0 ? Math.round((a.score / a.maxScore) * 100) : 0;
              return (
                <div
                  key={a.id}
                  className="px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs hover:bg-subtle/30 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">
                      {a.subjectCode} Paper {a.paper} · {a.series} {a.year} · v{a.variant}
                    </p>
                    {a.notes && (
                      <p className="text-[11px] text-ink-muted truncate max-w-md mt-0.5">
                        {a.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-bold tabular-nums ${
                        a.status === 'completed'
                          ? getGradeToneClass(a.grade)
                          : 'status-warn'
                      }`}
                    >
                      {a.status === 'completed'
                        ? `${a.score}/${a.maxScore} (${pct}%)${a.grade ? ` · ${a.grade}` : ''}`
                        : 'In progress'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openLogModal({
                          year: a.year,
                          series: a.series,
                          variant: a.variant,
                          paper: a.paper,
                        })
                      }
                      className="text-xs font-semibold text-accent hover:underline cursor-pointer px-1.5 py-0.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* External Archives & Sites */}
      <section className="bg-surface border border-hairline rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="px-5 py-3 bg-subtle/35 border-b border-hairline">
          <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">
            Sites
          </h2>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {externalSites.map((site) => (
            <a
              key={site.label}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-hairline bg-surface hover:border-[var(--accent-soft-border)] hover-bg-subtle text-xs font-semibold text-ink transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span className="truncate">{site.label}</span>
              <ExternalLink className="w-3.5 h-3.5 text-ink-muted shrink-0" />
            </a>
          ))}
        </div>
      </section>

      <footer className="bg-subtle/50 border border-hairline rounded-2xl px-5 py-3.5 text-xs text-ink-2 leading-relaxed">
        <span className="font-semibold text-ink">Resource Attribution &amp; Notice: </span>
        {catalog?.attribution ??
          'All past paper PDFs, mark schemes, and inserts are provided and hosted by third-party educational repositories (PapaCambridge, BestExamHelp, Dynamic Papers, Physics & Maths Tutor, Cambridge International, and Pearson Edexcel).'}
      </footer>
      {logModalNode}
    </div>
  );
}
