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
  Download,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  Search,
  X,
} from 'lucide-react';
import { getTopicsForSubject, getUnitsForSubject } from '../data/curriculum';
import { STUDY_NOTES_PDFS } from '../data/studyNotesPdfs';
import { getSubjectCode, getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { SubjectStickerBadge } from './StudyDoodleStickers';
import type { SubjectKey, WorkspaceTab } from '../types/study';

interface RevisionViewProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string, tab?: WorkspaceTab) => void;
  onLaunchMixedPractice?: (scope: SubjectKey | 'all') => void;
}

export function RevisionView({
  selectedTopicId,
  onSelectTopic,
  onLaunchMixedPractice,
}: RevisionViewProps) {
  const {
    activeBoard,
    getSubjectBoard,
    setSubjectBoard,
    activeSubject,
    enrolledSubjects,
    setActiveSubject,
    topicProgress,
    toggleTopicStudied,
  } = useStudy();

  const mySubjects = SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key));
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

  const subjectPdf = STUDY_NOTES_PDFS[activeSubject];
  const [previewPdfUrl, setPreviewPdfUrl] = useState<string | null>(null);
  const [previewPdfTitle, setPreviewPdfTitle] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const readerRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setPreviewPdfUrl(null);
    setPreviewPdfTitle('');
    setSearchQuery('');
    setSearchOpen(false);
    setExpandedUnitIds({});
  }, [activeSubject]);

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
                    {mySubjects.map((s) => {
                      const sb = getSubjectBoard(s.key);
                      return (
                        <option key={s.key} value={s.key}>
                          {s.name} · {sb === 'EDX' ? `EDX ${s.edxCode}` : `CIE ${s.caieCode}`}
                        </option>
                      );
                    })}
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

          <button
            type="button"
            onClick={handleStudyMultiple}
            className="sticker-nav-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
          >
            Study multiple subtopics
            <ArrowRight className="w-4 h-4" />
          </button>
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

        {/* Learning Objectives */}
        <section className="bg-subtle border border-hairline rounded-xl p-5 space-y-2.5">
          <h2 className="text-sm font-bold text-ink">Syllabus Learning Objectives</h2>
          <ul className="space-y-1.5 text-sm text-ink-2 list-disc pl-5">
            {topic.learningObjectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </section>

        {/* Structured Revision Sections */}
        <div className="space-y-6">
          {topic.notes.map((block, index) => (
            <section key={index} className="space-y-3">
              <h2 className="text-lg font-bold text-ink">{block.heading}</h2>
              <p className="text-sm text-ink-2 leading-relaxed">{block.summary}</p>

              {block.points && block.points.length > 0 && (
                <ul className="space-y-2 text-sm text-ink-2 list-disc pl-5">
                  {block.points.map((pt, i) => (
                    <li key={i} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              )}

              {block.formula && (
                <div className="bg-subtle border border-hairline rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-ink-muted">{block.formula.label}</p>
                  <p className="font-mono text-sm font-semibold text-ink">
                    {block.formula.expression}
                  </p>
                  <p className="text-xs text-ink-2">
                    Worked example: {block.formula.example}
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
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {block.examinerTip && (
                <div className="bg-accent-soft border rounded-xl p-4 flex items-start gap-3">
                  <Lightbulb className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-ink">
                      {activeBoard === 'EDX' ? 'Edexcel Examiner Tip' : 'Cambridge Examiner Tip'}
                    </p>
                    <p className="text-xs text-ink-2 leading-relaxed">
                      {block.examinerTip}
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
                <p className="text-xs text-ink-2 leading-relaxed">{item.definition}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Downloadable PDF Notes & Exam Packs */}
        {subjectPdf && (
          <section className="pt-6 border-t border-hairline space-y-4">
            <div className="bg-subtle border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-accent-soft border flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-accent" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h2 className="text-sm font-bold text-ink">
                      {subjectPdf.files?.length
                        ? 'Download Topic Exam Papers & Mark Schemes (PDFs)'
                        : 'Download Complete Subject PDF Notes'}
                    </h2>
                    <p className="text-xs font-medium text-ink">{subjectPdf.title}</p>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {subjectPdf.subtitle}
                      {subjectPdf.pages ? ` (${subjectPdf.pages} pages)` : ''}
                    </p>
                  </div>
                </div>

                {subjectPdf.fileUrl && subjectPdf.fileName && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (previewPdfUrl === subjectPdf.fileUrl) {
                          setPreviewPdfUrl(null);
                        } else {
                          setPreviewPdfUrl(subjectPdf.fileUrl ?? null);
                          setPreviewPdfTitle(subjectPdf.title);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink whitespace-nowrap cursor-pointer"
                    >
                      {previewPdfUrl === subjectPdf.fileUrl ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Hide PDF Preview
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          Preview PDF
                        </>
                      )}
                    </button>
                    <a
                      href={subjectPdf.fileUrl}
                      download={subjectPdf.fileName}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-accent text-xs font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PDF
                    </a>
                  </div>
                )}
              </div>

              {subjectPdf.files && subjectPdf.files.length > 0 && (() => {
                const groups: { name: string | null; items: typeof subjectPdf.files }[] = [];
                for (const file of subjectPdf.files) {
                  const groupName = file.group ?? null;
                  const existing = groups.find((g) => g.name === groupName);
                  if (existing) {
                    existing.items.push(file);
                  } else {
                    groups.push({ name: groupName, items: [file] });
                  }
                }

                return (
                  <div className="space-y-4 pt-3 border-t border-hairline max-h-[480px] overflow-y-auto pr-1">
                    {groups.map((grp) => (
                      <div key={grp.name ?? 'all'} className="space-y-2">
                        {grp.name && (
                          <h3 className="text-xs font-bold text-ink tracking-tight">
                            {grp.name} ({grp.items.length})
                          </h3>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {grp.items.map((file) => {
                            const isPreviewing = previewPdfUrl === file.fileUrl;
                            return (
                              <div
                                key={file.id}
                                className="flex items-center justify-between gap-2.5 bg-surface border border-hairline rounded-lg px-3.5 py-2.5"
                              >
                                <div className="min-w-0">
                                  <p className="text-[11px] font-semibold text-ink-muted uppercase tracking-wide">
                                    {file.category}
                                  </p>
                                  <p className="text-xs font-medium text-ink truncate">
                                    {file.label}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (isPreviewing) {
                                        setPreviewPdfUrl(null);
                                      } else {
                                        setPreviewPdfUrl(file.fileUrl);
                                        setPreviewPdfTitle(file.label);
                                      }
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-hairline bg-subtle/60 hover-bg-subtle text-[11px] font-medium text-ink cursor-pointer"
                                  >
                                    {isPreviewing ? (
                                      <>
                                        <EyeOff className="w-3 h-3" />
                                        Hide
                                      </>
                                    ) : (
                                      <>
                                        <Eye className="w-3 h-3" />
                                        View
                                      </>
                                    )}
                                  </button>
                                  <a
                                    href={file.fileUrl}
                                    download={file.fileName}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md btn-accent text-[11px] font-semibold cursor-pointer"
                                  >
                                    <Download className="w-3 h-3" />
                                    PDF
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {previewPdfUrl && (
              <div className="border border-hairline rounded-xl overflow-hidden bg-surface">
                <div className="px-4 py-2 bg-subtle border-b border-hairline flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-ink truncate">{previewPdfTitle}</p>
                  <button
                    type="button"
                    onClick={() => setPreviewPdfUrl(null)}
                    className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <iframe
                  src={previewPdfUrl}
                  title={previewPdfTitle}
                  className="w-full h-[560px]"
                />
              </div>
            )}
          </section>
        )}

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
    </div>
  );
}
