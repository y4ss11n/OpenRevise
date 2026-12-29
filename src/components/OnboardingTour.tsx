import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Circle,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import type { WorkspaceTab } from '../types/study';

export const TOUR_DONE_KEY = 'openrevise_tour_done_v1';
export const TOUR_PENDING_KEY = 'openrevise_tour_pending_v1';
export const QUESTS_STATE_KEY = 'openrevise_quests_v1';
export const QUESTS_DISMISSED_KEY = 'openrevise_quests_dismissed_v1';
export const TOUR_REPLAY_EVENT = 'openrevise:tour-replay';
export const TOUR_DISMISS_EVENT = 'openrevise:tour-dismiss';
export const QUESTS_SYNC_EVENT = 'openrevise:quests-updated';
const TIMER_STATE_KEY = 'openrevise_focus_timer_state_v1';
const TIMER_SYNC_EVENT = 'openrevise:focus-timer-updated';
const TIMER_TOGGLE_EVENT = 'openrevise:focus-timer-toggle';

export interface QuestProgress {
  tourFinished: boolean;
  notesOpened: boolean;
  quizTried: boolean;
  timerStarted: boolean;
}

const DEFAULT_QUESTS: QuestProgress = {
  tourFinished: false,
  notesOpened: false,
  quizTried: false,
  timerStarted: false,
};

export function readQuestProgress(): QuestProgress {
  try {
    const raw = window.localStorage.getItem(QUESTS_STATE_KEY);
    if (!raw) return DEFAULT_QUESTS;
    const parsed = JSON.parse(raw) as Partial<QuestProgress>;
    return {
      tourFinished: Boolean(parsed.tourFinished),
      notesOpened: Boolean(parsed.notesOpened),
      quizTried: Boolean(parsed.quizTried),
      timerStarted: Boolean(parsed.timerStarted),
    };
  } catch {
    return DEFAULT_QUESTS;
  }
}

export function markQuestComplete(key: keyof QuestProgress) {
  try {
    const current = readQuestProgress();
    if (current[key]) return;
    const next: QuestProgress = { ...current, [key]: true };
    window.localStorage.setItem(QUESTS_STATE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(QUESTS_SYNC_EVENT));
  } catch {
    // non-fatal
  }
}

export function resetOnboardingTourForNewUser() {
  try {
    window.localStorage.removeItem(TOUR_DONE_KEY);
    window.localStorage.setItem(TOUR_PENDING_KEY, '1');
    window.localStorage.removeItem(QUESTS_DISMISSED_KEY);
    window.localStorage.setItem(QUESTS_STATE_KEY, JSON.stringify(DEFAULT_QUESTS));
    window.dispatchEvent(new CustomEvent(QUESTS_SYNC_EVENT));
  } catch {
    // non-fatal
  }
}

export function isTourDone(): boolean {
  try {
    return window.localStorage.getItem(TOUR_DONE_KEY) === '1';
  } catch {
    return true;
  }
}

function isTourPending(): boolean {
  try {
    return window.localStorage.getItem(TOUR_PENDING_KEY) === '1';
  } catch {
    return false;
  }
}

function setTourDone() {
  try {
    window.localStorage.setItem(TOUR_DONE_KEY, '1');
    window.localStorage.removeItem(TOUR_PENDING_KEY);
  } catch {
    // non-fatal
  }
}

export function dispatchReplayTour() {
  window.dispatchEvent(new CustomEvent(TOUR_REPLAY_EVENT));
}

export function dispatchDismissTour() {
  window.dispatchEvent(new CustomEvent(TOUR_DISMISS_EVENT));
}

