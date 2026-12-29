import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Minus,
  Plus,
  Search,
} from 'lucide-react';
import { SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { OpenReviseLogo } from './OpenReviseLogo';
import { ScholarStickerAvatar, SubjectStickerBadge } from './StudyDoodleStickers';
import { resetOnboardingTourForNewUser } from './OnboardingTour';
import type { ExamBoard, GradeLevel, SubjectKey } from '../types/study';

const SCIENCE_MATHS_KEYS = new Set<SubjectKey>([
  'biology',
  'chemistry',
  'physics',
  'maths',
  'add_maths',
  'combined_science',
]);

const QUICK_PACKS: Array<{ label: string; subjects: SubjectKey[] }> = [
  {
    label: 'Core STEM Pack',
    subjects: ['maths', 'english', 'biology', 'chemistry', 'physics', 'cs'],
  },
  {
    label: 'Commerce Pack',
    subjects: ['maths', 'english', 'business', 'economics', 'accounting', 'ict'],
  },
  {
    label: 'Humanities & Languages',
    subjects: ['maths', 'english', 'geography', 'history', 'global_perspectives', 'french'],
  },
];

export function OnboardingWizard() {
  const {
    user,
    profile,
    activeBoard,
    subjectBoards: initialSubjectBoards,
    enrolledSubjects,
    gradeLevel,
    completeOnboarding,
    signIn,
    openAuthModal,
    authError,
  } = useStudy();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [nameInput, setNameInput] = useState(
    profile.displayName === 'Guest Student' ? '' : profile.displayName
  );
  const [board, setBoard] = useState<ExamBoard>(activeBoard);
  const [chosenBoards, setChosenBoards] = useState<Record<SubjectKey, ExamBoard>>(
    () => ({ ...initialSubjectBoards })
  );
  const [grade, setGrade] = useState<GradeLevel>(gradeLevel);
  const [selected, setSelected] = useState<SubjectKey[]>(enrolledSubjects);
  const [expandedKey, setExpandedKey] = useState<SubjectKey | null>(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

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

  const toggleSubject = (key: SubjectKey) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleFinish = async () => {
    if (selected.length === 0) return;
    setSaving(true);
    try {
      resetOnboardingTourForNewUser();
      await completeOnboarding({
        displayName: nameInput.trim() || user?.displayName || 'Student',
        board,
        gradeLevel: grade,
        subjects: selected,
        subjectBoards: chosenBoards,
      });
    } finally {
      setSaving(false);
    }
  };

  const progressWidth = step === 1 ? '33%' : step === 2 ? '66%' : '100%';

  return (
    <div className="min-h-screen workspace-canvas flex flex-col">
      {/* Minimal Brand Header with Horizontal Progress Bar (matching Images 1 & 2) */}
      <header className="px-6 py-4 flex items-center justify-between gap-4 border-b border-hairline bg-[color:var(--bg-canvas)]">
        <div className="flex items-center gap-2.5 shrink-0">
          <OpenReviseLogo size={30} />
          <span className="font-display text-base font-extrabold tracking-tight text-ink">
            OpenRevise
          </span>
        </div>

        <div className="flex-1 max-w-sm h-2.5 rounded-full bg-subtle overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: progressWidth,
              background: 'linear-gradient(90deg, #10b981 0%, #0e5a50 100%)',
            }}
          />
        </div>

        <span className="text-xs font-mono font-semibold text-ink-muted tabular-nums shrink-0">
          {step}/3
        </span>
      </header>

      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        {step === 1 && (
          /* Step 1: Create your profile card (matching Image 1) */
          <div className="relative w-full max-w-[440px]">
            <div className="hidden sm:block absolute -right-7 -top-7 z-10 pointer-events-none">
              <ScholarStickerAvatar size={64} />
            </div>

            <div className="sticker-card p-6 sm:p-8 space-y-6">
              <h1 className="text-2xl sm:text-[28px] font-bold text-center text-[color:var(--ink-strong)]">
                Create your profile
              </h1>

              {!user && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => void signIn()}
                    className="sticker-row w-full flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ink cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-accent-soft text-accent flex items-center justify-center text-xs font-extrabold">
                        G
                      </span>
                      Continue with Google
                    </span>
                    <ChevronRight className="w-4 h-4 text-ink-muted" />
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openAuthModal('signin')}
                      className="sticker-row py-2.5 px-3 text-xs font-bold text-ink text-center cursor-pointer"
                    >
                      Sign in with email
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuthModal('signup')}
                      className="py-2.5 px-3 rounded-xl btn-accent text-xs font-bold text-center cursor-pointer"
                    >
                      Create account
                    </button>
                  </div>
                </div>
              )}
              {authError && <p className="text-xs text-red-600 text-center">{authError}</p>}

              <div className="rounded-xl border border-hairline overflow-hidden bg-surface divide-y divide-[color:var(--border-hairline)]">
                <input
                  id="onboard-name"
                  type="text"
                  maxLength={80}
                  placeholder="First name or display name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-4 py-3.5 text-sm bg-transparent text-ink placeholder:text-ink-muted focus:outline-none focus:bg-subtle/40"
                />
                <div className="flex divide-x divide-[color:var(--border-hairline)]">
                  {(
                    [
                      { id: 'CAIE' as ExamBoard, label: 'Cambridge CAIE' },
                      { id: 'EDX' as ExamBoard, label: 'Edexcel IGCSE' },
                    ]
                  ).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setBoard(b.id);
                        setChosenBoards((prev) => {
                          const next = { ...prev };
                          for (const k of Object.keys(next) as SubjectKey[]) {
                            next[k] = k === 'maths' ? 'EDX' : b.id;
                          }
                          return next;
                        });
                      }}
                      className={`flex-1 py-3 px-3 text-xs font-bold transition-colors cursor-pointer ${
                        board === b.id
                          ? 'bg-accent-soft text-[color:var(--ink-strong)]'
                          : 'text-ink-2 hover-bg-subtle'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="sticker-cta w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs text-ink-muted">
                {user
                  ? `Signed in as ${user.email}`
                  : 'Or continue locally as guest — sync anytime in Settings.'}
              </p>
            </div>
          </div>
        )}

        {step === 2 && (
          /* Step 2: Which year describes you best? (matching Image 2) */
          <div className="w-full max-w-[520px] space-y-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-center text-[color:var(--ink-strong)]">
              Which year describes you best?
            </h1>

            <div className="space-y-3">
              {(
                [
                  {
                    id: '9' as GradeLevel,
                    title: 'Year 9 / Grade 8',
                    desc: 'Clear foundational explanations and core definitions.',
                  },
                  {
                    id: '10' as GradeLevel,
                    title: 'Year 10 / Grade 9',
                    desc: 'Balanced exam-style notes, equations, and units.',
                  },
                  {
                    id: '11' as GradeLevel,
                    title: 'Year 11 / Grade 10',
                    desc: 'Full past-paper mastery and mark-scheme keywords.',
                  },
                ]
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setGrade(g.id);
                    setStep(3);
                  }}
                  className={`sticker-row w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer ${
                    grade === g.id ? 'border-accent bg-accent-soft/60' : ''
                  }`}
                >
                  <div>
                    <p className="text-[15px] font-bold text-ink">{g.title}</p>
                    <p className="text-xs text-ink-2 mt-0.5">{g.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-ink-muted shrink-0" />
                </button>
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2 hover:text-ink cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          /* Step 3: IGCSE courses picker (matching Images 4 & 5) */
          <div className="w-full max-w-[600px] space-y-6">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="p-2 rounded-lg text-ink-2 hover:text-ink hover-bg-subtle cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl sm:text-3xl font-bold text-[color:var(--ink-strong)]">
                Choose your courses
              </h1>
              <span className="text-xs font-bold text-accent tabular-nums">
                {selected.length} chosen
              </span>
            </div>
            <p className="text-xs text-ink-muted text-center -mt-3">
              Pick <span className="font-semibold text-ink">CIE</span> or{' '}
              <span className="font-semibold text-ink">Edexcel (EDX)</span> for each subject. Maths defaults to Edexcel and the rest to CIE.
            </p>

            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search subjects"
                className="w-full pl-11 pr-4 py-3 text-sm bg-surface border border-hairline rounded-xl text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {QUICK_PACKS.map((pack) => (
                <button
                  key={pack.label}
                  type="button"
                  onClick={() => setSelected(pack.subjects)}
                  className="sticker-row px-3 py-1.5 text-xs font-semibold text-ink cursor-pointer"
                >
                  {pack.label}
                </button>
              ))}
            </div>

            <div className="space-y-7 max-h-[420px] overflow-y-auto pt-3 pr-1">
              {scienceMaths.length > 0 && (
                <div className="relative pt-2">
                  <span className="sticker-tag-light absolute left-4 top-0 z-10">
                    Science and Maths
                  </span>
                  <div className="sticker-card pt-4 overflow-hidden divide-y divide-[color:var(--border-hairline)]">
                    {scienceMaths.map((item) => {
                      const isChecked = selected.includes(item.key);
                      const isExpanded = expandedKey === item.key;
                      const itemBoard = chosenBoards[item.key] ?? (item.key === 'maths' ? 'EDX' : 'CAIE');
                      return (
                        <div key={item.key}>
                          <div className="flex items-center justify-between gap-2.5 px-4 py-3.5 hover-bg-subtle transition-colors">
                            <button
                              type="button"
                              onClick={() => setExpandedKey(isExpanded ? null : item.key)}
                              className="flex items-center gap-3 flex-1 text-left min-w-0 cursor-pointer"
                            >
                              <SubjectStickerBadge subjectKey={item.key} size={36} />
                              <div className="min-w-0">
                                <span className="block text-sm font-semibold text-ink truncate">
                                  {item.name}
                                </span>
                                <span className="block text-[11px] text-ink-muted tabular-nums">
                                  {itemBoard === 'EDX' ? 'Edexcel' : 'CIE'} ·{' '}
                                  {itemBoard === 'EDX' ? item.edxCode : item.caieCode}
                                </span>
                              </div>
                            </button>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="inline-flex items-center bg-subtle border border-hairline rounded-lg p-0.5">
                                {(['CAIE', 'EDX'] as ExamBoard[]).map((b) => (
                                  <button
                                    key={b}
                                    type="button"
                                    onClick={() =>
                                      setChosenBoards((prev) => ({ ...prev, [item.key]: b }))
                                    }
                                    aria-label={`Set ${item.name} board to ${b === 'EDX' ? 'Edexcel' : 'CIE'}`}
                                    className={`px-2 py-1 text-[10px] font-bold rounded-md cursor-pointer ${
                                      itemBoard === b ? 'btn-accent' : 'text-ink-2'
                                    }`}
                                  >
                                    {b === 'EDX' ? 'EDX' : 'CIE'}
                                  </button>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleSubject(item.key)}
                                aria-label={isChecked ? `Remove ${item.name}` : `Add ${item.name}`}
                                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                                  isChecked
                                    ? 'bg-[#0e5a50] text-white'
                                    : 'text-ink-2 hover-bg-hover'
                                }`}
                              >
                                {isChecked ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                          {isExpanded && (
                            <div className="px-4 pb-4 pt-2 bg-subtle/45 border-t border-hairline space-y-2">
                              <p className="text-xs font-semibold text-ink-2">
                                Exam board for {item.name}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {(['CAIE', 'EDX'] as ExamBoard[]).map((b) => (
                                  <button
                                    key={b}
                                    type="button"
                                    onClick={() =>
                                      setChosenBoards((prev) => ({ ...prev, [item.key]: b }))
                                    }
                                    className={`px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                      itemBoard === b
                                        ? 'btn-accent'
                                        : 'bg-surface border-hairline text-ink hover-bg-subtle'
                                    }`}
                                  >
                                    {b === 'CAIE' ? `CIE (${item.caieCode})` : `Edexcel (${item.edxCode})`}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {otherSubjects.length > 0 && (
                <div className="relative pt-2">
                  <span className="sticker-tag-light absolute left-4 top-0 z-10">
                    Other (A to Z)
                  </span>
                  <div className="sticker-card pt-4 overflow-hidden divide-y divide-[color:var(--border-hairline)]">
                    {otherSubjects.map((item) => {
                      const isChecked = selected.includes(item.key);
                      const itemBoard = chosenBoards[item.key] ?? 'CAIE';
                      return (
                        <div
                          key={item.key}
                          className="w-full flex items-center justify-between gap-2.5 px-4 py-3.5 hover-bg-subtle transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSubject(item.key)}
                            className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                          >
                            <SubjectStickerBadge subjectKey={item.key} size={36} />
                            <div className="min-w-0">
                              <span className="block text-sm font-semibold text-ink truncate">
                                {item.name}
                              </span>
                              <span className="block text-[11px] text-ink-muted tabular-nums">
                                {itemBoard === 'EDX' ? 'Edexcel' : 'CIE'} ·{' '}
                                {itemBoard === 'EDX' ? item.edxCode : item.caieCode}
                              </span>
                            </div>
                          </button>
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="inline-flex items-center bg-subtle border border-hairline rounded-lg p-0.5">
                              {(['CAIE', 'EDX'] as ExamBoard[]).map((b) => (
                                <button
                                  key={b}
                                  type="button"
                                  onClick={() =>
                                    setChosenBoards((prev) => ({ ...prev, [item.key]: b }))
                                  }
                                  aria-label={`Set ${item.name} board to ${b === 'EDX' ? 'Edexcel' : 'CIE'}`}
                                  className={`px-2 py-1 text-[10px] font-bold rounded-md cursor-pointer ${
                                    itemBoard === b ? 'btn-accent' : 'text-ink-2'
                                  }`}
                                >
                                  {b === 'EDX' ? 'EDX' : 'CIE'}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSubject(item.key)}
                              aria-label={isChecked ? `Remove ${item.name}` : `Add ${item.name}`}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer ${
                                isChecked
                                  ? 'bg-[#0e5a50] text-white'
                                  : 'text-ink-2 hover-bg-hover'
                              }`}
                            >
                              {isChecked ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={selected.length === 0 || saving}
              onClick={() => void handleFinish()}
              className="sticker-cta w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              {saving
                ? 'Setting up workspace...'
                : `Start revising (${selected.length} ${selected.length === 1 ? 'course' : 'courses'})`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
