import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Layers,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  MessageSquareHeart,
  Moon,
  NotebookPen,
  PanelLeftClose,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import { StudyProvider, useStudy } from './context/StudyContext';
import {
  computeLevelFromPoints,
  getSubjectForTopicId,
  getTopicById,
  getTopicsForSubject,
  SYLLABUS_UNITS,
} from './data/curriculum';
import { getSubjectCode, getSubjectMeta } from './data/subjectsCatalog';
import { OnboardingWizard } from './components/OnboardingWizard';
import {
  dispatchDismissTour,
  OnboardingQuestsCard,
  OnboardingTour,
} from './components/OnboardingTour';
import { AuthModal } from './components/AuthModal';
import { OpenReviseLogo } from './components/OpenReviseLogo';
import {
  BooksSticker,
  FlaskSticker,
  LightbulbSticker,
  RocketSticker,
  StopwatchSticker,
} from './components/StudyDoodleStickers';
import { OverviewView } from './components/OverviewView';
import { RevisionView } from './components/RevisionView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizLaunchRequest, QuizzesView } from './components/QuizzesView';
import { DailyPracticeView } from './components/DailyPracticeView';
import { MistakeNotebookView } from './components/MistakeNotebookView';
import { PastPapersView } from './components/PastPapersView';
import { PlannerView } from './components/PlannerView';
import { WeaknessDetectorView } from './components/WeaknessDetectorView';
import { AiAssistantView } from './components/AiAssistantView';
import { SettingsView } from './components/SettingsView';
import { LeaderboardView } from './components/LeaderboardView';
import { CommunityResourcesView } from './components/CommunityResourcesView';
import { FeedbackView } from './components/FeedbackView';
import { AdminPanelView } from './components/AdminPanelView';
import { LegalPagesView } from './components/LegalPagesView';
import { SiteFooter } from './components/SiteFooter';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { FloatingTimerBulb, FocusTimerPopover } from './components/FocusTimerPopover';
import { NotificationBell } from './components/NotificationBell';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { updateDocumentSeo } from './lib/seo';
import { buildPath, parseRoute, type RouteState } from './lib/routes';
import type { SubjectKey, WorkspaceTab } from './types/study';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen workspace-canvas flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface border border-hairline rounded-xl p-6 space-y-3">
            <h1 className="text-lg font-bold text-ink">Something went wrong</h1>
            <p className="text-sm text-ink-2">{this.state.error.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg btn-accent text-sm font-medium cursor-pointer"
            >
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function WorkspaceShell() {
  const {
    authReady,
    user,
    isAdmin,
    profile,
    activeBoard,
    activeSubject,
    enrolledSubjects,
    setActiveSubject,
    setSubjectBoard,
    setEnrolledSubjects,
    openAuthModal,
    signOut,
    darkMode,
    toggleDarkMode,
  } = useStudy();

  // Deep-link routing: the initial tab/topic come from the URL so shared
  // links like /notes/edexcel-maths/hcf-lcm--m1_3 open the right page.
  const initialRouteRef = useRef<RouteState | null>(
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname, window.location.search)
      : null
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    initialRouteRef.current?.tab ?? 'overview'
  );
  const [showRevisionPicker, setShowRevisionPicker] = useState<boolean>(
    !(initialRouteRef.current?.tab === 'revision' && initialRouteRef.current?.subjectKey)
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialRouteRef.current?.topicId ?? SYLLABUS_UNITS[0].topics[0].id
  );
  // When applying a route from the URL (load / back button), the URL-sync
  // effect should replace rather than push a duplicate history entry.
  const applyingRouteRef = useRef<boolean>(true);
  const [quizLaunchMode, setQuizLaunchMode] = useState<QuizLaunchRequest>({
    mode: 'standard',
    nonce: 0,
  });

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  // Default closed so the landing hub mirrors the clean minimalist layout; user can slide open anytime
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dispatchDismissTour();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      if (!e.matches) setSidebarOpen(false);
    };
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const levelInfo = computeLevelFromPoints(profile.points);
  const subjectMeta = getSubjectMeta(activeSubject);
  const subjectCode = getSubjectCode(activeSubject, activeBoard);

  useEffect(() => {
    const topics = getTopicsForSubject(activeSubject);
    if (topics.length > 0 && !topics.some((t) => t.id === selectedTopicId)) {
      setSelectedTopicId(topics[0].id);
    }
  }, [activeSubject, selectedTopicId]);

  useEffect(() => {
    if (authReady && activeTab === 'admin' && !isAdmin) {
      setActiveTab('overview');
    }
  }, [authReady, activeTab, isAdmin]);

  const applyRoute = (route: RouteState) => {
    applyingRouteRef.current = true;
    if (route.subjectKey) {
      if (!enrolledSubjects.includes(route.subjectKey)) {
        setEnrolledSubjects([...enrolledSubjects, route.subjectKey]);
      }
      setActiveSubject(route.subjectKey);
    }
    if (route.board) setSubjectBoard(route.subjectKey ?? activeSubject, route.board);
    if (route.topicId && getTopicById(route.topicId)) {
      setSelectedTopicId(route.topicId);
    }
    if (route.tab === 'revision') {
      setShowRevisionPicker(!route.subjectKey);
    }
    setActiveTab(route.tab);
  };

  // Apply the URL we landed on (also rewrites legacy ?view= links to clean
  // paths via the sync effect below), then keep state in sync with
  // back/forward navigation.
  useEffect(() => {
    const route = initialRouteRef.current;
    if (route && (route.subjectKey || route.board || route.topicId)) {
      applyRoute(route);
    }
    const onPopState = () => {
      const next = parseRoute(window.location.pathname, window.location.search);
      if (next) applyRoute(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
    // Run once on mount; applyRoute reads current context values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reflect the current screen in the URL so every page is shareable and
  // indexable under its own clean path.
  useEffect(() => {
    const topic =
      activeTab === 'revision' && !showRevisionPicker
        ? getTopicById(selectedTopicId) ?? null
        : null;
    const path = buildPath({
      tab: activeTab,
      subjectKey: activeSubject,
      board: activeBoard,
      topic,
    });
    if (window.location.pathname !== path) {
      if (applyingRouteRef.current) {
        window.history.replaceState(null, '', path);
      } else {
        window.history.pushState(null, '', path);
      }
    }
    applyingRouteRef.current = false;
  }, [activeTab, activeSubject, activeBoard, selectedTopicId, showRevisionPicker]);

  useEffect(() => {
    updateDocumentSeo({
      tab: activeTab,
      subjectKey: activeSubject,
      board: activeBoard,
      topic:
        activeTab === 'revision' && !showRevisionPicker
          ? getTopicById(selectedTopicId) ?? null
          : null,
    });
  }, [activeTab, activeSubject, activeBoard, selectedTopicId, showRevisionPicker]);

  const handleSelectTopic = (topicId: string, tab?: WorkspaceTab) => {
    const topicSubject = getSubjectForTopicId(topicId);
    if (topicSubject !== activeSubject) {
      if (!enrolledSubjects.includes(topicSubject)) {
        setEnrolledSubjects([...enrolledSubjects, topicSubject]);
      }
      setActiveSubject(topicSubject);
    }
    setSelectedTopicId(topicId);
    if (tab) {
      if (tab === 'revision') {
        setShowRevisionPicker(false);
      }
      if (tab === 'quizzes') {
        setQuizLaunchMode((prev) => ({ mode: 'standard', nonce: prev.nonce + 1 }));
      }
      setActiveTab(tab);
    }
  };

  const handleNavigate = (tab: WorkspaceTab) => {
    if (tab === 'revision') {
      setShowRevisionPicker(true);
    }
    if (tab === 'quizzes') {
      setQuizLaunchMode((prev) => ({ mode: 'standard', nonce: prev.nonce + 1 }));
    }
    setActiveTab(tab);
    if (!isDesktop) {
      setSidebarOpen(false);
    }
  };

  const handleOpenSubject = (key: SubjectKey) => {
    if (!enrolledSubjects.includes(key)) {
      setEnrolledSubjects([...enrolledSubjects, key]);
    }
    setActiveSubject(key);
    const first = getTopicsForSubject(key)[0];
    if (first) setSelectedTopicId(first.id);
    setShowRevisionPicker(false);
    setActiveTab('revision');
  };

  const handleLaunchMixedPractice = (scope: SubjectKey | 'all') => {
    if (scope !== 'all') {
      if (!enrolledSubjects.includes(scope)) {
        setEnrolledSubjects([...enrolledSubjects, scope]);
      }
      setActiveSubject(scope);
      const first = getTopicsForSubject(scope)[0];
      if (first) setSelectedTopicId(first.id);
    }
    setQuizLaunchMode((prev) => ({
      mode: 'mixed',
      scope,
      nonce: prev.nonce + 1,
    }));
    setActiveTab('quizzes');
  };

  const handleLaunchMockExam = () => {
    setQuizLaunchMode((prev) => ({ mode: 'mock', nonce: prev.nonce + 1 }));
    setActiveTab('quizzes');
    if (!isDesktop) {
      setSidebarOpen(false);
    }
  };

  const isMockActive = activeTab === 'quizzes' && quizLaunchMode.mode === 'mock';
  const isExamQuestionsActive = activeTab === 'quizzes' && quizLaunchMode.mode !== 'mock';

  const navItemClass = (active: boolean) =>
    `w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[13px] font-medium transition-colors cursor-pointer ${
      active
        ? 'bg-accent-soft border border-[color:var(--accent-soft-border)] text-ink font-semibold'
        : 'text-ink-2 hover-bg-subtle hover:text-ink border border-transparent'
    }`;

  const sidebarContent = (
    <div className="w-64 h-full flex flex-col justify-between px-3 py-3 gap-4 overflow-y-auto">
      <div className="space-y-4">
        <button
          type="button"
          onClick={toggleSidebar}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-ink-2 hover:text-ink hover-bg-subtle transition-colors cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4 shrink-0 text-ink-muted" />
          <span>Hide menu</span>
        </button>

        {/* Onboarding Quests Checklist Card */}
        <OnboardingQuestsCard activeTab={activeTab} onNavigate={handleNavigate} />

        {/* Workspace Home */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-ink-muted">Workspace</p>
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className={navItemClass(activeTab === 'overview')}
          >
            <LayoutGrid className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Home</span>
          </button>
        </div>

        {/* Revision Section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-ink-muted">Revision</p>
          <button
            type="button"
            onClick={() => handleNavigate('revision')}
            className={navItemClass(activeTab === 'revision')}
          >
            <BookOpen className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Revision Notes</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('flashcards')}
            className={navItemClass(activeTab === 'flashcards')}
          >
            <Layers className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Flashcards</span>
          </button>
        </div>

        {/* Exam Practice Section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-ink-muted">Exam Practice</p>
          <button
            type="button"
            onClick={() => handleNavigate('quizzes')}
            className={navItemClass(isExamQuestionsActive)}
          >
            <FileText className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Quizzes</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('daily')}
            className={navItemClass(activeTab === 'daily')}
          >
            <Target className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Daily 5 Challenge</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('pastpapers')}
            className={navItemClass(activeTab === 'pastpapers')}
          >
            <FileSpreadsheet className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Past Papers</span>
          </button>
          <button
            type="button"
            onClick={handleLaunchMockExam}
            className={navItemClass(isMockActive)}
          >
            <ClipboardCheck className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Timed Mock Exams</span>
          </button>
        </div>

        {/* Study Tools Section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-ink-muted">Study Tools</p>
          <button
            type="button"
            onClick={() => handleNavigate('assistant')}
            className={navItemClass(activeTab === 'assistant')}
          >
            <Sparkles className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">AI Assistant</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('planner')}
            className={navItemClass(activeTab === 'planner')}
          >
            <CalendarDays className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Study Planner</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('mistakes')}
            className={navItemClass(activeTab === 'mistakes')}
          >
            <NotebookPen className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Mistake Notebook</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('weaknesses')}
            className={navItemClass(activeTab === 'weaknesses')}
          >
            <TrendingUp className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Weakness Detector</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('leaderboard')}
            className={navItemClass(activeTab === 'leaderboard')}
          >
            <Trophy className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Leaderboard</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('settings')}
            className={navItemClass(activeTab === 'settings')}
          >
            <Settings className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Settings &amp; Subjects</span>
          </button>
        </div>

        {/* Community Section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-ink-muted">Community</p>
          <button
            type="button"
            onClick={() => handleNavigate('community')}
            className={navItemClass(activeTab === 'community')}
          >
            <Users className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Community Materials</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate('feedback')}
            className={navItemClass(activeTab === 'feedback')}
          >
            <MessageSquareHeart className="w-4 h-4 shrink-0 text-ink-muted" />
            <span className="truncate">Feedback</span>
          </button>
        </div>

        {/* Owner Controls (verified owner only) */}
        {isAdmin && (
          <div className="space-y-1">
            <p className="px-3 text-[11px] font-semibold text-ink-muted">Owner Controls</p>
            <button
              type="button"
              onClick={() => handleNavigate('admin')}
              className={navItemClass(activeTab === 'admin')}
            >
              <ShieldCheck className="w-4 h-4 shrink-0 text-accent" />
              <span className="truncate">Admin Panel</span>
            </button>
          </div>
        )}
      </div>

      {/* Footer Account Status */}
      <div className="pt-3 border-t border-hairline px-2 space-y-2">
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-full inline-flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-hairline bg-subtle/60 hover-bg-subtle text-xs font-semibold text-ink cursor-pointer transition-colors"
        >
          <span className="inline-flex items-center gap-1.5">
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-accent" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-accent" />
            )}
            {darkMode ? 'Light mode' : 'Dark mode'}
          </span>
          <span className="text-[10px] font-mono text-ink-muted uppercase">
            {darkMode ? 'ON' : 'OFF'}
          </span>
        </button>
        <div className="text-[11px] text-ink-muted space-y-0.5">
          <p className="font-semibold text-ink truncate">{profile.displayName}</p>
          <p className="tabular-nums truncate">
            {profile.points} pts · Level {levelInfo.level}
          </p>
        </div>
        {user ? (
          <button
            type="button"
            onClick={() => void signOut()}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        ) : (
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg btn-accent text-xs font-bold cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="w-full inline-flex items-center justify-center px-3 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
            >
              Create Account
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const showSubjectSubnav =
    activeTab === 'revision' ||
    activeTab === 'flashcards' ||
    activeTab === 'quizzes' ||
    activeTab === 'pastpapers' ||
    activeTab === 'mistakes' ||
    activeTab === 'assistant';

  const isOverview = activeTab === 'overview';

  return (
    <div className="min-h-screen workspace-canvas flex flex-col overflow-x-clip">
      {/* Top Header: Seamless emerald-teal hero bar on Overview, clean workspace bar inside study tabs */}
      <header
        className={`sticky top-0 z-30 w-full transition-colors ${
          isOverview
            ? 'or-glass-hero-nav border-b border-white/15 text-white'
            : 'or-glass-nav border-b border-hairline'
        }`}
      >
        <div
          className={`mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-4 ${
            isOverview ? 'max-w-[1440px]' : 'max-w-[1040px]'
          }`}
        >
          {/* Zone 1: Menu Drawer Toggle + Brand Wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              data-tour="menu-toggle"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? 'Hide study menu' : 'Open study menu'}
              title={sidebarOpen ? 'Hide study menu' : 'Open study menu'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isOverview
                  ? 'border-white/25 text-white or-hero-icon-btn'
                  : 'border-hairline bg-surface text-ink-2 hover:text-ink hover-bg-subtle'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>

            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('overview');
              }}
              className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <OpenReviseLogo size={30} />
              <span
                className={`font-display text-lg font-extrabold tracking-tight ${
                  isOverview ? 'text-white' : 'text-ink'
                }`}
              >
                OpenRevise
              </span>
            </a>
          </div>

          {/* Zone 2: Horizontal Primary Links on Overview */}
          {isOverview && (
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex flex-1 items-center justify-center gap-5 2xl:gap-7 text-[13px] font-semibold text-white/90 min-w-0 px-2"
            >
              {(
                [
                  { id: 'revision', label: 'Notes' },
                  { id: 'pastpapers', label: 'Past Papers' },
                  { id: 'quizzes', label: 'Quizzes' },
                  { id: 'feedback', label: 'Feedback' },
                  { id: 'community', label: 'Community' },
                ] as Array<{ id: WorkspaceTab; label: string }>
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => handleNavigate('admin')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-xs font-bold"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin
                </button>
              )}
            </nav>
          )}

          {/* Zone 3: Global Utilities, Auth & Primary Action */}
          {isOverview ? (
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                data-tour="search-btn"
                onClick={() => {
                  dispatchDismissTour();
                  setSearchOpen(true);
                }}
                aria-label="Quick search (Ctrl+K)"
                title="Quick search (Ctrl+K)"
                className="p-2 rounded-lg border border-white/25 text-white or-hero-icon-btn cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
              </button>

              <div data-tour="timer-btn" className="shrink-0">
                <FocusTimerPopover darkHeader />
              </div>
              <NotificationBell darkHeader onNavigate={handleNavigate} />

              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-lg border border-white/25 text-white or-hero-icon-btn cursor-pointer"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              <div className="hidden min-[1440px]:block">
                <PWAInstallButton variant="header-dark" />
              </div>

              {user ? (
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="hidden sm:inline-block text-[13px] font-semibold text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-1"
                >
                  Sign out
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signin')}
                    className="hidden sm:inline-block text-[13px] font-semibold text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-1"
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signup')}
                    className="hidden md:inline-block text-[13px] font-semibold text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Create account
                  </button>
                </>
              )}

              <button
                type="button"
                data-tour="primary-cta"
                onClick={() => handleNavigate('revision')}
                className="sticker-nav-btn px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {user ? 'Start revising' : 'Get started'}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                data-tour="search-btn"
                onClick={() => {
                  dispatchDismissTour();
                  setSearchOpen(true);
                }}
                aria-label="Quick search (Ctrl+K)"
                title="Quick search (Ctrl+K)"
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-ink-2 hover:text-ink text-xs font-semibold cursor-pointer transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Search</span>
                <span className="hidden md:inline font-mono text-[10px] text-ink-muted px-1 py-0.5 rounded bg-subtle border border-hairline">
                  Ctrl+K
                </span>
              </button>
              <div data-tour="timer-btn" className="shrink-0">
                <FocusTimerPopover />
              </div>
              <NotificationBell onNavigate={handleNavigate} />
              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-ink-2 hover:text-ink cursor-pointer transition-colors"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <div className="hidden sm:block">
                <PWAInstallButton variant="header" />
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Desktop Smooth Collapsible Sidebar */}
        {isDesktop && (
          <motion.aside
            initial={false}
            animate={{
              width: sidebarOpen ? 256 : 0,
              opacity: sidebarOpen ? 1 : 0,
            }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={!sidebarOpen}
            className={`shrink-0 or-glass-sidebar overflow-hidden ${
              sidebarOpen ? 'border-r border-hairline' : 'border-r-0 pointer-events-none'
            }`}
          >
            <motion.div
              initial={false}
              animate={{ x: sidebarOpen ? 0 : -20 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-64 h-[calc(100vh-4rem)] sticky top-16"
            >
              {sidebarContent}
            </motion.div>
          </motion.aside>
        )}

        {/* Mobile / Tablet Slide-Over Sidebar */}
        <AnimatePresence>
          {!isDesktop && sidebarOpen && (
            <>
              <motion.div
                key="sidebar-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-x-0 top-16 bottom-0 z-20 bg-black/45 backdrop-blur-[1px]"
              />
              <motion.aside
                key="sidebar-drawer"
                initial={{ x: -264, opacity: 0.9 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -264, opacity: 0.9 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-y-16 left-0 z-30 w-64 or-glass-sidebar border-r border-hairline shadow-xl overflow-hidden"
              >
                {sidebarContent}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Viewport: Full-bleed on Overview hero, centered padded column elsewhere */}
        <main
          className={
            isOverview
              ? 'flex-1 min-w-0 w-full'
              : 'flex-1 min-w-0 px-4 md:px-6 py-6 md:py-8 max-w-[1040px] mx-auto w-full space-y-6 pb-20'
          }
        >
          {activeTab !== 'overview' && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleNavigate('overview')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2 hover:text-ink transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {activeTab === 'revision' && showRevisionPicker ? 'Home' : 'All subjects'}
                </button>
                {showSubjectSubnav && !(activeTab === 'revision' && showRevisionPicker) && (
                  <span className="text-xs text-ink-muted tabular-nums">
                    · {subjectMeta.name} ({activeBoard === 'EDX' ? 'Edexcel' : 'Cambridge'}{' '}
                    {subjectCode})
                  </span>
                )}
              </div>

              {showSubjectSubnav && !(activeTab === 'revision' && showRevisionPicker) && (
                <nav className="flex flex-wrap items-center gap-1 p-1 rounded-xl or-glass-pill">
                  {(
                    [
                      { id: 'revision', label: 'Revision Notes', sticker: <BooksSticker className="w-4 h-4 shrink-0" /> },
                      { id: 'flashcards', label: 'Flashcards', sticker: <LightbulbSticker className="w-4 h-4 shrink-0" /> },
                      { id: 'quizzes', label: 'Quizzes', sticker: <RocketSticker className="w-4 h-4 shrink-0" /> },
                      { id: 'pastpapers', label: 'Past Papers', sticker: <StopwatchSticker className="w-4 h-4 shrink-0" /> },
                      { id: 'mistakes', label: 'Mistakes', sticker: null },
                      { id: 'assistant', label: 'AI Assistant', sticker: <FlaskSticker className="w-4 h-4 shrink-0" /> },
                    ] as Array<{ id: WorkspaceTab; label: string; sticker: React.ReactNode }>
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        activeTab === item.id
                          ? 'btn-accent'
                          : 'text-ink-2 hover:text-ink hover-bg-subtle'
                      }`}
                    >
                      {item.sticker}
                      {item.label}
                    </button>
                  ))}
                </nav>
              )}
            </div>
          )}

          {activeTab === 'overview' && (
            <OverviewView
              onSelectTopic={handleSelectTopic}
              onNavigate={handleNavigate}
              onLaunchMixedPractice={handleLaunchMixedPractice}
              onOpenSubject={handleOpenSubject}
            />
          )}
          {activeTab === 'revision' && (
            <RevisionView
              selectedTopicId={selectedTopicId}
              onSelectTopic={handleSelectTopic}
              onLaunchMixedPractice={handleLaunchMixedPractice}
              showPicker={showRevisionPicker}
              onPickSubject={handleOpenSubject}
              onShowPicker={() => setShowRevisionPicker(true)}
            />
          )}
          {activeTab === 'flashcards' && (
            <FlashcardsView
              selectedTopicId={selectedTopicId}
              onSelectTopic={(id) => handleSelectTopic(id)}
            />
          )}
          {activeTab === 'quizzes' && (
            <QuizzesView
              selectedTopicId={selectedTopicId}
              onSelectTopic={(id) => handleSelectTopic(id)}
              quizLaunchMode={quizLaunchMode}
            />
          )}
          {activeTab === 'daily' && <DailyPracticeView />}
          {activeTab === 'planner' && <PlannerView />}
          {activeTab === 'weaknesses' && (
            <WeaknessDetectorView
              onSelectTopic={handleSelectTopic}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'assistant' && <AiAssistantView />}
          {activeTab === 'mistakes' && (
            <MistakeNotebookView onSelectTopic={handleSelectTopic} />
          )}
          {activeTab === 'pastpapers' && <PastPapersView />}
          {activeTab === 'leaderboard' && <LeaderboardView />}
          {activeTab === 'community' && <CommunityResourcesView />}
          {activeTab === 'feedback' && <FeedbackView />}
          {activeTab === 'admin' && isAdmin && <AdminPanelView />}
          {activeTab === 'settings' && <SettingsView />}
          {(activeTab === 'about' || activeTab === 'privacy' || activeTab === 'terms') && (
            <LegalPagesView page={activeTab} onNavigate={handleNavigate} />
          )}
        </main>
      </div>

      <SiteFooter onNavigate={handleNavigate} />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectTopic={handleSelectTopic}
        onOpenSubject={handleOpenSubject}
      />

      <FloatingTimerBulb />

      <OnboardingTour
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onNavigateOverview={() => setActiveTab('overview')}
      />

      <OfflineIndicator />
    </div>
  );
}

function AppRoot() {
  const { onboardingComplete } = useStudy();
  return (
    <>
      {onboardingComplete ? <WorkspaceShell /> : <OnboardingWizard />}
      <AuthModal />
    </>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <StudyProvider>
        <AppRoot />
      </StudyProvider>
    </AppErrorBoundary>
  );
}
