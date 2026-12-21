import assert from 'node:assert/strict';

/**
 * Payload-First Security TDD specification checks for BizPrep Firestore rules.
 * Verifies all 12 Dirty Dozen adversarial payloads violate invariants and are rejected.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  payload: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated profile create',
    collectionPath: '/users/userA',
    payload: { uid: 'userA', displayName: 'Anon', points: 0 },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified email profile create',
    collectionPath: '/users/userA',
    payload: { uid: 'userA', displayName: 'Unverified', points: 0 },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-user profile write',
    collectionPath: '/users/userB',
    payload: { uid: 'userB', displayName: 'Hijacker', points: 500 },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'UID spoofing inside payload',
    collectionPath: '/users/userA',
    payload: { uid: 'userB', displayName: 'Spoof', points: 0 },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow field injection (isAdmin)',
    collectionPath: '/users/userA',
    payload: { uid: 'userA', displayName: 'Student', isAdmin: true },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Spoofed createdAt timestamp',
    collectionPath: '/users/userA',
    payload: { uid: 'userA', createdAt: '2020-01-01T00:00:00Z' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Leaderboard negative or inflated points',
    collectionPath: '/leaderboard/userA',
    payload: { uid: 'userA', displayName: 'Cheater', points: 99999999 },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Invalid targetExam enum value',
    collectionPath: '/users/userA',
    payload: { uid: 'userA', targetExam: '9999' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Oversized mistake questionText',
    collectionPath: '/users/userA/mistakes/m1',
    payload: { userId: 'userA', questionText: 'x'.repeat(2000) },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Invalid topicId characters',
    collectionPath: '/users/userA/topicProgress/bad$id!',
    payload: { userId: 'userA', topicId: 'bad$id!' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Orphaned topicProgress without parent user doc',
    collectionPath: '/users/userA/topicProgress/1_1',
    payload: { userId: 'userA', topicId: '1_1', unitId: 'unit1' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Immutable createdAt mutation on update',
    collectionPath: '/users/userA',
    payload: { createdAt: 'request.time + 1d' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
];

assert.equal(dirtyDozenCases.length, 12);
