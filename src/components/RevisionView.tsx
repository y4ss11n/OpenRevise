import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Circle,
  ExternalLink,
  Globe,
  HelpCircle,
  Info,
  Layers,
  LayoutGrid,
  Lightbulb,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import { getTopicsForSubject, getUnitsForSubject } from '../data/curriculum';
import { getSubjectCode, getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { MathText } from './MathText';
import { BooksSticker, SubjectStickerBadge } from './StudyDoodleStickers';
import type { SubjectKey, WorkspaceTab } from '../types/study';

interface RevisionViewProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string, tab?: WorkspaceTab) => void;
  onLaunchMixedPractice?: (scope: SubjectKey | 'all') => void;
  showPicker?: boolean;
  onPickSubject?: (subject: SubjectKey) => void;
  onShowPicker?: () => void;
}

export function RevisionView({
  selectedTopicId,
  onSelectTopic,
  onLaunchMixedPractice,
  showPicker = false,
  onPickSubject,
  onShowPicker,
}: RevisionViewProps) {
  const {
    activeBoard,
    getSubjectBoard,
    setSubjectBoard,
    activeSubject,
    enrolledSubjects,
    setActiveSubject,
    setEnrolledSubjects,
    topicProgress,
    toggleTopicStudied,
  } = useStudy();

  const mySubjects = SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key));
  const otherSubjects = SUBJECTS_CATALOG.filter((s) => !enrolledSubjects.includes(s.key));
  const subjectUnits = getUnitsForSubject(activeSubject);
  const subjectTopics = getTopicsForSubject(activeSubject);
  const subjectMeta = getSubjectMeta(activeSubject);
  const subjectCode = getSubjectCode(activeSubject, activeBoard);
  const isEnrolled = enrolledSubjects.includes(activeSubject);

  const topic =
    subjectTopics.find((t) => t.id === selectedTopicId) ?? subjectUnits[0].topics[0];
  const unit = subjectUnits.find((u) => u.id === topic.unitId) ?? subjectUnits[0];
  const progress = topicProgress[topic.id];
  const isStudied = Boolean(progress?.notesRead);

  const totalStudied = subjectTopics.filter((t) => topicProgress[t.id]?.notesRead).length;
  const overallPercent =
    subjectTopics.length > 0 ? Math.round((totalStudied / subjectTopics.length) * 100) : 0;

  const [zoomedDiagram, setZoomedDiagram] = useState<{ src: string; alt: string; caption?: string } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pickerQuery, setPickerQuery] = useState('');
  const [factChecking, setFactChecking] = useState(false);
  const [factCheckError, setFactCheckError] = useState<string | null>(null);
  const [factCheckResult, setFactCheckResult] = useState<{
    report: string;
    sources: Array<{ url: string; title?: string }>;
    checkedAt: string;
  } | null>(null);
  const readerRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSearchQuery('');
    setSearchOpen(false);
    setExpandedUnitIds({});
  }, [activeSubject]);

  useEffect(() => {
    setFactCheckResult(null);
    setFactCheckError(null);
  }, [topic.id, activeBoard]);

  const handleFactCheck = async () => {
    setFactChecking(true);
    setFactCheckError(null);
    try {
      const notesSummary = topic.notes
        .map((n) => `${n.heading}: ${n.summary} ${(n.points || []).join(' ')}`)
        .join('\n')
        .slice(0, 1500);

      const res = await fetch('/api/ai/syllabus-fact-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          board: activeBoard,
          subjectName: subjectMeta.name,
          subjectCode,
          topicCode: topic.code,
          topicTitle: topic.title,
          learningObjectives: topic.learningObjectives,
          notesSummary,
        }),
      });
      const data = (await res.json()) as {
        report?: string;
        sources?: Array<{ url: string; title?: string }>;
        checkedAt?: string;
        error?: string;
      };
      if (!res.ok || !data.report) {
        setFactCheckError(data.error || 'Could not complete syllabus fact-check right now.');
        return;
      }
      setFactCheckResult({
        report: data.report,
        sources: Array.isArray(data.sources) ? data.sources : [],
        checkedAt: data.checkedAt || new Date().toISOString(),
      });
    } catch {
      setFactCheckError('Network error while checking the latest syllabus.');
    } finally {
      setFactChecking(false);
    }
  };

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredUnits = useMemo(() => {
    if (!normalizedQuery) return subjectUnits;
    return subjectUnits
      .map((u) => {
        const unitMatches =
          u.title.toLowerCase().includes(normalizedQuery) ||
          String(u.number).includes(normalizedQuery) ||
          `topic ${u.number}`.includes(normalizedQuery);
        const matchingTopics = unitMatches
          ? u.topics
          : u.topics.filter(
              (t) =>
                t.title.toLowerCase().includes(normalizedQuery) ||
                t.code.toLowerCase().includes(normalizedQuery) ||
                t.subtitle.toLowerCase().includes(normalizedQuery)
            );
        if (matchingTopics.length === 0) return null;
        return { ...u, topics: matchingTopics };
      })
      .filter((u): u is (typeof subjectUnits)[number] => u !== null);
  }, [subjectUnits, normalizedQuery]);

  const allExpanded =
    filteredUnits.length > 0 && filteredUnits.every((u) => Boolean(expandedUnitIds[u.id]));

  const toggleUnitExpanded = (unitId: string) => {
    setExpandedUnitIds((prev) => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  const handleToggleExpandAll = () => {
    if (allExpanded) {
      setExpandedUnitIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const u of filteredUnits) next[u.id] = true;
      setExpandedUnitIds(next);
    }
  };

  const handleSubjectChange = (nextSubject: SubjectKey) => {
    if (!enrolledSubjects.includes(nextSubject)) {
      setEnrolledSubjects([...enrolledSubjects, nextSubject]);
    }
    setActiveSubject(nextSubject);
    const first = getTopicsForSubject(nextSubject)[0];
    if (first) onSelectTopic(first.id);
  };

  const handlePickTopic = (topicId: string) => {
    onSelectTopic(topicId);
    readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStudyMultiple = () => {
    if (onLaunchMixedPractice) {
      onLaunchMixedPractice(activeSubject);
    } else {
      onSelectTopic(topic.id, 'quizzes');
    }
  };

  const handleStartSubject = (nextSubject: SubjectKey) => {
    setPickerQuery('');
    if (onPickSubject) {
      onPickSubject(nextSubject);
      return;
    }
    handleSubjectChange(nextSubject);
  };

  if (showPicker) {
    const pq = pickerQuery.trim().toLowerCase();
    const matchesPicker = (s: (typeof SUBJECTS_CATALOG)[number]) => {
      if (!pq) return true;
      return (
        s.name.toLowerCase().includes(pq) ||
        s.caieCode.toLowerCase().includes(pq) ||
        s.edxCode.toLowerCase().includes(pq)
      );
    };
    const filteredEnrolled = mySubjects.filter(matchesPicker);
    const filteredOthers = otherSubjects.filter(matchesPicker);
    const totalMatches = filteredEnrolled.length + filteredOthers.length;

    return (
      <div className="space-y-8">
        {/* Daily Revision Subject Picker Hero */}
        <section className="relative pt-3">
          <span className="sticker-tag-light absolute top-0 left-5 z-10 text-[color:var(--ink-strong)] border-[color:var(--accent-soft-border)]">
            REVISION NOTES
          </span>

          <div className="subject-banner-grid px-5 sm:px-7 py-7 sm:py-9 flex flex-col gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <BooksSticker className="w-11 h-11 shrink-0 -rotate-6 hidden sm:block" />
                <h1 className="font-serif-display text-3xl sm:text-[38px] font-bold text-[color:var(--ink-strong)] leading-tight">
                  What are we diving into first?
                </h1>
              </div>
              <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                Pick a subject to start today&apos;s revision session. Your enrolled courses are up top with your progress, and every other syllabus is ready below.
              </p>
            </div>

            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Search subjects or exam codes (e.g. Biology, 0620)"
                aria-label="Filter revision subjects"
                className="w-full bg-surface border-[1.5px] border-hairline rounded-xl pl-10 pr-9 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
              />
              {pickerQuery && (
                <button
                  type="button"
                  onClick={() => setPickerQuery('')}
                  aria-label="Clear subject search"
                  className="text-ink-muted hover:text-ink absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {totalMatches === 0 ? (
          <div className="sticker-card px-5 py-10 text-center space-y-2">
            <p className="text-sm font-semibold text-ink">
              No subjects match &ldquo;{pickerQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setPickerQuery('')}
              className="text-xs font-bold text-accent hover:underline cursor-pointer"
            >
              Show all {SUBJECTS_CATALOG.length} subjects
            </button>
          </div>
        ) : (
          <>
            {/* Your Enrolled Courses */}
            {filteredEnrolled.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="sticker-tag-dark shrink-0">
                    Your {filteredEnrolled.length === 1 ? 'course' : 'courses'}
                  </span>
                  <div className="flex-1 border-t-2 border-dashed border-hairline" />
                  <span className="text-[11px] font-semibold text-ink-muted shrink-0">
                    Pick up where you left off
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {filteredEnrolled.map((sub) => {
                    const subBoard = getSubjectBoard(sub.key);
                    const code = getSubjectCode(sub.key, subBoard);
                    const subTopics = getTopicsForSubject(sub.key);
                    const doneCount = subTopics.filter((t) => topicProgress[t.id]?.notesRead).length;
                    const pct =
                      subTopics.length > 0 ? Math.round((doneCount / subTopics.length) * 100) : 0;

                    return (
                      <button
                        key={`pick-enrolled-${sub.key}`}
                        type="button"
                        onClick={() => handleStartSubject(sub.key)}
                        className="sticker-card px-4 py-4 flex flex-col gap-3 text-left cursor-pointer group hover:-translate-y-0.5 transition-transform"
                      >
                        <div className="flex items-center justify-between gap-3 w-full">
                          <div className="flex items-center gap-3 min-w-0">
                            <SubjectStickerBadge subjectKey={sub.key} size={40} />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-ink truncate group-hover:text-accent transition-colors">
                                {sub.name}
                              </p>
                              <p className="text-[11px] text-ink-muted tabular-nums">
                                {subBoard === 'EDX' ? 'Edexcel' : 'CIE'} · {code}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0 transition-colors" />
                        </div>

                        <div className="flex items-center gap-2.5 w-full">
                          <div className="flex-1 h-1.5 rounded-full bg-subtle overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[color:var(--accent)] transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-mono font-semibold text-ink-muted tabular-nums shrink-0">
                            {doneCount}/{subTopics.length}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* All Other Subjects */}
            {filteredOthers.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="sticker-tag-light shrink-0">
                    {filteredEnrolled.length > 0
                      ? `${filteredOthers.length} more subjects`
                      : `All ${filteredOthers.length} subjects`}
                  </span>
                  <div className="flex-1 border-t-2 border-dashed border-hairline" />
                  <span className="text-[11px] font-semibold text-ink-muted shrink-0">
                    Explore any syllabus
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredOthers.map((sub) => {
                    const subBoard = getSubjectBoard(sub.key);
                    const code = getSubjectCode(sub.key, subBoard);
                    return (
                      <button
                        key={`pick-all-${sub.key}`}
                        type="button"
                        onClick={() => handleStartSubject(sub.key)}
                        className="sticker-row px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <SubjectStickerBadge subjectKey={sub.key} size={36} />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-ink truncate group-hover:text-accent transition-colors">
                              {sub.name}
                            </p>
                            <p className="text-[11px] text-ink-muted tabular-nums">
                              {subBoard === 'EDX' ? 'Edexcel' : 'CIE'} · {code}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0 transition-colors" />
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Subject Hub Banner */}
      <section className="relative pt-3">
        <span className="sticker-tag-light absolute top-0 left-5 z-10 text-[color:var(--ink-strong)] border-[color:var(--accent-soft-border)]">
          {activeBoard === 'EDX' ? 'IGCSE · EDEXCEL' : 'IGCSE · CIE'}
        </span>

        <div className="subject-banner-grid px-5 sm:px-7 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-full bg-surface border border-[color:var(--accent-soft-border)] shadow-sm flex items-center justify-center shrink-0">
              <SubjectStickerBadge subjectKey={activeSubject} size={52} />
            </div>

            <div className="min-w-0 space-y-2">
              <h1 className="font-serif-display text-3xl sm:text-[34px] font-bold text-[color:var(--ink-strong)] leading-tight truncate">
                {subjectMeta.name}
              </h1>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative inline-flex items-center">
                  <select
                    value={activeSubject}
                    onChange={(e) => handleSubjectChange(e.target.value as SubjectKey)}
                    aria-label="Switch revision subject"
                    className="appearance-none pl-3 pr-7 py-1 rounded-full text-xs font-semibold bg-subtle/90 border border-hairline text-ink hover-bg-subtle transition-colors cursor-pointer"
                  >
                    <optgroup label="Your courses">
                      {mySubjects.map((s) => {
                        const sb = getSubjectBoard(s.key);
                        return (
                          <option key={s.key} value={s.key}>
                            {s.name} · {sb === 'EDX' ? `EDX ${s.edxCode}` : `CIE ${s.caieCode}`}
                          </option>
                        );
                      })}
                    </optgroup>
                    {otherSubjects.length > 0 && (
                      <optgroup label="All other subjects">
                        {otherSubjects.map((s) => {
                          const sb = getSubjectBoard(s.key);
                          return (
                            <option key={s.key} value={s.key}>
                              {s.name} · {sb === 'EDX' ? `EDX ${s.edxCode}` : `CIE ${s.caieCode}`}
                            </option>
                          );
                        })}
                      </optgroup>
                    )}
                  </select>
                  <ChevronsUpDown className="w-3.5 h-3.5 text-ink-muted pointer-events-none absolute right-2" />
                </div>

                <div className="inline-flex items-center bg-subtle/90 border border-hairline rounded-full p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSubjectBoard(activeSubject, 'CAIE')}
                    className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full cursor-pointer transition-colors ${
                      activeBoard === 'CAIE' ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    CIE
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubjectBoard(activeSubject, 'EDX')}
                    className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full cursor-pointer transition-colors ${
                      activeBoard === 'EDX' ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    Edexcel
                  </button>
                </div>

                {isEnrolled && (
                  <span
                    className="w-6 h-6 rounded-full border border-[color:var(--accent-soft-border)] bg-accent-soft text-accent inline-flex items-center justify-center shrink-0"
                    title="Enrolled subject"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                )}

                <span className="text-xs font-mono text-ink-muted tabular-nums">
                  {subjectCode}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
            {onShowPicker && (
              <button
                type="button"
                onClick={onShowPicker}
                className="sticker-card !rounded-xl inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-ink-2 hover:text-ink hover-bg-subtle transition-colors whitespace-nowrap cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Change subject
              </button>
            )}
            <button
              type="button"
              onClick={handleStudyMultiple}
              className="sticker-nav-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Study multiple subtopics
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Toolbar: Overall Progress + Search + Expand All */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="sticker-card !rounded-xl px-4 py-2.5 flex items-center gap-3 min-w-[240px]">
          <span className="text-xs font-semibold text-ink-2 whitespace-nowrap">
            Overall progress:
          </span>
          <div className="w-28 sm:w-36 h-2 rounded-full bg-subtle overflow-hidden">
            <div
              className="h-full rounded-full bg-[color:var(--accent)] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <span className="text-xs font-mono font-semibold text-ink-muted tabular-nums whitespace-nowrap">
            {totalStudied}/{subjectTopics.length}
          </span>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {searchOpen ? (
            <div className="sticker-card !rounded-xl px-3 py-1.5 flex items-center gap-2">
              <Search className="w-4 h-4 text-ink-muted shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics..."
                aria-label="Search syllabus topics"
                className="w-36 sm:w-48 bg-transparent text-xs font-medium text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchOpen(false);
                }}
                aria-label="Close topic search"
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search syllabus topics"
              className="sticker-card !rounded-xl p-2.5 text-ink-2 hover:text-ink hover-bg-subtle transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleExpandAll}
            className="sticker-card !rounded-xl inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-ink-2 hover:text-ink hover-bg-subtle transition-colors whitespace-nowrap cursor-pointer"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
            <ChevronsDownUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expandable Topic Accordions */}
      <div className="space-y-3">
        {filteredUnits.length === 0 ? (
          <div className="sticker-card px-5 py-8 text-center text-sm text-ink-muted">
            No topics match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          filteredUnits.map((u) => {
            const isOpen = Boolean(normalizedQuery) || Boolean(expandedUnitIds[u.id]);
            const unitStudiedCount = u.topics.filter((t) => topicProgress[t.id]?.notesRead).length;
            const unitPct =
              u.topics.length > 0 ? Math.round((unitStudiedCount / u.topics.length) * 100) : 0;
            const containsActive = u.topics.some((t) => t.id === topic.id);

            return (
              <div
                key={u.id}
                className={`sticker-row overflow-hidden ${
                  containsActive ? '!border-[color:var(--accent-soft-border)]' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleUnitExpanded(u.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover-bg-subtle transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-ink-muted shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-ink-muted shrink-0" />
                    )}
                    <span className="text-sm sm:text-[15px] font-bold text-[color:var(--ink-strong)] truncate">
                      Topic {u.number} - {u.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block w-28 h-2 rounded-full bg-subtle overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[color:var(--accent)] transition-all duration-300"
                        style={{ width: `${unitPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-ink-muted tabular-nums w-9 text-right">
                      {unitStudiedCount}/{u.topics.length}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-hairline bg-subtle/35 p-2.5 sm:p-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                    {u.topics.map((t) => {
                      const active = t.id === topic.id;
                      const done = Boolean(topicProgress[t.id]?.notesRead);
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handlePickTopic(t.id)}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'btn-accent'
                              : 'bg-surface border-hairline text-ink hover-bg-subtle'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {done ? (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  active ? 'text-white' : 'text-emerald-600'
                                }`}
                              />
                            ) : (
                              <Circle
                                className={`w-4 h-4 shrink-0 ${
                                  active ? 'text-white/75' : 'text-ink-muted opacity-55'
                                }`}
                              />
                            )}
                            <span className="min-w-0">
                              <span
                                className={`block text-xs font-bold truncate ${
                                  active ? 'text-white' : 'text-ink'
                                }`}
                              >
                                <span className="font-mono tabular-nums mr-1.5">{t.code}</span>
                                {t.title}
                              </span>
                              <span
                                className={`block text-[11px] truncate ${
                                  active ? 'text-white/80' : 'text-ink-muted'
                                }`}
                              >
                                {t.estimatedMinutes} min · {t.flashcards.length} cards ·{' '}
                                {t.questions.length} Qs
                              </span>
                            </span>
                          </span>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-white' : 'text-ink-muted'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Main Revision Notes Reader */}
      <article
        ref={readerRef}
        id="revision-notes-reader"
        className="sticker-card p-6 md:p-8 space-y-6 scroll-mt-20"
      >
        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-hairline">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-ink-muted tabular-nums">
              {subjectMeta.name} ({subjectCode}) · Topic {unit.number} · {topic.code} ·{' '}
              {topic.estimatedMinutes} min read · {topic.flashcards.length} flashcards ·{' '}
              {topic.questions.length} quiz questions
            </p>
            <h2 className="font-serif-display text-2xl sm:text-[28px] font-bold text-[color:var(--ink-strong)] text-balance">
              {topic.code} {topic.title}
            </h2>
            <p className="text-sm text-ink-2">{topic.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={factChecking}
              onClick={() => void handleFactCheck()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-hairline bg-surface hover-bg-subtle text-ink-2 hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {factChecking ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />
              ) : (
                <Globe className="w-3.5 h-3.5 text-accent" />
              )}
              {factChecking ? 'Checking...' : 'Fact-Check Syllabus'}
            </button>
            <button
              type="button"
              onClick={() => void toggleTopicStudied(topic.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isStudied ? 'status-success' : 'btn-accent'
              }`}
            >
              <BookCheck className="w-4 h-4" />
              {isStudied ? 'Studied (+25 pts)' : 'Mark Topic Studied'}
            </button>
          </div>
        </header>

        {/* Grounded Google Search Syllabus Fact-Check Panel */}
        {(factCheckError || factCheckResult) && (
          <section className="rounded-xl border border-hairline bg-subtle p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-accent shrink-0" />
                <h3 className="text-xs font-bold text-ink">
                  Live Syllabus Fact-Check · {subjectMeta.name} ({subjectCode}) {topic.code}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFactCheckResult(null);
                  setFactCheckError(null);
                }}
                aria-label="Close fact-check panel"
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {factCheckError ? (
              <p className="text-xs text-red-600 dark:text-red-400">{factCheckError}</p>
            ) : (
              factCheckResult && (
                <div className="space-y-3">
                  <div className="text-xs text-ink-2 leading-relaxed whitespace-pre-line">
                    {factCheckResult.report}
                  </div>
                  {factCheckResult.sources.length > 0 && (
                    <div className="pt-2 border-t border-hairline space-y-1.5">
                      <p className="text-[11px] font-semibold text-ink-muted">
                        Grounded Sources (Google Search)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {factCheckResult.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-hairline bg-surface text-[11px] font-medium text-accent hover:underline max-w-[260px]"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">
                              {src.title || src.url.replace(/^https?:\/\//, '')}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </section>
        )}

        {/* Revision & Recap Precaution Banner */}
        <aside
          role="note"
          aria-label="Revision resource precaution"
          className="rounded-xl border border-amber-300/80 bg-amber-50/90 dark:bg-amber-950/30 dark:border-amber-700/60 px-4 py-3 flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-100">
            <strong className="font-bold">Please keep in mind:</strong> The resources provided on OpenRevise are intended for{' '}
            <strong className="font-semibold">recap and revision only</strong>. Always study alongside your official Cambridge/Edexcel syllabus specification, endorsed textbooks, teacher notes, and past exam papers for complete first-time learning.
          </p>
        </aside>

        {/* Learning Objectives */}
        <section className="bg-subtle border border-hairline rounded-xl p-5 space-y-2.5">
          <h2 className="text-sm font-bold text-ink">Syllabus Learning Objectives</h2>
          <ul className="space-y-1.5 text-sm text-ink-2 list-disc pl-5">
            {topic.learningObjectives.map((obj, idx) => (
              <li key={idx}><MathText text={obj} /></li>
            ))}
          </ul>
        </section>

        {/* Structured Revision Sections */}
        <div className="space-y-6">
          {topic.notes.map((block, index) => (
            <section key={index} className="space-y-3">
              <h2 className="text-lg font-bold text-ink">{block.heading}</h2>
              <p className="text-sm text-ink-2 leading-relaxed">
                <MathText text={block.summary} />
              </p>

              {block.points && block.points.length > 0 && (
                <ul className="space-y-2 text-sm text-ink-2 list-disc pl-5">
                  {block.points.map((pt, i) => (
                    <li key={i} className="leading-relaxed">
                      <MathText text={pt} />
                    </li>
                  ))}
                </ul>
              )}

              {block.formula && (
                <div className="bg-subtle border border-hairline rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-ink-muted">{block.formula.label}</p>
                  <p className="math-formula text-[15px] font-semibold text-ink">
                    <MathText text={block.formula.expression} />
                  </p>
                  <p className="text-xs text-ink-2">
                    Worked example: <MathText text={block.formula.example} />
                  </p>
                </div>
              )}

              {block.comparison && (
                <div className="overflow-x-auto border border-hairline rounded-xl">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-subtle border-b border-hairline">
                        {block.comparison.headers.map((h, i) => (
                          <th key={i} className="py-2.5 px-3.5 text-xs font-semibold text-ink-2">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[color:var(--border-hairline)]">
                      {block.comparison.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover-bg-subtle">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3.5 text-xs leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-ink' : 'text-ink-2'
                              }`}
                            >
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {block.diagram && (
                <figure className="rounded-xl border border-hairline bg-subtle/40 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setZoomedDiagram(block.diagram ?? null)}
                    className="block w-full bg-white p-3 sm:p-4 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    title="Click to enlarge diagram"
                  >
                    <img
                      src={block.diagram.src.startsWith('/') ? block.diagram.src : `/${block.diagram.src}`}
                      alt={block.diagram.alt}
                      loading="eager"
                      decoding="async"
                      className="w-full max-h-[380px] object-contain mx-auto rounded-lg"
                    />
                  </button>
                  {block.diagram.caption && (
                    <figcaption className="px-4 py-2.5 border-t border-hairline text-xs text-ink-2 flex items-center justify-between gap-2">
                      <span>{block.diagram.caption}</span>
                      <span className="text-[11px] text-ink-muted shrink-0">Tap to zoom</span>
                    </figcaption>
                  )}
                </figure>
              )}

              {block.examinerTip && (
                <div className="bg-accent-soft border rounded-xl p-4 flex items-start gap-3">
                  <Lightbulb className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-ink">
                      {activeBoard === 'EDX' ? 'Edexcel Examiner Tip' : 'Cambridge Examiner Tip'}
                    </p>
                    <p className="text-xs text-ink-2 leading-relaxed">
                      <MathText text={block.examinerTip} />
                    </p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Key Definitions Glossary */}
        <section className="pt-6 border-t border-hairline space-y-3">
          <h2 className="text-base font-bold text-ink">Key Syllabus Definitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topic.keyTerms.map((item, idx) => (
              <div
                key={idx}
                className="border border-hairline rounded-lg p-3.5 bg-subtle space-y-1"
              >
                <p className="text-xs font-bold text-ink">{item.term}</p>
                <p className="text-xs text-ink-2 leading-relaxed">
                  <MathText text={item.definition} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Step CTA Footer */}
        <footer className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-muted">
            Test your recall of {topic.code} {topic.title} right away:
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectTopic(topic.id, 'flashcards')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              Practice Flashcards ({topic.flashcards.length})
            </button>
            <button
              type="button"
              onClick={() => onSelectTopic(topic.id, 'quizzes')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-accent text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Start Topic Quiz ({topic.questions.length} Qs)
            </button>
          </div>
        </footer>
      </article>

      {zoomedDiagram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedDiagram.alt}
          onClick={() => setZoomedDiagram(null)}
        >
          <div
            className="max-w-4xl w-full sticker-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-hairline bg-surface">
              <p className="text-xs font-semibold text-ink truncate">
                {zoomedDiagram.caption || zoomedDiagram.alt}
              </p>
              <button
                type="button"
                onClick={() => setZoomedDiagram(null)}
                aria-label="Close diagram preview"
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-4 sm:p-6">
              <img
                src={zoomedDiagram.src.startsWith('/') ? zoomedDiagram.src : `/${zoomedDiagram.src}`}
                alt={zoomedDiagram.alt}
                decoding="async"
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
