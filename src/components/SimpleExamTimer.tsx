import { useEffect, useState } from 'react';
import { Bell, BellOff, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import {
  isTimerAlarmPlaying,
  playTimerAlarm,
  primeTimerAlarm,
  stopTimerAlarm,
  subscribeAlarmState,
} from '../utils/alarmSound';

interface SimpleExamTimerProps {
  compact?: boolean;
  defaultMinutes?: number;
}

const PRESETS: Array<{ label: string; minutes: number }> = [
  { label: 'Stopwatch', minutes: 0 },
  { label: '30m', minutes: 30 },
  { label: '45m', minutes: 45 },
  { label: '1h', minutes: 60 },
  { label: '1h 15m', minutes: 75 },
  { label: '1h 45m', minutes: 105 },
  { label: '2h', minutes: 120 },
];

export function formatExamDuration(totalSeconds: number): string {
  const abs = Math.max(0, totalSeconds);
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  const s = abs % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function playTimerChime() {
  playTimerAlarm();
}

export function SimpleExamTimer({
  compact = false,
  defaultMinutes = 45,
}: SimpleExamTimerProps) {
  const [presetMinutes, setPresetMinutes] = useState<number>(defaultMinutes);
  const [seconds, setSeconds] = useState<number>(defaultMinutes * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [timeUp, setTimeUp] = useState<boolean>(false);
  const [alarmPlaying, setAlarmPlaying] = useState<boolean>(() => isTimerAlarmPlaying());

  useEffect(() => {
    return subscribeAlarmState(setAlarmPlaying);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => {
        if (presetMinutes === 0) return prev + 1;
        if (prev <= 1) {
          setRunning(false);
          setTimeUp(true);
          playTimerChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, presetMinutes]);

  const selectPreset = (mins: number) => {
    stopTimerAlarm();
    setRunning(false);
    setTimeUp(false);
    setPresetMinutes(mins);
    setSeconds(mins * 60);
  };

  const handleReset = () => {
    stopTimerAlarm();
    setRunning(false);
    setTimeUp(false);
    setSeconds(presetMinutes * 60);
  };

  const handleToggle = () => {
    if (timeUp && presetMinutes > 0) {
      stopTimerAlarm();
      primeTimerAlarm();
      setSeconds(presetMinutes * 60);
      setTimeUp(false);
      setRunning(true);
      return;
    }
    if (!running) {
      primeTimerAlarm();
    }
    setRunning((r) => !r);
  };

  if (compact) {
    return (
      <div
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${
          timeUp ? 'status-danger' : 'border-hairline bg-subtle'
        }`}
      >
        <Timer className="w-3.5 h-3.5 text-ink-muted shrink-0" />
        <select
          value={presetMinutes}
          onChange={(e) => selectPreset(Number(e.target.value))}
          aria-label="Exam timer preset"
          className="text-xs font-medium bg-transparent text-ink-2 focus:outline-none cursor-pointer"
        >
          {PRESETS.map((p) => (
            <option key={p.minutes} value={p.minutes}>
              {p.label}
            </option>
          ))}
        </select>
        <span className="font-mono text-xs font-bold text-ink tabular-nums px-1.5">
          {timeUp ? '00:00' : formatExamDuration(seconds)}
        </span>
        <button
          type="button"
          onClick={handleToggle}
          title={running ? 'Pause timer' : 'Start timer'}
          className="p-1 rounded hover-bg-hover text-ink-2 cursor-pointer"
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={handleReset}
          title="Reset timer"
          className="p-1 rounded hover-bg-hover text-ink-2 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <section
      className={`rounded-2xl border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ${
        timeUp ? 'status-danger' : 'or-glass or-glass-sheen border-hairline'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-subtle border border-hairline flex items-center justify-center shrink-0">
          {timeUp ? (
            <Bell className="w-5 h-5 text-red-500" />
          ) : (
            <Timer className="w-5 h-5 text-accent" />
          )}
        </div>
        <div>
          <p className="text-xs font-semibold text-ink-2">
            {timeUp
              ? 'Time is up — pencils down!'
              : presetMinutes === 0
              ? 'Mock Exam Stopwatch'
              : `Mock Exam Countdown (${presetMinutes >= 60 ? `${Math.floor(presetMinutes / 60)}h ${presetMinutes % 60 ? `${presetMinutes % 60}m` : ''}`.trim() : `${presetMinutes}m`})`}
          </p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-ink tabular-nums tracking-tight mt-0.5">
            {formatExamDuration(seconds)}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
          {PRESETS.map((p) => (
            <button
              key={p.minutes}
              type="button"
              onClick={() => selectPreset(p.minutes)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                presetMinutes === p.minutes
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {timeUp && alarmPlaying && (
          <button
            type="button"
            onClick={() => stopTimerAlarm()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg status-danger border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BellOff className="w-3.5 h-3.5" />
            Stop Alarm
          </button>
        )}

        <button
          type="button"
          onClick={handleToggle}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-accent text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {running ? 'Pause' : timeUp ? 'Restart' : 'Start'}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </section>
  );
}
