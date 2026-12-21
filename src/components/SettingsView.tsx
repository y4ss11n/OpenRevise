import { useMemo, useState } from 'react';
import {
  Check,
  LogIn,
  LogOut,
  Minus,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { buildDefaultSubjectBoards, formatYearGradeLabel, useStudy } from '../context/StudyContext';
import { ScholarStickerAvatar, SubjectStickerBadge } from './StudyDoodleStickers';
import type {
  ExamBoard,
  GradeLevel,
  SubjectKey,
} from '../types/study';

const SCIENCE_MATHS_KEYS = new Set<SubjectKey>([
  'biology',
  'chemistry',
  'physics',
  'maths',
  'add_maths',
  'combined_science',
]);

export function SettingsView() {
  const {
    user,
    profile,
    getSubjectBoard,
    setSubjectBoard,
    setAllSubjectBoards,
    enrolledSubjects,
    gradeLevel,
    toggleEnrolledSubject,
    setGradeLevel,
    updateDisplayName,
    reopenOnboarding,
    signIn,
    signOut,
    authError,
  } = useStudy();

  const [nameInput, setNameInput] = useState(profile.displayName);
  const [nameSaved, setNameSaved] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedKey, setExpandedKey] = useState<SubjectKey | null>(null);

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SUBJECTS_CATALOG;
    return SUBJECTS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.caieCode.toLowerCase().includes(q) ||
        (s.caieOLevelCode && s.caieOLevelCode.toLowerCase().includes(q)) ||
        s.edxCode.toLowerCase().includes(q)
    );
  }, [search]);

  const scienceMaths = filteredCatalog.filter((s) => SCIENCE_MATHS_KEYS.has(s.key));
  const otherSubjects = filteredCatalog
    .filter((s) => !SCIENCE_MATHS_KEYS.has(s.key))
    .sort((a, b) => a.name.localeCompare(b.name));

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    await updateDisplayName(nameInput);
    setNameSaved(true);
    window.setTimeout(() => setNameSaved(false), 2000);
  };

  const renderSubjectRow = (item: (typeof SUBJECTS_CATALOG)[number]) => {
    const isEnrolled = enrolledSubjects.includes(item.key);
    const isLastRemaining = isEnrolled && enrolledSubjects.length <= 1;
    const isExpanded = expandedKey === item.key;
    const subBoard = getSubjectBoard(item.key);

    return (
      <div key={item.key}>
        <div className="flex items-center justify-between gap-2.5 px-4 py-3.5 hover-bg-subtle transition-colors">
          <button
            type="button"
            onClick={() => setExpandedKey(isExpanded ? null : item.key)}
            className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
          >
            <SubjectStickerBadge subjectKey={item.key} size={38} />
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink truncate">{item.name}</p>
              <p className="text-[11px] text-ink-muted tabular-nums">
                {subBoard === 'EDX' ? 'Edexcel' : 'CIE'} ·{' '}
                {subBoard === 'EDX' ? item.edxCode : item.caieCode}
                {isEnrolled ? ' · Enrolled' : ''}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center bg-subtle border border-hairline rounded-lg p-0.5">
              {(
                [
                  { id: 'CAIE' as ExamBoard, label: 'CIE' },
                  { id: 'EDX' as ExamBoard, label: 'EDX' },
                ]
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSubjectBoard(item.key, b.id)}
                  aria-label={`Set ${item.name} board to ${b.id === 'EDX' ? 'Edexcel' : 'Cambridge CIE'}`}
                  className={`px-2 py-1 text-[10px] font-bold rounded-md transition-colors cursor-pointer ${
                    subBoard === b.id ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={isLastRemaining}
              onClick={() => toggleEnrolledSubject(item.key)}
              aria-label={isEnrolled ? `Remove ${item.name}` : `Add ${item.name}`}
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                isLastRemaining ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
              } ${
                isEnrolled ? 'bg-[#0e5a50] text-white' : 'text-ink-2 hover-bg-hover'
              }`}
            >
              {isEnrolled ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="px-5 pb-4 pt-3 bg-subtle/45 border-t border-hairline space-y-2.5">
            <p className="text-xs font-semibold text-ink">
              Exam board for {item.name}
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'CAIE' as ExamBoard, label: `Cambridge CIE (${item.caieCode})` },
                  { id: 'EDX' as ExamBoard, label: `Edexcel (${item.edxCode})` },
                ]
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSubjectBoard(item.key, b.id)}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                    subBoard === b.id
                      ? 'btn-accent'
                      : 'bg-surface border-hairline text-ink hover-bg-subtle'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-[780px] mx-auto space-y-8 pt-2">
      {/* Profile Sticker Card (matching Image 3) */}
      <section className="sticker-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-3 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[color:var(--ink-strong)]">
              {profile.displayName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-wide uppercase text-ink-2">
            <span className="px-2.5 py-1 rounded border border-hairline bg-subtle/60">
              Student
            </span>
            <span className="px-2.5 py-1 rounded border border-hairline bg-subtle/60">
              {formatYearGradeLabel(gradeLevel)}
            </span>
            <span className="px-2.5 py-1 rounded border border-hairline bg-subtle/60 tabular-nums">
              {profile.points} pts
            </span>
          </div>

          <form onSubmit={(e) => void handleSaveName(e)} className="flex items-center gap-2 pt-1 max-w-sm">
            <input
              id="settings-display-name"
              type="text"
              maxLength={80}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              aria-label="Student Name"
              className="flex-1 px-3 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-lg btn-accent text-xs font-bold cursor-pointer shrink-0"
            >
              {nameSaved ? (
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Saved
                </span>
              ) : (
                'Save'
              )}
            </button>
          </form>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
          <ScholarStickerAvatar size={64} />
          <div className="flex items-center gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signIn()}
                className="sticker-nav-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in
              </button>
            )}
          </div>
        </div>
      </section>
      {authError && <p className="text-xs text-red-600 -mt-5">{authError}</p>}

      {/* Courses Manager (matching Images 4 & 5) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="sticker-tag-dark">{enrolledSubjects.length} courses</span>
            <span className="text-xs text-ink-muted">
              Click any subject to switch board or +/- to enrol
            </span>
          </div>

          <button
            type="button"
            onClick={reopenOnboarding}
            className="sticker-row inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-ink self-start sm:self-auto cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Setup Wizard
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subjects or codes (e.g. 0610, Physics, Business)..."
            className="w-full pl-11 pr-4 py-3 text-sm bg-surface border border-hairline rounded-xl text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
          />
        </div>

        {scienceMaths.length > 0 && (
          <div className="relative pt-2.5">
            <span className="sticker-tag-light absolute left-4 top-0 z-10">
              Science and Maths
            </span>
            <div className="sticker-card pt-4 overflow-hidden divide-y divide-[color:var(--border-hairline)]">
              {scienceMaths.map(renderSubjectRow)}
            </div>
          </div>
        )}

        {otherSubjects.length > 0 && (
          <div className="relative pt-2.5">
            <span className="sticker-tag-light absolute left-4 top-0 z-10">
              Other (A to Z)
            </span>
            <div className="sticker-card pt-4 overflow-hidden divide-y divide-[color:var(--border-hairline)]">
              {otherSubjects.map(renderSubjectRow)}
            </div>
          </div>
        )}
      </section>

      {/* Study Level & Quick Board Presets (Theme section removed — Emerald Cream is the sole brand palette) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
        <section className="relative pt-2.5">
          <span className="sticker-tag-dark absolute left-4 top-0 z-10">
            Year Level
          </span>
          <div className="sticker-card p-5 pt-7 space-y-2.5">
            <span className="text-xs font-semibold text-ink-2">Year / Grade</span>
            <div className="grid grid-cols-3 gap-2">
              {(['9', '10', '11'] as GradeLevel[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradeLevel(g)}
                  className={`py-2.5 px-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                    gradeLevel === g
                      ? 'btn-accent'
                      : 'bg-surface border-hairline text-ink-2 hover-bg-subtle'
                  }`}
                >
                  {formatYearGradeLabel(g, true)}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="relative pt-2.5">
          <span className="sticker-tag-light absolute left-4 top-0 z-10">
            Quick Board Presets
          </span>
          <div className="sticker-card p-5 pt-7 space-y-2.5">
            <p className="text-xs text-ink-muted">
              Set exam boards for all subjects in one click, or pick CIE/EDX on any row above.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAllSubjectBoards(buildDefaultSubjectBoards())}
                className="px-3.5 py-2 rounded-lg btn-accent text-xs font-bold cursor-pointer"
              >
                Maths Edexcel · Rest CIE
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = buildDefaultSubjectBoards();
                  for (const key of Object.keys(next) as SubjectKey[]) next[key] = 'CAIE';
                  setAllSubjectBoards(next);
                }}
                className="px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
              >
                All CIE
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = buildDefaultSubjectBoards();
                  for (const key of Object.keys(next) as SubjectKey[]) next[key] = 'EDX';
                  setAllSubjectBoards(next);
                }}
                className="px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
              >
                All Edexcel
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
