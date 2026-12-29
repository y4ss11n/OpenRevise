import type { QuizQuestion } from '../types/study';

const STORAGE_KEY = 'openrevise_seen_questions_v1';

type SeenStore = Record<string, Record<string, string[]>>;

function readStore(): SeenStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as SeenStore;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(store: SeenStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function shuffleCopy<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Randomly reorders a question's four options using Fisher-Yates while
 * accurately updating `correctIndex` to track the moved correct option.
 */
export function shuffleQuestionOptions(question: QuizQuestion): QuizQuestion {
  const indices = shuffleCopy([0, 1, 2, 3]);
  const newOptions: [string, string, string, string] = [
    question.options[indices[0]],
    question.options[indices[1]],
    question.options[indices[2]],
    question.options[indices[3]],
  ];
  const newCorrectIndex = indices.indexOf(question.correctIndex) as 0 | 1 | 2 | 3;
  return {
    ...question,
    options: newOptions,
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : question.correctIndex,
  };
}

function dedupePool(pool: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  const out: QuizQuestion[] = [];
  for (const q of pool) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      out.push(q);
    }
  }
  return out;
}

export function getSeenQuestionIds(scopeKey: string, userId = 'guest'): Set<string> {
  const store = readStore();
  const list = store[userId]?.[scopeKey];
  return new Set(Array.isArray(list) ? list : []);
}

export function getUnseenCount(
  pool: QuizQuestion[],
  scopeKey: string,
  userId = 'guest'
): number {
  const uniquePool = dedupePool(pool);
  const seen = getSeenQuestionIds(scopeKey, userId);
  return uniquePool.filter((q) => !seen.has(q.id)).length;
}

export function resetSeenForScope(scopeKey: string, userId = 'guest'): void {
  const store = readStore();
  if (store[userId]) {
    delete store[userId][scopeKey];
    writeStore(store);
  }
}

export function markQuestionsSeen(
  questionIds: string[],
  scopeKeys: string[],
  userId = 'guest'
): void {
  if (questionIds.length === 0 || scopeKeys.length === 0) return;
  const store = readStore();
  if (!store[userId]) store[userId] = {};

  for (const key of scopeKeys) {
    const existing = new Set(store[userId][key] ?? []);
    for (const id of questionIds) {
      if (id) existing.add(id);
    }
    store[userId][key] = Array.from(existing);
  }

  writeStore(store);
}

/**
 * Picks up to `count` questions, strictly prioritising questions the student has NOT
 * seen yet in `scopeKey`. Once all questions in `pool` have been seen, resets that
 * scope's history cleanly so questions can be revisited in a fresh random order.
 */
export function pickUnseenFirst(
  pool: QuizQuestion[],
  count: number,
  scopeKey: string,
  userId = 'guest'
): { picked: QuizQuestion[]; poolExhaustedAndReset: boolean } {
  const uniquePool = dedupePool(pool);
  if (uniquePool.length === 0 || count <= 0) {
    return { picked: [], poolExhaustedAndReset: false };
  }

  const targetCount = Math.min(count, uniquePool.length);
  const seenSet = getSeenQuestionIds(scopeKey, userId);

  const unseen = shuffleCopy(uniquePool.filter((q) => !seenSet.has(q.id)));
  const alreadySeen = shuffleCopy(uniquePool.filter((q) => seenSet.has(q.id)));

  if (unseen.length >= targetCount) {
    return {
      picked: unseen.slice(0, targetCount),
      poolExhaustedAndReset: false,
    };
  }

  // All remaining unseen questions are used up; reset scope so the bank can cycle fresh
  resetSeenForScope(scopeKey, userId);

  if (unseen.length === 0) {
    return {
      picked: alreadySeen.slice(0, targetCount),
      poolExhaustedAndReset: true,
    };
  }

  const remainingNeeded = targetCount - unseen.length;
  const pickedIds = new Set(unseen.map((q) => q.id));
  const filler = alreadySeen.filter((q) => !pickedIds.has(q.id)).slice(0, remainingNeeded);

  return {
    picked: [...unseen, ...filler],
    poolExhaustedAndReset: true,
  };
}
