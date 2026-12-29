import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Clock,
  Flame,
  Info,
  MessageSquareHeart,
  Minus,
  Plus,
  Search,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  DAILY_ACTIVITY_EVENT,
  readDailyActivity,
  readDailyGoalXp,
  writeDailyGoalXp,
} from '../lib/dailyGoal';
import {
  ALL_TOPICS,
  getSubjectForTopicId,
  getTopicsForSubject,
} from '../data/curriculum';
import { getSubjectCode, getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { formatYearGradeLabel, useStudy } from '../context/StudyContext';
import {
  AbacusSticker,
  BooksSticker,
  FlaskSticker,
  GlobeSticker,
  LightbulbSticker,
  RocketSticker,
  ScholarStickerAvatar,
  StopwatchSticker,
  SubjectStickerBadge,
} from './StudyDoodleStickers';
import type { SubjectKey, WorkspaceTab } from '../types/study';

export type HubSectionTab = 'resources' | 'strengths';

interface OverviewViewProps {
  onSelectTopic: (topicId: string, tab?: WorkspaceTab) => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onLaunchMixedPractice: (scope: SubjectKey | 'all') => void;
  onOpenSubject: (subjectKey: SubjectKey) => void;
}

const WEEK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function OverviewView({
  onSelectTopic,
  onNavigate,
  onLaunchMixedPractice,
  onOpenSubject,
}: OverviewViewProps) {
  const {
    user,
    profile,
    activeBoard,
    getSubjectBoard,
    setSubjectBoard,
    enrolledSubjects,
    toggleEnrolledSubject,
    gradeLevel,
    topicProgress,
    masteredCardIds,
  } = useStudy();

  const isReturningUser = Boolean(user);

  const [searchQuery, setSearchQuery] = useState('');
  const [practiceSelection, setPracticeSelection] = useState<SubjectKey | 'all'>('all');
  const [manageModalOpen, setManageModalOpen] = useState(false);
  const [streakModalOpen, setStreakModalOpen] = useState(false);
  const [dailyActivity, setDailyActivity] = useState(() => readDailyActivity());
  const [dailyGoalXp, setDailyGoalXp] = useState<number>(() => readDailyGoalXp());
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const sync = () => {
      setDailyActivity(readDailyActivity());
      setDailyGoalXp(readDailyGoalXp());
    };
    window.addEventListener(DAILY_ACTIVITY_EVENT, sync);
    return () => window.removeEventListener(DAILY_ACTIVITY_EVENT, sync);
  }, []);

  const dailyGoalPct = Math.min(
    100,
    Math.round((dailyActivity.xpEarned / Math.max(1, dailyGoalXp)) * 100)
  );
  const dailyGoalMet = dailyActivity.xpEarned >= dailyGoalXp;

  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );

  const enrolledTopics = useMemo(
    () => mySubjects.flatMap((s) => getTopicsForSubject(s.key)),
    [mySubjects]
  );

  const completedTopicsCount = useMemo(
    () => enrolledTopics.filter((t) => topicProgress[t.id]?.notesRead).length,
    [enrolledTopics, topicProgress]
  );

  const averageBestScore = useMemo(() => {
    const attempted = enrolledTopics
      .map((t) => topicProgress[t.id])
      .filter((p) => p && p.quizAttempts > 0);
    if (attempted.length === 0) return 0;
    const sum = attempted.reduce((acc, p) => acc + (p?.bestQuizScore ?? 0), 0);
    return Math.round(sum / attempted.length);
  }, [enrolledTopics, topicProgress]);

  const { totalEnrolledCards, masteredEnrolledCards } = useMemo(() => {
    const cards = enrolledTopics.flatMap((t) => t.flashcards);
    return {
      totalEnrolledCards: cards.length,
      masteredEnrolledCards: cards.filter((c) => masteredCardIds[c.id]).length,
    };
  }, [enrolledTopics, masteredCardIds]);

  const progressPct =
    enrolledTopics.length > 0
      ? Math.max(8, Math.round((completedTopicsCount / enrolledTopics.length) * 100))
      : 18;

  const firstName = (profile.displayName || 'Student').split(' ')[0];
  const todayIdx = (() => {
    const d = new Date().getDay();
    return d === 0 ? 6 : d - 1;
  })();

  const weekRangeLabel = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const diffToMon = day === 0 ? -6 : 1 - day;
    const mon = new Date(now);
    mon.setDate(now.getDate() + diffToMon);
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    const fmt = (d: Date) =>
      d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    return `${fmt(mon)} – ${fmt(sun)}`;
  }, []);

  const availableToAdd = useMemo(
    () =>
      SUBJECTS_CATALOG.filter((s) => !enrolledSubjects.includes(s.key)).sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    [enrolledSubjects]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { subjects: [], topics: [] };

    const subjects = SUBJECTS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.caieCode.toLowerCase().includes(q) ||
        (s.caieOLevelCode && s.caieOLevelCode.toLowerCase().includes(q)) ||
        s.edxCode.toLowerCase().includes(q)
    ).slice(0, 5);

    const topics = ALL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q)
    ).slice(0, 8);

    return { subjects, topics };
  }, [searchQuery]);

  const edxCount = mySubjects.filter((s) => getSubjectBoard(s.key) === 'EDX').length;
  const cieCount = mySubjects.length - edxCount;
  const boardLabel =
    edxCount > 0 && cieCount > 0
      ? `${edxCount} Edexcel · ${cieCount} CIE`
      : edxCount > 0
      ? 'Edexcel International GCSE'
      : 'Cambridge IGCSE';

  const handlePracticeClick = (scope: SubjectKey | 'all') => {
    setPracticeSelection(scope);
    onLaunchMixedPractice(scope);
  };

  // Randomised flat highlighter sweep on "free" every time the homepage opens
  const highlightStyle = useMemo(() => {
    const colors = ['#fb923c', '#f87171', '#60a5fa', '#4ade80']; // orange, red, blue, green
    const color = colors[Math.floor(Math.random() * colors.length)];
    const delay = (0.2 + Math.random() * 0.9).toFixed(2);
    const duration = (1.4 + Math.random() * 1.4).toFixed(2);
    return {
      '--hl-color': color,
      '--hl-delay': `${delay}s`,
      '--hl-duration': `${duration}s`,
    } as React.CSSProperties;
  }, []);

  const focusSearch = () => {
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => searchInputRef.current?.focus(), 350);
  };

  return (
    <div className="w-full dark:bg-[#2b2f31]">
      {/* Full-bleed Emerald-Teal Grid Hero */}
      <section
        className={`hero-grid-surface relative overflow-hidden ${
          isReturningUser
            ? 'min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 sm:py-16'
            : 'pt-10 sm:pt-14 pb-0'
        }`}
      >
        <div aria-hidden="true" className="hidden lg:block pointer-events-none select-none">
          <LightbulbSticker
            className={`sticker-float absolute left-[5%] w-20 xl:w-24 opacity-95 ${
              isReturningUser ? 'top-[14%]' : 'top-[10%]'
            }`}
            style={{ '--sticker-rot': '-11deg', '--sticker-dur': '6.8s', '--sticker-delay': '0.2s' } as React.CSSProperties}
          />
          <StopwatchSticker
            className={`sticker-float absolute left-[10%] w-16 xl:w-20 opacity-95 ${
              isReturningUser ? 'top-[42%]' : 'top-[34%]'
            }`}
            style={{ '--sticker-rot': '10deg', '--sticker-dur': '7.4s', '--sticker-delay': '0.9s' } as React.CSSProperties}
          />
          <RocketSticker
            className={`sticker-float absolute left-[4%] w-20 xl:w-24 opacity-95 ${
              isReturningUser ? 'top-[68%]' : 'top-[53%]'
            }`}
            style={{ '--sticker-rot': '-14deg', '--sticker-dur': '6.2s', '--sticker-delay': '0.5s' } as React.CSSProperties}
          />
          <GlobeSticker
            className={`sticker-float absolute right-[5%] w-24 xl:w-28 opacity-95 ${
              isReturningUser ? 'top-[12%]' : 'top-[8%]'
            }`}
            style={{ '--sticker-rot': '8deg', '--sticker-dur': '8s', '--sticker-delay': '0.1s' } as React.CSSProperties}
          />
          <FlaskSticker
            className={`sticker-float absolute right-[11%] w-16 xl:w-20 opacity-95 ${
              isReturningUser ? 'top-[40%]' : 'top-[31%]'
            }`}
            style={{ '--sticker-rot': '-10deg', '--sticker-dur': '6.5s', '--sticker-delay': '0.7s' } as React.CSSProperties}
          />
          <BooksSticker
            className={`sticker-float absolute right-[2%] w-20 xl:w-24 opacity-95 ${
              isReturningUser ? 'top-[35%]' : 'top-[28%]'
            }`}
            style={{ '--sticker-rot': '12deg', '--sticker-dur': '7.8s', '--sticker-delay': '0.4s' } as React.CSSProperties}
          />
          <AbacusSticker
            className={`sticker-float absolute right-[7%] w-20 xl:w-24 opacity-95 ${
              isReturningUser ? 'top-[67%]' : 'top-[53%]'
            }`}
            style={{ '--sticker-rot': '-8deg', '--sticker-dur': '7.1s', '--sticker-delay': '1.1s' } as React.CSSProperties}
          />
        </div>

        <div className="relative z-10 max-w-[780px] mx-auto px-5 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-white/25 bg-white/10 text-xs font-semibold text-white/95">
            <span className="inline-flex items-center gap-0.5 text-[#fde047]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-3 h-3 fill-[#fde047] text-[#fde047]" />
              ))}
            </span>
            <span>{boardLabel} · 20 subjects · Free forever</span>
          </div>

          <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.06] text-white [text-wrap:balance]">
            Looking for the best
            <br />
            way to study{' '}
            <mark style={highlightStyle} className="free-highlighter">
              free
            </mark>
            ?
          </h1>

          <p className="text-sm sm:text-[17px] text-white/90 leading-relaxed max-w-xl mx-auto">
            Notes, flashcards, topic quizzes, and past papers for{' '}
            <strong className="font-bold text-white">{boardLabel}</strong> — organised across your
            selected subjects and synced to your account.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('revision')}
              className="sticker-cta inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg text-sm sm:text-[15px] font-bold cursor-pointer"
            >
              <span>
                {isReturningUser ? 'Continue revising!' : "Get started – it's FREE!"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Peeking 3-Card App Preview (shown for new / signed-out users only) */}
        {!isReturningUser && (
        <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
          <div className="relative flex items-end justify-center gap-0">
            <div className="hidden md:block w-[270px] -mr-8 bg-white dark:bg-[#141817] text-[#0b221e] dark:text-emerald-50 rounded-t-2xl border border-[#0b221e]/15 dark:border-[#3c4b46] p-5 pb-7 shadow-lg text-left shrink-0 translate-y-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0b221e] dark:text-emerald-50 mb-3">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{activeBoard === 'EDX' ? 'EDEXCEL' : 'IGCSE'}</span>
              </div>
              <button
                type="button"
                onClick={focusSearch}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-[#e4dfd1] dark:border-[#3c4b46] bg-[#faf8f2] dark:bg-[#202624] text-xs text-[#5d7570] dark:text-[#98b0a8] hover:border-[#0e5a50] dark:hover:border-emerald-400 transition-colors cursor-pointer mb-3"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search subjects</span>
              </button>
              <p className="text-[10px] font-bold tracking-wider uppercase text-teal-800 dark:text-emerald-400 mb-2">
                Your subjects
              </p>
              <div className="space-y-1.5">
                {mySubjects.slice(0, 3).map((sub) => (
                  <button
                    key={sub.key}
                    type="button"
                    onClick={() => onOpenSubject(sub.key)}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-teal-50/70 dark:bg-emerald-950/70 hover:bg-teal-100/80 dark:hover:bg-emerald-900/70 border border-transparent dark:border-emerald-800/50 text-xs font-semibold text-[#0b221e] dark:text-emerald-50 transition-colors cursor-pointer"
                  >
                    <span className="truncate">{sub.name}</span>
                    <span className="font-mono text-[10px] text-teal-800 dark:text-emerald-300">
                      {getSubjectCode(sub.key, getSubjectBoard(sub.key))}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative z-20 w-full max-w-[600px] bg-[#fffef9] dark:bg-[#141817] text-[#0b221e] dark:text-emerald-50 rounded-t-2xl border-2 border-b-0 border-[#0b221e]/15 dark:border-[#3c4b46] px-5 sm:px-7 pt-5 pb-6 shadow-2xl text-left">
              <div className="flex items-center justify-between gap-4 mb-5">
                <button
                  type="button"
                  onClick={() => onNavigate('quizzes')}
                  className="text-[#0b221e]/70 dark:text-emerald-100/70 hover:text-[#0b221e] dark:hover:text-emerald-50 cursor-pointer"
                  aria-label="Open quizzes"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="flex-1 h-2.5 rounded-full bg-[#e6ecea] dark:bg-[#2a3230] overflow-hidden max-w-[260px]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPct}%`,
                      background: 'linear-gradient(90deg, #10b981 0%, #0d9488 65%, #f59e0b 100%)',
                    }}
                  />
                </div>

                <div className="flex items-center gap-2.5 text-xs font-bold tabular-nums shrink-0">
                  <span className="text-teal-700 dark:text-emerald-400">+{profile.points} pts</span>
                  <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400">
                    <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    {profile.streak}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handlePracticeClick('all')}
                className="w-full text-left rounded-xl border-2 border-[#f59e0b]/60 bg-white dark:bg-[#202624] p-4 sm:p-5 space-y-3 hover:border-[#0e5a50] dark:hover:border-emerald-400 transition-colors cursor-pointer"
              >
                <p className="text-sm sm:text-[15px] font-bold text-[#0b221e] dark:text-emerald-50">
                  Why are stomata larger during the day?
                </p>
                <div className="rounded-lg border border-[#e4dfd1] dark:border-[#3c4b46] bg-[#faf8f2] dark:bg-[#141817] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#3f5853] dark:text-[#c0d1cc]">
                  Guard cells take in water by osmosis and become turgid in light intensity, opening the pore for CO₂ diffusion into the leaf.
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-teal-700 dark:text-emerald-400 pt-0.5">
                  <span>Tap to launch a mixed practice quiz</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>

            <div className="hidden md:block w-[270px] -ml-8 bg-white dark:bg-[#141817] text-[#0b221e] dark:text-emerald-50 rounded-t-2xl border border-[#0b221e]/15 dark:border-[#3c4b46] p-5 pb-7 shadow-lg text-left shrink-0 translate-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-teal-800 dark:text-emerald-400 mb-3 tabular-nums">
                <span>Progress</span>
                <span>{averageBestScore}% avg</span>
              </div>
              <div className="space-y-2.5">
                <div className="rounded-lg bg-[#faf8f2] dark:bg-[#202624] border border-[#e4dfd1] dark:border-[#3c4b46] p-3">
                  <p className="font-display text-xl font-extrabold text-[#0b221e] dark:text-emerald-50 tabular-nums leading-none">
                    {completedTopicsCount}/{enrolledTopics.length}
                  </p>
                  <p className="text-[11px] text-[#5d7570] dark:text-[#98b0a8] mt-1">topics revised</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('weaknesses')}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 border border-emerald-200 dark:border-emerald-700/70 text-xs font-bold text-teal-800 dark:text-emerald-300 transition-colors cursor-pointer"
                >
                  Open Weakness Detector
                </button>
              </div>
            </div>
          </div>
        </div>
        )}
      </section>

      {/* Warm Cream Dashboard Hub directly inspired by Image 6 */}
      <div className="max-w-[980px] mx-auto px-4 md:px-6 pt-12 pb-20 space-y-10">
        {/* Greeting & Weekly Streak Card */}
        <section className="relative pt-3">
          <span className="sticker-tag-light absolute left-5 top-0 z-10">
            Student · {formatYearGradeLabel(gradeLevel)}
          </span>
          <div className="sticker-card p-6 sm:p-7 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <ScholarStickerAvatar size={64} />
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[color:var(--ink-strong)]">
                    Hi {firstName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-2 tabular-nums">
                    <span className="px-2.5 py-0.5 rounded border border-hairline bg-accent-soft text-accent">
                      {profile.points} pts
                    </span>
                    <span>·</span>
                    <span>
                      {completedTopicsCount}/{enrolledTopics.length} topics revised
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block w-px h-14 bg-[color:var(--border-hairline)]" />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-6">
                  <button
                    type="button"
                    onClick={() => setStreakModalOpen(true)}
                    className="flex items-center gap-2.5 text-left hover:opacity-85 transition-opacity cursor-pointer"
                    aria-label="View streak details"
                  >
                    <Flame className="w-7 h-7 fill-amber-400 text-orange-500 shrink-0" />
                    <div>
                      <p className="text-lg font-extrabold text-orange-600 leading-none tabular-nums">
                        {profile.streak} {profile.streak === 1 ? 'day' : 'days'}
                      </p>
                      <p className="text-[11px] font-medium text-ink-muted mt-0.5 flex items-center gap-1">
                        Current streak
                        <Info className="w-3 h-3" />
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setManageModalOpen(true)}
                    className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg bg-subtle border border-hairline text-ink-2 hover:text-ink hover-bg-hover cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {boardLabel}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {WEEK_DAYS.map((day, idx) => {
                    const isToday = idx === todayIdx;
                    return (
                      <span
                        key={`${day}-${idx}`}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          isToday
                            ? 'border-2 border-orange-500 text-orange-600 bg-surface'
                            : 'bg-subtle text-ink-muted'
                        }`}
                      >
                        {day}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Activity Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-hairline">
              <button
                type="button"
                onClick={() => onNavigate('revision')}
                className="rounded-xl bg-subtle/50 border border-hairline px-3.5 py-3 text-left hover:border-[color:var(--accent-soft-border)] transition-colors cursor-pointer"
              >
                <p className="text-[11px] font-semibold text-ink-muted">Topics revised</p>
                <p className="font-display text-xl font-extrabold text-[color:var(--ink-strong)] mt-0.5 tabular-nums">
                  {completedTopicsCount}
                  <span className="text-xs font-semibold text-ink-muted">
                    /{enrolledTopics.length}
                  </span>
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="rounded-xl bg-subtle/50 border border-hairline px-3.5 py-3 text-left hover:border-[color:var(--accent-soft-border)] transition-colors cursor-pointer"
              >
                <p className="text-[11px] font-semibold text-ink-muted">Quizzes completed</p>
                <p className="font-display text-xl font-extrabold text-[color:var(--ink-strong)] mt-0.5 tabular-nums">
                  {profile.quizzesCompleted}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('flashcards')}
                className="rounded-xl bg-subtle/50 border border-hairline px-3.5 py-3 text-left hover:border-[color:var(--accent-soft-border)] transition-colors cursor-pointer"
              >
                <p className="text-[11px] font-semibold text-ink-muted">Flashcards mastered</p>
                <p className="font-display text-xl font-extrabold text-[color:var(--ink-strong)] mt-0.5 tabular-nums">
                  {masteredEnrolledCards}
                  <span className="text-xs font-semibold text-ink-muted">
                    /{totalEnrolledCards}
                  </span>
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('weaknesses')}
                className="rounded-xl bg-subtle/50 border border-hairline px-3.5 py-3 text-left hover:border-[color:var(--accent-soft-border)] transition-colors cursor-pointer"
              >
                <p className="text-[11px] font-semibold text-ink-muted">Avg quiz score</p>
                <p className="font-display text-xl font-extrabold text-accent mt-0.5 tabular-nums">
                  {averageBestScore > 0 ? `${averageBestScore}%` : '—'}
                </p>
              </button>
            </div>

            {/* Daily Study Goal Bar */}
            <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                    <Target className={`w-3.5 h-3.5 ${dailyGoalMet ? 'text-emerald-600' : 'text-accent'}`} />
                    {dailyGoalMet ? 'Daily goal hit — streak protected!' : 'Daily study goal'}
                  </span>
                  <span className="inline-flex items-center gap-3 text-[11px] font-semibold text-ink-2 tabular-nums">
                    <span>
                      {dailyActivity.xpEarned}/{dailyGoalXp} XP
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="w-3 h-3" />
                      {dailyActivity.focusMinutes}m focused
                    </span>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-subtle overflow-hidden border border-hairline">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      dailyGoalMet ? 'bg-emerald-500' : 'bg-[#0e5a50]'
                    }`}
                    style={{ width: `${Math.max(dailyActivity.xpEarned > 0 ? 4 : 0, dailyGoalPct)}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Daily XP target">
                {([30, 60, 120] as const).map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => writeDailyGoalXp(goal)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold border cursor-pointer transition-colors tabular-nums ${
                      dailyGoalXp === goal
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-muted hover:text-ink hover-bg-subtle'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Courses Header Row with Dashed Divider (matching Image 6) */}
        <section id="subjects-hub" className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="sticker-tag-dark shrink-0">
              {mySubjects.length} {mySubjects.length === 1 ? 'course' : 'courses'}
            </span>
            <div className="flex-1 border-t-2 border-dashed border-hairline" />
            <button
              type="button"
              onClick={() => setManageModalOpen(true)}
              className="sticker-nav-btn px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Manage courses
            </button>
          </div>

          {/* Courses Table Card */}
          <div className="sticker-card overflow-hidden">
            <div className="hidden sm:grid grid-cols-[1.8fr_1fr_1fr_auto] gap-4 px-5 py-3 border-b border-hairline bg-subtle/40 text-[11px] font-extrabold tracking-wider uppercase text-ink-muted">
              <span>Subject</span>
              <span>Quizzes / Avg Score</span>
              <span>Flashcards</span>
              <span className="w-5" />
            </div>

            <div className="divide-y divide-[color:var(--border-hairline)]">
              {mySubjects.map((sub) => {
                const subTopics = getTopicsForSubject(sub.key);
                const subBoard = getSubjectBoard(sub.key);
                const code = getSubjectCode(sub.key, subBoard);

                const totalQuestions = subTopics.reduce((acc, t) => acc + t.questions.length, 0);
                const attemptedTopics = subTopics.filter(
                  (t) => (topicProgress[t.id]?.quizAttempts ?? 0) > 0
                );
                const avgSubScore =
                  attemptedTopics.length > 0
                    ? Math.round(
                        attemptedTopics.reduce(
                          (acc, t) => acc + (topicProgress[t.id]?.bestQuizScore ?? 0),
                          0
                        ) / attemptedTopics.length
                      )
                    : null;

                const subCards = subTopics.flatMap((t) => t.flashcards);
                const masteredCount = subCards.filter((c) => masteredCardIds[c.id]).length;

                return (
                  <button
                    key={sub.key}
                    type="button"
                    onClick={() => onOpenSubject(sub.key)}
                    className="w-full grid grid-cols-1 sm:grid-cols-[1.8fr_1fr_1fr_auto] items-center gap-3 sm:gap-4 px-5 py-4 text-left hover-bg-subtle transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <SubjectStickerBadge subjectKey={sub.key} size={40} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-ink truncate">{sub.name}</p>
                        <p className="text-xs text-ink-muted tabular-nums">
                          {subBoard === 'EDX' ? 'Edexcel' : 'IGCSE · CIE'} · {code}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs tabular-nums">
                      <span className="font-semibold text-ink">
                        {attemptedTopics.length}/{subTopics.length} topics ({totalQuestions} Qs)
                      </span>
                      <span className="text-ink-muted">
                        {avgSubScore !== null ? `${avgSubScore}%` : '—'}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-ink tabular-nums">
                      {masteredCount} / {subCards.length}
                    </div>

                    <ChevronRight className="hidden sm:block w-4 h-4 text-ink-muted" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Search Topics Input */}
        <section className="relative">
          <div className="relative">
            <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, e.g. osmosis, electrolysis, elasticity"
              aria-label="Search topics"
              className="w-full bg-surface border-[1.5px] border-hairline rounded-xl pl-11 pr-10 py-3.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {searchQuery.trim().length > 0 && (
            <div className="mt-2 sticker-card p-2 space-y-2 z-20 relative">
              {searchResults.subjects.length === 0 && searchResults.topics.length === 0 ? (
                <p className="px-3 py-2.5 text-xs text-ink-muted">
                  No matching subjects or topics found for &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                <>
                  {searchResults.subjects.length > 0 && (
                    <div className="space-y-0.5">
                      <p className="px-3 py-1 text-[11px] font-semibold text-ink-muted">
                        Subjects
                      </p>
                      {searchResults.subjects.map((sub) => (
                        <button
                          key={sub.key}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            onOpenSubject(sub.key);
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs hover-bg-subtle cursor-pointer"
                        >
                          <span className="font-semibold text-ink">{sub.name}</span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {getSubjectBoard(sub.key) === 'EDX' ? 'Edexcel' : 'Cambridge'}{' '}
                            {getSubjectCode(sub.key, getSubjectBoard(sub.key))}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.topics.length > 0 && (
                    <div className="space-y-0.5">
                      <p className="px-3 py-1 text-[11px] font-semibold text-ink-muted">
                        Topics
                      </p>
                      {searchResults.topics.map((t) => {
                        const subMeta = getSubjectMeta(getSubjectForTopicId(t.id));
                        return (
                          <div
                            key={t.id}
                            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover-bg-subtle"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                onSelectTopic(t.id, 'revision');
                              }}
                              className="flex-1 text-left min-w-0 cursor-pointer"
                            >
                              <p className="text-xs font-semibold text-ink truncate">
                                <span className="font-mono text-accent mr-1.5">{t.code}</span>
                                {t.title}
                              </p>
                              <p className="text-[11px] text-ink-muted truncate">{subMeta.name}</p>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                onSelectTopic(t.id, 'quizzes');
                              }}
                              className="px-2.5 py-1 rounded-md border border-hairline text-[11px] font-semibold text-ink-2 hover:text-ink hover-bg-hover shrink-0 cursor-pointer"
                            >
                              Quiz
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </section>

        {/* Exam Practice Card */}
        <section className="relative pt-2.5">
          <span className="sticker-tag-light absolute left-5 top-0 z-10">
            Exam practice
          </span>
          <div className="sticker-card p-6 pt-7 space-y-4">
            <p className="text-sm text-ink-2">
              Ten mixed questions from every topic, one minute each. Your results update Weakness Detector automatically.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePracticeClick('all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  practiceSelection === 'all'
                    ? 'btn-accent'
                    : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                }`}
              >
                All subjects
              </button>

              {mySubjects.map((sub) => {
                const active = practiceSelection === sub.key;
                return (
                  <button
                    key={sub.key}
                    type="button"
                    onClick={() => handlePracticeClick(sub.key)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'btn-accent font-bold'
                        : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                    }`}
                  >
                    {sub.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Exam Command Words Reference Card */}
        <section className="relative pt-2.5">
          <span className="sticker-tag-light absolute left-5 top-0 z-10">
            Command words
          </span>
          <div className="sticker-card p-6 pt-7 space-y-3">
            <p className="text-sm text-ink-2">
              What the question verb is really asking for.
            </p>

            <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink-2">
              <li>
                <strong className="font-bold text-ink">State:</strong> give a short answer, no
                explanation.
              </li>
              <li>
                <strong className="font-bold text-ink">Describe:</strong> say what happens or what
                you can see.
              </li>
              <li>
                <strong className="font-bold text-ink">Explain:</strong> give a reason, using
                &ldquo;because&rdquo; or &ldquo;so&rdquo;.
              </li>
              <li>
                <strong className="font-bold text-ink">Calculate:</strong> work out a number and
                show your working.
              </li>
              <li>
                <strong className="font-bold text-ink">Evaluate:</strong> weigh up both sides and
                reach a judgement.
              </li>
            </ul>
          </div>
        </section>

        {/* Community & Feedback Links */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('community')}
            className="sticker-card p-6 text-left flex flex-col justify-between gap-4 hover:border-[color:var(--accent-soft-border)] transition-colors cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="sticker-tag-dark">
                <Users className="w-3.5 h-3.5" />
                Community
              </span>
              <h3 className="text-lg font-bold text-[color:var(--ink-strong)] pt-1">
                Student-shared materials
              </h3>
              <p className="text-xs text-ink-2 leading-relaxed">
                Upload your revision sheets, PDFs, or helpful links so other students can revise
                together for free.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent group-hover:underline">
              Browse &amp; upload notes
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('feedback')}
            className="sticker-card p-6 text-left flex flex-col justify-between gap-4 hover:border-[color:var(--accent-soft-border)] transition-colors cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="sticker-tag-light">
                <MessageSquareHeart className="w-3.5 h-3.5" />
                Feedback
              </span>
              <h3 className="text-lg font-bold text-[color:var(--ink-strong)] pt-1">
                Have any feedback?
              </h3>
              <p className="text-xs text-ink-2 leading-relaxed">
                Send a message straight to me about anything to improve, fix, update, or add next
                to OpenRevise.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent group-hover:underline">
              Send feedback
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </section>
      </div>

      {/* Manage Courses Modal (matching Image 1) */}
      {manageModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b221e]/35 backdrop-blur-[2px]"
          onClick={() => setManageModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Manage courses"
        >
          <div
            className="relative w-full max-w-[460px] max-h-[85vh] overflow-y-auto sticker-card p-6 sm:p-7 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setManageModalOpen(false)}
              aria-label="Close manage courses"
              className="absolute right-4 top-4 w-8 h-8 rounded-full border border-hairline bg-surface hover-bg-subtle flex items-center justify-center text-ink-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-2xl font-bold text-[color:var(--ink-strong)] pr-8">
              Manage courses
            </h2>

            {/* Your Courses */}
            <div className="relative pt-2.5">
              <span className="sticker-tag-dark absolute left-4 top-0 z-10">
                Your courses ({mySubjects.length})
              </span>
              <div className="sticker-card pt-4 overflow-hidden divide-y divide-[color:var(--border-hairline)]">
                {mySubjects.map((sub) => {
                  const isLast = mySubjects.length <= 1;
                  const subBoard = getSubjectBoard(sub.key);
                  return (
                    <div
                      key={sub.key}
                      className="flex items-center justify-between gap-2 px-4 py-3 hover-bg-subtle transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setManageModalOpen(false);
                          onOpenSubject(sub.key);
                        }}
                        className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <SubjectStickerBadge subjectKey={sub.key} size={32} />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-ink truncate">{sub.name}</p>
                          <p className="text-[11px] text-ink-muted tabular-nums">
                            {subBoard === 'EDX' ? 'Edexcel' : 'IGCSE · CIE'} ·{' '}
                            {getSubjectCode(sub.key, subBoard)}
                          </p>
                        </div>
                      </button>

                      <div className="inline-flex items-center bg-subtle border border-hairline rounded-md p-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSubjectBoard(sub.key, 'CAIE')}
                          aria-label={`Set ${sub.name} to CIE`}
                          className={`px-1.5 py-0.5 text-[10px] font-bold rounded cursor-pointer ${
                            subBoard === 'CAIE' ? 'btn-accent' : 'text-ink-2'
                          }`}
                        >
                          CIE
                        </button>
                        <button
                          type="button"
                          onClick={() => setSubjectBoard(sub.key, 'EDX')}
                          aria-label={`Set ${sub.name} to Edexcel`}
                          className={`px-1.5 py-0.5 text-[10px] font-bold rounded cursor-pointer ${
                            subBoard === 'EDX' ? 'btn-accent' : 'text-ink-2'
                          }`}
                        >
                          EDX
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={isLast}
                        onClick={() => toggleEnrolledSubject(sub.key)}
                        aria-label={`Remove ${sub.name}`}
                        className={`w-7 h-7 rounded-md flex items-center justify-center text-ink-2 hover-bg-hover shrink-0 ${
                          isLast ? 'opacity-35 cursor-not-allowed' : 'cursor-pointer'
                        }`}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {availableToAdd.length > 0 && (
              <>
                <div className="border-t-2 border-dashed border-hairline" />

                <div className="relative pt-2.5">
                  <span className="sticker-tag-dark absolute left-4 top-0 z-10">
                    Add something new
                  </span>
                  <div className="sticker-card pt-4 overflow-hidden divide-y divide-[color:var(--border-hairline)] max-h-[260px] overflow-y-auto">
                    {availableToAdd.map((sub) => {
                      const subBoard = getSubjectBoard(sub.key);
                      return (
                        <button
                          key={sub.key}
                          type="button"
                          onClick={() => toggleEnrolledSubject(sub.key)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover-bg-subtle transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <SubjectStickerBadge subjectKey={sub.key} size={32} />
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-ink truncate">
                                {sub.name}
                              </span>
                              <span className="block text-[11px] text-ink-muted tabular-nums">
                                {subBoard === 'EDX' ? 'Edexcel' : 'CIE'} ·{' '}
                                {getSubjectCode(sub.key, subBoard)}
                              </span>
                            </span>
                          </span>
                          <Plus className="w-4 h-4 text-[color:var(--ink-strong)] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setManageModalOpen(false);
                onNavigate('settings');
              }}
              className="w-full py-2.5 rounded-lg border border-hairline bg-subtle/60 hover-bg-subtle text-xs font-semibold text-ink-2 hover:text-ink cursor-pointer"
            >
              Open full Settings
            </button>
          </div>
        </div>
      )}

      {/* Your Streak Modal (matching Image 2) */}
      {streakModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b221e]/35 backdrop-blur-[2px]"
          onClick={() => setStreakModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Your streak"
        >
          <div
            className="relative w-full max-w-[460px] sticker-card p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setStreakModalOpen(false)}
              aria-label="Close streak details"
              className="absolute right-4 top-4 w-8 h-8 rounded-full border border-hairline bg-subtle/60 hover-bg-subtle flex items-center justify-center text-ink-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-3 pr-8">
              <Flame className="w-9 h-9 fill-amber-400 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-2xl font-bold text-[color:var(--ink-strong)] leading-tight">
                  Your streak
                </h2>
                <p className="text-xs font-bold text-orange-600 mt-1 tabular-nums">
                  Current streak: {profile.streak} {profile.streak === 1 ? 'day' : 'days'}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-subtle/35 p-4 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-2 tabular-nums">
                <span>{weekRangeLabel}</span>
                <span className="text-accent">{profile.points} pts total</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                {WEEK_DAYS.map((day, idx) => {
                  const isToday = idx === todayIdx;
                  return (
                    <span
                      key={`modal-${day}-${idx}`}
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${
                        isToday
                          ? 'border-2 border-orange-500 text-orange-600 bg-surface'
                          : 'bg-surface border border-hairline text-ink-muted'
                      }`}
                    >
                      {day}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-700/60 flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 fill-amber-400 text-orange-500" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[color:var(--ink-strong)]">
                    Practise every day
                  </p>
                  <p className="text-xs text-ink-2 mt-0.5">
                    Complete any quiz, flashcard review, or topic note each day to keep your streak going.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/60 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[color:var(--ink-strong)]">
                    Earn points on every activity
                  </p>
                  <p className="text-xs text-ink-2 mt-0.5">
                    Studying notes, mastering flashcards, and scoring well in quizzes adds XP to your profile.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#e6f4f0] dark:bg-emerald-950/60 border border-[#8ecfc2] dark:border-emerald-700/60 flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4 text-[#0e5a50] dark:text-emerald-400" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[color:var(--ink-strong)]">
                    Climb the leaderboard
                  </p>
                  <p className="text-xs text-ink-2 mt-0.5">
                    Sign in to save your streak and compete with other IGCSE students live.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
