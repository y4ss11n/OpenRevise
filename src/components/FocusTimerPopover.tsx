import { useCallback, useEffect, useRef, useState } from 'react';
import { BellOff, Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import {
  addDailyFocusMinutes,
  DAILY_ACTIVITY_EVENT,
  readDailyActivity,
} from '../lib/dailyGoal';
import { playTimerAlarm, primeTimerAlarm, stopTimerAlarm } from '../utils/alarmSound';

type TimerMode = 'focus' | 'break' | 'deep' | 'custom';

type TimerPreset = {
  id: Exclude<TimerMode, 'custom'>;
  label: string;
  minutes: number;
};

interface PersistedTimerState {
  mode: TimerMode;
  durationSeconds: number;
  pausedRemainingSeconds: number;
  endTimeMs: number | null;
  startedAtMs: number | null;
  minutesLogged: number;
  running: boolean;
  justFinished: boolean;
}

const CUSTOM_TIMER_KEY = 'openrevise_custom_timer_v1';
const TIMER_STATE_KEY = 'openrevise_focus_timer_state_v1';
const TIMER_SYNC_EVENT = 'openrevise:focus-timer-updated';
const TIMER_TOGGLE_EVENT = 'openrevise:focus-timer-toggle';
const BULB_POS_KEY = 'openrevise_bulb_pos_v1';

const PRESETS: TimerPreset[] = [
  { id: 'focus', label: '25m Focus', minutes: 25 },
  { id: 'break', label: '5m Break', minutes: 5 },
  { id: 'deep', label: '50m Deep', minutes: 50 },
];

const DEFAULT_STATE: PersistedTimerState = {
  mode: 'focus',
  durationSeconds: PRESETS[0].minutes * 60,
  pausedRemainingSeconds: PRESETS[0].minutes * 60,
  endTimeMs: null,
  startedAtMs: null,
  minutesLogged: 0,
  running: false,
  justFinished: false,
};

function readSavedCustomTime(): { minutes: string; seconds: string } {
  try {
    const raw = window.localStorage.getItem(CUSTOM_TIMER_KEY);
    if (!raw) return { minutes: '45', seconds: '0' };
    const parsed = JSON.parse(raw) as { minutes?: number; seconds?: number };
    const m = Number.isFinite(parsed.minutes)
      ? Math.min(180, Math.max(0, Math.floor(parsed.minutes!)))
      : 45;
    const s = Number.isFinite(parsed.seconds)
      ? Math.min(59, Math.max(0, Math.floor(parsed.seconds!)))
      : 0;
    if (m === 0 && s === 0) return { minutes: '45', seconds: '0' };
    return { minutes: String(m), seconds: String(s) };
  } catch {
    return { minutes: '45', seconds: '0' };
  }
}

function readTimerState(): PersistedTimerState {
  try {
    const raw = window.localStorage.getItem(TIMER_STATE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedTimerState>;
    const durationSeconds =
      typeof parsed.durationSeconds === 'number' && parsed.durationSeconds >= 1
        ? Math.floor(parsed.durationSeconds)
        : DEFAULT_STATE.durationSeconds;
    const mode: TimerMode =
      parsed.mode === 'focus' ||
      parsed.mode === 'break' ||
      parsed.mode === 'deep' ||
      parsed.mode === 'custom'
        ? parsed.mode
        : 'focus';
    return {
      mode,
      durationSeconds,
      pausedRemainingSeconds:
        typeof parsed.pausedRemainingSeconds === 'number' && parsed.pausedRemainingSeconds >= 0
          ? Math.min(durationSeconds, Math.floor(parsed.pausedRemainingSeconds))
          : durationSeconds,
      endTimeMs: typeof parsed.endTimeMs === 'number' ? parsed.endTimeMs : null,
      startedAtMs: typeof parsed.startedAtMs === 'number' ? parsed.startedAtMs : null,
      minutesLogged:
        typeof parsed.minutesLogged === 'number' && parsed.minutesLogged >= 0
          ? Math.floor(parsed.minutesLogged)
          : 0,
      running: Boolean(parsed.running) && typeof parsed.endTimeMs === 'number',
      justFinished: Boolean(parsed.justFinished),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeTimerState(next: PersistedTimerState) {
  try {
    window.localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(next));
  } catch {
    // non-fatal
  }
  window.dispatchEvent(new CustomEvent(TIMER_SYNC_EVENT));
}

function getSecondsLeft(state: PersistedTimerState, nowMs = Date.now()): number {
  if (state.running && state.endTimeMs !== null) {
    return Math.max(0, Math.ceil((state.endTimeMs - nowMs) / 1000));
  }
  return state.pausedRemainingSeconds;
}

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function playGentleChime() {
  playTimerAlarm();
}

function lerpColor(a: [number, number, number], b: [number, number, number], t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * c);
  const g = Math.round(a[1] + (b[1] - a[1]) * c);
  const bl = Math.round(a[2] + (b[2] - a[2]) * c);
  return `rgb(${r}, ${g}, ${bl})`;
}

/**
 * Illustrated rounded lightbulb matching the muted cool blue-grey (OFF)
 * and warm golden-yellow with 5 radiating rays (ON / flashing) style.
 */
function CuteBulbSvg({
  litAmount,
  flashing,
  size = 44,
}: {
  litAmount: number;
  flashing: boolean;
  size?: number;
}) {
  const clamped = flashing ? 1 : Math.max(0, Math.min(1, litAmount));
  // Smooth blend from soft cool blue-grey (#a4b9bc) to warm golden-yellow (#fcbd1f)
  const glassFill = lerpColor([164, 185, 188], [252, 189, 31], clamped);
  const glassShade = lerpColor([144, 167, 171], [238, 162, 18], clamped);
  const filamentColor = flashing ? '#fffbe0' : lerpColor([244, 241, 224], [255, 250, 214], clamped);
  const showRays = flashing || clamped >= 0.72;
  const raysOpacity = flashing ? 1 : Math.min(1, (clamped - 0.7) / 0.3);

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 transition-transform ${
        flashing ? 'timer-bulb-flash-gold' : ''
      }`}
      style={{
        width: size,
        height: size,
        filter:
          clamped > 0.25 && !flashing
            ? `drop-shadow(0 0 ${Math.round(3 + clamped * 9)}px rgba(251, 191, 36, ${(clamped * 0.55).toFixed(2)}))`
            : undefined,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none">
        {/* 5 crisp golden-yellow rays radiating around top and sides */}
        {showRays && (
          <g
            stroke="#fbbf24"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={raysOpacity}
          >
            {/* Top vertical */}
            <line x1="32" y1="3.5" x2="32" y2="11.5" />
            {/* Top-left diagonal */}
            <line x1="12.5" y1="11.5" x2="18.2" y2="17.2" />
            {/* Top-right diagonal */}
            <line x1="51.5" y1="11.5" x2="45.8" y2="17.2" />
            {/* Left horizontal */}
            <line x1="5.5" y1="29.5" x2="13.5" y2="29.5" />
            {/* Right horizontal */}
            <line x1="50.5" y1="29.5" x2="58.5" y2="29.5" />
          </g>
        )}

        {/* Bulb glass dome */}
        <path
          d="M32 16.5C23.5 16.5 17 22.8 17 30.8c0 5.1 2.5 8.9 5.3 12.1 1.4 1.6 2.1 3.2 2.2 5.1h15c.1-1.9.8-3.5 2.2-5.1 2.8-3.2 5.3-7 5.3-12.1 0-8-6.5-14.3-15-14.3Z"
          fill={glassFill}
        />

        {/* Subtle warm/cool right-side contour shading */}
        <path
          d="M38.5 18.2c4.4 2.3 7.3 6.9 7.3 12.3 0 5.1-2.5 8.9-5.3 12.1-1.4 1.6-2.1 3.2-2.2 5.1h1.2c.1-1.9.8-3.5 2.2-5.1 2.8-3.2 5.3-7 5.3-12.1 0-5.8-3.4-10.7-8.5-12.3Z"
          fill={glassShade}
          opacity="0.55"
        />

        {/* Delicate cream-white curly 3-loop filament */}
        <path
          d="M28.6 47.6c0-4.2-.8-8.7-1.6-11.2-1.8-1-3.3-2.6-3-3.8.4-1.4 2.4-1 3.7.7 1.3 1.7 4.2 1.8 5.2-1.4.8-2.6-1.9-5.2-2.6-2.1-.6 2.8 1.5 5 4.2 4.8 2.6-.2 5.3-2 4.8-3.6-.5-1.5-2.6-.7-3.4 1.4-.9 2.5-.8 8.3-.7 15.2"
          stroke={filamentColor}
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Ridged rounded light-grey screw base (3 bands + bottom contact cap) */}
        <path d="M26 57.6c0-.9.8-1.4 2-1.4h8c1.2 0 2 .5 2 1.4 0 .9-2 3.1-6 3.1s-6-2.2-6-3.1Z" fill="#9ea3a6" />
        <rect x="24" y="47.2" width="16" height="3.2" rx="1.6" fill="#c9ccce" />
        <rect x="24.2" y="50.4" width="15.6" height="3.1" rx="1.55" fill="#b8bcbf" />
        <rect x="25.2" y="53.5" width="13.6" height="3" rx="1.5" fill="#c9ccce" />
        {/* Soft horizontal divider creases on screw base */}
        <line x1="25.6" y1="50.4" x2="38.4" y2="50.4" stroke="#9ea3a6" strokeWidth="0.65" opacity="0.65" />
        <line x1="26.2" y1="53.5" x2="37.8" y2="53.5" stroke="#9ea3a6" strokeWidth="0.65" opacity="0.65" />
      </svg>
    </span>
  );
}

interface BulbPosition {
  x: number;
  y: number;
}

const BULB_BUTTON_SIZE = 58;

function clampBulbPos(pos: BulbPosition): BulbPosition {
  const maxX = Math.max(8, window.innerWidth - BULB_BUTTON_SIZE - 8);
  const maxY = Math.max(8, window.innerHeight - BULB_BUTTON_SIZE - 26);
  return {
    x: Math.min(maxX, Math.max(8, pos.x)),
    y: Math.min(maxY, Math.max(8, pos.y)),
  };
}

function readBulbPosition(): BulbPosition {
  const fallback: BulbPosition = {
    x: typeof window !== 'undefined' ? Math.max(12, window.innerWidth - 82) : 24,
    y: 88,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(BULB_POS_KEY);
    if (!raw) return clampBulbPos(fallback);
    const parsed = JSON.parse(raw) as Partial<BulbPosition>;
    if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
      return clampBulbPos({ x: parsed.x, y: parsed.y });
    }
  } catch {
    // ignore storage errors
  }
  return clampBulbPos(fallback);
}

/**
 * Globally floating, freely draggable lightbulb widget synced with the Focus Timer.
 * Drag to move anywhere on screen; click/tap to open the Focus Timer popover.
 */
export function FloatingTimerBulb() {
  const [pos, setPos] = useState<BulbPosition>(() => readBulbPosition());
  const [dragging, setDragging] = useState(false);
  const [timerState, setTimerState] = useState<PersistedTimerState>(() => readTimerState());
  const [secondsLeft, setSecondsLeft] = useState(() => getSecondsLeft(readTimerState()));

  const dragMetaRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  // Sync live with FocusTimerPopover updates and cross-tab changes
  useEffect(() => {
    const sync = () => {
      const latest = readTimerState();
      setTimerState(latest);
      setSecondsLeft(getSecondsLeft(latest));
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === TIMER_STATE_KEY) sync();
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') sync();
    };
    window.addEventListener(TIMER_SYNC_EVENT, sync);
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', sync);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener(TIMER_SYNC_EVENT, sync);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', sync);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    if (!timerState.running) return;
    const id = window.setInterval(() => {
      const latest = readTimerState();
      setTimerState(latest);
      setSecondsLeft(getSecondsLeft(latest));
    }, 500);
    return () => window.clearInterval(id);
  }, [timerState.running]);

  // Keep inside viewport on window resize
  useEffect(() => {
    const onResize = () => {
      setPos((prev) => clampBulbPos(prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragMetaRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const meta = dragMetaRef.current;
    if (!meta || meta.pointerId !== e.pointerId) return;
    const dx = e.clientX - meta.startX;
    const dy = e.clientY - meta.startY;
    if (!meta.moved && Math.hypot(dx, dy) >= 6) {
      meta.moved = true;
    }
    if (meta.moved) {
      setPos(clampBulbPos({ x: meta.originX + dx, y: meta.originY + dy }));
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const meta = dragMetaRef.current;
    if (!meta || meta.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    dragMetaRef.current = null;
    setDragging(false);

    if (!meta.moved) {
      window.dispatchEvent(new CustomEvent(TIMER_TOGGLE_EVENT));
    } else {
      const next = clampBulbPos({
        x: meta.originX + (e.clientX - meta.startX),
        y: meta.originY + (e.clientY - meta.startY),
      });
      setPos(next);
      try {
        window.localStorage.setItem(BULB_POS_KEY, JSON.stringify(next));
      } catch {
        // non-fatal
      }
    }
  };

  const hasStarted =
    timerState.running ||
    timerState.justFinished ||
    secondsLeft < timerState.durationSeconds;

  const progress =
    timerState.durationSeconds > 0
      ? Math.max(
          0,
          Math.min(1, (timerState.durationSeconds - secondsLeft) / timerState.durationSeconds)
        )
      : 0;

  return (
    <div
      data-floating-timer-bulb="true"
      className="fixed z-60 flex flex-col items-center pointer-events-none select-none"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: `${BULB_BUTTON_SIZE}px`,
      }}
    >
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        aria-label={
          timerState.justFinished
            ? "Time's up! Click to open timer or drag to move bulb"
            : timerState.running
            ? `Timer running (${formatClock(secondsLeft)} left). Drag to move or click to open`
            : 'Floating timer lightbulb. Drag to move or click to open timer'
        }
        title="Drag to move · Click to open Focus Timer"
        className={`pointer-events-auto touch-none inline-flex items-center justify-center rounded-full transition-transform ${
          dragging ? 'cursor-grabbing scale-110' : 'cursor-grab hover:scale-105'
        }`}
        style={{
          width: `${BULB_BUTTON_SIZE}px`,
          height: `${BULB_BUTTON_SIZE}px`,
          filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.32))',
        }}
      >
        <CuteBulbSvg
          litAmount={timerState.justFinished ? 1 : progress}
          flashing={timerState.justFinished}
          size={54}
        />
      </button>

      {hasStarted && (
        <span
          className={`pointer-events-none mt-1 whitespace-nowrap px-2 py-1 rounded-md text-[10px] font-bold leading-none tabular-nums shadow-md backdrop-blur-sm ${
            timerState.justFinished
              ? 'bg-amber-400 text-slate-950'
              : 'bg-black/75 text-white border border-white/15'
          }`}
        >
          {timerState.justFinished ? "Time's up!" : formatClock(secondsLeft)}
        </span>
      )}
    </div>
  );
}

export function FocusTimerPopover({ darkHeader = false }: { darkHeader?: boolean }) {
  const [open, setOpen] = useState(false);
  const [timerState, setTimerState] = useState<PersistedTimerState>(() => readTimerState());
  const [secondsLeft, setSecondsLeft] = useState(() => getSecondsLeft(readTimerState()));
  const [customMinutes, setCustomMinutes] = useState(() => readSavedCustomTime().minutes);
  const [customSeconds, setCustomSeconds] = useState(() => readSavedCustomTime().seconds);
  const [customError, setCustomError] = useState<string | null>(null);
  const [todayMinutes, setTodayMinutes] = useState(() => readDailyActivity().focusMinutes);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const baseTitleRef = useRef<string | null>(null);

  const reconcileWithClock = useCallback(() => {
    const current = readTimerState();
    const now = Date.now();

    if (current.running && current.endTimeMs !== null) {
      const rem = Math.max(0, Math.ceil((current.endTimeMs - now) / 1000));
      const elapsedSec = Math.max(
        0,
        Math.min(
          current.durationSeconds,
          current.durationSeconds - rem
        )
      );

      // Log any full focus minutes that elapsed (even while the tab was hidden/in background!)
      let nextLogged = current.minutesLogged;
      if (current.mode !== 'break') {
        const totalExpectedMinutes =
          rem === 0
            ? Math.max(1, Math.round(current.durationSeconds / 60))
            : Math.floor(elapsedSec / 60);
        if (totalExpectedMinutes > current.minutesLogged) {
          const delta = totalExpectedMinutes - current.minutesLogged;
          addDailyFocusMinutes(delta);
          nextLogged = totalExpectedMinutes;
        }
      }

      if (rem <= 0) {
        const finishedState: PersistedTimerState = {
          ...current,
          pausedRemainingSeconds: 0,
          endTimeMs: null,
          running: false,
          justFinished: true,
          minutesLogged: nextLogged,
        };
        writeTimerState(finishedState);
        setTimerState(finishedState);
        setSecondsLeft(0);
        playGentleChime();
        return;
      }

      if (nextLogged !== current.minutesLogged) {
        const updated: PersistedTimerState = { ...current, minutesLogged: nextLogged };
        writeTimerState(updated);
        setTimerState(updated);
      } else {
        setTimerState(current);
      }
      setSecondsLeft(rem);
    } else {
      setTimerState(current);
      setSecondsLeft(current.pausedRemainingSeconds);
    }
  }, []);

  // Keep synced across Daily Goal updates
  useEffect(() => {
    const sync = () => setTodayMinutes(readDailyActivity().focusMinutes);
    window.addEventListener(DAILY_ACTIVITY_EVENT, sync);
    return () => window.removeEventListener(DAILY_ACTIVITY_EVENT, sync);
  }, []);

  // Keep synced across views, tabs, and background resume
  useEffect(() => {
    const syncTimer = () => {
      const latest = readTimerState();
      setTimerState(latest);
      setSecondsLeft(getSecondsLeft(latest));
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        reconcileWithClock();
      }
    };
    const onFocus = () => reconcileWithClock();
    const onStorage = (e: StorageEvent) => {
      if (e.key === TIMER_STATE_KEY) syncTimer();
    };

    window.addEventListener(TIMER_SYNC_EVENT, syncTimer);
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    // Run immediately in case the timer elapsed while page was closed
    reconcileWithClock();

    return () => {
      window.removeEventListener(TIMER_SYNC_EVENT, syncTimer);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reconcileWithClock]);

  // Live tick while running (driven by wall-clock endTimeMs, never drifts)
  useEffect(() => {
    if (!timerState.running) return;
    const id = window.setInterval(reconcileWithClock, 500);
    return () => window.clearInterval(id);
  }, [timerState.running, reconcileWithClock]);

  // Update browser tab title so user sees countdown/completion from other tabs
  useEffect(() => {
    if (baseTitleRef.current === null) {
      baseTitleRef.current = document.title.replace(/^(\d{2,}:\d{2}|Time's up!) · /, '');
    }
    const base = baseTitleRef.current || 'OpenRevise';
    if (timerState.running) {
      document.title = `${formatClock(secondsLeft)} · ${base}`;
    } else if (timerState.justFinished) {
      document.title = `Time's up! · ${base}`;
    } else if (document.title !== base && (document.title.includes("Time's up! · ") || /^\d{2,}:\d{2} · /.test(document.title))) {
      document.title = base;
    }
  }, [timerState.running, timerState.justFinished, secondsLeft]);

  useEffect(() => {
    const onToggle = () => {
      if (containerRef.current?.isConnected) {
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener(TIMER_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(TIMER_TOGGLE_EVENT, onToggle);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.('[data-floating-timer-bulb="true"]')) return;
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  const selectPreset = (next: TimerPreset) => {
    stopTimerAlarm();
    const total = next.minutes * 60;
    const updated: PersistedTimerState = {
      mode: next.id,
      durationSeconds: total,
      pausedRemainingSeconds: total,
      endTimeMs: null,
      startedAtMs: null,
      minutesLogged: 0,
      running: false,
      justFinished: false,
    };
    setCustomError(null);
    writeTimerState(updated);
    setTimerState(updated);
    setSecondsLeft(total);
  };

  const applyCustomTime = () => {
    stopTimerAlarm();
    const parsedMin = customMinutes.trim() === '' ? 0 : Number.parseInt(customMinutes, 10);
    const parsedSec = customSeconds.trim() === '' ? 0 : Number.parseInt(customSeconds, 10);
    if (!Number.isFinite(parsedMin) || !Number.isFinite(parsedSec) || parsedMin < 0 || parsedSec < 0) {
      setCustomError('Enter valid positive numbers.');
      return;
    }
    const m = Math.min(180, parsedMin);
    const s = Math.min(59, parsedSec);
    const total = m * 60 + s;
    if (total < 1) {
      setCustomError('Enter at least 1 second.');
      return;
    }
    setCustomError(null);
    setCustomMinutes(String(m));
    setCustomSeconds(String(s));
    try {
      window.localStorage.setItem(CUSTOM_TIMER_KEY, JSON.stringify({ minutes: m, seconds: s }));
    } catch {
      // non-fatal
    }
    const updated: PersistedTimerState = {
      mode: 'custom',
      durationSeconds: total,
      pausedRemainingSeconds: total,
      endTimeMs: null,
      startedAtMs: null,
      minutesLogged: 0,
      running: false,
      justFinished: false,
    };
    writeTimerState(updated);
    setTimerState(updated);
    setSecondsLeft(total);
  };

  const toggleStartPause = () => {
    const current = readTimerState();
    if (current.running) {
      const rem = getSecondsLeft(current);
      const paused: PersistedTimerState = {
        ...current,
        running: false,
        endTimeMs: null,
        pausedRemainingSeconds: rem,
      };
      writeTimerState(paused);
      setTimerState(paused);
      setSecondsLeft(rem);
    } else {
      stopTimerAlarm();
      primeTimerAlarm();
      const rem = current.pausedRemainingSeconds <= 0 ? current.durationSeconds : current.pausedRemainingSeconds;
      const resetLog = current.pausedRemainingSeconds <= 0 ? 0 : current.minutesLogged;
      const now = Date.now();
      const started: PersistedTimerState = {
        ...current,
        running: true,
        justFinished: false,
        pausedRemainingSeconds: rem,
        endTimeMs: now + rem * 1000,
        startedAtMs: current.startedAtMs ?? now,
        minutesLogged: resetLog,
      };
      writeTimerState(started);
      setTimerState(started);
      setSecondsLeft(rem);
    }
  };

  const resetTimer = () => {
    stopTimerAlarm();
    const current = readTimerState();
    const updated: PersistedTimerState = {
      ...current,
      running: false,
      justFinished: false,
      endTimeMs: null,
      startedAtMs: null,
      minutesLogged: 0,
      pausedRemainingSeconds: current.durationSeconds,
    };
    writeTimerState(updated);
    setTimerState(updated);
    setSecondsLeft(current.durationSeconds);
  };

  const hasStarted =
    timerState.running ||
    timerState.justFinished ||
    secondsLeft < timerState.durationSeconds;

  const progress =
    timerState.durationSeconds > 0
      ? Math.max(
          0,
          Math.min(1, (timerState.durationSeconds - secondsLeft) / timerState.durationSeconds)
        )
      : 0;

  // Ensure a visible rounded glowstick segment appears right as the timer starts
  const glowstickWidthPct = timerState.justFinished
    ? 100
    : timerState.running
    ? Math.max(progress * 100, 6)
    : progress * 100;

  const showClockText = timerState.running || hasStarted;

  const triggerClass = darkHeader
    ? `inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
        showClockText ? 'gap-1.5 px-2.5 py-2' : 'p-2'
      }`
    : `inline-flex items-center justify-center rounded-lg border border-hairline bg-surface hover-bg-subtle text-ink-2 hover:text-ink text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
        showClockText ? 'gap-1.5 px-2.5 py-2' : 'p-2'
      }`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle focus timer"
        title="Focus / Pomodoro Timer"
        className={triggerClass}
      >
        <Timer className={`w-3.5 h-3.5 ${timerState.running ? 'text-emerald-400' : ''}`} />
        {showClockText && <span>{formatClock(secondsLeft)}</span>}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 w-76 sm:w-80 sticker-card or-glass-strong p-4 space-y-3.5 text-ink">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <p className="text-xs font-extrabold tracking-wide uppercase text-ink-muted">
                Focus Timer
              </p>
              {timerState.justFinished && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-500 dark:text-amber-400">
                  <CuteBulbSvg litAmount={1} flashing size={18} />
                  Time&apos;s up!
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close focus timer"
              className="text-ink-muted hover:text-ink cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p)}
                className={`py-1.5 px-1 rounded-md text-[10px] font-bold border cursor-pointer transition-colors ${
                  timerState.mode === p.id
                    ? 'btn-accent'
                    : 'bg-surface border-hairline text-ink-2 hover-bg-subtle'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyCustomTime();
            }}
            className={`rounded-lg border p-2.5 space-y-2 transition-colors ${
              timerState.mode === 'custom'
                ? 'border-[color:var(--accent-soft-border)] bg-accent-soft/40'
                : 'border-hairline bg-subtle/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <label
                htmlFor="custom-timer-min"
                className="text-[10px] font-bold uppercase tracking-wide text-ink-muted"
              >
                Custom time
              </label>
              {timerState.mode === 'custom' && (
                <span className="text-[10px] font-semibold text-accent">Active</span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex-1 flex items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 focus-within:border-[color:var(--accent)]">
                <input
                  id="custom-timer-min"
                  type="number"
                  min={0}
                  max={180}
                  inputMode="numeric"
                  value={customMinutes}
                  onChange={(e) => {
                    setCustomMinutes(e.target.value);
                    if (customError) setCustomError(null);
                  }}
                  aria-label="Custom minutes"
                  className="w-full min-w-0 bg-transparent text-xs font-semibold text-ink tabular-nums focus:outline-none"
                />
                <span className="text-[10px] font-semibold text-ink-muted shrink-0">min</span>
              </div>
              <div className="flex-1 flex items-center gap-1 rounded-md border border-hairline bg-surface px-2 py-1 focus-within:border-[color:var(--accent)]">
                <input
                  id="custom-timer-sec"
                  type="number"
                  min={0}
                  max={59}
                  inputMode="numeric"
                  value={customSeconds}
                  onChange={(e) => {
                    setCustomSeconds(e.target.value);
                    if (customError) setCustomError(null);
                  }}
                  aria-label="Custom seconds"
                  className="w-full min-w-0 bg-transparent text-xs font-semibold text-ink tabular-nums focus:outline-none"
                />
                <span className="text-[10px] font-semibold text-ink-muted shrink-0">sec</span>
              </div>
              <button
                type="submit"
                className="px-2.5 py-1 rounded-md border border-hairline bg-surface hover-bg-subtle text-[11px] font-bold text-ink shrink-0 cursor-pointer transition-colors"
              >
                Set
              </button>
            </div>
            {customError && (
              <p className="text-[10px] font-medium text-rose-500">{customError}</p>
            )}
          </form>

          <div className="rounded-xl bg-subtle/60 border border-hairline py-4 px-4 text-center space-y-2.5">
            <p className="font-mono text-3xl font-bold tracking-tight text-[color:var(--ink-strong)] tabular-nums">
              {formatClock(secondsLeft)}
            </p>
            <p className="text-[11px] text-ink-muted">
              {timerState.justFinished
                ? timerState.mode === 'break'
                  ? 'Break finished — ready to focus!'
                  : 'Session complete! Great work.'
                : timerState.mode === 'break'
                ? 'Short rest break'
                : timerState.running
                ? `Runs in background · ${todayMinutes} min today`
                : `${todayMinutes} min focused today`}
            </p>

            {/* Vivid neon-green glowing tube (glowstick) moving toward the lightbulb */}
            {hasStarted && (
              <div className="flex items-center gap-2.5 pt-1">
                <div
                  className="glowstick-track flex-1"
                  role="progressbar"
                  aria-label="Timer glowstick progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress * 100)}
                >
                  <div
                    className={`glowstick-fill ${
                      timerState.running ? 'glowstick-fill-running' : ''
                    }`}
                    style={{ width: `${glowstickWidthPct}%` }}
                  >
                    {timerState.running && (
                      <>
                        <span className="glowstick-shimmer-clip">
                          <span className="glowstick-shimmer" />
                        </span>
                        <span className="glowstick-tip" />
                      </>
                    )}
                  </div>
                </div>
                <CuteBulbSvg
                  litAmount={timerState.justFinished ? 1 : progress}
                  flashing={timerState.justFinished}
                  size={34}
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {timerState.justFinished ? (
              <button
                type="button"
                onClick={resetTimer}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg status-danger border text-xs font-bold cursor-pointer"
              >
                <BellOff className="w-3.5 h-3.5" />
                Stop Alarm
              </button>
            ) : (
              <button
                type="button"
                onClick={toggleStartPause}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg btn-accent text-xs font-bold cursor-pointer"
              >
                {timerState.running ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    {secondsLeft === timerState.durationSeconds || secondsLeft === 0
                      ? 'Start'
                      : 'Resume'}
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={resetTimer}
              aria-label="Reset timer"
              className="p-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-ink-2 hover:text-ink cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
