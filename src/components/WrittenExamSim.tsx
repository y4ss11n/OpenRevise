import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BellOff,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FilePenLine,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
} from 'lucide-react';
import { MathText } from './MathText';
import { formatExamDuration, playTimerChime } from './SimpleExamTimer';
import {
  isTimerAlarmPlaying,
  primeTimerAlarm,
  stopTimerAlarm,
  subscribeAlarmState,
} from '../utils/alarmSound';
import type { ExamBoard, SyllabusTopic } from '../types/study';

interface WrittenQuestion {
  id: string;
  commandWord: string;
  marks: number;
  context: string;
  question: string;
  markSchemePoints: string[];
  modelAnswer: string;
}

interface MarkingResult {
  awardedMarks: number;
  maxMarks: number;
  matchedPoints: string[];
  missedPoints: string[];
  examinerFeedback: string;
  improvedAnswer: string;
}

interface WrittenExamSimProps {
  board: ExamBoard;
  subjectName: string;
  subjectCode: string;
  topic: SyllabusTopic;
  onRecordResult: (scorePercent: number, awardedMarks: number) => Promise<number>;
}

const WRITTEN_PRESETS = [3, 5, 10, 15, 20, 30, 40, 50];
const BATCH_SIZE = 8;

function estimateWrittenMinutes(questionCount: number): number {
  return Math.max(10, Math.ceil(questionCount * 3.5));
}

function formatEstimatedTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs} ${hrs === 1 ? 'hr' : 'hrs'}` : `${hrs} ${hrs === 1 ? 'hr' : 'hrs'} ${rem} min`;
}

function buildNotesContext(topic: SyllabusTopic): string {
  const parts: string[] = [];
  for (const note of topic.notes.slice(0, 4)) {
    const lines = [note.heading, note.summary];
    if (note.points?.length) lines.push(note.points.slice(0, 4).join(' | '));
    if (note.formula) {
      lines.push(`${note.formula.label}: ${note.formula.expression}`);
    }
    if (note.examinerTip) lines.push(`Tip: ${note.examinerTip}`);
    parts.push(lines.filter(Boolean).join('. '));
  }
  if (topic.keyTerms.length > 0) {
    parts.push(
      `Key terms: ${topic.keyTerms
        .slice(0, 6)
        .map((k) => `${k.term} (${k.definition})`)
        .join('; ')}`
    );
  }
  return parts.join('\n').slice(0, 2300);
}

export function WrittenExamSim({
  board,
  subjectName,
  subjectCode,
  topic,
  onRecordResult,
}: WrittenExamSimProps) {
  const [questionCount, setQuestionCount] = useState<number>(5);
  const estimatedMinutes = useMemo(() => estimateWrittenMinutes(questionCount), [questionCount]);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timerMinutes, setTimerMinutes] = useState(() => estimateWrittenMinutes(5));

  const [phase, setPhase] = useState<'setup' | 'loading' | 'active' | 'summary'>('setup');
  const [error, setError] = useState<string | null>(null);
  const [partialReadyQuestions, setPartialReadyQuestions] = useState<WrittenQuestion[]>([]);
  const [genProgress, setGenProgress] = useState<{ ready: number; total: number; batch: number; totalBatches: number }>({
    ready: 0,
    total: 0,
    batch: 0,
    totalBatches: 1,
  });

  const [questions, setQuestions] = useState<WrittenQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [markings, setMarkings] = useState<Record<string, MarkingResult>>({});
  const [markingLoading, setMarkingLoading] = useState(false);
  const [markError, setMarkError] = useState<string | null>(null);
  const [showMarkScheme, setShowMarkScheme] = useState(false);
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(estimatedMinutes * 60);
  const [timerPaused, setTimerPaused] = useState(false);
  const [expiredByTime, setExpiredByTime] = useState(false);
  const [alarmPlaying, setAlarmPlaying] = useState(isTimerAlarmPlaying);
  const [xpEarned, setXpEarned] = useState(0);

  const recordedRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const boardLabel = board === 'EDX' ? 'Edexcel' : 'Cambridge CAIE';

  const selectQuestionCount = (count: number) => {
    const clamped = Math.min(50, Math.max(3, Math.round(count)));
    setQuestionCount(clamped);
    setTimerMinutes(estimateWrittenMinutes(clamped));
  };

  useEffect(() => subscribeAlarmState(setAlarmPlaying), []);

  // Reset cleanly whenever user switches topic
  useEffect(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    stopTimerAlarm();
    setPhase('setup');
    setError(null);
    setPartialReadyQuestions([]);
    setQuestions([]);
    setCurrentIdx(0);
    setResponses({});
    setMarkings({});
    setMarkError(null);
    setShowMarkScheme(false);
    setShowModelAnswer(false);
    setExpiredByTime(false);
    setTimerPaused(false);
    setXpEarned(0);
    recordedRef.current = false;
  }, [topic.id]);

  const finishPaper = useCallback(
    async (timeExpired: boolean, currentMarkings: Record<string, MarkingResult>, qList: WrittenQuestion[]) => {
      if (recordedRef.current) return;
      recordedRef.current = true;
      setExpiredByTime(timeExpired);
      setPhase('summary');

      const totalMax = qList.reduce((sum, q) => sum + q.marks, 0);
      const totalAwarded = qList.reduce(
        (sum, q) => sum + (currentMarkings[q.id]?.awardedMarks ?? 0),
        0
      );
      const scorePct = totalMax > 0 ? Math.round((totalAwarded / totalMax) * 100) : 0;
      try {
        const earned = await onRecordResult(scorePct, totalAwarded);
        setXpEarned(earned);
      } catch (err) {
        console.error('Failed to record written exam sim result:', err);
      }
    },
    [onRecordResult]
  );

  // Countdown timer when active
  useEffect(() => {
    if (phase !== 'active' || !timerEnabled || timerPaused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          playTimerChime();
          void finishPaper(true, markings, questions);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, timerEnabled, timerPaused, finishPaper, markings, questions]);

  const generatePaper = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    stopTimerAlarm();
    primeTimerAlarm();
    setPhase('loading');
    setError(null);
    setPartialReadyQuestions([]);
    setMarkError(null);
    setResponses({});
    setMarkings({});
    setCurrentIdx(0);
    setShowMarkScheme(false);
    setShowModelAnswer(false);
    setExpiredByTime(false);
    setTimerPaused(false);
    setXpEarned(0);
    recordedRef.current = false;

    const total = questionCount;
    const totalBatches = Math.ceil(total / BATCH_SIZE);
    const seed = Date.now();
    const notesContext = buildNotesContext(topic);
    const collected: WrittenQuestion[] = [];
    const seenTexts = new Set<string>();

    setGenProgress({ ready: 0, total, batch: 1, totalBatches });

    try {
      for (let b = 0; b < totalBatches; b++) {
        const remaining = total - collected.length;
        if (remaining <= 0) break;
        const batchCount = Math.min(BATCH_SIZE, remaining);
        setGenProgress({ ready: collected.length, total, batch: b + 1, totalBatches });

        const res = await fetch('/api/ai/exam-sim/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            board,
            subjectName,
            subjectCode,
            topicCode: topic.code,
            topicTitle: topic.title,
            learningObjectives: topic.learningObjectives,
            notesContext,
            questionCount: batchCount,
            seed,
            batchIndex: b,
            totalBatches,
            avoidQuestions: collected.map((q) => q.question.slice(0, 95)),
          }),
        });
        const data = (await res.json()) as { questions?: WrittenQuestion[]; error?: string };
        if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
          throw new Error(data.error || 'Could not generate written exam questions. Please try again.');
        }

        for (const q of data.questions) {
          const norm = q.question.trim().toLowerCase();
          if (seenTexts.has(norm)) continue;
          seenTexts.add(norm);
          collected.push({
            ...q,
            id: `w_${collected.length + 1}_${seed % 1000}`,
          });
          if (collected.length >= total) break;
        }
        setGenProgress({ ready: collected.length, total, batch: b + 1, totalBatches });
      }

      if (collected.length === 0) {
        throw new Error('Could not generate valid written questions. Please try again.');
      }

      const finalTimeMinutes = Math.max(10, timerMinutes);
      setQuestions(collected);
      setSecondsLeft(finalTimeMinutes * 60);
      setPhase('active');
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        if (collected.length > 0) {
          setPartialReadyQuestions(collected);
          setError(`Generation stopped early with ${collected.length} of ${total} questions ready.`);
        }
        setPhase('setup');
        return;
      }
      if (collected.length > 0) {
        setPartialReadyQuestions(collected);
        setError(
          `Prepared ${collected.length} of ${total} questions before a network interruption. You can start with those ${collected.length} questions now or try generating again.`
        );
      } else {
        setError(err instanceof Error ? err.message : 'Unable to reach the exam generator right now.');
      }
      setPhase('setup');
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const startPartialPaper = () => {
    if (partialReadyQuestions.length === 0) return;
    const est = estimateWrittenMinutes(partialReadyQuestions.length);
    setQuestions(partialReadyQuestions);
    setPartialReadyQuestions([]);
    setError(null);
    setTimerMinutes(est);
    setSecondsLeft(est * 60);
    setPhase('active');
  };

  const currentQuestion = questions[currentIdx];
  const currentAnswer = currentQuestion ? responses[currentQuestion.id] ?? '' : '';
  const currentMarking = currentQuestion ? markings[currentQuestion.id] : undefined;

  const wordCount = useMemo(() => {
    const trimmed = currentAnswer.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [currentAnswer]);

  const runningTotals = useMemo(() => {
    const totalMax = questions.reduce((sum, q) => sum + q.marks, 0);
    const markedMax = questions.reduce(
      (sum, q) => sum + (markings[q.id] ? q.marks : 0),
      0
    );
    const awarded = questions.reduce(
      (sum, q) => sum + (markings[q.id]?.awardedMarks ?? 0),
      0
    );
    return { totalMax, markedMax, awarded };
  }, [questions, markings]);

  const handleSubmitAnswer = async () => {
    if (!currentQuestion || markingLoading) return;
    if (!currentAnswer.trim()) {
      setMarkError('Type your written answer before submitting for marking.');
      return;
    }

    setMarkingLoading(true);
    setMarkError(null);
    try {
      const res = await fetch('/api/ai/exam-sim/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          board,
          subjectName,
          subjectCode,
          topicCode: topic.code,
          topicTitle: topic.title,
          commandWord: currentQuestion.commandWord,
          marks: currentQuestion.marks,
          question: currentQuestion.question,
          markSchemePoints: currentQuestion.markSchemePoints,
          modelAnswer: currentQuestion.modelAnswer,
          studentAnswer: currentAnswer.trim(),
        }),
      });
      const data = (await res.json()) as MarkingResult & { error?: string };
      if (!res.ok || typeof data.awardedMarks !== 'number') {
        throw new Error(data.error || 'Could not mark your answer right now. Please try again.');
      }
      setMarkings((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          awardedMarks: data.awardedMarks,
          maxMarks: data.maxMarks || currentQuestion.marks,
          matchedPoints: Array.isArray(data.matchedPoints) ? data.matchedPoints : [],
          missedPoints: Array.isArray(data.missedPoints) ? data.missedPoints : [],
          examinerFeedback: data.examinerFeedback || '',
          improvedAnswer: data.improvedAnswer || currentQuestion.modelAnswer,
        },
      }));
      setShowModelAnswer(false);
    } catch (err: unknown) {
      setMarkError(err instanceof Error ? err.message : 'Marking failed. Please retry.');
    } finally {
      setMarkingLoading(false);
    }
  };

  const handleAdvance = () => {
    setMarkError(null);
    setShowMarkScheme(false);
    setShowModelAnswer(false);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      return;
    }
    void finishPaper(false, markings, questions);
  };

  const handleSelfMark = (marksAwarded: number) => {
    if (!currentQuestion) return;
    setMarkings((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        awardedMarks: marksAwarded,
        maxMarks: currentQuestion.marks,
        matchedPoints: [],
        missedPoints: [],
        examinerFeedback: `Self-marked at ${marksAwarded} / ${currentQuestion.marks} marks using the mark scheme below.`,
        improvedAnswer: currentQuestion.modelAnswer,
      },
    }));
  };

  if (phase === 'setup') {
    return (
      <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
            <FilePenLine className="w-3.5 h-3.5" />
            Topical Written Exam Simulation
          </div>
          <h2 className="text-xl font-bold text-ink">
            {topic.code} {topic.title}
          </h2>
          <p className="text-sm text-ink-2 leading-relaxed">
            Practice structured past-paper-style questions for {boardLabel} {subjectName} ({subjectCode}). Type full written answers — no multiple-choice clues — and get marked point-by-point against an official-style mark scheme.
          </p>
        </div>

        {error && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
            {partialReadyQuestions.length > 0 && (
              <button
                type="button"
                onClick={startPartialPaper}
                className="px-3 py-1.5 rounded-md bg-surface border border-hairline text-ink font-semibold cursor-pointer shrink-0 hover-bg-subtle"
              >
                Start with {partialReadyQuestions.length} Qs
              </button>
            )}
          </div>
        )}

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="written-q-count" className="text-xs font-semibold text-ink-2">
              Number of Questions
            </label>
            <span className="text-sm font-bold text-ink tabular-nums">
              {questionCount} questions · Est. {formatEstimatedTime(estimatedMinutes)}
            </span>
          </div>

          <input
            id="written-q-count"
            type="range"
            min={3}
            max={50}
            step={1}
            value={questionCount}
            onChange={(e) => selectQuestionCount(Number(e.target.value))}
            className="w-full accent-emerald-600 cursor-pointer"
          />

          <div className="flex flex-wrap items-center gap-1.5">
            {WRITTEN_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => selectQuestionCount(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                  questionCount === preset
                    ? 'btn-accent'
                    : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="bg-subtle border border-hairline rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-ink-2">
              <Clock className="w-3.5 h-3.5 text-accent" />
              Estimated finish time (~3.5 min per structured question)
            </span>
            <span className="font-bold text-ink tabular-nums">
              {formatEstimatedTime(estimatedMinutes)}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2">
              <Timer className="w-3.5 h-3.5 text-accent" />
              Exam Countdown Timer
            </span>
            <button
              type="button"
              onClick={() => setTimerEnabled((v) => !v)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                timerEnabled
                  ? 'bg-accent-soft border-accent text-accent'
                  : 'bg-subtle border-hairline text-ink-2'
              }`}
            >
              {timerEnabled ? 'Timed On' : 'Untimed'}
            </button>
          </div>

          {timerEnabled && (
            <div className="bg-subtle border border-hairline rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-ink-muted">Target time limit</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from(
                  new Set([
                    estimatedMinutes,
                    Math.max(10, Math.round(estimatedMinutes * 0.75)),
                    Math.min(240, Math.round(estimatedMinutes * 1.25)),
                    15,
                    30,
                    60,
                  ])
                )
                  .sort((a, b) => a - b)
                  .map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setTimerMinutes(mins)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                        timerMinutes === mins
                          ? 'btn-accent'
                          : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                      }`}
                    >
                      {formatEstimatedTime(mins)}
                      {mins === estimatedMinutes ? ' (Est.)' : ''}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <p className="text-xs text-ink-muted">
            {questionCount > BATCH_SIZE
              ? `Prepared in ${Math.ceil(questionCount / BATCH_SIZE)} batches so every question stays detailed and unique`
              : `Grounded in ${topic.code} syllabus notes & learning objectives`}
          </p>
          <button
            type="button"
            onClick={generatePaper}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg btn-accent text-sm font-semibold cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            Generate {questionCount}-Question Paper
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'loading') {
    const pct =
      genProgress.total > 0
        ? Math.min(100, Math.round((genProgress.ready / genProgress.total) * 100))
        : 0;
    return (
      <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-8 md:p-10 flex flex-col items-center justify-center text-center gap-4">
        <Loader2 className="w-7 h-7 text-accent animate-spin" />
        <div className="space-y-1">
          <h2 className="text-base font-bold text-ink">
            Building your {genProgress.total}-question {boardLabel} topical paper…
          </h2>
          <p className="text-xs text-ink-2 tabular-nums">
            Batch {genProgress.batch} of {genProgress.totalBatches} · {genProgress.ready} / {genProgress.total} questions ready for {topic.code} {topic.title}
          </p>
        </div>
        <div className="w-full max-w-md space-y-1.5">
          <div className="w-full h-2 rounded-full bg-subtle overflow-hidden border border-hairline">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${Math.max(4, pct)}%` }}
            />
          </div>
          <p className="text-[11px] text-ink-muted tabular-nums">{pct}% complete</p>
        </div>
        <button
          type="button"
          onClick={() => abortRef.current?.abort()}
          className="px-3.5 py-1.5 rounded-lg border border-hairline bg-surface text-xs font-medium text-ink-2 hover:text-ink cursor-pointer"
        >
          Cancel Generation
        </button>
      </div>
    );
  }

  if (phase === 'summary') {
    const pct =
      runningTotals.totalMax > 0
        ? Math.round((runningTotals.awarded / runningTotals.totalMax) * 100)
        : 0;
    return (
      <div className="max-w-3xl mx-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-1">
            <p className={`text-xs font-semibold ${expiredByTime ? 'text-red-500' : 'text-accent'}`}>
              {expiredByTime ? 'Time Expired — Paper Submitted' : 'Topical Written Exam Complete'}
            </p>
            <h2 className="text-2xl font-bold text-ink tabular-nums">
              {runningTotals.awarded} / {runningTotals.totalMax} marks ({pct}%)
            </h2>
            <p className="text-xs text-ink-2">
              {topic.code} {topic.title} · {boardLabel} {subjectName}
              {xpEarned > 0 ? ` · +${xpEarned} XP earned` : ''}
            </p>
          </div>
          {alarmPlaying && (
            <button
              type="button"
              onClick={stopTimerAlarm}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer shrink-0"
            >
              <BellOff className="w-3.5 h-3.5" />
              Stop Alarm
            </button>
          )}
        </div>

        <div className="space-y-4">
          {questions.map((q, idx) => {
            const m = markings[q.id];
            const ratio = m ? m.awardedMarks / Math.max(1, q.marks) : 0;
            const badgeClass =
              !m
                ? 'bg-subtle text-ink-muted border-hairline'
                : ratio >= 0.75
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                : ratio >= 0.4
                ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                : 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30';

            return (
              <div key={q.id} className="border border-hairline rounded-xl p-4 space-y-2.5 bg-subtle/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-ink">
                    <span className="text-ink-muted mr-1.5">Q{idx + 1}.</span>
                    <MathText text={q.question} />
                  </div>
                  <span className={`px-2.5 py-1 rounded-md border text-xs font-bold tabular-nums shrink-0 ${badgeClass}`}>
                    {m ? `${m.awardedMarks}/${q.marks}` : `0/${q.marks}`}
                  </span>
                </div>
                {responses[q.id]?.trim() && (
                  <p className="text-xs text-ink-2 whitespace-pre-wrap">
                    <span className="font-semibold text-ink">Your answer: </span>
                    {responses[q.id]}
                  </p>
                )}
                {m?.examinerFeedback && (
                  <p className="text-xs text-ink-2">
                    <span className="font-semibold text-accent">Examiner: </span>
                    <MathText text={m.examinerFeedback} />
                  </p>
                )}
                <p className="text-xs text-ink-muted">
                  <span className="font-semibold text-ink-2">Model answer: </span>
                  <MathText text={q.modelAnswer} />
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              stopTimerAlarm();
              setPhase('setup');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-hairline bg-surface text-xs font-semibold text-ink-2 hover:text-ink cursor-pointer"
          >
            Back to Setup
          </button>
          <button
            type="button"
            onClick={generatePaper}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-accent text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            New Topical Set
          </button>
        </div>
      </div>
    );
  }

  // Active question view
  if (!currentQuestion) return null;
  const lowTimeWarning = timerEnabled && secondsLeft <= 60;
  const ratio = currentMarking
    ? currentMarking.awardedMarks / Math.max(1, currentQuestion.marks)
    : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Compact paper toolbar */}
      <div className="bg-surface border border-hairline rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-2 min-w-0 flex-1">
          <span className="text-xs font-bold text-ink tabular-nums">
            Question {currentIdx + 1} of {questions.length}
          </span>
          <div className="flex items-center gap-1 flex-wrap max-h-20 overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const marked = Boolean(markings[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(idx);
                    setMarkError(null);
                    setShowMarkScheme(false);
                    setShowModelAnswer(false);
                  }}
                  aria-label={`Jump to question ${idx + 1}`}
                  className={`w-6 h-6 rounded-md text-[11px] font-bold tabular-nums border cursor-pointer transition-colors ${
                    idx === currentIdx
                      ? 'btn-accent border-transparent'
                      : marked
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-subtle border-hairline text-ink-2 hover:text-ink'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-ink-2 tabular-nums">
            Marked: {runningTotals.awarded}/{runningTotals.markedMax}
          </span>

          {timerEnabled && (
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-bold tabular-nums ${
                  lowTimeWarning
                    ? 'bg-red-500/10 border-red-500/40 text-red-600 dark:text-red-400'
                    : 'bg-subtle border-hairline text-ink'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {formatExamDuration(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerPaused((p) => !p)}
                aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
                className="p-1.5 rounded-md border border-hairline bg-surface text-ink-2 hover:text-ink cursor-pointer"
              >
                {timerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}

          {alarmPlaying && (
            <button
              type="button"
              onClick={stopTimerAlarm}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-600 text-white text-xs font-semibold cursor-pointer"
            >
              <BellOff className="w-3.5 h-3.5" />
              Stop
            </button>
          )}
        </div>
      </div>

      {/* Paper-style Question Card */}
      <div className="bg-surface border border-hairline rounded-xl p-6 md:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-accent uppercase tracking-wide">
              {currentQuestion.commandWord}
            </span>
            <span className="text-ink-muted">·</span>
            <span className="text-ink-2 font-medium">
              {topic.code} {topic.title}
            </span>
          </div>
          <span className="text-xs font-bold text-ink tabular-nums">
            [{currentQuestion.marks} {currentQuestion.marks === 1 ? 'mark' : 'marks'}]
          </span>
        </div>

        {currentQuestion.context && (
          <div className="bg-subtle border-l-2 border-accent rounded-r-lg px-4 py-3 text-sm text-ink-2 leading-relaxed">
            <MathText text={currentQuestion.context} />
          </div>
        )}

        <div className="text-base font-semibold text-ink leading-relaxed">
          <MathText text={currentQuestion.question} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <label htmlFor="written-exam-answer" className="font-medium text-ink-2">
              Your Written Answer
            </label>
            <span className="tabular-nums">
              {wordCount} {wordCount === 1 ? 'word' : 'words'} · Ctrl+Enter to submit
            </span>
          </div>
          <textarea
            id="written-exam-answer"
            value={currentAnswer}
            onChange={(e) => {
              const val = e.target.value;
              setResponses((prev) => ({ ...prev, [currentQuestion.id]: val }));
              if (markError) setMarkError(null);
            }}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !markingLoading) {
                e.preventDefault();
                void handleSubmitAnswer();
              }
            }}
            rows={Math.max(4, Math.min(8, currentQuestion.marks + 2))}
            placeholder={`Write your full exam-style answer here (${currentQuestion.marks} distinct points for full marks)…`}
            className="w-full rounded-xl border border-hairline bg-subtle/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent focus:bg-surface transition-colors leading-relaxed resize-y"
          />
        </div>

        {markError && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{markError}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowMarkScheme((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface text-xs font-medium text-ink-2 hover:text-ink cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {showMarkScheme ? 'Hide Mark Scheme' : 'Peek Mark Scheme'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSubmitAnswer}
              disabled={markingLoading || !currentAnswer.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-accent text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {markingLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Marking…
                </>
              ) : currentMarking ? (
                'Re-mark Answer'
              ) : (
                'Submit Answer for Marking'
              )}
            </button>
            <button
              type="button"
              onClick={handleAdvance}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-hairline bg-surface text-xs font-semibold text-ink hover-bg-subtle cursor-pointer"
            >
              {currentIdx + 1 < questions.length ? 'Next Question' : 'Finish Paper'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Optional Self-Check Mark Scheme */}
        {showMarkScheme && (
          <div className="border border-hairline rounded-xl bg-subtle/60 p-4 space-y-3">
            <div className="text-xs font-bold text-ink">
              Official-Style Mark Scheme ({currentQuestion.marks} marks)
            </div>
            <ul className="space-y-1.5 text-xs text-ink-2 list-disc list-inside">
              {currentQuestion.markSchemePoints.map((pt, i) => (
                <li key={i}>
                  <MathText text={pt} />
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-hairline">
              <span className="text-[11px] text-ink-muted mr-1">Self-mark:</span>
              {Array.from({ length: currentQuestion.marks + 1 }, (_, score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => handleSelfMark(score)}
                  className={`w-7 h-7 rounded-md text-xs font-bold tabular-nums border cursor-pointer ${
                    currentMarking?.awardedMarks === score
                      ? 'btn-accent border-transparent'
                      : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Examiner Marking Report */}
        {currentMarking && (
          <div className="border border-hairline rounded-xl p-5 space-y-4 bg-subtle/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-ink">Examiner Marking Report</div>
              <span
                className={`px-3 py-1 rounded-md border text-xs font-bold tabular-nums ${
                  ratio >= 0.75
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                    : ratio >= 0.4
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300'
                    : 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-300'
                }`}
              >
                {currentMarking.awardedMarks} / {currentMarking.maxMarks} marks
              </span>
            </div>

            {currentMarking.examinerFeedback && (
              <p className="text-sm text-ink-2 leading-relaxed">
                <MathText text={currentMarking.examinerFeedback} />
              </p>
            )}

            {(currentMarking.matchedPoints.length > 0 || currentMarking.missedPoints.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentMarking.matchedPoints.length > 0 && (
                  <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Marks Earned
                    </div>
                    <ul className="space-y-1 text-xs text-ink-2">
                      {currentMarking.matchedPoints.map((pt, i) => (
                        <li key={i}>
                          • <MathText text={pt} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentMarking.missedPoints.length > 0 && (
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Missed Points
                    </div>
                    <ul className="space-y-1 text-xs text-ink-2">
                      {currentMarking.missedPoints.map((pt, i) => (
                        <li key={i}>
                          • <MathText text={pt} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowModelAnswer((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
            >
              {showModelAnswer ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" /> Hide Model Answer
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" /> Show Full-Mark Model Answer
                </>
              )}
            </button>

            {showModelAnswer && (
              <div className="rounded-lg border border-hairline bg-surface p-3.5 text-xs text-ink-2 leading-relaxed space-y-1.5">
                <div className="font-bold text-ink">Model Answer</div>
                <p>
                  <MathText text={currentQuestion.modelAnswer} />
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
