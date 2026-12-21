import React, { useEffect, useMemo, useState } from 'react';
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
  NotebookPen,
  PanelLeftClose,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import { StudyProvider, useStudy } from './context/StudyContext';
import {
  computeLevelFromPoints,
  getSubjectForTopicId,
  getTopicsForSubject,
  SYLLABUS_UNITS,
} from './data/curriculum';
import { getSubjectCode, getSubjectMeta } from './data/subjectsCatalog';
import { OnboardingWizard } from './components/OnboardingWizard';
import { OpenReviseLogo } from './components/OpenReviseLogo';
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
    user,
    profile,
    activeBoard,
    activeSubject,
    enrolledSubjects,
    setActiveSubject,
    setEnrolledSubjects,
    signIn,
    signOut,
  } = useStudy();

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    SYLLABUS_UNITS[0].topics[0].id
  );
  const [quizLaunchMode, setQuizLaunchMode] = useState<QuizLaunchRequest>({
    mode: 'standard',
    nonce: 0,
  });

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  // Default closed so the landing hub mirrors the clean minimalist layout; user can slide open anytime
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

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
      if (tab === 'quizzes') {
        setQuizLaunchMode((prev) => ({ mode: 'standard', nonce: prev.nonce + 1 }));
      }
      setActiveTab(tab);
    }
  };

  const handleNavigate = (tab: WorkspaceTab) => {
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
      </div>

      {/* Footer Account Status */}
      <div className="pt-3 border-t border-hairline px-2 space-y-2">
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
          <button
            type="button"
            onClick={() => void signIn()}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg btn-accent text-xs font-bold cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            Sign In to Sync
          </button>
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
    <div className="min-h-screen workspace-canvas flex flex-col">
      {/* Top Header: Seamless emerald-teal hero bar on Overview, clean workspace bar inside study tabs */}
      <header
        className={`sticky top-0 z-30 transition-colors ${
          isOverview
            ? 'bg-[#0e5a50] border-b border-white/10 text-white'
            : 'border-b border-hairline bg-[color:var(--bg-canvas)]/95 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-6 ${
            isOverview ? 'max-w-[1360px]' : 'max-w-[1040px]'
          }`}
        >
          {/* Zone 1: Menu Drawer Toggle + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? 'Hide study menu' : 'Open study menu'}
              title={sidebarOpen ? 'Hide study menu' : 'Open study menu'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isOverview
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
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
              className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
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

          {/* Zone 2: Horizontal Primary Links on Overview (matching reference screenshot) */}
          {isOverview && (
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-[13px] font-semibold text-white/90"
            >
              {(
                [
                  { id: 'revision', label: 'Notes' },
                  { id: 'flashcards', label: 'Flashcards' },
                  { id: 'quizzes', label: 'Quizzes' },
                  { id: 'pastpapers', label: 'Past Papers' },
                  { id: 'community', label: 'Community' },
                  { id: 'leaderboard', label: 'Leaderboard' },
                  { id: 'feedback', label: 'Feedback' },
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
            </nav>
          )}

          {/* Zone 3: Auth & Primary Action / Workspace Controls */}
          {isOverview ? (
            <div className="flex items-center gap-3 shrink-0">
              {user ? (
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="hidden sm:inline-block text-[13px] font-semibold text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign out
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void signIn()}
                  className="hidden sm:inline-block text-[13px] font-semibold text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign in
                </button>
              )}

              <button
                type="button"
                onClick={() => handleNavigate('revision')}
                className="sticker-nav-btn px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {user ? 'Start revising' : 'Get started'}
              </button>
            </div>
          ) : null}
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
            className={`shrink-0 bg-surface overflow-hidden ${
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
                className="fixed inset-y-16 left-0 z-30 w-64 bg-surface border-r border-hairline shadow-xl overflow-hidden"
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
                  All subjects
                </button>
                {showSubjectSubnav && (
                  <span className="text-xs text-ink-muted tabular-nums">
                    · {subjectMeta.name} ({activeBoard === 'EDX' ? 'Edexcel' : 'Cambridge'}{' '}
                    {subjectCode})
                  </span>
                )}
              </div>

              {showSubjectSubnav && (
                <nav className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'revision', label: 'Revision Notes' },
                      { id: 'flashcards', label: 'Flashcards' },
                      { id: 'quizzes', label: 'Quizzes' },
                      { id: 'pastpapers', label: 'Past Papers' },
                      { id: 'mistakes', label: 'Mistakes' },
                      { id: 'assistant', label: 'AI Assistant' },
                    ] as Array<{ id: WorkspaceTab; label: string }>
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        activeTab === item.id
                          ? 'btn-accent'
                          : 'text-ink-2 hover:text-ink hover-bg-subtle'
                      }`}
                    >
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
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
}

function AppRoot() {
  const { onboardingComplete } = useStudy();
  return onboardingComplete ? <WorkspaceShell /> : <OnboardingWizard />;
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
