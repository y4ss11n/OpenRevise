import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  auth,
  deleteAllUserDataAndAccount,
  deletePaperAttemptRemote,
  deletePlannerExamRemote,
  deletePlannerTaskRemote,
  fetchFlashcardReviews,
  fetchLeaderboard,
  fetchPaperAttempts,
  fetchPlannerExams,
  fetchPlannerTasks,
  fetchUserMistakes,
  fetchUserPreferences,
  fetchUserTopicProgress,
  formatAuthError,
  loadOrCreateUserProfile,
  saveFlashcardReview,
  saveMistakeRecord,
  savePaperAttempt,
  savePlannerExam,
  savePlannerTask,
  saveTopicProgress,
  saveUserPreferences,
  sendPasswordReset,
  sendVerificationEmailToCurrentUser,
  signInWithEmailPassword,
  signInWithGoogle,
  signOutUser,
  signUpWithEmailPassword,
  syncUserProfileAndLeaderboard,
} from '../lib/firebase';
import { addDailyXp, readDailyActivity, readDailyGoalXp } from '../lib/dailyGoal';
import { scheduleFlashcardReview } from '../lib/spacedRepetition';
import { ALL_TOPICS, getTodayDateString, getTopicById } from '../data/curriculum';
import type {
  BackgroundPattern,
  ExamBoard,
  ExamCode,
  FlashcardRating,
  FlashcardReviewState,
  GradeLevel,
  LeaderboardRow,
  MistakeRecord,
  PaperAttemptRecord,
  PlannerExam,
  PlannerTask,
  QuizQuestion,
  StudentProfile,
  SubjectKey,
  ThemePreset,
  TopicProgressRecord,
} from '../types/study';

const LOCAL_STORAGE_KEY = 'openrevise_study_state_v2';
const LEGACY_STORAGE_KEY = 'igcse_studyhub_state_v2';
const BOARD_PREF_KEY = 'openrevise_board_v1';
const SUBJECT_PREF_KEY = 'openrevise_subject_v1';
const ENROLLED_PREF_KEY = 'openrevise_enrolled_v1';
const ONBOARDING_PREF_KEY = 'openrevise_onboarding_v1';
const GRADE_PREF_KEY = 'openrevise_grade_v1';
const PLANNER_TASKS_KEY = 'openrevise_planner_tasks_v1';
const PLANNER_EXAMS_KEY = 'openrevise_planner_exams_v1';
const SUBJECT_BOARDS_KEY = 'openrevise_subject_boards_v1';
const BG_PREF_KEY = 'openrevise_bg_v1';
const FC_REVIEWS_KEY = 'openrevise_fc_reviews_v1';
const PAPER_ATTEMPTS_KEY = 'openrevise_paper_attempts_v1';
const DARK_MODE_KEY = 'openrevise_dark_mode_v1';

const VALID_SUBJECTS: SubjectKey[] = [
  'maths',
  'add_maths',
  'english',
  'esl',
  'literature',
  'biology',
  'chemistry',
  'physics',
  'combined_science',
  'cs',
  'ict',
  'business',
  'economics',
  'accounting',
  'geography',
  'history',
  'global_perspectives',
  'environmental_mgmt',
  'french',
  'spanish',
];

const DEFAULT_ENROLLED_SUBJECTS: SubjectKey[] = ['maths', 'english', 'business'];
const VALID_BGS: BackgroundPattern[] = ['dots', 'grid', 'aura', 'clean'];

export function getDefaultBoardForSubject(subject: SubjectKey): ExamBoard {
  return subject === 'maths' ? 'EDX' : 'CAIE';
}

export function formatYearGradeLabel(level: GradeLevel, compact = false): string {
  const grade = Number(level) - 1;
  return compact ? `Yr ${level} / Gr ${grade}` : `Year ${level} / Grade ${grade}`;
}

export function buildDefaultSubjectBoards(): Record<SubjectKey, ExamBoard> {
  const map = {} as Record<SubjectKey, ExamBoard>;
  for (const key of VALID_SUBJECTS) {
    map[key] = getDefaultBoardForSubject(key);
  }
  return map;
}

interface LocalStudyState {
  profile: StudentProfile;
  topicProgress: Record<string, TopicProgressRecord>;
  mistakes: MistakeRecord[];
  masteredCardIds: Record<string, boolean>;
}

const DEFAULT_LOCAL_STATE: LocalStudyState = {
  profile: {
    uid: 'guest',
    displayName: 'Guest Student',
    targetExam: 'CAIE',
    points: 0,
    streak: 0,
    lastPracticeDate: '',
    topicsMastered: 0,
    quizzesCompleted: 0,
  },
  topicProgress: {},
  mistakes: [],
  masteredCardIds: {},
};

function readLocalState(): LocalStudyState {
  try {
    const raw =
      localStorage.getItem(LOCAL_STORAGE_KEY) ||
      localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return DEFAULT_LOCAL_STATE;
    const parsed = JSON.parse(raw) as Partial<LocalStudyState>;
    return {
      profile: { ...DEFAULT_LOCAL_STATE.profile, ...(parsed.profile || {}) },
      topicProgress: parsed.topicProgress || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      masteredCardIds: parsed.masteredCardIds || {},
    };
  } catch {
    return DEFAULT_LOCAL_STATE;
  }
}

function readBoardPref(): ExamBoard {
  try {
    const val = localStorage.getItem(BOARD_PREF_KEY);
    return val === 'EDX' ? 'EDX' : 'CAIE';
  } catch {
    return 'CAIE';
  }
}

function readEnrolledSubjectsPref(): SubjectKey[] {
  try {
    const raw = localStorage.getItem(ENROLLED_PREF_KEY);
    if (!raw) return DEFAULT_ENROLLED_SUBJECTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_ENROLLED_SUBJECTS;
    const filtered = parsed.filter((item): item is SubjectKey =>
      VALID_SUBJECTS.includes(item as SubjectKey)
    );
    return filtered.length > 0 ? Array.from(new Set(filtered)) : DEFAULT_ENROLLED_SUBJECTS;
  } catch {
    return DEFAULT_ENROLLED_SUBJECTS;
  }
}

function readOnboardingPref(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_PREF_KEY) === 'true';
  } catch {
    return false;
  }
}

function readGradePref(): GradeLevel {
  try {
    const val = localStorage.getItem(GRADE_PREF_KEY);
    return val === '9' || val === '10' || val === '11' ? val : '10';
  } catch {
    return '10';
  }
}