function hasTimerEverStarted(): boolean {
  try {
    const raw = window.localStorage.getItem(TIMER_STATE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as {
      running?: boolean;
      justFinished?: boolean;
      minutesLogged?: number;
      startedAtMs?: number | null;
    };
    return Boolean(
      parsed.running ||
        parsed.justFinished ||
        (typeof parsed.minutesLogged === 'number' && parsed.minutesLogged > 0) ||
        typeof parsed.startedAtMs === 'number'
    );
  } catch {
    return false;
  }
}

type Placement = 'bottom' | 'top' | 'right' | 'left';

interface TourStep {
  id: string;
  selector: string;
  title: string;
  description: string;
  preferredPlacement: Placement;
  padding?: number;
  requiresSidebar?: boolean;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'menu',
    selector: '[data-tour="menu-toggle"]',
    title: 'Open your study menu',
    description:
      'Switch anytime between all your subjects, flashcards, past papers, AI assistant, and study planner.',
    preferredPlacement: 'bottom',
    padding: 6,
  },
  {
    id: 'search',
    selector: '[data-tour="search-btn"]',
    title: 'Jump to any topic fast',
    description:
      'Press Ctrl+K to search across all 20 subjects, cartoon diagrams, formulas, and topic quizzes.',
    preferredPlacement: 'bottom',
    padding: 6,
  },
  {
    id: 'timer',
    selector: '[data-tour="timer-btn"]',
    title: 'Start a focus timer',
    description:
      'Pick a quick study session and watch the neon-green glowstick charge up as you revise.',
    preferredPlacement: 'bottom',
    padding: 6,
  },
  {
    id: 'bulb',
    selector: '[data-floating-timer-bulb="true"]',
    title: 'Drag your floating lightbulb',
    description:
      'Move this bulb anywhere on screen. When time runs out, it flashes bright gold so you never miss a break.',
    preferredPlacement: 'left',
    padding: 8,
  },
  {
    id: 'cta',
    selector: '[data-tour="primary-cta"]',
    title: 'Jump straight into Notes',
    description:
      'Open illustrated revision notes with cartoon diagrams, comparison tables, worked examples, and examiner tips.',
    preferredPlacement: 'bottom',
    padding: 6,
  },
  {
    id: 'quests',
    selector: '[data-tour="onboarding-quests"]',
    title: 'Track your Onboarding Quests',
    description:
      'Complete these quick starter steps to explore notes, quizzes, and your timer. You can replay this tour here anytime.',
    preferredPlacement: 'right',
    padding: 8,
    requiresSidebar: true,
  },
];

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface OnboardingTourProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  onNavigateOverview: () => void;
}

