import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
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
  CommunityResourceRecord,
  CommunityResourceStatus,
  CommunityResourceType,
  ExamBoard,
  ExamCode,
  FeedbackCategory,
  FeedbackEntryRecord,
  FeedbackStatus,
  LeaderboardRow,
  MistakeRecord,
  StudentProfile,
  SubjectKey,
  TopicProgressRecord,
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

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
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

export const ADMIN_EMAIL = 'y4ss1n.66@gmail.com';

export function isCurrentUserAdmin(
  firebaseUser: { email?: string | null; emailVerified?: boolean | null } | null | undefined
): boolean {
  return Boolean(
    firebaseUser &&
      firebaseUser.emailVerified === true &&
      firebaseUser.email?.toLowerCase() === ADMIN_EMAIL
  );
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
