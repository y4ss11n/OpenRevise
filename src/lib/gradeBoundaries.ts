import type { ExamBoard } from '../types/study';

export interface GradeThreshold {
  grade: string;
  minPct: number;
}

/**
 * Typical indicative percentage boundaries used as a starting point.
 * Official thresholds shift slightly each exam series, so students can
 * also customize them directly in the Grade Boundary Calculator.
 */
export const DEFAULT_CAIE_BOUNDARIES: GradeThreshold[] = [
  { grade: 'A*', minPct: 85 },
  { grade: 'A', minPct: 75 },
  { grade: 'B', minPct: 65 },
  { grade: 'C', minPct: 55 },
  { grade: 'D', minPct: 45 },
  { grade: 'E', minPct: 35 },
  { grade: 'F', minPct: 25 },
  { grade: 'G', minPct: 15 },
];

export const DEFAULT_EDX_BOUNDARIES: GradeThreshold[] = [
  { grade: '9', minPct: 85 },
  { grade: '8', minPct: 76 },
  { grade: '7', minPct: 68 },
  { grade: '6', minPct: 59 },
  { grade: '5', minPct: 50 },
  { grade: '4', minPct: 41 },
  { grade: '3', minPct: 32 },
  { grade: '2', minPct: 23 },
  { grade: '1', minPct: 14 },
];

export function getDefaultBoundaries(board: ExamBoard): GradeThreshold[] {
  return (board === 'EDX' ? DEFAULT_EDX_BOUNDARIES : DEFAULT_CAIE_BOUNDARIES).map((b) => ({
    ...b,
  }));
}

export function estimateGradeFromPct(
  pct: number,
  board: ExamBoard,
  customBoundaries?: GradeThreshold[]
): { grade: string; nextGrade: string | null; pctToNext: number } {
  const safePct = Math.max(0, Math.min(100, pct));
  const sorted = [...(customBoundaries ?? getDefaultBoundaries(board))].sort(
    (a, b) => b.minPct - a.minPct
  );

  for (let i = 0; i < sorted.length; i++) {
    if (safePct >= sorted[i].minPct) {
      const next = i > 0 ? sorted[i - 1] : null;
      return {
        grade: sorted[i].grade,
        nextGrade: next ? next.grade : null,
        pctToNext: next ? Math.max(0, Math.ceil(next.minPct - safePct)) : 0,
      };
    }
  }

  const lowest = sorted[sorted.length - 1];
  return {
    grade: 'U',
    nextGrade: lowest ? lowest.grade : null,
    pctToNext: lowest ? Math.max(0, Math.ceil(lowest.minPct - safePct)) : 0,
  };
}

export function estimateGrade(
  score: number,
  maxScore: number,
  board: ExamBoard,
  customBoundaries?: GradeThreshold[]
): { pct: number; grade: string; nextGrade: string | null; pctToNext: number } {
  if (!Number.isFinite(maxScore) || maxScore <= 0) {
    return { pct: 0, grade: 'U', nextGrade: null, pctToNext: 0 };
  }
  const safeScore = Math.max(0, Math.min(maxScore, score));
  const pct = Math.round((safeScore / maxScore) * 100);
  const res = estimateGradeFromPct(pct, board, customBoundaries);
  return { pct, ...res };
}

export function makePaperAttemptId(params: {
  board: ExamBoard;
  subjectCode: string;
  paper: string;
  year: number;
  series: string;
  variant: string;
}): string {
  const raw = `${params.board}_${params.subjectCode}_p${params.paper}_${params.year}_${params.series}_v${params.variant}`
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 96);
  return raw || 'paper_attempt';
}

export function getGradeToneClass(grade: string): string {
  if (grade === 'A*' || grade === 'A' || grade === '9' || grade === '8' || grade === '7') {
    return 'status-success';
  }
  if (grade === 'B' || grade === 'C' || grade === '6' || grade === '5' || grade === '4') {
    return 'status-warn';
  }
  return 'bg-subtle border-hairline text-ink-2';
}