export function OnboardingTour({
  sidebarOpen,
  setSidebarOpen,
  onNavigateOverview,
}: OnboardingTourProps) {
  const [active, setActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const [popoverSize, setPopoverSize] = useState({ width: 320, height: 185 });
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const sidebarOpenedByTourRef = useRef(false);

  const step = TOUR_STEPS[stepIndex];

  // Auto-start once ONLY for brand-new users who just finished OnboardingWizard
  useEffect(() => {
    if (!isTourPending() || isTourDone()) return;
    const t = window.setTimeout(() => {
      try {
        window.localStorage.removeItem(TOUR_PENDING_KEY);
      } catch {
        // non-fatal
      }
      setStepIndex(0);
      setActive(true);
    }, 550);
    return () => window.clearTimeout(t);
  }, []);

  const finishTour = useCallback(
    (completed: boolean) => {
      setTourDone();
      if (completed) {
        markQuestComplete('tourFinished');
      }
      setActive(false);
      setTargetRect(null);
      if (sidebarOpenedByTourRef.current) {
        setSidebarOpen(false);
        sidebarOpenedByTourRef.current = false;
      }
    },
    [setSidebarOpen]
  );

  // Support replaying or dismissing the tour from elsewhere in the app (e.g. Ctrl+K search)
  useEffect(() => {
    const handleReplay = () => {
      onNavigateOverview();
      setStepIndex(0);
      setActive(true);
    };
    const handleDismiss = () => {
      finishTour(false);
    };
    window.addEventListener(TOUR_REPLAY_EVENT, handleReplay);
    window.addEventListener(TOUR_DISMISS_EVENT, handleDismiss);
    return () => {
      window.removeEventListener(TOUR_REPLAY_EVENT, handleReplay);
      window.removeEventListener(TOUR_DISMISS_EVENT, handleDismiss);
    };
  }, [onNavigateOverview, finishTour]);

  // Measure target rect cleanly
  const measureTarget = useCallback(() => {
    if (!active || !step) return;
    setViewport({ width: window.innerWidth, height: window.innerHeight });

    const el = document.querySelector(step.selector) as HTMLElement | null;
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) {
      setTargetRect(null);
      return;
    }

    const pad = step.padding ?? 6;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: Math.min(window.innerHeight - 8, r.height + pad * 2),
    });
  }, [active, step]);

  // Open sidebar automatically for steps that live inside it
  useEffect(() => {
    if (!active || !step) return;
    let delayMs = 60;

    if (step.requiresSidebar && !sidebarOpen) {
      sidebarOpenedByTourRef.current = true;
      setSidebarOpen(true);
      delayMs = 340;
    } else if (!step.requiresSidebar && sidebarOpenedByTourRef.current && sidebarOpen) {
      setSidebarOpen(false);
      sidebarOpenedByTourRef.current = false;
      delayMs = 320;
    }

    const t = window.setTimeout(() => {
      const el = document.querySelector(step.selector) as HTMLElement | null;
      if (el && typeof el.scrollIntoView === 'function') {
        const isFixed = window.getComputedStyle(el).position === 'fixed';
        if (!isFixed) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
      }
      window.setTimeout(measureTarget, 80);
    }, delayMs);

    return () => window.clearTimeout(t);
  }, [active, step, sidebarOpen, setSidebarOpen, measureTarget]);

  // Re-measure on resize/scroll
  useEffect(() => {
    if (!active) return;
    const onResize = () => measureTarget();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, true);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize, true);
    };
  }, [active, measureTarget]);

  // Track rendered popover size for pixel-accurate clamping & arrow placement
  useLayoutEffect(() => {
    if (!active || !popoverRef.current) return;
    const r = popoverRef.current.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      setPopoverSize({ width: r.width, height: r.height });
    }
  }, [active, stepIndex, targetRect]);

  // Keyboard shortcuts: Escape to skip, Right/Enter for next, Left for back
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishTour(false);
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (stepIndex < TOUR_STEPS.length - 1) {
          setStepIndex((i) => i + 1);
        } else {
          finishTour(true);
        }
      } else if (e.key === 'ArrowLeft' && stepIndex > 0) {
        e.preventDefault();
        setStepIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, stepIndex, finishTour]);

  const popoverGeometry = useMemo(() => {
    const margin = 16;
    const gap = 14;
    const pw = Math.min(popoverSize.width || 320, viewport.width - margin * 2);
    const ph = popoverSize.height || 185;

    if (!targetRect) {
      return {
        top: Math.max(margin, (viewport.height - ph) / 2),
        left: Math.max(margin, (viewport.width - pw) / 2),
        width: pw,
        placement: null as Placement | null,
        arrowOffset: 0,
      };
    }

    const canPlaceRight = targetRect.left + targetRect.width + gap + pw + margin <= viewport.width;
    const canPlaceLeft = targetRect.left - gap - pw - margin >= 0;
    const canPlaceBottom = targetRect.top + targetRect.height + gap + ph + margin <= viewport.height;
    const canPlaceTop = targetRect.top - gap - ph - margin >= 0;

    let placement: Placement = step.preferredPlacement;
    if (placement === 'right' && !canPlaceRight) {
      placement = canPlaceBottom ? 'bottom' : canPlaceTop ? 'top' : 'left';
    } else if (placement === 'left' && !canPlaceLeft) {
      placement = canPlaceBottom ? 'bottom' : canPlaceTop ? 'top' : 'right';
    } else if (placement === 'bottom' && !canPlaceBottom) {
      placement = canPlaceTop ? 'top' : canPlaceRight ? 'right' : 'left';
    } else if (placement === 'top' && !canPlaceTop) {
      placement = canPlaceBottom ? 'bottom' : canPlaceRight ? 'right' : 'left';
    }

    const cx = targetRect.left + targetRect.width / 2;
    const cy = targetRect.top + targetRect.height / 2;

    let top = margin;
    let left = margin;
    let arrowOffset = 0;

    if (placement === 'bottom') {
      top = Math.min(viewport.height - ph - margin, targetRect.top + targetRect.height + gap);
      left = Math.min(Math.max(margin, cx - pw / 2), viewport.width - pw - margin);
      arrowOffset = Math.min(Math.max(24, cx - left), pw - 24);
    } else if (placement === 'top') {
      top = Math.max(margin, targetRect.top - ph - gap);
      left = Math.min(Math.max(margin, cx - pw / 2), viewport.width - pw - margin);
      arrowOffset = Math.min(Math.max(24, cx - left), pw - 24);
    } else if (placement === 'right') {
      left = Math.min(viewport.width - pw - margin, targetRect.left + targetRect.width + gap);
      top = Math.min(Math.max(margin, cy - ph / 2), viewport.height - ph - margin);
      arrowOffset = Math.min(Math.max(24, cy - top), ph - 24);
    } else {
      left = Math.max(margin, targetRect.left - pw - gap);
      top = Math.min(Math.max(margin, cy - ph / 2), viewport.height - ph - margin);
      arrowOffset = Math.min(Math.max(24, cy - top), ph - 24);
    }

    return { top, left, width: pw, placement, arrowOffset };
  }, [targetRect, popoverSize, viewport, step]);

  if (!active || !step) return null;

  const isLast = stepIndex === TOUR_STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-[95]"
      role="dialog"
      aria-modal="true"
      aria-label={`Onboarding guide step ${stepIndex + 1} of ${TOUR_STEPS.length}: ${step.title}`}
    >
      {/* Clicking outside the popover cleanly dismisses the tour so the UI is never trapped */}
      <button
        type="button"
        aria-label="Close onboarding tour"
        onClick={() => finishTour(false)}
        className="fixed inset-0 z-[95] bg-transparent cursor-default"
      />

      {/* Fallback dim when no target element is visible */}
      {!targetRect && (
        <div
          onClick={() => finishTour(false)}
          className="fixed inset-0 z-[96] bg-slate-950/60 backdrop-blur-[1px] transition-opacity"
        />
      )}

      {/* Spotlight Cutout Frame with crisp white halo + emerald ring */}
      {targetRect && (
        <div
          className="fixed z-[96] rounded-xl pointer-events-none transition-all duration-300 ease-out"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
            boxShadow:
              '0 0 0 2px rgba(255, 255, 255, 0.96), 0 0 0 5px #10b981, 0 0 0 9999px rgba(15, 23, 42, 0.58)',
          }}
        />
      )}

      {/* Crisp White Floating Tutorial Popover with Directional Arrow */}
      <div
        ref={popoverRef}
        className="fixed z-[98] bg-white text-slate-900 rounded-xl border border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.32)] p-4 sm:p-5 transition-all duration-300 ease-out"
        style={{
          top: popoverGeometry.top,
          left: popoverGeometry.left,
          width: popoverGeometry.width,
        }}
      >
        {/* Caret arrow pointing straight at the spotlighted element */}
        {popoverGeometry.placement === 'bottom' && (
          <div
            className="absolute -top-[7px] w-3 h-3 bg-white border-l border-t border-slate-200 rotate-45 pointer-events-none"
            style={{ left: popoverGeometry.arrowOffset - 6 }}
          />
        )}
        {popoverGeometry.placement === 'top' && (
          <div
            className="absolute -bottom-[7px] w-3 h-3 bg-white border-r border-b border-slate-200 rotate-45 pointer-events-none"
            style={{ left: popoverGeometry.arrowOffset - 6 }}
          />
        )}
        {popoverGeometry.placement === 'right' && (
          <div
            className="absolute -left-[7px] w-3 h-3 bg-white border-l border-b border-slate-200 rotate-45 pointer-events-none"
            style={{ top: popoverGeometry.arrowOffset - 6 }}
          />
        )}
        {popoverGeometry.placement === 'left' && (
          <div
            className="absolute -right-[7px] w-3 h-3 bg-white border-r border-t border-slate-200 rotate-45 pointer-events-none"
            style={{ top: popoverGeometry.arrowOffset - 6 }}
          />
        )}

        {/* Top row: Step label + Skip */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Step {stepIndex + 1} of {TOUR_STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => finishTour(false)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Skip
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <h3 className="text-[15px] font-extrabold text-slate-900 leading-snug">
          {step.title}
        </h3>
        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">
          {step.description}
        </p>

        {/* Bottom row: Dots + Back / Next */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {TOUR_STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === stepIndex
                    ? 'w-5 bg-emerald-600'
                    : idx < stepIndex
                      ? 'w-1.5 bg-emerald-300'
                      : 'w-1.5 bg-slate-200'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" />
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (isLast) {
                  finishTour(true);
                } else {
                  setStepIndex((i) => i + 1);
                }
              }}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0e5a50] hover:bg-[#0f766e] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              {isLast ? 'Finish!' : 'Next'}
              {!isLast && <ArrowRight className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface OnboardingQuestsCardProps {
  activeTab: WorkspaceTab;
  onNavigate: (tab: WorkspaceTab) => void;
}

export function OnboardingQuestsCard({ activeTab, onNavigate }: OnboardingQuestsCardProps) {
  const [quests, setQuests] = useState<QuestProgress>(() => readQuestProgress());
  const [expanded, setExpanded] = useState(true);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(QUESTS_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Sync from storage events
  useEffect(() => {
    const sync = () => {
      setQuests(readQuestProgress());
      try {
        setDismissed(window.localStorage.getItem(QUESTS_DISMISSED_KEY) === '1');
      } catch {
        // non-fatal
      }
    };
    window.addEventListener(QUESTS_SYNC_EVENT, sync);
    return () => window.removeEventListener(QUESTS_SYNC_EVENT, sync);
  }, []);

  // Automatically check off quests when the user uses those features
  useEffect(() => {
    if (activeTab === 'revision') markQuestComplete('notesOpened');
    if (activeTab === 'quizzes' || activeTab === 'daily') markQuestComplete('quizTried');
  }, [activeTab]);

  useEffect(() => {
    const checkTimer = () => {
      if (hasTimerEverStarted()) {
        markQuestComplete('timerStarted');
      }
    };
    checkTimer();
    window.addEventListener(TIMER_SYNC_EVENT, checkTimer);
    return () => window.removeEventListener(TIMER_SYNC_EVENT, checkTimer);
  }, []);

  const items: Array<{
    key: keyof QuestProgress;
    label: string;
    onClick: () => void;
  }> = [
    {
      key: 'tourFinished',
      label: 'Finish the tour',
      onClick: () => dispatchReplayTour(),
    },
    {
      key: 'notesOpened',
      label: 'Open revision notes',
      onClick: () => onNavigate('revision'),
    },
    {
      key: 'quizTried',
      label: 'Try a topic quiz',
      onClick: () => onNavigate('quizzes'),
    },
    {
      key: 'timerStarted',
      label: 'Start the focus timer',
      onClick: () => window.dispatchEvent(new CustomEvent(TIMER_TOGGLE_EVENT)),
    },
  ];

  const completedCount = items.filter((item) => quests[item.key]).length;
  const pct = Math.round((completedCount / items.length) * 100);
  const allDone = completedCount === items.length;

  if (dismissed) {
    return (
      <button
        type="button"
        data-tour="onboarding-quests"
        onClick={() => dispatchReplayTour()}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-hairline bg-subtle/60 hover-bg-subtle text-xs font-semibold text-ink-2 hover:text-ink transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5 text-accent shrink-0" />
        <span className="truncate">Replay guide</span>
      </button>
    );
  }

  return (
    <div
      data-tour="onboarding-quests"
      className="rounded-xl bg-gradient-to-br from-[#0e5a50] to-[#0f766e] text-white p-3 border border-white/15 shadow-sm"
    >
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-tight">
          <Sparkles className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
          Onboarding Quests
        </span>
        {expanded ? (
          <ChevronUp className="w-3.5 h-3.5 text-white/80 shrink-0" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-white/80 shrink-0" />
        )}
      </button>

      {/* Progress Bar + Percentage */}
      <div className="mt-2 space-y-1">
        <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-300 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] font-semibold text-white/80 tabular-nums">
          <span>{pct}% done</span>
          <button
            type="button"
            onClick={() => dispatchReplayTour()}
            className="underline underline-offset-2 hover:text-white transition-colors cursor-pointer"
          >
            Replay tour
          </button>
        </div>
      </div>

      {/* Checklist */}
      {expanded && (
        <ul className="mt-2.5 space-y-1.5 border-t border-white/15 pt-2.5">
          {items.map((item) => {
            const done = quests[item.key];
            return (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={item.onClick}
                  className={`w-full flex items-center gap-2 text-left text-[11.5px] leading-snug rounded-md px-1.5 py-1 transition-colors cursor-pointer ${
                    done
                      ? 'text-emerald-200/90 line-through hover:bg-white/10'
                      : 'text-white font-medium hover:bg-white/12'
                  }`}
                >
                  {done ? (
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-300 text-[#0e5a50] inline-flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-white/55 shrink-0" />
                  )}
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {allDone && (
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            try {
              window.localStorage.setItem(QUESTS_DISMISSED_KEY, '1');
            } catch {
              // non-fatal
            }
          }}
          className="mt-2 w-full text-center text-[10px] font-bold uppercase tracking-wider text-emerald-200 hover:text-white transition-colors cursor-pointer"
        >
          Hide completed quests
        </button>
      )}
    </div>
  );
}
