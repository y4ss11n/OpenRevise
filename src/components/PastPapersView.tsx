import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Columns2,
  ExternalLink,
  RefreshCw,
  Timer,
} from 'lucide-react';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { SimpleExamTimer } from './SimpleExamTimer';
import type {
  ExamBoard,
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
    activeBoard,
    getSubjectBoard,
    activeSubject,
    enrolledSubjects,
    setActiveBoard,
    setActiveSubject,
  } = useStudy();

  const mySubjects = SUBJECTS_CATALOG.filter((item) =>
    enrolledSubjects.includes(item.key)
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
  const [error, setError] = useState<string | null>(null);
  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>({
    2026: true,
    2025: true,
  });

  // Same-site PDF Exam Room & Mock Timer state
  const [activeExam, setActiveExam] = useState<ActiveExamDoc | null>(null);
  const [showMockTimer, setShowMockTimer] = useState(false);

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

  const loadCatalog = useCallback(
    async (forceSync = false) => {
      if (forceSync) setSyncing(true);
      else setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          board: activeBoard,
          subjectKey: activeSubject,
          subjectCode: effectiveCode,
          paper,
          source,
          ...(forceSync ? { sync: 'true' } : {}),
        });
        const res = await fetch(`/api/past-papers?${params.toString()}`);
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
          </div>
        </section>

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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold text-ink">Past Papers</h1>
          <p className="text-sm text-ink-2 leading-relaxed max-w-4xl">
            Browse Cambridge (CAIE IGCSE &amp; O Level) and Pearson Edexcel past papers across your enrolled subjects. Click any{' '}
            <strong className="text-ink">QP</strong>,{' '}
            <strong className="text-ink">MS</strong>, or{' '}
            <strong className="text-ink">IN</strong> button to open the PDF directly inside OpenRevise with split-screen mark scheme view and a mock exam timer.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMockTimer((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto ${
            showMockTimer
              ? 'btn-accent'
              : 'bg-surface border-hairline text-ink hover-bg-subtle'
          }`}
        >
          <Timer className="w-3.5 h-3.5" />
          {showMockTimer ? 'Hide Mock Timer' : 'Mock Exam Timer'}
        </button>
      </div>

      {showMockTimer && <SimpleExamTimer defaultMinutes={45} />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 xl:col-span-3 space-y-5">
          <section className="bg-surface border border-hairline rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-bold text-ink">Find a paper</h2>

            <div className="space-y-1.5">
              <label
                htmlFor="board-select"
                className="block text-xs font-medium text-ink-2"
              >
                Board
              </label>
              <select
                id="board-select"
                value={activeBoard}
                onChange={(e) => setActiveBoard(e.target.value as ExamBoard)}
                className="w-full px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
              >
                <option value="CAIE">Cambridge (CAIE)</option>
                <option value="EDX">Pearson Edexcel (IGCSE)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="subject-select"
                className="block text-xs font-medium text-ink-2"
              >
                Subject
              </label>
              <select
                id="subject-select"
                value={activeSubject}
                onChange={(e) => setActiveSubject(e.target.value as SubjectKey)}
                className="w-full px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
              >
                {mySubjects.map((item) => {
                  const sb = getSubjectBoard(item.key);
                  return (
                    <option key={item.key} value={item.key}>
                      {item.name} · {sb === 'EDX' ? `EDX ${item.edxCode}` : `CIE ${item.caieCode}`}
                    </option>
                  );
                })}
              </select>
            </div>

            {activeBoard === 'CAIE' && subjectMeta.caieOLevelCode && (
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-ink-2">
                  Syllabus Code
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setUseOLevelCode(false)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      !useOLevelCode
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-2 hover-bg-subtle'
                    }`}
                  >
                    {subjectMeta.key === 'english' ? 'First Lang' : 'IGCSE'} {subjectMeta.caieCode}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseOLevelCode(true)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      useOLevelCode
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-2 hover-bg-subtle'
                    }`}
                  >
                    {subjectMeta.key === 'english' ? 'ESL' : 'O Level'} {subjectMeta.caieOLevelCode}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-ink-2">Papers</span>
              <div className="grid grid-cols-2 gap-2">
                {availablePapers.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaper(p.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      paper === p.id
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-2 hover-bg-subtle'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="year-select"
                className="block text-xs font-medium text-ink-2"
              >
                Year
              </label>
              <select
                id="year-select"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
              >
                <option value="all">All years</option>
                {(catalog?.years ?? []).map((y) => (
                  <option key={y.year} value={String(y.year)}>
                    {y.year}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="source-select"
                className="block text-xs font-medium text-ink-2"
              >
                Link source
              </label>
              {activeBoard === 'EDX' ? (
                <select
                  id="source-select"
                  value="PMT (Physics & Maths Tutor)"
                  disabled
                  className="w-full px-3 py-2 text-xs font-medium bg-subtle border border-hairline rounded-lg text-ink-2"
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
                  className="w-full px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
                >
                  <option value="PapaCambridge">PapaCambridge</option>
                  <option value="BestExamHelp">BestExamHelp</option>
                  <option value="Dynamic Papers">Dynamic Papers</option>
                </select>
              )}
            </div>
          </section>

          {/* Sites Card */}
          <section className="bg-surface border border-hairline rounded-xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-ink">Sites</h2>
            <div className="space-y-2.5">
              {externalSites.map((site) => (
                <a
                  key={site.label}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink transition-colors"
                >
                  <span>{site.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* Right Past Paper Matrix */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          <section className="bg-surface border border-hairline rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-hairline">
              <div>
                <h2 className="text-lg font-bold text-ink">
                  {selectedPaperSpec?.label ?? `Paper ${paper}`}
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  {selectedPaperSpec?.description} · {subjectMeta.name} {effectiveCode} (
                  {activeBoard === 'EDX' ? 'Pearson Edexcel' : 'Cambridge CAIE'})
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => void loadCatalog(true)}
                  disabled={syncing}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                  {syncing ? 'Checking Archives...' : 'Sync Latest Exams'}
                </button>
              </div>
            </div>

            {catalog && (
              <p className="text-xs text-ink-muted tabular-nums">
                Auto-sync active · Last checked{' '}
                {new Date(catalog.lastSyncedAt).toLocaleString()} · Opens inline via {catalog.source}
              </p>
            )}

            {loading ? (
              <div className="space-y-3 py-4">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-16 rounded-lg bg-subtle animate-pulse"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="border status-danger rounded-lg p-4 text-xs">
                {error}
              </div>
            ) : catalog?.archiveNote && visibleYears.length === 0 ? (
              <div className="border bg-accent-soft rounded-xl p-5 space-y-2 text-xs text-ink-2 leading-relaxed">
                <p className="font-bold text-sm text-ink">Archive Availability Note</p>
                <p>{catalog.archiveNote}</p>
              </div>
            ) : visibleYears.length === 0 ? (
              <div className="border border-hairline bg-subtle rounded-xl p-6 text-xs text-ink-2">
                No verified papers matched this filter yet. Click Sync Latest Exams or choose a different paper/source.
              </div>
            ) : (
              <div className="divide-y divide-[color:var(--border-hairline)]">
                {visibleYears.map((yearGroup) => {
                  const isOpen =
                    selectedYear !== 'all' || Boolean(expandedYears[yearGroup.year]);

                  return (
                    <div key={yearGroup.year} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleYear(yearGroup.year)}
                        className="w-full flex items-center gap-2 py-2 text-left text-sm font-bold text-ink hover:text-accent cursor-pointer"
                      >
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-ink-muted" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-ink-muted" />
                        )}
                        <span className="tabular-nums">{yearGroup.year}</span>
                      </button>

                      {isOpen && (
                        <div className="mt-2 space-y-3 pl-2">
                          {yearGroup.series.map((row) => (
                            <div
                              key={row.series}
                              className="flex flex-col md:flex-row md:items-center gap-3 py-1.5"
                            >
                              <span className="w-24 text-xs font-medium text-ink-muted shrink-0">
                                {row.series}
                              </span>

                              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                                {row.variants.map((v) => (
                                  <div
                                    key={v.variant}
                                    className="flex items-center gap-1.5"
                                  >
                                    <span className="font-mono text-xs text-ink-muted tabular-nums mr-0.5">
                                      {v.variant}
                                    </span>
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
                                      className="px-2.5 py-1.5 rounded-md border border-hairline bg-surface hover:bg-accent-soft hover:border-accent hover:text-accent text-xs font-bold text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                      QP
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
                                      className="px-2.5 py-1.5 rounded-md border border-hairline bg-surface hover:status-success text-xs font-bold text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                      MS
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
                                        className="px-2.5 py-1.5 rounded-md border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                      >
                                        IN
                                      </button>
                                    )}
                                  </div>
                                ))}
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

          <footer className="bg-subtle border border-hairline rounded-xl p-4 text-xs text-ink-2 leading-relaxed">
            <span className="font-semibold text-ink">Resource Attribution &amp; Notice: </span>
            {catalog?.attribution ??
              'All past paper PDFs, mark schemes, and inserts are provided and hosted by third-party educational repositories (PapaCambridge, BestExamHelp, Dynamic Papers, Physics & Maths Tutor, Cambridge International, and Pearson Edexcel).'}
          </footer>
        </div>
      </div>
    </div>
  );
}
