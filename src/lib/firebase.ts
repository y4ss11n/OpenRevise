import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  BackgroundPattern,
  CommunityResourceRecord,
  CommunityResourceStatus,
  CommunityResourceType,
  ExamBoard,
  ExamCode,
  FeedbackCategory,
  FeedbackEntryRecord,
  FeedbackStatus,
  FlashcardRating,
  FlashcardReviewState,
  GradeLevel,
  LeaderboardRow,
  MistakeRecord,
  PaperAttemptRecord,
  PaperAttemptStatus,
  PlannerExam,
  PlannerTask,
  StudentProfile,
  SubjectKey,
  TopicProgressRecord,
  UserPreferencesState,
} from '../types/study';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function formatAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code || '')
      : '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed before completing.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled yet in Firebase Console (Authentication → Sign-in method → Email/Password).';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.';
    default:
      return error instanceof Error ? error.message : 'Unable to complete sign-in right now.';
  }
}

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signUpWithEmailPassword(
  email: string,
  password: string,
  displayName?: string
) {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanedName = (displayName || '').trim().slice(0, 80);
  if (cleanedName) {
    await updateProfile(cred.user, { displayName: cleanedName });
  }
  await sendEmailVerification(cred.user);
  return cred;
}

export async function signInWithEmailPassword(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function sendVerificationEmailToCurrentUser() {
  const current = auth.currentUser;
  if (!current) {
    throw new Error('Please sign in first.');
  }
  if (!current.emailVerified) {
    await sendEmailVerification(current);
  }
}

export async function sendPasswordReset(email: string) {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function signOutUser() {
  return signOut(auth);
}

const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const DATE_REGEX = /^(\d{4}-\d{2}-\d{2})?$/;

function clampInt(val: number, min: number, max: number): number {
  const rounded = Math.round(Number.isFinite(val) ? val : min);
  return Math.max(min, Math.min(max, rounded));
}

function sanitizeDisplayName(name: string): string {
  const trimmed = name.trim().slice(0, 80);
  return trimmed.length > 0 ? trimmed : 'Business Student';
}

function sanitizeId(id: string, maxLen: number): string {
  const cleaned = id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, maxLen);
  return ID_REGEX.test(cleaned) ? cleaned : 'item';
}

const VALID_EXAMS = ['CAIE', 'EDX', '0450', '7115'];
function normalizeTargetExam(val: unknown): ExamCode {
  return VALID_EXAMS.includes(String(val)) ? String(val) : 'CAIE';
}

export async function loadOrCreateUserProfile(
  uid: string,
  fallbackName: string,
  localFallback?: Partial<StudentProfile>
): Promise<StudentProfile> {
  const safeUid = sanitizeId(uid, 128);
  const userRef = doc(db, 'users', safeUid);
  const leaderboardRef = doc(db, 'leaderboard', safeUid);
  const path = `users/${safeUid}`;

  try {
    const [snap, lbSnap] = await Promise.all([getDoc(userRef), getDoc(leaderboardRef)]);
    if (snap.exists()) {
      const data = snap.data();
      const guestPoints =
        localFallback?.uid === 'guest' ? clampInt(localFallback?.points ?? 0, 0, 1000000) : 0;
      const guestTopics =
        localFallback?.uid === 'guest' ? clampInt(localFallback?.topicsMastered ?? 0, 0, 1000) : 0;
      const guestQuizzes =
        localFallback?.uid === 'guest' ? clampInt(localFallback?.quizzesCompleted ?? 0, 0, 100000) : 0;
      const guestStreak =
        localFallback?.uid === 'guest' ? clampInt(localFallback?.streak ?? 0, 0, 3650) : 0;

      const remotePoints = clampInt(Number(data.points || 0), 0, 1000000);
      const remoteTopics = clampInt(Number(data.topicsMastered || 0), 0, 1000);
      const remoteQuizzes = clampInt(Number(data.quizzesCompleted || 0), 0, 100000);
      const remoteStreak = clampInt(Number(data.streak || 0), 0, 3650);

      const merged: StudentProfile = {
        uid: safeUid,
        displayName: sanitizeDisplayName(String(data.displayName || fallbackName)),
        targetExam: normalizeTargetExam(data.targetExam),
        points: Math.max(remotePoints, guestPoints),
        streak: Math.max(remoteStreak, guestStreak),
        lastPracticeDate: String(data.lastPracticeDate || localFallback?.lastPracticeDate || ''),
        topicsMastered: Math.max(remoteTopics, guestTopics),
        quizzesCompleted: Math.max(remoteQuizzes, guestQuizzes),
      };

      const needsRemoteSync =
        !lbSnap.exists() ||
        merged.points !== remotePoints ||
        merged.topicsMastered !== remoteTopics ||
        merged.quizzesCompleted !== remoteQuizzes ||
        merged.streak !== remoteStreak ||
        Number(lbSnap.data()?.points ?? -1) !== merged.points;

      if (needsRemoteSync) {
        const batch = writeBatch(db);
        batch.update(userRef, {
          displayName: merged.displayName,
          targetExam: merged.targetExam,
          points: merged.points,
          streak: merged.streak,
          lastPracticeDate: DATE_REGEX.test(merged.lastPracticeDate)
            ? merged.lastPracticeDate.slice(0, 20)
            : '',
          topicsMastered: merged.topicsMastered,
          quizzesCompleted: merged.quizzesCompleted,
          updatedAt: serverTimestamp(),
        });
        batch.set(
          leaderboardRef,
          {
            uid: safeUid,
            displayName: merged.displayName,
            targetExam: merged.targetExam,
            points: merged.points,
            streak: merged.streak,
            topicsMastered: merged.topicsMastered,
            quizzesCompleted: merged.quizzesCompleted,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
        await batch.commit();
      }

      return merged;
    }

    const initial: StudentProfile = {
      uid: safeUid,
      displayName: sanitizeDisplayName(
        localFallback?.displayName && localFallback.displayName !== 'Guest Student'
          ? localFallback.displayName
          : fallbackName
      ),
      targetExam: normalizeTargetExam(localFallback?.targetExam),
      points: clampInt(localFallback?.points ?? 0, 0, 1000000),
      streak: clampInt(localFallback?.streak ?? 0, 0, 3650),
      lastPracticeDate: DATE_REGEX.test(localFallback?.lastPracticeDate || '')
        ? localFallback?.lastPracticeDate || ''
        : '',
      topicsMastered: clampInt(localFallback?.topicsMastered ?? 0, 0, 1000),
      quizzesCompleted: clampInt(localFallback?.quizzesCompleted ?? 0, 0, 100000),
    };

    const batch = writeBatch(db);
    batch.set(userRef, {
      ...initial,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(leaderboardRef, {
      uid: safeUid,
      displayName: initial.displayName,
      targetExam: initial.targetExam,
      points: initial.points,
      streak: initial.streak,
      topicsMastered: initial.topicsMastered,
      quizzesCompleted: initial.quizzesCompleted,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return initial;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncUserProfileAndLeaderboard(
  profile: StudentProfile
): Promise<void> {
  const safeUid = sanitizeId(profile.uid, 128);
  const userRef = doc(db, 'users', safeUid);
  const leaderboardRef = doc(db, 'leaderboard', safeUid);
  const payload = {
    displayName: sanitizeDisplayName(profile.displayName),
    targetExam: normalizeTargetExam(profile.targetExam),
    points: clampInt(profile.points, 0, 1000000),
    streak: clampInt(profile.streak, 0, 3650),
    lastPracticeDate: DATE_REGEX.test(profile.lastPracticeDate)
      ? profile.lastPracticeDate.slice(0, 20)
      : '',
    topicsMastered: clampInt(profile.topicsMastered, 0, 1000),
    quizzesCompleted: clampInt(profile.quizzesCompleted, 0, 100000),
    updatedAt: serverTimestamp(),
  };

  try {
    const existingUser = await getDoc(userRef);
    const batch = writeBatch(db);
    if (existingUser.exists()) {
      batch.update(userRef, payload);
    } else {
      batch.set(userRef, {
        uid: safeUid,
        ...payload,
        createdAt: serverTimestamp(),
      });
    }
    batch.set(
      leaderboardRef,
      {
        uid: safeUid,
        displayName: payload.displayName,
        targetExam: payload.targetExam,
        points: payload.points,
        streak: payload.streak,
        topicsMastered: payload.topicsMastered,
        quizzesCompleted: payload.quizzesCompleted,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${safeUid}`);
  }
}

export async function fetchUserTopicProgress(
  uid: string
): Promise<Record<string, TopicProgressRecord>> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/topicProgress`;
  try {
    const q = query(
      collection(db, 'users', safeUid, 'topicProgress'),
      where('userId', '==', safeUid),
      limit(500)
    );
    const snap = await getDocs(q);
    const map: Record<string, TopicProgressRecord> = {};
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      map[docSnap.id] = {
        userId: safeUid,
        topicId: String(d.topicId || docSnap.id),
        unitId: String(d.unitId || 'unit1'),
        notesRead: Boolean(d.notesRead),
        flashcardsMastered: Number(d.flashcardsMastered || 0),
        flashcardsTotal: Number(d.flashcardsTotal || 0),
        bestQuizScore: Number(d.bestQuizScore || 0),
        quizAttempts: Number(d.quizAttempts || 0),
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTopicProgress(
  record: TopicProgressRecord
): Promise<void> {
  const safeUid = sanitizeId(record.userId, 128);
  const safeTopic = sanitizeId(record.topicId, 48);
  const safeUnit = sanitizeId(record.unitId, 24);
  const path = `users/${safeUid}/topicProgress/${safeTopic}`;
  const docRef = doc(db, 'users', safeUid, 'topicProgress', safeTopic);

  try {
    const existing = await getDoc(docRef);
    if (existing.exists()) {
      await updateDoc(docRef, {
        notesRead: Boolean(record.notesRead),
        flashcardsMastered: clampInt(record.flashcardsMastered, 0, 100),
        flashcardsTotal: clampInt(record.flashcardsTotal, 0, 100),
        bestQuizScore: clampInt(record.bestQuizScore, 0, 100),
        quizAttempts: clampInt(record.quizAttempts, 0, 10000),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        userId: safeUid,
        topicId: safeTopic,
        unitId: safeUnit,
        notesRead: Boolean(record.notesRead),
        flashcardsMastered: clampInt(record.flashcardsMastered, 0, 100),
        flashcardsTotal: clampInt(record.flashcardsTotal, 0, 100),
        bestQuizScore: clampInt(record.bestQuizScore, 0, 100),
        quizAttempts: clampInt(record.quizAttempts, 0, 10000),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserMistakes(uid: string): Promise<MistakeRecord[]> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/mistakes`;
  try {
    const q = query(
      collection(db, 'users', safeUid, 'mistakes'),
      where('userId', '==', safeUid),
      limit(100)
    );
    const snap = await getDocs(q);
    const list: MistakeRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: docSnap.id,
        userId: safeUid,
        questionId: String(d.questionId || docSnap.id),
        topicId: String(d.topicId || ''),
        unitId: String(d.unitId || ''),
        questionText: String(d.questionText || ''),
        selectedAnswer: String(d.selectedAnswer || ''),
        correctAnswer: String(d.correctAnswer || ''),
        explanation: String(d.explanation || ''),
        resolved: Boolean(d.resolved),
        createdAtMs: d.createdAt?.toMillis ? d.createdAt.toMillis() : Date.now(),
      });
    });
    return list.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveMistakeRecord(mistake: MistakeRecord): Promise<void> {
  const safeUid = sanitizeId(mistake.userId, 128);
  const safeId = sanitizeId(mistake.id, 64);
  const path = `users/${safeUid}/mistakes/${safeId}`;
  const docRef = doc(db, 'users', safeUid, 'mistakes', safeId);
  const safeSelected = mistake.selectedAnswer.trim().slice(0, 300) || 'No answer';

  try {
    const existing = await getDoc(docRef);
    if (existing.exists()) {
      await updateDoc(docRef, {
        selectedAnswer: safeSelected,
        resolved: Boolean(mistake.resolved),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        userId: safeUid,
        questionId: sanitizeId(mistake.questionId, 64),
        topicId: sanitizeId(mistake.topicId, 48),
        unitId: sanitizeId(mistake.unitId, 24),
        questionText: mistake.questionText.trim().slice(0, 600) || 'Question',
        selectedAnswer: safeSelected,
        correctAnswer: mistake.correctAnswer.trim().slice(0, 300) || 'Answer',
        explanation: mistake.explanation.trim().slice(0, 1000) || 'See mark scheme.',
        resolved: Boolean(mistake.resolved),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchLeaderboard(): Promise<LeaderboardRow[]> {
  const path = 'leaderboard';
  try {
    const q = query(
      collection(db, 'leaderboard'),
      where('points', '>=', 0),
      orderBy('points', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    const rows: LeaderboardRow[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      rows.push({
        uid: String(d.uid || docSnap.id),
        displayName: String(d.displayName || 'Student'),
        targetExam: normalizeTargetExam(d.targetExam),
        points: Number(d.points || 0),
        streak: Number(d.streak || 0),
        topicsMastered: Number(d.topicsMastered || 0),
        quizzesCompleted: Number(d.quizzesCompleted || 0),
      });
    });
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

const VALID_SUBJECT_KEYS: SubjectKey[] = [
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

const VALID_RESOURCE_TYPES: CommunityResourceType[] = ['sheet', 'file', 'link'];
const VALID_RESOURCE_STATUSES: CommunityResourceStatus[] = [
  'pending',
  'approved',
  'rejected',
];
const VALID_FEEDBACK_CATEGORIES: FeedbackCategory[] = [
  'improvement',
  'bug',
  'content',
  'subject_request',
  'other',
];
const VALID_FEEDBACK_STATUSES: FeedbackStatus[] = [
  'new',
  'reviewed',
  'planned',
  'resolved',
];

const COMMUNITY_FILE_URL_REGEX =
  /^\/api\/community\/files\/[a-zA-Z0-9_-]+\.(pdf|png|jpg|jpeg|webp|txt|md)$/;

function makeDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 18)
      : Math.random().toString(36).slice(2, 14);
  return sanitizeId(`${prefix}_${Date.now()}_${rand}`, 64);
}

function mapCommunityDoc(docSnap: {
  id: string;
  data: () => Record<string, unknown>;
}): CommunityResourceRecord {
  const d = docSnap.data();
  const rawSubject = String(d.subjectKey || 'maths') as SubjectKey;
  const rawType = String(d.resourceType || 'sheet') as CommunityResourceType;
  const rawStatus = String(d.status || 'pending') as CommunityResourceStatus;
  const createdAt = d.createdAt as { toMillis?: () => number } | undefined;
  const updatedAt = d.updatedAt as { toMillis?: () => number } | undefined;
  return {
    id: docSnap.id,
    authorId: String(d.authorId || ''),
    authorName: String(d.authorName || 'Student'),
    subjectKey: VALID_SUBJECT_KEYS.includes(rawSubject) ? rawSubject : 'maths',
    board: d.board === 'EDX' ? 'EDX' : 'CAIE',
    resourceType: VALID_RESOURCE_TYPES.includes(rawType) ? rawType : 'sheet',
    title: String(d.title || 'Untitled resource'),
    description: String(d.description || ''),
    content: String(d.content || ''),
    externalUrl: String(d.externalUrl || ''),
    fileUrl: String(d.fileUrl || ''),
    fileName: String(d.fileName || ''),
    fileSizeBytes: Number(d.fileSizeBytes || 0),
    helpfulCount: Number(d.helpfulCount || 0),
    status: VALID_RESOURCE_STATUSES.includes(rawStatus) ? rawStatus : 'pending',
    createdAtMs: createdAt?.toMillis ? createdAt.toMillis() : Date.now(),
    updatedAtMs: updatedAt?.toMillis ? updatedAt.toMillis() : Date.now(),
  };
}

export async function fetchCommunityResources(opts?: {
  userId?: string;
  asAdmin?: boolean;
}): Promise<CommunityResourceRecord[]> {
  const path = 'communityResources';
  try {
    if (opts?.asAdmin) {
      const snap = await getDocs(query(collection(db, 'communityResources'), limit(100)));
      const items: CommunityResourceRecord[] = [];
      snap.forEach((docSnap) => items.push(mapCommunityDoc(docSnap)));
      return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
    }

    const approvedSnapPromise = getDocs(
      query(
        collection(db, 'communityResources'),
        where('status', '==', 'approved'),
        limit(60)
      )
    );
    const mineSnapPromise = opts?.userId
      ? getDocs(
          query(
            collection(db, 'communityResources'),
            where('authorId', '==', sanitizeId(opts.userId, 128)),
            limit(30)
          )
        )
      : Promise.resolve(null);

    const [approvedSnap, mineSnap] = await Promise.all([
      approvedSnapPromise,
      mineSnapPromise,
    ]);
    const byId = new Map<string, CommunityResourceRecord>();
    approvedSnap.forEach((docSnap) => {
      const item = mapCommunityDoc(docSnap);
      byId.set(item.id, item);
    });
    if (mineSnap) {
      mineSnap.forEach((docSnap) => {
        const item = mapCommunityDoc(docSnap);
        byId.set(item.id, item);
      });
    }
    return Array.from(byId.values()).sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface CreateCommunityResourceInput {
  authorId: string;
  authorName: string;
  subjectKey: SubjectKey;
  board: ExamBoard;
  resourceType: CommunityResourceType;
  title: string;
  description: string;
  content?: string;
  externalUrl?: string;
  fileUrl?: string;
  fileName?: string;
  fileSizeBytes?: number;
  asAdmin?: boolean;
}

export async function createCommunityResource(
  input: CreateCommunityResourceInput
): Promise<CommunityResourceRecord> {
  const id = makeDocId('res');
  const safeAuthorId = sanitizeId(input.authorId, 128);
  const safeAuthorName = sanitizeDisplayName(input.authorName);
  const safeSubject: SubjectKey = VALID_SUBJECT_KEYS.includes(input.subjectKey)
    ? input.subjectKey
    : 'maths';
  const safeBoard: ExamBoard = input.board === 'EDX' ? 'EDX' : 'CAIE';
  const safeType: CommunityResourceType = VALID_RESOURCE_TYPES.includes(input.resourceType)
    ? input.resourceType
    : 'sheet';
  const safeTitle = input.title.trim().slice(0, 140);
  const safeDescription = input.description.trim().slice(0, 500);
  const safeContent =
    safeType === 'sheet' ? (input.content || '').trim().slice(0, 20000) : '';
  const rawUrl = (input.externalUrl || '').trim().slice(0, 500);
  const safeExternalUrl =
    safeType === 'link' && rawUrl.startsWith('https://') ? rawUrl : '';
  const rawFileUrl = (input.fileUrl || '').trim().slice(0, 200);
  const safeFileUrl =
    safeType === 'file' && COMMUNITY_FILE_URL_REGEX.test(rawFileUrl) ? rawFileUrl : '';
  const safeFileName = safeType === 'file' ? (input.fileName || '').trim().slice(0, 160) : '';
  const safeFileSize =
    safeType === 'file' ? clampInt(input.fileSizeBytes ?? 0, 0, 5242880) : 0;
  const initialStatus: CommunityResourceStatus = input.asAdmin ? 'approved' : 'pending';

  if (safeTitle.length < 3) {
    throw new Error('Title must be at least 3 characters long.');
  }
  if (safeType === 'sheet' && safeContent.length < 20) {
    throw new Error('Revision sheet content must be at least 20 characters.');
  }
  if (safeType === 'link' && safeExternalUrl.length < 10) {
    throw new Error('External link must start with https://');
  }
  if (safeType === 'file' && !safeFileUrl) {
    throw new Error('Please upload a supported file before posting.');
  }

  const path = `communityResources/${id}`;
  try {
    await setDoc(doc(db, 'communityResources', id), {
      id,
      authorId: safeAuthorId,
      authorName: safeAuthorName,
      subjectKey: safeSubject,
      board: safeBoard,
      resourceType: safeType,
      title: safeTitle,
      description: safeDescription,
      content: safeContent,
      externalUrl: safeExternalUrl,
      fileUrl: safeFileUrl,
      fileName: safeFileName,
      fileSizeBytes: safeFileSize,
      helpfulCount: 0,
      status: initialStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const now = Date.now();
    return {
      id,
      authorId: safeAuthorId,
      authorName: safeAuthorName,
      subjectKey: safeSubject,
      board: safeBoard,
      resourceType: safeType,
      title: safeTitle,
      description: safeDescription,
      content: safeContent,
      externalUrl: safeExternalUrl,
      fileUrl: safeFileUrl,
      fileName: safeFileName,
      fileSizeBytes: safeFileSize,
      helpfulCount: 0,
      status: initialStatus,
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCommunityResourceStatus(
  resourceId: string,
  status: CommunityResourceStatus
): Promise<void> {
  const safeId = sanitizeId(resourceId, 64);
  const safeStatus: CommunityResourceStatus = VALID_RESOURCE_STATUSES.includes(status)
    ? status
    : 'pending';
  const path = `communityResources/${safeId}`;
  try {
    await updateDoc(doc(db, 'communityResources', safeId), {
      status: safeStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCommunityResource(resourceId: string): Promise<void> {
  const safeId = sanitizeId(resourceId, 64);
  const path = `communityResources/${safeId}`;
  try {
    await deleteDoc(doc(db, 'communityResources', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function toggleCommunityVote(
  resourceId: string,
  userId: string
): Promise<{ voted: boolean; helpfulCount: number }> {
  const safeResId = sanitizeId(resourceId, 64);
  const safeUid = sanitizeId(userId, 128);
  const resRef = doc(db, 'communityResources', safeResId);
  const voteRef = doc(db, 'communityResources', safeResId, 'votes', safeUid);
  const path = `communityResources/${safeResId}/votes/${safeUid}`;

  try {
    const [resSnap, voteSnap] = await Promise.all([getDoc(resRef), getDoc(voteRef)]);
    if (!resSnap.exists()) {
      throw new Error('This resource no longer exists.');
    }
    const currentCount = clampInt(Number(resSnap.data().helpfulCount || 0), 0, 1000000);
    const batch = writeBatch(db);

    if (voteSnap.exists()) {
      const nextCount = Math.max(0, currentCount - 1);
      batch.delete(voteRef);
      batch.update(resRef, {
        helpfulCount: nextCount,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      return { voted: false, helpfulCount: nextCount };
    }

    const nextCount = Math.min(1000000, currentCount + 1);
    batch.set(voteRef, {
      userId: safeUid,
      resourceId: safeResId,
      createdAt: serverTimestamp(),
    });
    batch.update(resRef, {
      helpfulCount: nextCount,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return { voted: true, helpfulCount: nextCount };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserVotedResourceIds(
  resourceIds: string[],
  userId: string
): Promise<string[]> {
  const safeUid = sanitizeId(userId, 128);
  const slice = resourceIds.slice(0, 30);
  try {
    const checks = await Promise.all(
      slice.map(async (rid) => {
        const safeResId = sanitizeId(rid, 64);
        const snap = await getDoc(doc(db, 'communityResources', safeResId, 'votes', safeUid));
        return snap.exists() ? safeResId : null;
      })
    );
    return checks.filter((x): x is string => x !== null);
  } catch {
    return [];
  }
}

export async function submitFeedbackEntry(input: {
  authorId: string;
  authorName: string;
  authorEmail: string;
  category: FeedbackCategory;
  message: string;
  pageContext: string;
}): Promise<FeedbackEntryRecord> {
  const id = makeDocId('fb');
  const safeAuthorId = sanitizeId(input.authorId, 128);
  const safeAuthorName = sanitizeDisplayName(input.authorName);
  const safeAuthorEmail = input.authorEmail.trim().slice(0, 254);
  const safeCategory: FeedbackCategory = VALID_FEEDBACK_CATEGORIES.includes(input.category)
    ? input.category
    : 'improvement';
  const safeMessage = input.message.trim().slice(0, 2000);
  const safeContext = input.pageContext.trim().slice(0, 100);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeAuthorEmail)) {
    throw new Error('A verified email address on your signed-in account is required.');
  }
  if (safeMessage.length < 5) {
    throw new Error('Please write at least 5 characters of feedback.');
  }

  const path = `feedback/${id}`;
  try {
    await setDoc(doc(db, 'feedback', id), {
      id,
      authorId: safeAuthorId,
      authorName: safeAuthorName,
      authorEmail: safeAuthorEmail,
      category: safeCategory,
      message: safeMessage,
      pageContext: safeContext,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const now = Date.now();
    return {
      id,
      authorId: safeAuthorId,
      authorName: safeAuthorName,
      authorEmail: safeAuthorEmail,
      category: safeCategory,
      message: safeMessage,
      pageContext: safeContext,
      status: 'new',
      createdAtMs: now,
      updatedAtMs: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchFeedbackEntries(
  userId: string,
  asAdmin: boolean
): Promise<FeedbackEntryRecord[]> {
  const path = 'feedback';
  const safeUid = sanitizeId(userId, 128);
  try {
    const q = asAdmin
      ? query(collection(db, 'feedback'), limit(100))
      : query(collection(db, 'feedback'), where('authorId', '==', safeUid), limit(50));
    const snap = await getDocs(q);
    const items: FeedbackEntryRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const rawCat = String(d.category || 'other') as FeedbackCategory;
      const rawStatus = String(d.status || 'new') as FeedbackStatus;
      items.push({
        id: docSnap.id,
        authorId: String(d.authorId || ''),
        authorName: String(d.authorName || 'Student'),
        authorEmail: typeof d.authorEmail === 'string' && d.authorEmail.trim() ? d.authorEmail.trim() : undefined,
        category: VALID_FEEDBACK_CATEGORIES.includes(rawCat) ? rawCat : 'other',
        message: String(d.message || ''),
        pageContext: String(d.pageContext || ''),
        status: VALID_FEEDBACK_STATUSES.includes(rawStatus) ? rawStatus : 'new',
        createdAtMs: d.createdAt?.toMillis ? d.createdAt.toMillis() : Date.now(),
        updatedAtMs: d.updatedAt?.toMillis ? d.updatedAt.toMillis() : Date.now(),
      });
    });
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateFeedbackStatus(
  feedbackId: string,
  status: FeedbackStatus
): Promise<void> {
  const safeId = sanitizeId(feedbackId, 64);
  const safeStatus: FeedbackStatus = VALID_FEEDBACK_STATUSES.includes(status) ? status : 'new';
  const path = `feedback/${safeId}`;
  try {
    await updateDoc(doc(db, 'feedback', safeId), {
      status: safeStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteFeedbackEntry(feedbackId: string): Promise<void> {
  const safeId = sanitizeId(feedbackId, 64);
  const path = `feedback/${safeId}`;
  try {
    await deleteDoc(doc(db, 'feedback', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllStudentProfiles(): Promise<StudentProfile[]> {
  const path = 'users';
  try {
    const q = query(collection(db, 'users'), limit(200));
    const snap = await getDocs(q);
    const list: StudentProfile[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        uid: String(d.uid || docSnap.id),
        displayName: String(d.displayName || 'Student'),
        targetExam: normalizeTargetExam(d.targetExam),
        points: Number(d.points || 0),
        streak: Number(d.streak || 0),
        lastPracticeDate: String(d.lastPracticeDate || ''),
        topicsMastered: Number(d.topicsMastered || 0),
        quizzesCompleted: Number(d.quizzesCompleted || 0),
      });
    });
    return list.sort((a, b) => b.points - a.points);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminStudentTopicProgress(
  studentUid: string
): Promise<TopicProgressRecord[]> {
  const safeUid = sanitizeId(studentUid, 128);
  const path = `users/${safeUid}/topicProgress`;
  try {
    const q = query(collection(db, 'users', safeUid, 'topicProgress'), limit(200));
    const snap = await getDocs(q);
    const list: TopicProgressRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        userId: safeUid,
        topicId: String(d.topicId || docSnap.id),
        unitId: String(d.unitId || 'unit1'),
        notesRead: Boolean(d.notesRead),
        flashcardsMastered: Number(d.flashcardsMastered || 0),
        flashcardsTotal: Number(d.flashcardsTotal || 0),
        bestQuizScore: Number(d.bestQuizScore || 0),
        quizAttempts: Number(d.quizAttempts || 0),
      });
    });
    return list.sort((a, b) => b.bestQuizScore - a.bestQuizScore);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

const VALID_GRADES: GradeLevel[] = ['9', '10', '11'];
const VALID_BG_PATTERNS: BackgroundPattern[] = ['dots', 'grid', 'aura', 'clean'];
const VALID_FLASHCARD_RATINGS: FlashcardRating[] = ['again', 'hard', 'good', 'easy'];
const FULL_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function sanitizeSubjectKey(val: unknown): SubjectKey {
  const s = String(val || 'maths') as SubjectKey;
  return VALID_SUBJECT_KEYS.includes(s) ? s : 'maths';
}

function sanitizeIsoDateOrEmpty(val: unknown): string {
  const s = String(val || '').slice(0, 20);
  return DATE_REGEX.test(s) ? s : '';
}

function sanitizeFullIsoDate(val: unknown): string {
  const s = String(val || '').slice(0, 20);
  if (FULL_DATE_REGEX.test(s)) return s;
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export async function fetchUserPreferences(
  uid: string
): Promise<UserPreferencesState | null> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/preferences/settings`;
  try {
    const snap = await getDoc(doc(db, 'users', safeUid, 'preferences', 'settings'));
    if (!snap.exists()) return null;
    const d = snap.data();
    const rawCsv = String(d.enrolledSubjectsCsv || '');
    const enrolled = Array.from(
      new Set(
        rawCsv
          .split(',')
          .map((item) => item.trim() as SubjectKey)
          .filter((item) => VALID_SUBJECT_KEYS.includes(item))
      )
    );
    const subjectBoards = {} as Record<SubjectKey, ExamBoard>;
    for (const sk of VALID_SUBJECT_KEYS) {
      subjectBoards[sk] = sk === 'maths' ? 'EDX' : 'CAIE';
    }
    try {
      const parsed = JSON.parse(String(d.subjectBoardsJson || '{}')) as Record<string, unknown>;
      for (const sk of VALID_SUBJECT_KEYS) {
        if (parsed[sk] === 'CAIE' || parsed[sk] === 'EDX') {
          subjectBoards[sk] = parsed[sk];
        }
      }
    } catch {
      // fallback to defaults
    }

    const gradeRaw = String(d.gradeLevel || '10') as GradeLevel;
    const bgRaw = String(d.bgPattern || 'dots') as BackgroundPattern;
    return {
      userId: safeUid,
      gradeLevel: VALID_GRADES.includes(gradeRaw) ? gradeRaw : '10',
      bgPattern: VALID_BG_PATTERNS.includes(bgRaw) ? bgRaw : 'dots',
      activeSubject: sanitizeSubjectKey(d.activeSubject),
      enrolledSubjects: enrolled.length > 0 ? enrolled : ['maths', 'english', 'business'],
      subjectBoards,
      onboardingComplete: Boolean(d.onboardingComplete),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserPreferences(prefs: UserPreferencesState): Promise<void> {
  const safeUid = sanitizeId(prefs.userId, 128);
  const path = `users/${safeUid}/preferences/settings`;
  const enrolled = Array.from(
    new Set(prefs.enrolledSubjects.filter((s) => VALID_SUBJECT_KEYS.includes(s)))
  );
  const csv = (enrolled.length > 0 ? enrolled : ['maths', 'english', 'business'])
    .join(',')
    .slice(0, 400);
  const compactBoards: Record<string, ExamBoard> = {};
  for (const sk of VALID_SUBJECT_KEYS) {
    const val = prefs.subjectBoards[sk];
    if (val === 'CAIE' || val === 'EDX') {
      compactBoards[sk] = val;
    }
  }
  const boardsJson = JSON.stringify(compactBoards).slice(0, 1000);
  const payload = {
    userId: safeUid,
    gradeLevel: VALID_GRADES.includes(prefs.gradeLevel) ? prefs.gradeLevel : '10',
    bgPattern: VALID_BG_PATTERNS.includes(prefs.bgPattern) ? prefs.bgPattern : 'dots',
    activeSubject: sanitizeSubjectKey(prefs.activeSubject),
    enrolledSubjectsCsv: csv,
    subjectBoardsJson: boardsJson,
    onboardingComplete: Boolean(prefs.onboardingComplete),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, 'users', safeUid, 'preferences', 'settings');
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        gradeLevel: payload.gradeLevel,
        bgPattern: payload.bgPattern,
        activeSubject: payload.activeSubject,
        enrolledSubjectsCsv: payload.enrolledSubjectsCsv,
        subjectBoardsJson: payload.subjectBoardsJson,
        onboardingComplete: payload.onboardingComplete,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPlannerTasks(uid: string): Promise<PlannerTask[]> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/plannerTasks`;
  try {
    const q = query(
      collection(db, 'users', safeUid, 'plannerTasks'),
      where('userId', '==', safeUid),
      limit(150)
    );
    const snap = await getDocs(q);
    const list: PlannerTask[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: String(d.id || docSnap.id),
        subjectKey: sanitizeSubjectKey(d.subjectKey),
        title: String(d.title || 'Revision task'),
        dueDate: sanitizeIsoDateOrEmpty(d.dueDate),
        priority: d.priority === 'high' ? 'high' : 'normal',
        completed: Boolean(d.completed),
        createdAtMs: Number(d.createdAtMs || 0),
      });
    });
    return list.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePlannerTask(uid: string, task: PlannerTask): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const safeId = sanitizeId(task.id, 64);
  const path = `users/${safeUid}/plannerTasks/${safeId}`;
  const safeTitle = task.title.trim().slice(0, 160) || 'Revision task';
  const ref = doc(db, 'users', safeUid, 'plannerTasks', safeId);

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        subjectKey: sanitizeSubjectKey(task.subjectKey),
        title: safeTitle,
        dueDate: sanitizeIsoDateOrEmpty(task.dueDate),
        priority: task.priority === 'high' ? 'high' : 'normal',
        completed: Boolean(task.completed),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: safeUid,
        id: safeId,
        subjectKey: sanitizeSubjectKey(task.subjectKey),
        title: safeTitle,
        dueDate: sanitizeIsoDateOrEmpty(task.dueDate),
        priority: task.priority === 'high' ? 'high' : 'normal',
        completed: Boolean(task.completed),
        createdAtMs: clampInt(task.createdAtMs || Date.now(), 0, 9999999999999),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePlannerTaskRemote(uid: string, taskId: string): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const safeId = sanitizeId(taskId, 64);
  const path = `users/${safeUid}/plannerTasks/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'plannerTasks', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchPlannerExams(uid: string): Promise<PlannerExam[]> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/plannerExams`;
  try {
    const q = query(
      collection(db, 'users', safeUid, 'plannerExams'),
      where('userId', '==', safeUid),
      limit(60)
    );
    const snap = await getDocs(q);
    const list: PlannerExam[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: String(d.id || docSnap.id),
        subjectKey: sanitizeSubjectKey(d.subjectKey),
        paperLabel: String(d.paperLabel || 'Exam Paper'),
        examDate: sanitizeFullIsoDate(d.examDate),
      });
    });
    return list.sort((a, b) => a.examDate.localeCompare(b.examDate));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePlannerExam(uid: string, exam: PlannerExam): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const safeId = sanitizeId(exam.id, 64);
  const path = `users/${safeUid}/plannerExams/${safeId}`;
  const ref = doc(db, 'users', safeUid, 'plannerExams', safeId);

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        subjectKey: sanitizeSubjectKey(exam.subjectKey),
        paperLabel: exam.paperLabel.trim().slice(0, 80) || 'Exam Paper',
        examDate: sanitizeFullIsoDate(exam.examDate),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: safeUid,
        id: safeId,
        subjectKey: sanitizeSubjectKey(exam.subjectKey),
        paperLabel: exam.paperLabel.trim().slice(0, 80) || 'Exam Paper',
        examDate: sanitizeFullIsoDate(exam.examDate),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePlannerExamRemote(uid: string, examId: string): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const safeId = sanitizeId(examId, 64);
  const path = `users/${safeUid}/plannerExams/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'plannerExams', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchFlashcardReviews(
  uid: string
): Promise<Record<string, FlashcardReviewState>> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/flashcardReviews`;
  try {
    const q = query(
      collection(db, 'users', safeUid, 'flashcardReviews'),
      where('userId', '==', safeUid),
      limit(500)
    );
    const snap = await getDocs(q);
    const map: Record<string, FlashcardReviewState> = {};
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const rawRating = String(d.lastRating || 'good') as FlashcardRating;
      map[docSnap.id] = {
        userId: safeUid,
        cardId: String(d.cardId || docSnap.id),
        topicId: String(d.topicId || ''),
        ease: clampInt(Number(d.ease || 250), 130, 350),
        intervalDays: clampInt(Number(d.intervalDays || 0), 0, 3650),
        reps: clampInt(Number(d.reps || 0), 0, 10000),
        lapses: clampInt(Number(d.lapses || 0), 0, 10000),
        dueDate: sanitizeFullIsoDate(d.dueDate),
        lastRating: VALID_FLASHCARD_RATINGS.includes(rawRating) ? rawRating : 'good',
        mastered: Boolean(d.mastered),
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveFlashcardReview(
  review: FlashcardReviewState
): Promise<void> {
  const safeUid = sanitizeId(review.userId, 128);
  const safeCardId = sanitizeId(review.cardId, 64);
  const safeTopicId = sanitizeId(review.topicId, 48);
  const path = `users/${safeUid}/flashcardReviews/${safeCardId}`;
  const ref = doc(db, 'users', safeUid, 'flashcardReviews', safeCardId);
  const safeRating: FlashcardRating = VALID_FLASHCARD_RATINGS.includes(review.lastRating)
    ? review.lastRating
    : 'good';

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        ease: clampInt(review.ease, 130, 350),
        intervalDays: clampInt(review.intervalDays, 0, 3650),
        reps: clampInt(review.reps, 0, 10000),
        lapses: clampInt(review.lapses, 0, 10000),
        dueDate: sanitizeFullIsoDate(review.dueDate),
        lastRating: safeRating,
        mastered: Boolean(review.mastered),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: safeUid,
        cardId: safeCardId,
        topicId: safeTopicId,
        ease: clampInt(review.ease, 130, 350),
        intervalDays: clampInt(review.intervalDays, 0, 3650),
        reps: clampInt(review.reps, 0, 10000),
        lapses: clampInt(review.lapses, 0, 10000),
        dueDate: sanitizeFullIsoDate(review.dueDate),
        lastRating: safeRating,
        mastered: Boolean(review.mastered),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPaperAttempts(
  uid: string
): Promise<Record<string, PaperAttemptRecord>> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}/paperAttempts`;
  try {
    const q = query(
      collection(db, 'users', safeUid, 'paperAttempts'),
      where('userId', '==', safeUid),
      limit(300)
    );
    const snap = await getDocs(q);
    const map: Record<string, PaperAttemptRecord> = {};
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const status: PaperAttemptStatus =
        d.status === 'in_progress' ? 'in_progress' : 'completed';
      map[docSnap.id] = {
        userId: safeUid,
        id: String(d.id || docSnap.id),
        board: d.board === 'EDX' ? 'EDX' : 'CAIE',
        subjectKey: sanitizeSubjectKey(d.subjectKey),
        subjectCode: String(d.subjectCode || '').slice(0, 12),
        paper: String(d.paper || '1').slice(0, 16),
        year: clampInt(Number(d.year || 2025), 2000, 2035),
        series: String(d.series || '').slice(0, 32),
        variant: String(d.variant || '1').slice(0, 16),
        status,
        score: clampInt(Number(d.score || 0), 0, 300),
        maxScore: clampInt(Number(d.maxScore || 80), 1, 300),
        grade: String(d.grade || '').slice(0, 4),
        notes: String(d.notes || '').slice(0, 400),
        completedAtMs: Number(d.completedAtMs || 0),
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePaperAttempt(attempt: PaperAttemptRecord): Promise<void> {
  const safeUid = sanitizeId(attempt.userId, 128);
  const safeId = sanitizeId(attempt.id, 96);
  const path = `users/${safeUid}/paperAttempts/${safeId}`;
  const safeMax = clampInt(attempt.maxScore, 1, 300);
  const safeScore = clampInt(attempt.score, 0, safeMax);
  const status: PaperAttemptStatus =
    attempt.status === 'in_progress' ? 'in_progress' : 'completed';
  const ref = doc(db, 'users', safeUid, 'paperAttempts', safeId);

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        status,
        score: safeScore,
        maxScore: safeMax,
        grade: attempt.grade.trim().slice(0, 4),
        notes: attempt.notes.trim().slice(0, 400),
        completedAtMs: clampInt(attempt.completedAtMs || Date.now(), 0, 9999999999999),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: safeUid,
        id: safeId,
        board: attempt.board === 'EDX' ? 'EDX' : 'CAIE',
        subjectKey: sanitizeSubjectKey(attempt.subjectKey),
        subjectCode: attempt.subjectCode.trim().slice(0, 12) || '0000',
        paper: attempt.paper.trim().slice(0, 16) || '1',
        year: clampInt(attempt.year, 2000, 2035),
        series: attempt.series.trim().slice(0, 32) || 'Series',
        variant: attempt.variant.trim().slice(0, 16) || '1',
        status,
        score: safeScore,
        maxScore: safeMax,
        grade: attempt.grade.trim().slice(0, 4),
        notes: attempt.notes.trim().slice(0, 400),
        completedAtMs: clampInt(attempt.completedAtMs || Date.now(), 0, 9999999999999),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePaperAttemptRemote(
  uid: string,
  attemptId: string
): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const safeId = sanitizeId(attemptId, 96);
  const path = `users/${safeUid}/paperAttempts/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'paperAttempts', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface UserNotificationItem {
  key: string;
  kind: 'community' | 'feedback';
  status: string;
  title: string;
  subtitle: string;
  updatedAtMs: number;
  targetTab: 'community' | 'feedback';
}

export async function fetchUserNotifications(
  uid: string
): Promise<UserNotificationItem[]> {
  const safeUid = sanitizeId(uid, 128);
  try {
    const [resSnap, fbSnap] = await Promise.all([
      getDocs(
        query(
          collection(db, 'communityResources'),
          where('authorId', '==', safeUid),
          limit(30)
        )
      ),
      getDocs(
        query(
          collection(db, 'feedback'),
          where('authorId', '==', safeUid),
          limit(30)
        )
      ),
    ]);

    const items: UserNotificationItem[] = [];

    resSnap.forEach((docSnap) => {
      const data = mapCommunityDoc(docSnap);
      if (data.status === 'approved' || data.status === 'rejected') {
        items.push({
          key: `community_${data.id}_${data.status}`,
          kind: 'community',
          status: data.status,
          title:
            data.status === 'approved'
              ? `Approved: ${data.title}`
              : `Needs changes: ${data.title}`,
          subtitle:
            data.status === 'approved'
              ? 'Your shared study material is now live in Community.'
              : 'Your community submission was not approved during review.',
          updatedAtMs: data.updatedAtMs,
          targetTab: 'community',
        });
      }
    });

    fbSnap.forEach((docSnap) => {
      const d = docSnap.data();
      const status = String(d.status || 'new');
      if (status !== 'new') {
        const updatedAt = d.updatedAt as { toMillis?: () => number } | undefined;
        const msg = String(d.message || '').trim();
        const snippet = msg.length > 64 ? `${msg.slice(0, 61)}...` : msg;
        const label =
          status === 'resolved'
            ? 'Feedback resolved'
            : status === 'planned'
            ? 'Feedback planned'
            : 'Feedback reviewed';
        items.push({
          key: `feedback_${docSnap.id}_${status}`,
          kind: 'feedback',
          status,
          title: label,
          subtitle: snippet || 'Status updated on your feedback message.',
          updatedAtMs: updatedAt?.toMillis ? updatedAt.toMillis() : Date.now(),
          targetTab: 'feedback',
        });
      }
    });

    return items.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (err) {
    console.warn('Unable to load notifications:', err);
    return [];
  }
}

async function deleteOwnedSubcollection(
  uid: string,
  subcollectionName: string
): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const colRef = collection(db, 'users', safeUid, subcollectionName);
  const q = query(colRef, where('userId', '==', safeUid), limit(400));
  const snap = await getDocs(q);
  if (snap.empty) return;
  const batch = writeBatch(db);
  snap.forEach((docSnap) => batch.delete(docSnap.ref));
  await batch.commit();
}

export async function deleteAllUserDataAndAccount(): Promise<{
  ok: boolean;
  requiresRecentLogin?: boolean;
  error?: string;
}> {
  const current = auth.currentUser;
  if (!current) {
    return { ok: false, error: 'You are not signed in.' };
  }
  const safeUid = sanitizeId(current.uid, 128);

  try {
    // Delete owned subcollections before removing profile & auth account
    await Promise.allSettled([
      deleteOwnedSubcollection(safeUid, 'topicProgress'),
      deleteOwnedSubcollection(safeUid, 'mistakes'),
      deleteOwnedSubcollection(safeUid, 'plannerTasks'),
      deleteOwnedSubcollection(safeUid, 'plannerExams'),
      deleteOwnedSubcollection(safeUid, 'flashcardReviews'),
      deleteOwnedSubcollection(safeUid, 'paperAttempts'),
    ]);

    try {
      await deleteDoc(doc(db, 'users', safeUid, 'preferences', 'settings'));
    } catch {
      // ignore if doc does not exist
    }

    try {
      await deleteDoc(doc(db, 'leaderboard', safeUid));
    } catch {
      // ignore if doc does not exist
    }

    try {
      await deleteDoc(doc(db, 'users', safeUid));
    } catch {
      // ignore if doc does not exist
    }

    await deleteUser(current);
    return { ok: true };
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code || '')
        : '';
    if (code === 'auth/requires-recent-login') {
      return {
        ok: false,
        requiresRecentLogin: true,
        error:
          'Your cloud study records were removed. For security, please sign out, sign back in, and click Delete Account once more to remove your login.',
      };
    }
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to delete account right now. Please try again.',
    };
  }
}


