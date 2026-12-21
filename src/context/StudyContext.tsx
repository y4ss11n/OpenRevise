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
  fetchLeaderboard,
  fetchUserMistakes,
  fetchUserTopicProgress,
  loadOrCreateUserProfile,
  saveMistakeRecord,
  saveTopicProgress,
  signInWithGoogle,
  signOutUser,
  syncUserProfileAndLeaderboard,
} from '../lib/firebase';
import { ALL_TOPICS, getTodayDateString, getTopicById } from '../data/curriculum';
import type {
  BackgroundPattern,
  ExamBoard,
  ExamCode,
  GradeLevel,
  LeaderboardRow,
  MistakeRecord,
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

interface OnboardingPayload {
  displayName: string;
  board: ExamBoard;
  gradeLevel: GradeLevel;
  subjects: SubjectKey[];
  subjectBoards?: Partial<Record<SubjectKey, ExamBoard>>;
}

export interface FlashcardGradeResult {
  known: boolean;
  pointsEarned: number;
  wasAlreadyMastered: boolean;
  masteredCount: number;
  totalCount: number;
}

interface StudyContextValue {
  authReady: boolean;
  user: User | null;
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
  topicProgress: Record<string, TopicProgressRecord>;
  mistakes: MistakeRecord[];
  masteredCardIds: Record<string, boolean>;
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
  recordQuizResult: (
    topicId: string | 'daily',
    scorePercent: number,
    correctCount: number,
    missedQuestions: Array<{ question: QuizQuestion; selectedText: string }>
  ) => Promise<number>;
  resolveMistake: (mistakeId: string) => Promise<void>;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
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
  const themePreset: ThemePreset = 'sage';
  const [bgPattern, setBgPatternState] = useState<BackgroundPattern>(() => readBgPref());
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const localStateRef = useRef<LocalStudyState>(localState);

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
    document.documentElement.dataset.theme = 'sage';
    document.documentElement.dataset.bg = bgPattern;
    document.documentElement.classList.remove('dark');
  }, [bgPattern]);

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

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const guestSnapshot = localStateRef.current;
          const remoteProfile = await loadOrCreateUserProfile(
            firebaseUser.uid,
            firebaseUser.displayName || 'IGCSE Student',
            guestSnapshot.profile
          );
          const [remoteProgress, remoteMistakes] = await Promise.all([
            fetchUserTopicProgress(firebaseUser.uid),
            fetchUserMistakes(firebaseUser.uid),
          ]);
          commitLocalState((prev) => ({
            ...prev,
            profile: remoteProfile,
            topicProgress:
              Object.keys(remoteProgress).length > 0
                ? { ...prev.topicProgress, ...remoteProgress }
                : prev.topicProgress,
            mistakes: remoteMistakes.length > 0 ? remoteMistakes : prev.mistakes,
          }));
          await refreshLeaderboard();
        } catch (err) {
          console.error(err);
          setAuthError(
            err instanceof Error ? 'Signed in, but cloud profile sync failed.' : 'Cloud sync failed.'
          );
        }
      }
      setAuthReady(true);
    });
    return unsub;
  }, [commitLocalState, refreshLeaderboard]);

  const signIn = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in with Google.'
      );
    }
  }, []);

  const signOut = useCallback(async () => {
    await signOutUser();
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
      setPlannerTasks((prev) => [item, ...prev]);
    },
    []
  );

  const togglePlannerTask = useCallback((taskId: string) => {
    setPlannerTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deletePlannerTask = useCallback((taskId: string) => {
    setPlannerTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const addPlannerExam = useCallback((exam: Omit<PlannerExam, 'id'>) => {
    const item: PlannerExam = {
      ...exam,
      id: `exam_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    };
    setPlannerExams((prev) => [...prev, item]);
  }, []);

  const deletePlannerExam = useCallback((examId: string) => {
    setPlannerExams((prev) => prev.filter((e) => e.id !== examId));
  }, []);

  const setBgPattern = useCallback((bg: BackgroundPattern) => {
    setBgPatternState(bg);
    try {
      localStorage.setItem(BG_PREF_KEY, bg);
    } catch {
      // ignore storage quota
    }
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

      if (activeUser && capturedRecord) {
        void Promise.allSettled([
          saveTopicProgress({ ...(capturedRecord as TopicProgressRecord), userId: activeUser.uid }),
          persistProfile({ ...nextState.profile, uid: activeUser.uid }),
        ]);
      }
    },
    [user, commitLocalState, persistProfile]
  );

  const markFlashcardKnown = useCallback(
    async (
      topicId: string,
      cardId: string,
      known: boolean
    ): Promise<FlashcardGradeResult | null> => {
      const topic = getTopicById(topicId);
      if (!topic) return null;

      const activeUser = user || auth.currentUser;
      let capturedResult: FlashcardGradeResult | null = null;
      let capturedRecord: TopicProgressRecord | null = null;
      let capturedPointsGain = 0;

      const nextState = commitLocalState((prev) => {
        const wasKnown = Boolean(prev.masteredCardIds[cardId]);
        const nextMasteredCards = {
          ...prev.masteredCardIds,
          [cardId]: known,
        };
        const topicKnownCount = topic.flashcards.filter(
          (fc) => nextMasteredCards[fc.id]
        ).length;

        const existing = prev.topicProgress[topicId];
        const nextRecord: TopicProgressRecord = {
          userId: activeUser?.uid || 'guest',
          topicId,
          unitId: topic.unitId,
          notesRead: existing?.notesRead ?? false,
          flashcardsMastered: topicKnownCount,
          flashcardsTotal: topic.flashcards.length,
          bestQuizScore: existing?.bestQuizScore ?? 0,
          quizAttempts: existing?.quizAttempts ?? 0,
        };
        capturedRecord = nextRecord;

        const pointsGain = known && !wasKnown ? 10 : 0;
        capturedPointsGain = pointsGain;
        capturedResult = {
          known,
          pointsEarned: pointsGain,
          wasAlreadyMastered: wasKnown && known,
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

      if (activeUser && capturedRecord) {
        void Promise.allSettled([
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

  const value = useMemo<StudyContextValue>(
    () => ({
      authReady,
      user,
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
      topicProgress: localState.topicProgress,
      mistakes: localState.mistakes,
      masteredCardIds: localState.masteredCardIds,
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
      refreshLeaderboard,
      syncNow,
      setTargetExam,
      updateDisplayName,
      toggleTopicStudied,
      markFlashcardKnown,
      recordQuizResult,
      resolveMistake,
    }),
    [
      authReady,
      user,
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
      refreshLeaderboard,
      syncNow,
      setTargetExam,
      updateDisplayName,
      toggleTopicStudied,
      markFlashcardKnown,
      recordQuizResult,
      resolveMistake,
    ]
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
