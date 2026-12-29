const DAILY_ACTIVITY_KEY = 'openrevise_daily_activity_v1';
const DAILY_GOAL_XP_KEY = 'openrevise_daily_goal_xp_v1';
export const DAILY_ACTIVITY_EVENT = 'openrevise:daily-activity-updated';

export interface DailyActivitySnapshot {
  date: string;
  xpEarned: number;
  focusMinutes: number;
}

export function getLocalDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function emitUpdate() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DAILY_ACTIVITY_EVENT));
  }
}

export function readDailyActivity(): DailyActivitySnapshot {
  const today = getLocalDateKey();
  try {
    const raw = localStorage.getItem(DAILY_ACTIVITY_KEY);
    if (!raw) return { date: today, xpEarned: 0, focusMinutes: 0 };
    const parsed = JSON.parse(raw) as Partial<DailyActivitySnapshot>;
    if (parsed.date !== today) {
      return { date: today, xpEarned: 0, focusMinutes: 0 };
    }
    return {
      date: today,
      xpEarned: Math.max(0, Math.round(Number(parsed.xpEarned || 0))),
      focusMinutes: Math.max(0, Math.round(Number(parsed.focusMinutes || 0))),
    };
  } catch {
    return { date: today, xpEarned: 0, focusMinutes: 0 };
  }
}

function writeDailyActivity(next: DailyActivitySnapshot) {
  try {
    localStorage.setItem(DAILY_ACTIVITY_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota
  }
  emitUpdate();
}

export function addDailyXp(amount: number) {
  const safe = Math.round(Number.isFinite(amount) ? amount : 0);
  if (safe <= 0) return;
  const cur = readDailyActivity();
  writeDailyActivity({
    ...cur,
    xpEarned: cur.xpEarned + safe,
  });
}

export function addDailyFocusMinutes(minutes: number) {
  const safe = Math.round(Number.isFinite(minutes) ? minutes : 0);
  if (safe <= 0) return;
  const cur = readDailyActivity();
  writeDailyActivity({
    ...cur,
    focusMinutes: cur.focusMinutes + safe,
  });
}

export function readDailyGoalXp(): number {
  try {
    const val = Number(localStorage.getItem(DAILY_GOAL_XP_KEY));
    if (val === 30 || val === 60 || val === 120) return val;
    return 60;
  } catch {
    return 60;
  }
}

export function writeDailyGoalXp(goal: 30 | 60 | 120) {
  try {
    localStorage.setItem(DAILY_GOAL_XP_KEY, String(goal));
  } catch {
    // ignore storage quota
  }
  emitUpdate();
}
