export type ExamBoard = 'CAIE' | 'EDX';

export type SubjectKey =
  | 'maths'
  | 'add_maths'
  | 'english'
  | 'esl'
  | 'literature'
  | 'biology'
  | 'chemistry'
  | 'physics'
  | 'combined_science'
  | 'cs'
  | 'ict'
  | 'business'
  | 'economics'
  | 'accounting'
  | 'geography'
  | 'history'
  | 'global_perspectives'
  | 'environmental_mgmt'
  | 'french'
  | 'spanish';

export type ExamCode = string;

export type WorkspaceTab =
  | 'overview'
  | 'revision'
  | 'flashcards'
  | 'quizzes'
  | 'daily'
  | 'pastpapers'
  | 'planner'
  | 'weaknesses'
  | 'assistant'
  | 'mistakes'
  | 'leaderboard'
  | 'community'
  | 'feedback'
  | 'admin'
  | 'settings'
  | 'about'
  | 'privacy'
  | 'terms';

export type GradeLevel = '9' | '10' | '11';

export interface PlannerTask {
  id: string;
  subjectKey: SubjectKey;
  title: string;
  dueDate: string;
  priority: 'high' | 'normal';
  completed: boolean;
  createdAtMs: number;
}

export interface PlannerExam {
  id: string;
  subjectKey: SubjectKey;
  paperLabel: string;
  examDate: string;
}

export type ThemePreset = 'obsidian' | 'sage' | 'oxblood' | 'amber' | 'midnight';

export type BackgroundPattern = 'dots' | 'grid' | 'aura' | 'clean';

export interface SubjectPaperSpec {
  id: string;
  label: string;
  description: string;
  hasInsert?: boolean;
}

export interface SubjectCatalogItem {
  key: SubjectKey;
  name: string;
  caieCode: string;
  caieOLevelCode?: string;
  edxCode: string;
  caiePapers: SubjectPaperSpec[];
  edxPapers: SubjectPaperSpec[];
  description: string;
}

export interface RevisionBlock {
  heading: string;
  summary: string;
  points?: string[];
  comparison?: {
    headers: [string, string, string];
    rows: [string, string, string][];
  };
  formula?: {
    label: string;
    expression: string;
    example: string;
  };
  diagram?: {
    src: string;
    alt: string;
    caption?: string;
  };
  examinerTip?: string;
}

export interface FlashcardItem {
  id: string;
  topicId: string;
  front: string;
  back: string;
  category: 'Definition' | 'Formula' | 'Application' | 'Evaluation';
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  unitId: string;
  subjectKey?: SubjectKey;
  difficulty: 'Core' | 'Extended' | 'Case Study';
  caseContext?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  marks: number;
}

export interface SyllabusTopic {
  id: string;
  unitId: string;
  code: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  learningObjectives: string[];
  keyTerms: { term: string; definition: string }[];
  notes: RevisionBlock[];
  flashcards: FlashcardItem[];
  questions: QuizQuestion[];
}

export interface SyllabusUnit {
  id: string;
  number: number;
  title: string;
  description: string;
  topics: SyllabusTopic[];
}

export interface TopicProgressRecord {
  userId: string;
  topicId: string;
  unitId: string;
  notesRead: boolean;
  flashcardsMastered: number;
  flashcardsTotal: number;
  bestQuizScore: number;
  quizAttempts: number;
}

export interface MistakeRecord {
  id: string;
  userId: string;
  questionId: string;
  topicId: string;
  unitId: string;
  questionText: string;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  resolved: boolean;
  createdAtMs: number;
}

export interface StudentProfile {
  uid: string;
  displayName: string;
  targetExam: ExamCode;
  points: number;
  streak: number;
  lastPracticeDate: string;
  topicsMastered: number;
  quizzesCompleted: number;
}

export interface LeaderboardRow {
  uid: string;
  displayName: string;
  targetExam: ExamCode;
  points: number;
  streak: number;
  topicsMastered: number;
  quizzesCompleted: number;
}

export type PaperLinkSource =
  | 'PapaCambridge'
  | 'BestExamHelp'
  | 'PMT (Physics & Maths Tutor)'
  | 'Dynamic Papers';

export interface PaperVariantLinks {
  variant: string;
  qpUrl: string;
  msUrl: string;
  inUrl?: string;
  qpInlineUrl?: string;
  msInlineUrl?: string;
  inInlineUrl?: string;
  verified: boolean;
}

export interface ExamSeriesRow {
  series: string;
  codePrefix: string;
  variants: PaperVariantLinks[];
}

export interface PastPaperYearGroup {
  year: number;
  series: ExamSeriesRow[];
}

export interface PastPaperResponse {
  board: ExamBoard;
  subjectKey: SubjectKey;
  subjectCode: string;
  paper: string;
  source: PaperLinkSource;
  lastSyncedAt: string;
  newlyDiscoveredCount: number;
  years: PastPaperYearGroup[];
  attribution: string;
  archiveNote?: string;
}

export type CommunityResourceType = 'sheet' | 'file' | 'link';

export type CommunityResourceStatus = 'pending' | 'approved' | 'rejected';

export interface CommunityResourceRecord {
  id: string;
  authorId: string;
  authorName: string;
  subjectKey: SubjectKey;
  board: ExamBoard;
  resourceType: CommunityResourceType;
  title: string;
  description: string;
  content: string;
  externalUrl: string;
  fileUrl: string;
  fileName: string;
  fileSizeBytes: number;
  helpfulCount: number;
  status: CommunityResourceStatus;
  createdAtMs: number;
  updatedAtMs: number;
}

export type FeedbackCategory =
  | 'improvement'
  | 'bug'
  | 'content'
  | 'subject_request'
  | 'other';

export type FeedbackStatus = 'new' | 'reviewed' | 'planned' | 'resolved';

export interface FeedbackEntryRecord {
  id: string;
  authorId: string;
  authorName: string;
  authorEmail?: string;
  category: FeedbackCategory;
  message: string;
  pageContext: string;
  status: FeedbackStatus;
  createdAtMs: number;
  updatedAtMs: number;
}

export type FlashcardRating = 'again' | 'hard' | 'good' | 'easy';

export interface FlashcardReviewState {
  userId: string;
  cardId: string;
  topicId: string;
  /** Ease factor multiplied by 100 (130..350, default 250 = 2.50x). */
  ease: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  /** ISO YYYY-MM-DD when the card is next due for review. */
  dueDate: string;
  lastRating: FlashcardRating;
  mastered: boolean;
}

export type PaperAttemptStatus = 'completed' | 'in_progress';

export interface PaperAttemptRecord {
  userId: string;
  id: string;
  board: ExamBoard;
  subjectKey: SubjectKey;
  subjectCode: string;
  paper: string;
  year: number;
  series: string;
  variant: string;
  status: PaperAttemptStatus;
  score: number;
  maxScore: number;
  grade: string;
  notes: string;
  completedAtMs: number;
}

export interface UserPreferencesState {
  userId: string;
  gradeLevel: GradeLevel;
  bgPattern: BackgroundPattern;
  activeSubject: SubjectKey;
  enrolledSubjects: SubjectKey[];
  subjectBoards: Record<SubjectKey, ExamBoard>;
  onboardingComplete: boolean;
}