function readPlannerTasks(): PlannerTask[] {
  try {
    const raw = localStorage.getItem(PLANNER_TASKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readPlannerExams(): PlannerExam[] {
  try {
    const raw = localStorage.getItem(PLANNER_EXAMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSubjectPref(enrolled: SubjectKey[]): SubjectKey {
  try {
    const val = localStorage.getItem(SUBJECT_PREF_KEY) as SubjectKey;
    if (VALID_SUBJECTS.includes(val) && enrolled.includes(val)) return val;
    return enrolled[0] ?? 'business';
  } catch {
    return enrolled[0] ?? 'business';
  }
}

function readSubjectBoardsPref(): Record<SubjectKey, ExamBoard> {
  const defaults = buildDefaultSubjectBoards();
  try {
    const raw = localStorage.getItem(SUBJECT_BOARDS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return defaults;
    for (const key of VALID_SUBJECTS) {
      const val = parsed[key];
      if (val === 'CAIE' || val === 'EDX') {
        defaults[key] = val;
      }
    }
    return defaults;
  } catch {
    return defaults;
  }
}

function readBgPref(): BackgroundPattern {
  try {
    const val = localStorage.getItem(BG_PREF_KEY) as BackgroundPattern;
    return VALID_BGS.includes(val) ? val : 'clean';
  } catch {
    return 'clean';
  }
}

function readDarkModePref(): boolean {
  try {
    return localStorage.getItem(DARK_MODE_KEY) === 'true';
  } catch {
    return false;
  }
}

function readFlashcardReviewsLocal(): Record<string, FlashcardReviewState> {
  try {
    const raw = localStorage.getItem(FC_REVIEWS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, FlashcardReviewState>) : {};
  } catch {
    return {};
  }
}

function readPaperAttemptsLocal(): Record<string, PaperAttemptRecord> {
  try {
    const raw = localStorage.getItem(PAPER_ATTEMPTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, PaperAttemptRecord>) : {};
  } catch {
    return {};
  }
}

interface OnboardingPayload {
  displayName: string;
  board: ExamBoard;
  gradeLevel: GradeLevel;
  subjects: SubjectKey[];
  subjectBoards?: Partial<Record<SubjectKey, ExamBoard>>;
}

export interface FlashcardGradeResult {
  known: boolean;
  rating: FlashcardRating;
  intervalDays: number;
  dueDate: string;
  pointsEarned: number;
  wasAlreadyMastered: boolean;
  masteredCount: number;
  totalCount: number;
}

interface StudyContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  cloudSynced: boolean;
  profile: StudentProfile;
  activeBoard: ExamBoard;
  subjectBoards: Record<SubjectKey, ExamBoard>;
  getSubjectBoard: (subject: SubjectKey) => ExamBoard;
  setSubjectBoard: (subject: SubjectKey, board: ExamBoard) => void;
  setAllSubjectBoards: (nextBoards: Record<SubjectKey, ExamBoard>) => void;
  activeSubject: SubjectKey;
  enrolledSubjects: SubjectKey[];
  gradeLevel: GradeLevel;
  onboardingComplete: boolean;
  plannerTasks: PlannerTask[];
  plannerExams: PlannerExam[];
  themePreset: ThemePreset;
  bgPattern: BackgroundPattern;
  darkMode: boolean;
  setDarkMode: (next: boolean) => void;
  toggleDarkMode: () => void;
  topicProgress: Record<string, TopicProgressRecord>;
  mistakes: MistakeRecord[];
  masteredCardIds: Record<string, boolean>;
  flashcardReviews: Record<string, FlashcardReviewState>;
  paperAttempts: Record<string, PaperAttemptRecord>;
  leaderboard: LeaderboardRow[];
  leaderboardLoading: boolean;
  leaderboardError: string | null;
  authError: string | null;
  setActiveBoard: (board: ExamBoard) => void;
  setActiveSubject: (subject: SubjectKey) => void;
  setEnrolledSubjects: (subjects: SubjectKey[]) => void;
  toggleEnrolledSubject: (subject: SubjectKey) => void;
  setGradeLevel: (grade: GradeLevel) => void;
  completeOnboarding: (payload: OnboardingPayload) => Promise<void>;
  reopenOnboarding: () => void;
  addPlannerTask: (task: Omit<PlannerTask, 'id' | 'createdAtMs' | 'completed'>) => void;
  togglePlannerTask: (taskId: string) => void;
  deletePlannerTask: (taskId: string) => void;
  addPlannerExam: (exam: Omit<PlannerExam, 'id'>) => void;
  deletePlannerExam: (examId: string) => void;
  setBgPattern: (bg: BackgroundPattern) => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  authModalOpen: boolean;
  authModalMode: 'signin' | 'signup';
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  signInWithEmail: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  signUpWithEmail: (
    email: string,
    password: string,
    displayName?: string
  ) => Promise<{ ok: boolean; needsVerification?: boolean; error?: string }>;
  resendVerificationEmail: () => Promise<{ ok: boolean; error?: string }>;
  refreshAuthUser: () => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; error?: string }>;
  refreshLeaderboard: () => Promise<void>;
  syncNow: () => Promise<void>;
  setTargetExam: (exam: ExamCode) => Promise<void>;
  updateDisplayName: (name: string) => Promise<void>;
  toggleTopicStudied: (topicId: string) => Promise<void>;
  markFlashcardKnown: (
    topicId: string,
    cardId: string,
    known: boolean
  ) => Promise<FlashcardGradeResult | null>;
  reviewFlashcard: (
    topicId: string,
    cardId: string,
    rating: FlashcardRating
  ) => Promise<FlashcardGradeResult | null>;
  savePaperAttemptEntry: (
    attempt: Omit<PaperAttemptRecord, 'userId'>
  ) => Promise<void>;
  deletePaperAttemptEntry: (attemptId: string) => Promise<void>;
  recordQuizResult: (
    topicId: string | 'daily',
    scorePercent: number,
    correctCount: number,
    missedQuestions: Array<{ question: QuizQuestion; selectedText: string }>
  ) => Promise<number>;
  resolveMistake: (mistakeId: string) => Promise<void>;
  exportUserData: () => string;
  deleteAccountAndData: () => Promise<{
    ok: boolean;
    requiresRecentLogin?: boolean;
    error?: string;
  }>;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);
  const [localState, setLocalState] = useState<LocalStudyState>(() => readLocalState());
  const [activeBoard, setActiveBoardState] = useState<ExamBoard>(() => readBoardPref());
  const [subjectBoards, setSubjectBoardsState] = useState<Record<SubjectKey, ExamBoard>>(() =>
    readSubjectBoardsPref()
  );
  const [enrolledSubjects, setEnrolledSubjectsState] = useState<SubjectKey[]>(() =>
    readEnrolledSubjectsPref()
  );
  const [activeSubject, setActiveSubjectState] = useState<SubjectKey>(() =>
    readSubjectPref(readEnrolledSubjectsPref())
  );
  const [gradeLevel, setGradeLevelState] = useState<GradeLevel>(() => readGradePref());
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(() =>
    readOnboardingPref()
  );
  const [plannerTasks, setPlannerTasks] = useState<PlannerTask[]>(() => readPlannerTasks());
  const [plannerExams, setPlannerExams] = useState<PlannerExam[]>(() => readPlannerExams());
  const [flashcardReviews, setFlashcardReviews] = useState<Record<string, FlashcardReviewState>>(
    () => readFlashcardReviewsLocal()
  );
  const [paperAttempts, setPaperAttempts] = useState<Record<string, PaperAttemptRecord>>(() =>
    readPaperAttemptsLocal()
  );
  const themePreset: ThemePreset = 'sage';
  const [bgPattern, setBgPatternState] = useState<BackgroundPattern>(() => readBgPref());
  const [darkMode, setDarkModeState] = useState<boolean>(() => readDarkModePref());
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const localStateRef = useRef<LocalStudyState>(localState);
  const plannerTasksRef = useRef<PlannerTask[]>(plannerTasks);
  const plannerExamsRef = useRef<PlannerExam[]>(plannerExams);
  const flashcardReviewsRef = useRef<Record<string, FlashcardReviewState>>(flashcardReviews);
  const paperAttemptsRef = useRef<Record<string, PaperAttemptRecord>>(paperAttempts);
  const prefsHydratedRef = useRef(false);
  const lastPrefsSignatureRef = useRef<string>('');
  const lastSyncedUidRef = useRef<string | null>(null);
  const prefsSnapshotRef = useRef({
    gradeLevel,
    bgPattern,
    activeSubject,
    enrolledSubjects,
    subjectBoards,
    onboardingComplete,
  });

  const commitLocalState = useCallback(
    (updater: (prev: LocalStudyState) => LocalStudyState): LocalStudyState => {
      const next = updater(localStateRef.current);
      localStateRef.current = next;
      setLocalState(next);
      return next;
    },
    []
  );

  useEffect(() => {
    localStateRef.current = localState;
  }, [localState]);

  useEffect(() => {
    plannerTasksRef.current = plannerTasks;
  }, [plannerTasks]);

  useEffect(() => {
    plannerExamsRef.current = plannerExams;
  }, [plannerExams]);

  useEffect(() => {
    flashcardReviewsRef.current = flashcardReviews;
  }, [flashcardReviews]);

  useEffect(() => {
    paperAttemptsRef.current = paperAttempts;
  }, [paperAttempts]);

  useEffect(() => {
    prefsSnapshotRef.current = {
      gradeLevel,
      bgPattern,
      activeSubject,
      enrolledSubjects,
      subjectBoards,
      onboardingComplete,
    };
  }, [gradeLevel, bgPattern, activeSubject, enrolledSubjects, subjectBoards, onboardingComplete]);

  useEffect(() => {
    document.documentElement.dataset.theme = 'sage';
    document.documentElement.dataset.bg = bgPattern;
    document.documentElement.classList.toggle('dark', darkMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', darkMode ? '#060908' : '#0e5a50');
    }
  }, [bgPattern, darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localState));
    } catch {
      // ignore storage quota
    }
  }, [localState]);

  useEffect(() => {
    try {
      localStorage.setItem(PLANNER_TASKS_KEY, JSON.stringify(plannerTasks));
    } catch {
      // ignore storage quota
    }
  }, [plannerTasks]);

  useEffect(() => {
    try {
      localStorage.setItem(PLANNER_EXAMS_KEY, JSON.stringify(plannerExams));
    } catch {
      // ignore storage quota
    }
  }, [plannerExams]);

  useEffect(() => {
    try {
      localStorage.setItem(FC_REVIEWS_KEY, JSON.stringify(flashcardReviews));
    } catch {
      // ignore storage quota
    }
  }, [flashcardReviews]);

  useEffect(() => {
    try {
      localStorage.setItem(PAPER_ATTEMPTS_KEY, JSON.stringify(paperAttempts));
    } catch {
      // ignore storage quota
    }
  }, [paperAttempts]);

  const refreshLeaderboard = useCallback(async () => {
    setLeaderboardLoading(true);
    setLeaderboardError(null);
    try {
      const rows = await fetchLeaderboard();
      setLeaderboard(rows);
    } catch (err) {
      let message = 'Unable to load live leaderboard right now.';
      if (err instanceof Error) {
        try {
          const parsed = JSON.parse(err.message) as { error?: string };
          if (parsed?.error) message = parsed.error;
        } catch {
          message = err.message;
        }
      }
      setLeaderboardError(message);
    } finally {
      setLeaderboardLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshLeaderboard();
  }, [refreshLeaderboard]);

  const syncVerifiedUser = useCallback(
    async (firebaseUser: User) => {
      if (!firebaseUser.emailVerified) {
        setIsAdmin(false);
        setCloudSynced(false);
        prefsHydratedRef.current = false;
        return;
      }

      try {
        const idToken = await firebaseUser.getIdToken();
        const res = await fetch('/api/admin/status', {
          headers: { Authorization: `Bearer ${idToken}` },
        });
        if (res.ok) {
          const data = (await res.json()) as { isAdmin?: boolean };
          setIsAdmin(Boolean(data?.isAdmin));
        } else {
          setIsAdmin(false);
        }
      } catch {
        setIsAdmin(false);
      }

      try {
        const guestSnapshot = localStateRef.current;
        const remoteProfile = await loadOrCreateUserProfile(
          firebaseUser.uid,
          firebaseUser.displayName || 'IGCSE Student',
          guestSnapshot.profile
        );
        const [
          remoteProgress,
          remoteMistakes,
          remotePrefs,
          remoteTasks,
          remoteExams,
          remoteReviews,
          remoteAttempts,
        ] = await Promise.all([
          fetchUserTopicProgress(firebaseUser.uid),
          fetchUserMistakes(firebaseUser.uid),
          fetchUserPreferences(firebaseUser.uid),
          fetchPlannerTasks(firebaseUser.uid),
          fetchPlannerExams(firebaseUser.uid),
          fetchFlashcardReviews(firebaseUser.uid),
          fetchPaperAttempts(firebaseUser.uid),
        ]);

        // Hydrate / push preferences without creating unnecessary state reference churn
        if (remotePrefs) {
          const curPrefs = prefsSnapshotRef.current;
          if (curPrefs.gradeLevel !== remotePrefs.gradeLevel) {
            setGradeLevelState(remotePrefs.gradeLevel);
          }
          if (curPrefs.bgPattern !== remotePrefs.bgPattern) {
            setBgPatternState(remotePrefs.bgPattern);
          }
          if (
            JSON.stringify(curPrefs.enrolledSubjects) !==
            JSON.stringify(remotePrefs.enrolledSubjects)
          ) {
            setEnrolledSubjectsState(remotePrefs.enrolledSubjects);
          }
          if (
            JSON.stringify(curPrefs.subjectBoards) !==
            JSON.stringify(remotePrefs.subjectBoards)
          ) {
            setSubjectBoardsState(remotePrefs.subjectBoards);
          }
          if (curPrefs.activeSubject !== remotePrefs.activeSubject) {
            setActiveSubjectState(remotePrefs.activeSubject);
          }
          setActiveBoardState(
            remotePrefs.subjectBoards[remotePrefs.activeSubject] ??
              getDefaultBoardForSubject(remotePrefs.activeSubject)
          );
          if (remotePrefs.onboardingComplete) {
            setOnboardingComplete(true);
          }
          try {
            localStorage.setItem(GRADE_PREF_KEY, remotePrefs.gradeLevel);
            localStorage.setItem(BG_PREF_KEY, remotePrefs.bgPattern);
            localStorage.setItem(
              ENROLLED_PREF_KEY,
              JSON.stringify(remotePrefs.enrolledSubjects)
            );
            localStorage.setItem(
              SUBJECT_BOARDS_KEY,
              JSON.stringify(remotePrefs.subjectBoards)
            );
            localStorage.setItem(SUBJECT_PREF_KEY, remotePrefs.activeSubject);
            if (remotePrefs.onboardingComplete) {
              localStorage.setItem(ONBOARDING_PREF_KEY, 'true');
            }
          } catch {
            // ignore storage quota
          }
          lastPrefsSignatureRef.current = JSON.stringify({
            gradeLevel: remotePrefs.gradeLevel,
            bgPattern: remotePrefs.bgPattern,
            activeSubject: remotePrefs.activeSubject,
            enrolledSubjects: remotePrefs.enrolledSubjects,
            subjectBoards: remotePrefs.subjectBoards,
            onboardingComplete: remotePrefs.onboardingComplete,
          });
        } else {
          // Seed initial cloud preferences from current local state
          const curPrefs = prefsSnapshotRef.current;
          void saveUserPreferences({
            userId: firebaseUser.uid,
            gradeLevel: curPrefs.gradeLevel,
            bgPattern: curPrefs.bgPattern,
            activeSubject: curPrefs.activeSubject,
            enrolledSubjects: curPrefs.enrolledSubjects,
            subjectBoards: curPrefs.subjectBoards,
            onboardingComplete: curPrefs.onboardingComplete,
          }).catch(() => {
            // non-fatal
          });
          lastPrefsSignatureRef.current = JSON.stringify(curPrefs);
        }
        prefsHydratedRef.current = true;

        // Merge planner tasks (keep remote + upload any guest-only local items)
        const remoteTaskIds = new Set(remoteTasks.map((t) => t.id));
        const localOnlyTasks = plannerTasksRef.current.filter((t) => !remoteTaskIds.has(t.id));
        const mergedTasks = [...remoteTasks, ...localOnlyTasks].sort(
          (a, b) => b.createdAtMs - a.createdAtMs
        );
        plannerTasksRef.current = mergedTasks;
        setPlannerTasks(mergedTasks);
        if (localOnlyTasks.length > 0) {
          void Promise.allSettled(
            localOnlyTasks.slice(0, 20).map((t) => savePlannerTask(firebaseUser.uid, t))
          );
        }

        // Merge planner exams
        const remoteExamIds = new Set(remoteExams.map((e) => e.id));
        const localOnlyExams = plannerExamsRef.current.filter((e) => !remoteExamIds.has(e.id));
        const mergedExams = [...remoteExams, ...localOnlyExams].sort((a, b) =>
          a.examDate.localeCompare(b.examDate)
        );
        plannerExamsRef.current = mergedExams;
        setPlannerExams(mergedExams);
        if (localOnlyExams.length > 0) {
          void Promise.allSettled(
            localOnlyExams.slice(0, 15).map((e) => savePlannerExam(firebaseUser.uid, e))
          );
        }

        // Merge flashcard spaced repetition reviews & derive masteredCardIds
        const localOnlyReviews = Object.values(flashcardReviewsRef.current).filter(
          (r) => !remoteReviews[r.cardId]
        );
        const mergedReviews: Record<string, FlashcardReviewState> = {
          ...flashcardReviewsRef.current,
          ...remoteReviews,
        };
        flashcardReviewsRef.current = mergedReviews;
        setFlashcardReviews(mergedReviews);
        if (localOnlyReviews.length > 0) {
          void Promise.allSettled(
            localOnlyReviews
              .slice(0, 25)
              .map((r) => saveFlashcardReview({ ...r, userId: firebaseUser.uid }))
          );
        }

        // Merge past paper attempts
        const localOnlyAttempts = Object.values(paperAttemptsRef.current).filter(
          (a) => !remoteAttempts[a.id]
        );
        const mergedAttempts: Record<string, PaperAttemptRecord> = {
          ...paperAttemptsRef.current,
          ...remoteAttempts,
        };
        paperAttemptsRef.current = mergedAttempts;
        setPaperAttempts(mergedAttempts);
        if (localOnlyAttempts.length > 0) {
          void Promise.allSettled(
            localOnlyAttempts
              .slice(0, 20)
              .map((a) => savePaperAttempt({ ...a, userId: firebaseUser.uid }))
          );
        }

        commitLocalState((prev) => {
          const derivedMastered: Record<string, boolean> = { ...prev.masteredCardIds };
          for (const [cid, rev] of Object.entries(mergedReviews)) {
            derivedMastered[cid] = rev.mastered;
          }
          return {
            ...prev,
            profile: remoteProfile,
            topicProgress:
              Object.keys(remoteProgress).length > 0
                ? { ...prev.topicProgress, ...remoteProgress }
                : prev.topicProgress,
            mistakes: remoteMistakes.length > 0 ? remoteMistakes : prev.mistakes,
            masteredCardIds: derivedMastered,
          };
        });
        setCloudSynced(true);
        await refreshLeaderboard();
      } catch (err) {
        console.error(err);
        setCloudSynced(false);
        setAuthError(
          err instanceof Error ? 'Signed in, but cloud profile sync failed.' : 'Cloud sync failed.'
        );
      }
    },
    [commitLocalState, refreshLeaderboard]
  );

  // Debounced cloud sync for preference changes when signed in & verified
  useEffect(() => {
    if (!user || !user.emailVerified || !prefsHydratedRef.current) return;
    const signature = JSON.stringify({
      gradeLevel,
      bgPattern,
      activeSubject,
      enrolledSubjects,
      subjectBoards,
      onboardingComplete,
    });
    if (signature === lastPrefsSignatureRef.current) return;

    const timer = window.setTimeout(() => {
      lastPrefsSignatureRef.current = signature;
      void saveUserPreferences({
        userId: user.uid,
        gradeLevel,
        bgPattern,
        activeSubject,
        enrolledSubjects,
        subjectBoards,
        onboardingComplete,
      }).catch((err) => {
        console.error('Failed to sync preferences:', err);
      });
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [
    user,
    gradeLevel,
    bgPattern,
    activeSubject,
    enrolledSubjects,
    subjectBoards,
    onboardingComplete,
  ]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        lastSyncedUidRef.current = null;
        setIsAdmin(false);
        setCloudSynced(false);
        prefsHydratedRef.current = false;
        setAuthReady(true);
        return;
      }

      if (lastSyncedUidRef.current === firebaseUser.uid && firebaseUser.emailVerified) {
        setAuthReady(true);
        return;
      }
      lastSyncedUidRef.current = firebaseUser.emailVerified ? firebaseUser.uid : null;
      await syncVerifiedUser(firebaseUser);
      setAuthReady(true);
    });
    return unsub;
  }, [syncVerifiedUser]);

  const openAuthModal = useCallback((mode: 'signin' | 'signup' = 'signin') => {
    setAuthError(null);
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const signIn = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(formatAuthError(err));
    }
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      setAuthError(null);
      try {
        const cred = await signInWithEmailPassword(email, password);
        if (cred.user.emailVerified) {
          setAuthModalOpen(false);
        }
        return { ok: true };
      } catch (err) {
        const msg = formatAuthError(err);
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    []
  );

  const signUpWithEmail = useCallback(
    async (
      email: string,
      password: string,
      displayName?: string
    ): Promise<{ ok: boolean; needsVerification?: boolean; error?: string }> => {
      setAuthError(null);
      try {
        const cred = await signUpWithEmailPassword(email, password, displayName);
        if (displayName?.trim()) {
          commitLocalState((prev) => ({
            ...prev,
            profile: { ...prev.profile, displayName: displayName.trim().slice(0, 80) },
          }));
        }
        return { ok: true, needsVerification: !cred.user.emailVerified };
      } catch (err) {
        const msg = formatAuthError(err);
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    [commitLocalState]
  );

  const resendVerificationEmail = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    try {
      await sendVerificationEmailToCurrentUser();
      return { ok: true };
    } catch (err) {
      return { ok: false, error: formatAuthError(err) };
    }
  }, []);

  const refreshAuthUser = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) return false;
    await current.reload();
    await current.getIdToken(true);
    setUser(auth.currentUser);
    if (auth.currentUser?.emailVerified) {
      await syncVerifiedUser(auth.currentUser);
      setAuthModalOpen(false);
      return true;
    }
    return false;
  }, [syncVerifiedUser]);

  const requestPasswordReset = useCallback(
    async (email: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        await sendPasswordReset(email);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: formatAuthError(err) };
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    await signOutUser();
    setIsAdmin(false);
    setCloudSynced(false);
    prefsHydratedRef.current = false;
    commitLocalState((prev) => ({
      ...prev,
      profile: { ...prev.profile, uid: 'guest' },
    }));
  }, [commitLocalState]);

  const persistProfile = useCallback(
    async (nextProfile: StudentProfile) => {
      const activeUser = user || auth.currentUser;
      if (activeUser) {
        try {
          await syncUserProfileAndLeaderboard({ ...nextProfile, uid: activeUser.uid });
          await refreshLeaderboard();
        } catch (err) {
          console.error('Failed to sync profile:', err);
        }
      }
    },
    [user, refreshLeaderboard]
  );

  const syncNow = useCallback(async () => {
    const activeUser = user || auth.currentUser;
    if (activeUser) {
      await persistProfile({ ...localStateRef.current.profile, uid: activeUser.uid });
    } else {
      await refreshLeaderboard();
    }
  }, [user, persistProfile, refreshLeaderboard]);

  const setTargetExam = useCallback(
    async (exam: ExamCode) => {
      const next = commitLocalState((prev) => ({
        ...prev,
        profile: { ...prev.profile, targetExam: exam },
      }));
      await persistProfile(next.profile);
    },
    [commitLocalState, persistProfile]
  );

  const getSubjectBoard = useCallback(
    (subject: SubjectKey): ExamBoard =>
      subjectBoards[subject] ?? getDefaultBoardForSubject(subject),
    [subjectBoards]
  );

  const persistSubjectBoards = useCallback((next: Record<SubjectKey, ExamBoard>) => {
    try {
      localStorage.setItem(SUBJECT_BOARDS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
  }, []);

  const setSubjectBoard = useCallback(
    (subject: SubjectKey, board: ExamBoard) => {
      setSubjectBoardsState((prev) => {
        const next = { ...prev, [subject]: board };
        persistSubjectBoards(next);
        return next;
      });
      if (subject === activeSubject) {
        setActiveBoardState(board);
        try {
          localStorage.setItem(BOARD_PREF_KEY, board);
        } catch {
          // ignore storage quota
        }
        void setTargetExam(board);
      }
    },
    [activeSubject, persistSubjectBoards, setTargetExam]
  );

  const setAllSubjectBoards = useCallback(
    (nextBoards: Record<SubjectKey, ExamBoard>) => {
      setSubjectBoardsState(nextBoards);
      persistSubjectBoards(nextBoards);
      const boardForActive = nextBoards[activeSubject] ?? getDefaultBoardForSubject(activeSubject);
      setActiveBoardState(boardForActive);
      try {
        localStorage.setItem(BOARD_PREF_KEY, boardForActive);
      } catch {
        // ignore storage quota
      }
      void setTargetExam(boardForActive);
    },
    [activeSubject, persistSubjectBoards, setTargetExam]
  );

  const setActiveBoard = useCallback(
    (board: ExamBoard) => {
      setSubjectBoard(activeSubject, board);
    },
    [activeSubject, setSubjectBoard]
  );

  const setActiveSubject = useCallback(
    (subject: SubjectKey) => {
      setActiveSubjectState(subject);
      const boardForSubject = subjectBoards[subject] ?? getDefaultBoardForSubject(subject);
      setActiveBoardState(boardForSubject);
      try {
        localStorage.setItem(SUBJECT_PREF_KEY, subject);
        localStorage.setItem(BOARD_PREF_KEY, boardForSubject);
      } catch {
        // ignore storage quota
      }
    },
    [subjectBoards]
  );

  const setEnrolledSubjects = useCallback(
    (subjects: SubjectKey[]) => {
      const unique = Array.from(
        new Set(subjects.filter((s) => VALID_SUBJECTS.includes(s)))
      );
      if (unique.length === 0) return;
      setEnrolledSubjectsState(unique);
      try {
        localStorage.setItem(ENROLLED_PREF_KEY, JSON.stringify(unique));
      } catch {
        // ignore storage quota
      }
      if (!unique.includes(activeSubject)) {
        setActiveSubject(unique[0]);
      }
    },
    [activeSubject, setActiveSubject]
  );

  const toggleEnrolledSubject = useCallback(
    (subject: SubjectKey) => {
      const exists = enrolledSubjects.includes(subject);
      if (exists && enrolledSubjects.length <= 1) return;
      const next = exists
        ? enrolledSubjects.filter((s) => s !== subject)
        : [...enrolledSubjects, subject];
      setEnrolledSubjects(next);
    },
    [enrolledSubjects, setEnrolledSubjects]
  );

  const setGradeLevel = useCallback((grade: GradeLevel) => {
    setGradeLevelState(grade);
    try {
      localStorage.setItem(GRADE_PREF_KEY, grade);
    } catch {
      // ignore storage quota
    }
  }, []);

  const completeOnboarding = useCallback(
    async ({
      displayName,
      board,
      gradeLevel: nextGrade,
      subjects,
      subjectBoards: chosenBoards,
    }: OnboardingPayload) => {
      const validList = Array.from(
        new Set(subjects.filter((s) => VALID_SUBJECTS.includes(s)))
      );
      const finalSubjects = validList.length > 0 ? validList : DEFAULT_ENROLLED_SUBJECTS;
      const cleanedName = displayName.trim().slice(0, 80) || localState.profile.displayName;
      const mergedBoards = buildDefaultSubjectBoards();
      if (chosenBoards) {
        for (const key of VALID_SUBJECTS) {
          const val = chosenBoards[key];
          if (val === 'CAIE' || val === 'EDX') {
            mergedBoards[key] = val;
          }
        }
      }
      const primaryBoard = mergedBoards[finalSubjects[0]] ?? board;

      setSubjectBoardsState(mergedBoards);
      setActiveBoardState(primaryBoard);
      setEnrolledSubjectsState(finalSubjects);
      setActiveSubjectState(finalSubjects[0]);
      setGradeLevelState(nextGrade);
      setOnboardingComplete(true);

      try {
        localStorage.setItem(SUBJECT_BOARDS_KEY, JSON.stringify(mergedBoards));
        localStorage.setItem(BOARD_PREF_KEY, primaryBoard);
        localStorage.setItem(ENROLLED_PREF_KEY, JSON.stringify(finalSubjects));
        localStorage.setItem(SUBJECT_PREF_KEY, finalSubjects[0]);
        localStorage.setItem(GRADE_PREF_KEY, nextGrade);
        localStorage.setItem(ONBOARDING_PREF_KEY, 'true');
      } catch {
        // ignore storage quota
      }

      const next = commitLocalState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          displayName: cleanedName,
          targetExam: board,
        },
      }));
      await persistProfile(next.profile);
    },
    [localState.profile.displayName, commitLocalState, persistProfile]
  );

  const reopenOnboarding = useCallback(() => {
    setOnboardingComplete(false);
    try {
      localStorage.setItem(ONBOARDING_PREF_KEY, 'false');
    } catch {
      // ignore storage quota
    }
  }, []);

  const addPlannerTask = useCallback(
    (task: Omit<PlannerTask, 'id' | 'createdAtMs' | 'completed'>) => {
      const item: PlannerTask = {
        ...task,
        id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        completed: false,
        createdAtMs: Date.now(),
      };
      setPlannerTasks((prev) => {
        const next = [item, ...prev];
        plannerTasksRef.current = next;
        return next;
      });
      const activeUser = user || auth.currentUser;
      if (activeUser && activeUser.emailVerified) {
        void savePlannerTask(activeUser.uid, item).catch((err) => {
          console.error('Failed to sync new planner task:', err);
        });
      }
    },
    [user]
  );

  const togglePlannerTask = useCallback(
    (taskId: string) => {
      let toggled: PlannerTask | null = null;
      setPlannerTasks((prev) => {
        const next = prev.map((t) => {
          if (t.id !== taskId) return t;
          toggled = { ...t, completed: !t.completed };
          return toggled;
        });
        plannerTasksRef.current = next;
        return next;
      });
      const activeUser = user || auth.currentUser;
      if (activeUser && activeUser.emailVerified && toggled) {
        void savePlannerTask(activeUser.uid, toggled).catch((err) => {
          console.error('Failed to sync planner task update:', err);
        });
      }
    },
    [user]
  );

  const deletePlannerTask = useCallback(
    (taskId: string) => {
      setPlannerTasks((prev) => {
        const next = prev.filter((t) => t.id !== taskId);
        plannerTasksRef.current = next;
        return next;
      });
      const activeUser = user || auth.currentUser;
      if (activeUser && activeUser.emailVerified) {
        void deletePlannerTaskRemote(activeUser.uid, taskId).catch((err) => {
          console.error('Failed to delete planner task from cloud:', err);
        });
      }
    },
    [user]
  );

  const addPlannerExam = useCallback(
    (exam: Omit<PlannerExam, 'id'>) => {
      const item: PlannerExam = {
        ...exam,
        id: `exam_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      };
      setPlannerExams((prev) => {
        const next = [...prev, item];
        plannerExamsRef.current = next;
        return next;
      });
      const activeUser = user || auth.currentUser;
      if (activeUser && activeUser.emailVerified) {
        void savePlannerExam(activeUser.uid, item).catch((err) => {
          console.error('Failed to sync new exam date:', err);
        });
      }
    },
    [user]
  );

  const deletePlannerExam = useCallback(
    (examId: string) => {
      setPlannerExams((prev) => {
        const next = prev.filter((e) => e.id !== examId);
        plannerExamsRef.current = next;
        return next;
      });
      const activeUser = user || auth.currentUser;
      if (activeUser && activeUser.emailVerified) {
        void deletePlannerExamRemote(activeUser.uid, examId).catch((err) => {
          console.error('Failed to delete exam date from cloud:', err);
        });
      }
    },
    [user]
  );

  const setBgPattern = useCallback((bg: BackgroundPattern) => {
    setBgPatternState(bg);
    try {
      localStorage.setItem(BG_PREF_KEY, bg);
    } catch {
      // ignore storage quota
    }
  }, []);

  const setDarkMode = useCallback((next: boolean) => {
    setDarkModeState(next);
    try {
      localStorage.setItem(DARK_MODE_KEY, next ? 'true' : 'false');
    } catch {
      // ignore storage quota
    }
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkModeState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(DARK_MODE_KEY, next ? 'true' : 'false');
      } catch {
        // ignore storage quota
      }
      return next;
    });
  }, []);

  const updateDisplayName = useCallback(
    async (name: string) => {
      const cleaned = name.trim().slice(0, 80);
      if (!cleaned) return;
      const next = commitLocalState((prev) => ({
        ...prev,
        profile: { ...prev.profile, displayName: cleaned },
      }));
      await persistProfile(next.profile);
    },
    [commitLocalState, persistProfile]
  );

  const toggleTopicStudied = useCallback(
    async (topicId: string) => {
      const topic = getTopicById(topicId);
      if (!topic) return;

      const activeUser = user || auth.currentUser;
      let capturedRecord: TopicProgressRecord | null = null;
      const nextState = commitLocalState((prev) => {
        const existing = prev.topicProgress[topicId];
        const nextNotesRead = !(existing?.notesRead ?? false);
        const nextRecord: TopicProgressRecord = {
          userId: activeUser?.uid || 'guest',
          topicId,
          unitId: topic.unitId,
          notesRead: nextNotesRead,
          flashcardsMastered: existing?.flashcardsMastered ?? 0,
          flashcardsTotal: topic.flashcards.length,
          bestQuizScore: existing?.bestQuizScore ?? 0,
          quizAttempts: existing?.quizAttempts ?? 0,
        };
        capturedRecord = nextRecord;
        const nextProgressMap = {
          ...prev.topicProgress,
          [topicId]: nextRecord,
        };
        const masteredCount = Math.min(
          1000,
          ALL_TOPICS.filter((t) => nextProgressMap[t.id]?.notesRead).length
        );
        const pointsDelta = nextNotesRead ? 25 : -25;
        return {
          ...prev,
          profile: {
            ...prev.profile,
            points: Math.max(0, prev.profile.points + pointsDelta),
            topicsMastered: masteredCount,
          },
          topicProgress: nextProgressMap,
        };
      });

      if (capturedRecord && (capturedRecord as TopicProgressRecord).notesRead) {
        addDailyXp(25);
      }

      if (activeUser && capturedRecord) {
        void Promise.allSettled([
          saveTopicProgress({ ...(capturedRecord as TopicProgressRecord), userId: activeUser.uid }),
          persistProfile({ ...nextState.profile, uid: activeUser.uid }),
        ]);
      }
    },
    [user, commitLocalState, persistProfile]
  );

  const reviewFlashcard = useCallback(
    async (
      topicId: string,
      cardId: string,
      rating: FlashcardRating
    ): Promise<FlashcardGradeResult | null> => {
      const topic = getTopicById(topicId);
      if (!topic) return null;

      const activeUser = user || auth.currentUser;
      const uid = activeUser?.uid || 'guest';
      const existingReview = flashcardReviewsRef.current[cardId];
      const scheduled = scheduleFlashcardReview(existingReview, {
        userId: uid,
        cardId,
        topicId,
        rating,
      });

      const nextReviewsMap = {
        ...flashcardReviewsRef.current,
        [cardId]: scheduled,
      };
      flashcardReviewsRef.current = nextReviewsMap;
      setFlashcardReviews(nextReviewsMap);

      let capturedResult: FlashcardGradeResult | null = null;
      let capturedRecord: TopicProgressRecord | null = null;
      let capturedPointsGain = 0;

      const nextState = commitLocalState((prev) => {
        const wasKnown = Boolean(prev.masteredCardIds[cardId]);
        const nextMasteredCards = {
          ...prev.masteredCardIds,
          [cardId]: scheduled.mastered,
        };
        const topicKnownCount = topic.flashcards.filter(
          (fc) => nextMasteredCards[fc.id]
        ).length;

        const existing = prev.topicProgress[topicId];
        const nextRecord: TopicProgressRecord = {
          userId: uid,
          topicId,
          unitId: topic.unitId,
          notesRead: existing?.notesRead ?? false,
          flashcardsMastered: topicKnownCount,
          flashcardsTotal: topic.flashcards.length,
          bestQuizScore: existing?.bestQuizScore ?? 0,
          quizAttempts: existing?.quizAttempts ?? 0,
        };
        capturedRecord = nextRecord;

        const pointsGain = scheduled.mastered && !wasKnown ? 10 : 0;
        capturedPointsGain = pointsGain;
        capturedResult = {
          known: scheduled.mastered,
          rating,
          intervalDays: scheduled.intervalDays,
          dueDate: scheduled.dueDate,
          pointsEarned: pointsGain,
          wasAlreadyMastered: wasKnown && scheduled.mastered,
          masteredCount: topicKnownCount,
          totalCount: topic.flashcards.length,
        };

        return {
          ...prev,
          profile: {
            ...prev.profile,
            points: prev.profile.points + pointsGain,
          },
          masteredCardIds: nextMasteredCards,
          topicProgress: {
            ...prev.topicProgress,
            [topicId]: nextRecord,
          },
        };
      });

      if (capturedPointsGain > 0) {
        addDailyXp(capturedPointsGain);
      }

      if (activeUser && activeUser.emailVerified && capturedRecord) {
        void Promise.allSettled([
          saveFlashcardReview({ ...scheduled, userId: activeUser.uid }),
          saveTopicProgress({ ...(capturedRecord as TopicProgressRecord), userId: activeUser.uid }),
          ...(capturedPointsGain > 0
            ? [persistProfile({ ...nextState.profile, uid: activeUser.uid })]
            : []),
        ]);
      }

      return capturedResult;
    },
    [user, commitLocalState, persistProfile]
  );

  const markFlashcardKnown = useCallback(
    async (
      topicId: string,
      cardId: string,
      known: boolean
    ): Promise<FlashcardGradeResult | null> => {
      return reviewFlashcard(topicId, cardId, known ? 'good' : 'again');
    },
    [reviewFlashcard]
  );

  const savePaperAttemptEntry = useCallback(
    async (attempt: Omit<PaperAttemptRecord, 'userId'>) => {
      const activeUser = user || auth.currentUser;
      const full: PaperAttemptRecord = {
        ...attempt,
        userId: activeUser?.uid || 'guest',
      };
      setPaperAttempts((prev) => {
        const next = { ...prev, [full.id]: full };
        paperAttemptsRef.current = next;
        return next;
      });
      if (activeUser && activeUser.emailVerified) {
        try {
          await savePaperAttempt(full);
        } catch (err) {
          console.error('Failed to sync past paper attempt:', err);
        }
      }
    },
    [user]
  );

  const deletePaperAttemptEntry = useCallback(
    async (attemptId: string) => {
      setPaperAttempts((prev) => {
        const next = { ...prev };
        delete next[attemptId];
        paperAttemptsRef.current = next;
        return next;
      });
      const activeUser = user || auth.currentUser;
      if (activeUser && activeUser.emailVerified) {
        try {
          await deletePaperAttemptRemote(activeUser.uid, attemptId);
        } catch (err) {
          console.error('Failed to delete past paper attempt:', err);
        }
      }
    },
    [user]
  );

  const recordQuizResult = useCallback(
    async (
      topicId: string | 'daily',
      scorePercent: number,
      correctCount: number,
      missedQuestions: Array<{ question: QuizQuestion; selectedText: string }>
    ): Promise<number> => {
      const activeUser = user || auth.currentUser;
      const today = getTodayDateString();
      const isDaily = topicId === 'daily';

      let capturedXp = 0;
      let capturedTopicRecord: TopicProgressRecord | null = null;
      let capturedMistakes: MistakeRecord[] = [];

      const nextState = commitLocalState((prev) => {
        const alreadyDoneDaily = isDaily && prev.profile.lastPracticeDate === today;
        const xpEarned = isDaily
          ? alreadyDoneDaily
            ? correctCount * 5
            : 50 + correctCount * 15
          : correctCount * 15 + (scorePercent >= 80 ? 20 : 0);
        capturedXp = xpEarned;

        let nextStreak = prev.profile.streak;
        let nextPracticeDate = prev.profile.lastPracticeDate;

        if (isDaily && !alreadyDoneDaily) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
          nextStreak = prev.profile.lastPracticeDate === yStr ? nextStreak + 1 : 1;
          nextPracticeDate = today;
        }

        const nextTopicProgress = { ...prev.topicProgress };
        if (!isDaily) {
          const topic = getTopicById(topicId);
          if (topic) {
            const existing = nextTopicProgress[topicId];
            const updatedRecord: TopicProgressRecord = {
              userId: activeUser?.uid || 'guest',
              topicId,
              unitId: topic.unitId,
              notesRead: existing?.notesRead ?? false,
              flashcardsMastered: existing?.flashcardsMastered ?? 0,
              flashcardsTotal: topic.flashcards.length,
              bestQuizScore: Math.max(existing?.bestQuizScore ?? 0, scorePercent),
              quizAttempts: (existing?.quizAttempts ?? 0) + 1,
            };
            capturedTopicRecord = updatedRecord;
            nextTopicProgress[topicId] = updatedRecord;
          }
        }

        const newMistakes: MistakeRecord[] = missedQuestions.map(({ question, selectedText }) => ({
          id: question.id,
          userId: activeUser?.uid || 'guest',
          questionId: question.id,
          topicId: question.topicId,
          unitId: question.unitId,
          questionText: question.question,
          selectedAnswer: selectedText,
          correctAnswer: question.options[question.correctIndex],
          explanation: question.explanation,
          resolved: false,
          createdAtMs: Date.now(),
        }));
        capturedMistakes = newMistakes;

        const mergedMistakesMap = new Map<string, MistakeRecord>();
        for (const m of prev.mistakes) {
          mergedMistakesMap.set(m.id, m);
        }
        for (const m of newMistakes) {
          mergedMistakesMap.set(m.id, m);
        }
        const nextMistakes = Array.from(mergedMistakesMap.values()).sort(
          (a, b) => b.createdAtMs - a.createdAtMs
        );

        return {
          ...prev,
          profile: {
            ...prev.profile,
            points: prev.profile.points + xpEarned,
            streak: nextStreak,
            lastPracticeDate: nextPracticeDate,
            quizzesCompleted: prev.profile.quizzesCompleted + 1,
          },
          topicProgress: nextTopicProgress,
          mistakes: nextMistakes,
        };
      });

      if (capturedXp > 0) {
        addDailyXp(capturedXp);
      }

      if (activeUser) {
        void (async () => {
          await Promise.allSettled([
            ...(capturedTopicRecord
              ? [saveTopicProgress({ ...(capturedTopicRecord as TopicProgressRecord), userId: activeUser.uid })]
              : []),
            ...capturedMistakes.map((m) => saveMistakeRecord({ ...m, userId: activeUser.uid })),
            persistProfile({ ...nextState.profile, uid: activeUser.uid }),
          ]);
        })();
      }

      return capturedXp;
    },
    [user, commitLocalState, persistProfile]
  );

  const resolveMistake = useCallback(
    async (mistakeId: string) => {
      const target = localState.mistakes.find((m) => m.id === mistakeId);
      if (!target) return;

      const updated: MistakeRecord = { ...target, resolved: true };
      const nextMistakes = localState.mistakes.map((m) =>
        m.id === mistakeId ? updated : m
      );
      setLocalState((prev) => ({ ...prev, mistakes: nextMistakes }));

      if (user) {
        try {
          await saveMistakeRecord({ ...updated, userId: user.uid });
        } catch (err) {
          console.error('Failed to sync resolved mistake:', err);
        }
      }
    },
    [localState.mistakes, user]
  );

  const exportUserData = useCallback(() => {
    const payload = {
      app: 'OpenRevise',
      exportedAt: new Date().toISOString(),
      account: user
        ? {
            displayName: localStateRef.current.profile.displayName,
            emailVerified: user.emailVerified,
          }
        : { mode: 'guest' },
      preferences: {
        gradeLevel,
        bgPattern,
        activeSubject,
        enrolledSubjects,
        subjectBoards,
        dailyGoalXp: readDailyGoalXp(),
      },
      profile: localStateRef.current.profile,
      dailyActivity: readDailyActivity(),
      topicProgress: localStateRef.current.topicProgress,
      mistakes: localStateRef.current.mistakes,
      flashcardReviews: flashcardReviewsRef.current,
      plannerTasks: plannerTasksRef.current,
      plannerExams: plannerExamsRef.current,
      paperAttempts: paperAttemptsRef.current,
    };
    return JSON.stringify(payload, null, 2);
  }, [user, gradeLevel, bgPattern, activeSubject, enrolledSubjects, subjectBoards]);

  const deleteAccountAndData = useCallback(async () => {
    const activeUser = user || auth.currentUser;
    if (!activeUser) {
      return { ok: false, error: 'Please sign in first.' };
    }
    const result = await deleteAllUserDataAndAccount();
    if (!result.ok) {
      return result;
    }
    try {
      const keysToClear = [
        LOCAL_STORAGE_KEY,
        LEGACY_STORAGE_KEY,
        BOARD_PREF_KEY,
        SUBJECT_PREF_KEY,
        ENROLLED_PREF_KEY,
        ONBOARDING_PREF_KEY,
        GRADE_PREF_KEY,
        PLANNER_TASKS_KEY,
        PLANNER_EXAMS_KEY,
        SUBJECT_BOARDS_KEY,
        BG_PREF_KEY,
        FC_REVIEWS_KEY,
        PAPER_ATTEMPTS_KEY,
      ];
      for (const k of keysToClear) localStorage.removeItem(k);
    } catch {
      // ignore storage errors
    }
    setIsAdmin(false);
    setCloudSynced(false);
    prefsHydratedRef.current = false;
    setPlannerTasks([]);
    setPlannerExams([]);
    setFlashcardReviews({});
    setPaperAttempts({});
    commitLocalState(() => DEFAULT_LOCAL_STATE);
    await refreshLeaderboard();
    return { ok: true };
  }, [user, commitLocalState, refreshLeaderboard]);

  const value = useMemo<StudyContextValue>(
    () => ({
      authReady,
      user,
      isAdmin,
      cloudSynced,
      profile: localState.profile,
      activeBoard: subjectBoards[activeSubject] ?? activeBoard,
      subjectBoards,
      getSubjectBoard,
      setSubjectBoard,
      setAllSubjectBoards,
      activeSubject,
      enrolledSubjects,
      gradeLevel,
      onboardingComplete,
      plannerTasks,
      plannerExams,
      themePreset,
      bgPattern,
      darkMode,
      setDarkMode,
      toggleDarkMode,
      topicProgress: localState.topicProgress,
      mistakes: localState.mistakes,
      masteredCardIds: localState.masteredCardIds,
      flashcardReviews,
      paperAttempts,
      leaderboard,
      leaderboardLoading,
      leaderboardError,
      authError,
      setActiveBoard,
      setActiveSubject,
      setEnrolledSubjects,
      toggleEnrolledSubject,
      setGradeLevel,
      completeOnboarding,
      reopenOnboarding,
      addPlannerTask,
      togglePlannerTask,
      deletePlannerTask,
      addPlannerExam,
      deletePlannerExam,
      setBgPattern,
      signIn,
      signOut,
      authModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      signInWithEmail,
      signUpWithEmail,
      resendVerificationEmail,
      refreshAuthUser,
      requestPasswordReset,
      refreshLeaderboard,
      syncNow,
      setTargetExam,
      updateDisplayName,
      toggleTopicStudied,
      markFlashcardKnown,
      reviewFlashcard,
      savePaperAttemptEntry,
      deletePaperAttemptEntry,
      recordQuizResult,
      resolveMistake,
      exportUserData,
      deleteAccountAndData,
    }),
    [
      authReady,
      user,
      isAdmin,
      cloudSynced,
      localState,
      activeBoard,
      subjectBoards,
      getSubjectBoard,
      setSubjectBoard,
      setAllSubjectBoards,
      activeSubject,
      enrolledSubjects,
      gradeLevel,
      onboardingComplete,
      plannerTasks,
      plannerExams,
      bgPattern,
      darkMode,
      setDarkMode,
      toggleDarkMode,
      flashcardReviews,
      paperAttempts,
      leaderboard,
      leaderboardLoading,
      leaderboardError,
      authError,
      setActiveBoard,
      setActiveSubject,
      setEnrolledSubjects,
      toggleEnrolledSubject,
      setGradeLevel,
      completeOnboarding,
      reopenOnboarding,
      addPlannerTask,
      togglePlannerTask,
      deletePlannerTask,
      addPlannerExam,
      deletePlannerExam,
      setBgPattern,
      signIn,
      signOut,
      authModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      signInWithEmail,
      signUpWithEmail,
      resendVerificationEmail,
      refreshAuthUser,
      requestPasswordReset,
      refreshLeaderboard,
      syncNow,
      setTargetExam,
      updateDisplayName,
      toggleTopicStudied,
      markFlashcardKnown,
      reviewFlashcard,
      savePaperAttemptEntry,
      deletePaperAttemptEntry,
      recordQuizResult,
      resolveMistake,
      exportUserData,
      deleteAccountAndData,
    ]
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
