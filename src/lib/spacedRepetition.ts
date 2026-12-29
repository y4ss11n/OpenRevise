import { getTodayDateString } from '../data/curriculum';
import type { FlashcardRating, FlashcardReviewState } from '../types/study';

export function addDaysToIsoDate(baseIso: string, days: number): string {
  const parts = baseIso.split('-').map(Number);
  const date =
    parts.length === 3 && parts.every((n) => Number.isFinite(n))
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date();
  date.setDate(date.getDate() + Math.max(0, Math.round(days)));
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatIntervalLabel(intervalDays: number, rating?: FlashcardRating): string {
  if (intervalDays <= 0 || rating === 'again') return 'Today';
  if (intervalDays === 1) return '1 day';
  if (intervalDays < 14) return `${intervalDays} days`;
  if (intervalDays < 60) return `${Math.round(intervalDays / 7)} wk`;
  return `${Math.round(intervalDays / 30)} mo`;
}

export function isCardDue(
  review: FlashcardReviewState | undefined,
  today: string = getTodayDateString()
): boolean {
  if (!review) return true;
  return !review.dueDate || review.dueDate <= today;
}

export function scheduleFlashcardReview(
  existing: FlashcardReviewState | undefined,
  params: {
    userId: string;
    cardId: string;
    topicId: string;
    rating: FlashcardRating;
    today?: string;
  }
): FlashcardReviewState {
  const today = params.today ?? getTodayDateString();
  const prevEase = existing ? Math.min(350, Math.max(130, existing.ease)) : 250;
  const prevInterval = existing ? Math.max(0, existing.intervalDays) : 0;
  const prevReps = existing ? Math.max(0, existing.reps) : 0;
  const prevLapses = existing ? Math.max(0, existing.lapses) : 0;

  let ease = prevEase;
  let intervalDays = prevInterval;
  let reps = prevReps;
  let lapses = prevLapses;
  let mastered = false;

  const easeFactor = prevEase / 100;

  switch (params.rating) {
    case 'again': {
      reps = 0;
      lapses = Math.min(10000, prevLapses + 1);
      intervalDays = 0;
      ease = Math.max(130, prevEase - 20);
      mastered = false;
      break;
    }
    case 'hard': {
      reps = Math.min(10000, prevReps + 1);
      intervalDays = prevReps === 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2));
      ease = Math.max(130, prevEase - 15);
      mastered = intervalDays >= 3;
      break;
    }
    case 'good': {
      reps = Math.min(10000, prevReps + 1);
      if (prevReps === 0) intervalDays = 1;
      else if (prevReps === 1) intervalDays = 4;
      else intervalDays = Math.max(2, Math.round(prevInterval * easeFactor));
      mastered = true;
      break;
    }
    case 'easy': {
      reps = Math.min(10000, prevReps + 1);
      if (prevReps === 0) intervalDays = 4;
      else if (prevReps === 1) intervalDays = 7;
      else intervalDays = Math.max(4, Math.round(prevInterval * easeFactor * 1.3));
      ease = Math.min(350, prevEase + 15);
      mastered = true;
      break;
    }
  }

  intervalDays = Math.max(0, Math.min(3650, intervalDays));

  return {
    userId: params.userId,
    cardId: params.cardId,
    topicId: params.topicId,
    ease: Math.round(ease),
    intervalDays,
    reps,
    lapses,
    dueDate: addDaysToIsoDate(today, intervalDays),
    lastRating: params.rating,
    mastered,
  };
}

export function previewIntervals(
  existing: FlashcardReviewState | undefined,
  today: string = getTodayDateString()
): Record<FlashcardRating, string> {
  const ratings: FlashcardRating[] = ['again', 'hard', 'good', 'easy'];
  const result = {} as Record<FlashcardRating, string>;
  for (const rating of ratings) {
    const next = scheduleFlashcardReview(existing, {
      userId: existing?.userId || 'guest',
      cardId: existing?.cardId || 'preview',
      topicId: existing?.topicId || 'preview',
      rating,
      today,
    });
    result[rating] = formatIntervalLabel(next.intervalDays, rating);
  }
  return result;
}
