import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BellOff,
  CheckCircle2,
  Clock,
  Database,
  FilePenLine,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import {
  getQuestionsForSubject,
  getSubjectForTopicId,
  getTopicById,
  getTopicsForSubject,
  getUnitsForSubject,
} from '../data/curriculum';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { MathText } from './MathText';
import { WrittenExamSim } from './WrittenExamSim';
import { RocketSticker } from './StudyDoodleStickers';
import { useStudy } from '../context/StudyContext';
import {
  getUnseenCount,
  markQuestionsSeen,
  pickUnseenFirst,
  shuffleCopy,
  shuffleQuestionOptions,
} from '../utils/questionRotation';
import {
  isTimerAlarmPlaying,
  primeTimerAlarm,
  stopTimerAlarm,
  subscribeAlarmState,
} from '../utils/alarmSound';
import { formatExamDuration, playTimerChime } from './SimpleExamTimer';
import type { QuizQuestion, SubjectKey } from '../types/study';

export interface QuizLaunchRequest {
  mode: 'standard' | 'mock' | 'mixed';
  scope?: SubjectKey | 'all';
  nonce: number;
}

interface QuizzesViewProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  quizLaunchMode?: QuizLaunchRequest;
}

const MCQ_PRESETS = [3, 5, 10, 15, 20, 30, 40, 50];
const AI_MCQ_BATCH_SIZE = 8;

function estimateMcqMinutes(questionCount: number): number {
  return Math.max(3, Math.ceil(questionCount * 1.5));
}

function formatExamEstimate(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs} ${hrs === 1 ? 'hr' : 'hrs'}` : `${hrs} ${hrs === 1 ? 'hr' : 'hrs'} ${rem} min`;
}

export function QuizzesView({
  selectedTopicId,
  onSelectTopic,
  quizLaunchMode,
}: QuizzesViewProps) {
  const {
    profile,
    getSubjectBoard,
    activeSubject,
    enrolledSubjects,
    setActiveSubject,
    setEnrolledSubjects,
    topicProgress,
    recordQuizResult,
  } = useStudy();
  const userId = profile.uid || 'guest';
  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );
  const otherSubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => !enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );
  const [quizMode, setQuizMode] = useState<'mcq' | 'written'>('mcq');
  const [questionSource, setQuestionSource] = useState<'ai' | 'bank'>('ai');
  const [quizScope, setQuizScope] = useState<'topic' | 'unit' | 'subject' | 'mixed_all' | 'mixed_subject'>('topic');
  const [desiredCount, setDesiredCount] = useState<number>(10);
  const [quizStarted, setQuizStarted] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiPartialQuestions, setAiPartialQuestions] = useState<QuizQuestion[]>([]);
  const [aiProgress, setAiProgress] = useState<{
    ready: number;
    total: number;
    batch: number;
    totalBatches: number;
  }>({ ready: 0, total: 0, batch: 0, totalBatches: 1 });
  const aiAbortRef = useRef<AbortController | null>(null);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [poolCycledNotice, setPoolCycledNotice] = useState(false);

  // Optional Exam Timer settings & state
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(10);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [timerPaused, setTimerPaused] = useState(false);
  const [expiredByTime, setExpiredByTime] = useState(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<
    Array<{ question: QuizQuestion; chosen: number; chosenLabel?: string }>
  >([]);
  const [finished, setFinished] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  const subjectMeta = getSubjectMeta(activeSubject);
  const subjectUnits = getUnitsForSubject(activeSubject);
  const subjectTopics = getTopicsForSubject(activeSubject);
  const topic = subjectTopics.find((t) => t.id === selectedTopicId) ?? subjectTopics[0];

  const { fullPool, scopeKey } = useMemo(() => {
    if (quizScope === 'mixed_all') {
      const pool = enrolledSubjects.flatMap((sk) => getQuestionsForSubject(sk));
      const resolved = pool.length > 0 ? pool : getQuestionsForSubject(activeSubject);
      return {
        fullPool: resolved,
        scopeKey: 'quiz_mixed_all',
      };
    }
    if (quizScope === 'mixed_subject') {
      const pool = getQuestionsForSubject(activeSubject);
      return {
        fullPool: pool,
        scopeKey: `quiz_mixed_${activeSubject}`,
      };
    }
    if (quizScope === 'subject') {
      const pool = getQuestionsForSubject(activeSubject);
      return {
        fullPool: pool,
        scopeKey: `quiz_subject_${activeSubject}`,
      };
    }
    if (quizScope === 'unit') {
      const pool = getQuestionsForSubject(activeSubject).filter(
        (q) => q.unitId === topic.unitId
      );
      return {
        fullPool: pool,
        scopeKey: `quiz_unit_${topic.unitId}`,
      };
    }
    return {
      fullPool: topic.questions,
      scopeKey: `quiz_topic_${topic.id}`,
    };
  }, [quizScope, topic, activeSubject, enrolledSubjects]);

  const maxBankSelectable = Math.min(50, Math.max(1, fullPool.length));
  const maxSelectable = questionSource === 'ai' ? 50 : maxBankSelectable;
  const targetSize = Math.min(maxSelectable, Math.max(3, desiredCount));
  const previewCount =
    questionSource === 'ai' ? targetSize : Math.min(targetSize, fullPool.length);
  const unseenCount = useMemo(
    () => getUnseenCount(fullPool, scopeKey, userId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fullPool, scopeKey, userId, finished, quizStarted]
  );

  const questions = quizStarted ? sessionQuestions : fullPool.slice(0, previewCount);

  const recommendedMinutes = useMemo(() => estimateMcqMinutes(previewCount), [previewCount]);

  const subjectQuestionTotal = useMemo(
    () => getQuestionsForSubject(activeSubject).length,
    [activeSubject]
  );

  const allEnrolledQuestionTotal = useMemo(
    () => enrolledSubjects.flatMap((sk) => getQuestionsForSubject(sk)).length,
    [enrolledSubjects]
  );

  const selectDesiredCount = (count: number) => {
    const clamped = Math.min(maxSelectable, Math.max(1, Math.round(count)));
    setDesiredCount(clamped);
    setTimerMinutes(estimateMcqMinutes(clamped));
  };

  const resetToSetup = useCallback(() => {
    aiAbortRef.current?.abort();
    aiAbortRef.current = null;
    setAiLoading(false);
    setAiError(null);
    setAiPartialQuestions([]);
    setQuizStarted(false);
    setSessionQuestions([]);
    setPoolCycledNotice(false);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers([]);
    setFinished(false);
    setXpEarned(0);
    setTimerPaused(false);
    setExpiredByTime(false);
  }, []);

  useEffect(() => {
    resetToSetup();
  }, [selectedTopicId, quizScope, activeSubject, resetToSetup]);

  useEffect(() => {
    setTimerMinutes(recommendedMinutes);
  }, [recommendedMinutes]);

  useEffect(() => {
    if (!quizLaunchMode || quizLaunchMode.nonce === 0) return;
    if (quizLaunchMode.mode === 'mock') {
      setQuizScope('subject');
      setTimerEnabled(true);
      setTimerMinutes(30);
    } else if (quizLaunchMode.mode === 'mixed') {
      if (quizLaunchMode.scope === 'all') {
        setQuizScope('mixed_all');
      } else {
        setQuizScope('mixed_subject');
      }
      setTimerEnabled(true);
      setTimerMinutes(10);
    } else {
      setQuizScope('topic');
      setTimerEnabled(false);
    }
    resetToSetup();
  }, [quizLaunchMode, resetToSetup]);

  const [alarmPlaying, setAlarmPlaying] = useState<boolean>(() => isTimerAlarmPlaying());

  useEffect(() => {
    return subscribeAlarmState(setAlarmPlaying);
  }, []);

  const buildScopeContext = (): { scopeLabel: string; topicsContext: string } => {
    const formatTopicBrief = (t: typeof topic) => {
      const objs = t.learningObjectives.slice(0, 3).join('; ');
      const notes = t.notes
        .slice(0, 2)
        .map((n) => `${n.heading}: ${n.summary}`)
        .join(' | ');
      const terms = t.keyTerms
        .slice(0, 4)
        .map((k) => `${k.term} (${k.definition})`)
        .join('; ');
      return `[${t.code} ${t.title}] ${objs ? `Objectives: ${objs}. ` : ''}${notes ? `Notes: ${notes}. ` : ''}${terms ? `Terms: ${terms}` : ''}`;
    };

    if (quizScope === 'mixed_all') {
      const sampleTopics = shuffleCopy(
        enrolledSubjects.flatMap((sk) =>
          getTopicsForSubject(sk).slice(0, 3)
        )
      ).slice(0, 8);
      return {
        scopeLabel: 'Mixed revision across enrolled IGCSE subjects',
        topicsContext: sampleTopics.map(formatTopicBrief).join('\n').slice(0, 3100),
      };
    }

    if (quizScope === 'subject' || quizScope === 'mixed_subject') {
      const sampleTopics = shuffleCopy(subjectTopics).slice(0, 8);
      return {
        scopeLabel: `${subjectMeta.name} — Full Subject (${subjectUnits.length} units)`,
        topicsContext: sampleTopics.map(formatTopicBrief).join('\n').slice(0, 3100),
      };
    }

    if (quizScope === 'unit') {
      const unitObj = subjectUnits.find((u) => u.id === topic.unitId);
      const unitTopics = unitObj?.topics ?? [topic];
      return {
        scopeLabel: `${subjectMeta.name} — Unit ${unitObj?.number ?? ''}: ${unitObj?.title ?? topic.title}`,
        topicsContext: unitTopics.map(formatTopicBrief).join('\n').slice(0, 3100),
      };
    }

    return {
      scopeLabel: `${subjectMeta.name} — ${topic.code} ${topic.title}`,
      topicsContext: formatTopicBrief(topic).slice(0, 3100),
    };
  };

  const launchQuestions = (list: QuizQuestion[], cycled = false) => {
    const randomised = shuffleCopy(list).map((q) => shuffleQuestionOptions(q));
    setSessionQuestions(randomised);
    setPoolCycledNotice(cycled);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers([]);
    setFinished(false);
    setXpEarned(0);
    setExpiredByTime(false);
    setTimerPaused(false);
    setSecondsLeft(estimateMcqMinutes(randomised.length) > timerMinutes && list.length < targetSize ? estimateMcqMinutes(randomised.length) * 60 : timerMinutes * 60);
    setQuizStarted(true);
  };

  const startBankQuiz = () => {
    stopTimerAlarm();
    if (timerEnabled) primeTimerAlarm();
    setAiError(null);
    setAiPartialQuestions([]);
    const { picked, poolExhaustedAndReset } = pickUnseenFirst(
      fullPool,
      targetSize,
      scopeKey,
      userId
    );
    launchQuestions(picked, poolExhaustedAndReset);
  };

  const startAiQuiz = async () => {
    aiAbortRef.current?.abort();
    const controller = new AbortController();
    aiAbortRef.current = controller;

    stopTimerAlarm();
    if (timerEnabled) primeTimerAlarm();
    setAiLoading(true);
    setAiError(null);
    setAiPartialQuestions([]);

    const total = previewCount;
    const totalBatches = Math.ceil(total / AI_MCQ_BATCH_SIZE);
    const seed = Date.now() + Math.floor(Math.random() * 99999);
    const board = getSubjectBoard(activeSubject);
    const subjectCode = board === 'EDX' ? subjectMeta.edxCode : subjectMeta.caieCode;
    const { scopeLabel, topicsContext } = buildScopeContext();

    const collected: QuizQuestion[] = [];
    const seenTexts = new Set<string>();
    setAiProgress({ ready: 0, total, batch: 1, totalBatches });

    try {
      for (let b = 0; b < totalBatches; b++) {
        const remaining = total - collected.length;
        if (remaining <= 0) break;
        const batchCount = Math.min(AI_MCQ_BATCH_SIZE, remaining);
        setAiProgress({ ready: collected.length, total, batch: b + 1, totalBatches });

        const res = await fetch('/api/ai/mcq/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            board,
            subjectName: subjectMeta.name,
            subjectCode,
            scopeLabel,
            topicsContext,
            questionCount: batchCount,
            seed,
            batchIndex: b,
            totalBatches,
            avoidQuestions: collected.map((q) => q.question.slice(0, 95)),
          }),
        });

        const data = (await res.json()) as {
          questions?: Array<{
            id: string;
            question: string;
            options: [string, string, string, string];
            correctIndex: 0 | 1 | 2 | 3;
            explanation: string;
            difficulty: 'Core' | 'Extended';
            marks: number;
          }>;
          error?: string;
        };

        if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
          throw new Error(data.error || 'Could not generate verified AI questions right now.');
        }

        for (const item of data.questions) {
          const norm = item.question.trim().toLowerCase();
          if (seenTexts.has(norm)) continue;
          seenTexts.add(norm);
          collected.push({
            id: item.id,
            topicId: topic.id,
            unitId: topic.unitId,
            subjectKey: activeSubject,
            difficulty: item.difficulty === 'Core' ? 'Core' : 'Extended',
            question: item.question,
            options: item.options,
            correctIndex: item.correctIndex,
            explanation: item.explanation,
            marks: item.marks || 1,
          });
          if (collected.length >= total) break;
        }
        setAiProgress({ ready: collected.length, total, batch: b + 1, totalBatches });
      }

      if (collected.length === 0) {
        throw new Error('Could not verify generated questions. Please try again.');
      }

      setAiLoading(false);
      launchQuestions(collected, false);
    } catch (err: unknown) {
      setAiLoading(false);
      if (err instanceof DOMException && err.name === 'AbortError') {
        if (collected.length > 0) {
          setAiPartialQuestions(collected);
          setAiError(`Generation stopped early with ${collected.length} of ${total} verified questions ready.`);
        }
        return;
      }
      if (collected.length > 0) {
        setAiPartialQuestions(collected);
        setAiError(
          `Prepared ${collected.length} of ${total} verified questions before a connection issue. Start with those ${collected.length} questions now or retry.`
        );
      } else {
        setAiError(
          err instanceof Error
            ? err.message
            : 'Unable to reach the AI question generator right now.'
        );
      }
    } finally {
      if (aiAbortRef.current === controller) {
        aiAbortRef.current = null;
      }
    }
  };

  const startQuiz = () => {
    if (questionSource === 'ai') {
      void startAiQuiz();
      return;
    }
    startBankQuiz();
  };

  const finishingRef = useRef(false);

  const finalizeQuiz = useCallback(
    async (
      finalAnswers: Array<{ question: QuizQuestion; chosen: number; chosenLabel?: string }>,
      timedOut = false
    ) => {
      if (finishingRef.current) return;
      finishingRef.current = true;
      try {
        const dedupedMap = new Map<
          string,
          { question: QuizQuestion; chosen: number; chosenLabel?: string }
        >();
        for (const item of finalAnswers) {
          dedupedMap.set(item.question.id, item);
        }
        const safeAnswers = Array.from(dedupedMap.values());

        const totalCorrect = safeAnswers.filter(
          (a) => a.chosen === a.question.correctIndex
        ).length;
        const activeLen = sessionQuestions.length || questions.length;
        const scorePct =
          activeLen > 0 ? Math.round((totalCorrect / activeLen) * 100) : 0;
        const missed = safeAnswers
          .filter((a) => a.chosen !== a.question.correctIndex)
          .map((a) => ({
            question: a.question,
            selectedText:
              a.chosenLabel ?? a.question.options[a.chosen] ?? 'No answer',
          }));

        // Mark answered questions as seen across active + mixed/daily pools
        for (const ans of safeAnswers) {
          if (ans.chosen === -1) continue;
          const qSubject = getSubjectForTopicId(ans.question.topicId);
          markQuestionsSeen(
            [ans.question.id],
            [
              scopeKey,
              `quiz_topic_${ans.question.topicId}`,
              `quiz_unit_${ans.question.unitId}`,
              `quiz_subject_${qSubject}`,
              `quiz_mixed_${qSubject}`,
              'quiz_mixed_all',
              `daily_${qSubject}`,
              'daily_all',
            ],
            userId
          );
        }

        let earned = 0;
        try {
          earned = await recordQuizResult(topic.id, scorePct, totalCorrect, missed);
        } catch (err) {
          console.error('Error recording quiz result:', err);
        }

        setAnswers(safeAnswers);
        setXpEarned(earned);
        setExpiredByTime(timedOut);
        setFinished(true);
      } finally {
        finishingRef.current = false;
      }
    },
    [sessionQuestions.length, questions.length, recordQuizResult, topic.id, scopeKey, userId]
  );

  // Refs for clean auto-submit when countdown hits 00:00
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const currentIdxRef = useRef(currentIdx);
  currentIdxRef.current = currentIdx;
  const submittedRef = useRef(submitted);
  submittedRef.current = submitted;
  const selectedOptionRef = useRef(selectedOption);
  selectedOptionRef.current = selectedOption;

  useEffect(() => {
    if (!quizStarted || finished || !timerEnabled || timerPaused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          playTimerChime();

          const recorded = [...answersRef.current];
          const answeredIds = new Set(recorded.map((a) => a.question.id));
          const activeQ = questions[currentIdxRef.current];
          if (
            activeQ &&
            !answeredIds.has(activeQ.id) &&
            !submittedRef.current &&
            selectedOptionRef.current !== null
          ) {
            recorded.push({ question: activeQ, chosen: selectedOptionRef.current });
            answeredIds.add(activeQ.id);
          }

          for (const q of questions) {
            if (!answeredIds.has(q.id)) {
              recorded.push({
                question: q,
                chosen: -1,
                chosenLabel: 'Time expired (unanswered)',
              });
            }
          }

          void finalizeQuiz(recorded, true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [quizStarted, finished, timerEnabled, timerPaused, questions, finalizeQuiz]);

  const currentQuestion = questions[currentIdx];

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    setSubmitted(true);
    setAnswers((prev) => {
      if (prev.some((a) => a.question.id === currentQuestion.id)) {
        return prev.map((a) =>
          a.question.id === currentQuestion.id
            ? { question: currentQuestion, chosen: selectedOption }
            : a
        );
      }
      return [...prev, { question: currentQuestion, chosen: selectedOption }];
    });
  };

  const handleNext = async () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmitted(false);
      return;
    }
    const finalList =
      currentQuestion &&
      selectedOption !== null &&
      !answers.some((a) => a.question.id === currentQuestion.id)
        ? [...answers, { question: currentQuestion, chosen: selectedOption }]
        : answers;
    await finalizeQuiz(finalList, false);
  };

  const handleSubjectChange = (nextSubject: SubjectKey) => {
    if (!enrolledSubjects.includes(nextSubject)) {
      setEnrolledSubjects([...enrolledSubjects, nextSubject]);
    }
    setActiveSubject(nextSubject);
    const first = getTopicsForSubject(nextSubject)[0];
    if (first) onSelectTopic(first.id);
  };

  const progressStats = topicProgress[topic.id];
  const lowTimeWarning = timerEnabled && secondsLeft <= 30;

  return (
    <div className="space-y-6">
      <div className="or-glass or-glass-sheen border border-hairline rounded-2xl p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <RocketSticker className="w-10 h-10 shrink-0 -rotate-6" />
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-ink">{subjectMeta.name} Quizzes</h1>
            <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
              {topic.code} {topic.title} · Best score: {progressStats?.bestQuizScore ?? 0}% · Attempts:{' '}
              {progressStats?.quizAttempts ?? 0}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={activeSubject}
            onChange={(e) => handleSubjectChange(e.target.value as SubjectKey)}
            aria-label="Choose quiz subject"
            className="px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
          >
            <optgroup label="Your courses">
              {mySubjects.map((s) => {
                const sb = getSubjectBoard(s.key);
                return (
                  <option key={s.key} value={s.key}>
                    {s.name} ({sb === 'EDX' ? `EDX ${s.edxCode}` : `CIE ${s.caieCode}`})
                  </option>
                );
              })}
            </optgroup>
            {otherSubjects.length > 0 && (
              <optgroup label="All other subjects">
                {otherSubjects.map((s) => {
                  const sb = getSubjectBoard(s.key);
                  return (
                    <option key={s.key} value={s.key}>
                      {s.name} ({sb === 'EDX' ? `EDX ${s.edxCode}` : `CIE ${s.caieCode}`})
                    </option>
                  );
                })}
              </optgroup>
            )}
          </select>

          <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
            <button
              type="button"
              onClick={() => setQuizMode('mcq')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                quizMode === 'mcq'
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              MCQ Quiz
            </button>
            <button
              type="button"
              onClick={() => {
                setQuizMode('written');
                setQuizStarted(false);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                quizMode === 'written'
                  ? 'bg-surface text-accent shadow-sm'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <FilePenLine className="w-3.5 h-3.5" />
              Written Exam Simulation
            </button>
          </div>

          {quizMode === 'mcq' && (
            <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
              <button
                type="button"
                onClick={() => setQuizScope('topic')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizScope === 'topic'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                Topic ({topic.questions.length})
              </button>
              <button
                type="button"
                onClick={() => setQuizScope('unit')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizScope === 'unit'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                Full Unit
              </button>
              <button
                type="button"
                onClick={() => setQuizScope('mixed_subject')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizScope === 'mixed_subject' || quizScope === 'mixed_all'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                Mixed
              </button>
              <button
                type="button"
                onClick={() => setQuizScope('subject')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizScope === 'subject'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                Full Subject
              </button>
            </div>
          )}

          {(quizMode === 'written' || (quizScope !== 'subject' && quizScope !== 'mixed_all' && quizScope !== 'mixed_subject')) && (
            <select
              value={topic.id}
              onChange={(e) => onSelectTopic(e.target.value)}
              aria-label="Choose quiz topic"
              className="px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink max-w-xs cursor-pointer"
            >
              {subjectUnits.map((u) => (
                <optgroup key={u.id} label={`Unit ${u.number}: ${u.title}`}>
                  {u.topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code} {t.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          )}
        </div>
      </div>

      {quizMode === 'written' ? (
        <WrittenExamSim
          board={getSubjectBoard(activeSubject)}
          subjectName={subjectMeta.name}
          subjectCode={
            getSubjectBoard(activeSubject) === 'EDX'
              ? subjectMeta.edxCode
              : subjectMeta.caieCode
          }
          topic={topic}
          onRecordResult={(scorePct, awardedMarks) =>
            recordQuizResult(topic.id, scorePct, awardedMarks, [])
          }
        />
      ) : aiLoading ? (
        <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-8 md:p-10 flex flex-col items-center justify-center text-center gap-4">
          <Loader2 className="w-7 h-7 text-accent animate-spin" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-ink">
              Generating & verifying {aiProgress.total} randomised MCQs…
            </h2>
            <p className="text-xs text-ink-2 tabular-nums">
              Batch {aiProgress.batch} of {aiProgress.totalBatches} · {aiProgress.ready} / {aiProgress.total} accuracy-checked questions ready
            </p>
          </div>
          <div className="w-full max-w-md space-y-1.5">
            <div className="w-full h-2 rounded-full bg-subtle overflow-hidden border border-hairline">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{
                  width: `${Math.max(
                    4,
                    aiProgress.total > 0
                      ? Math.min(100, Math.round((aiProgress.ready / aiProgress.total) * 100))
                      : 0
                  )}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-ink-muted tabular-nums">
              Every answer and distractor is checked and shuffled before you start
            </p>
          </div>
          <button
            type="button"
            onClick={() => aiAbortRef.current?.abort()}
            className="px-3.5 py-1.5 rounded-lg border border-hairline bg-surface text-xs font-medium text-ink-2 hover:text-ink cursor-pointer"
          >
            Cancel Generation
          </button>
        </div>
      ) : !quizStarted ? (
        <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-accent">Before You Start</p>
            <h2 className="text-xl font-bold text-ink">
              {quizScope === 'mixed_all'
                ? `Exam Practice — All Subjects (${previewCount} Mixed)`
                : quizScope === 'mixed_subject'
                ? `${subjectMeta.name} — Exam Practice (${previewCount} Mixed)`
                : quizScope === 'subject'
                ? `${subjectMeta.name} — Full Subject Quiz`
                : quizScope === 'unit'
                ? `${topic.code.replace(/\.\d+$/, '')} — Full Unit Quiz`
                : `${topic.code} ${topic.title}`}
            </h2>
            <p className="text-sm text-ink-2 tabular-nums">
              {previewCount} randomised questions ·{' '}
              {questionSource === 'ai'
                ? 'Freshly generated & accuracy-checked'
                : unseenCount > 0
                ? `${unseenCount} of ${fullPool.length} unseen`
                : `All ${fullPool.length} seen — cycles fresh`}{' '}
              · Est. finish time: {formatExamEstimate(recommendedMinutes)}
            </p>
            {poolCycledNotice && (
              <p className="text-xs text-accent">
                You completed every unique question in this pool — questions have been reshuffled for another pass.
              </p>
            )}
          </div>

          {aiError && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{aiError}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {aiPartialQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => launchQuestions(aiPartialQuestions, false)}
                    className="px-3 py-1.5 rounded-md bg-surface border border-hairline text-ink font-semibold cursor-pointer hover-bg-subtle"
                  >
                    Start ({aiPartialQuestions.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={startBankQuiz}
                  className="px-3 py-1.5 rounded-md bg-surface border border-hairline text-ink font-semibold cursor-pointer hover-bg-subtle"
                >
                  Use Bank
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-ink-2">Question Source</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuestionSource('ai');
                  setAiError(null);
                }}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  questionSource === 'ai'
                    ? 'bg-accent-soft border-accent'
                    : 'bg-surface border-hairline hover-bg-subtle'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Sparkles className="w-4 h-4 text-accent" />
                  AI Generated (Verified)
                </div>
                <p className="text-xs text-ink-2 mt-1 leading-relaxed">
                  Fresh randomised questions checked step-by-step against your syllabus, up to 50 per quiz.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setQuestionSource('bank');
                  setAiError(null);
                }}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  questionSource === 'bank'
                    ? 'bg-accent-soft border-accent'
                    : 'bg-surface border-hairline hover-bg-subtle'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Database className="w-4 h-4 text-accent" />
                  Question Bank (Instant)
                </div>
                <p className="text-xs text-ink-2 mt-1 leading-relaxed">
                  Curated bank with shuffled question order and randomised A/B/C/D options.
                </p>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="mcq-q-count" className="text-xs font-semibold text-ink-2">
                Number of Questions
              </label>
              <span className="text-sm font-bold text-ink tabular-nums">
                {previewCount} {previewCount === 1 ? 'question' : 'questions'} · Est.{' '}
                {formatExamEstimate(recommendedMinutes)}
              </span>
            </div>

            {maxSelectable > 1 && (
              <input
                id="mcq-q-count"
                type="range"
                min={1}
                max={maxSelectable}
                step={1}
                value={previewCount}
                onChange={(e) => selectDesiredCount(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            )}

            <div className="flex flex-wrap items-center gap-1.5">
              {MCQ_PRESETS.filter((p) => p <= maxSelectable).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => selectDesiredCount(preset)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                    previewCount === preset
                      ? 'btn-accent'
                      : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                  }`}
                >
                  {preset}
                </button>
              ))}
              {maxSelectable > 3 && !MCQ_PRESETS.includes(maxSelectable) && (
                <button
                  type="button"
                  onClick={() => selectDesiredCount(maxSelectable)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                    previewCount === maxSelectable
                      ? 'btn-accent'
                      : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                  }`}
                >
                  Max ({maxSelectable})
                </button>
              )}
            </div>

            {questionSource === 'bank' && maxSelectable < 20 && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted bg-subtle/60 border border-hairline rounded-lg px-3.5 py-2">
                <span>
                  This scope has {fullPool.length}{' '}
                  {fullPool.length === 1 ? 'question' : 'questions'}. Want up to 40–50 questions?
                </span>
                <div className="flex items-center gap-2">
                  {quizScope !== 'subject' && subjectQuestionTotal > fullPool.length && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizScope('subject');
                        setDesiredCount(Math.min(50, subjectQuestionTotal));
                      }}
                      className="font-semibold text-accent hover:underline cursor-pointer"
                    >
                      Full Subject ({subjectQuestionTotal})
                    </button>
                  )}
                  {allEnrolledQuestionTotal > Math.max(fullPool.length, subjectQuestionTotal) && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizScope('mixed_all');
                        setDesiredCount(Math.min(50, allEnrolledQuestionTotal));
                      }}
                      className="font-semibold text-accent hover:underline cursor-pointer"
                    >
                      All Subjects ({Math.min(50, allEnrolledQuestionTotal)})
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="bg-subtle border border-hairline rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-ink-2">
                <Clock className="w-3.5 h-3.5 text-accent" />
                Estimated finish time (~1.5 min per MCQ)
              </span>
              <span className="font-bold text-ink tabular-nums">
                {formatExamEstimate(recommendedMinutes)}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-ink-2">Choose Timer Mode (Optional)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTimerEnabled(false)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  !timerEnabled
                    ? 'bg-accent-soft border-accent'
                    : 'bg-surface border-hairline hover-bg-subtle'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Clock className="w-4 h-4 text-accent" />
                  Untimed Practice
                </div>
                <p className="text-xs text-ink-2 mt-1 leading-relaxed">
                  No clock pressure. Take your time reading mark scheme explanations.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setTimerEnabled(true)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  timerEnabled
                    ? 'bg-accent-soft border-accent'
                    : 'bg-surface border-hairline hover-bg-subtle'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Timer className="w-4 h-4 text-accent" />
                  Timed Exam Mode
                </div>
                <p className="text-xs text-ink-2 mt-1 leading-relaxed">
                  Simulate exam timing with a live countdown and auto-submit at 00:00.
                </p>
              </button>
            </div>
          </div>

          {timerEnabled && (
            <div className="bg-subtle border border-hairline rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <span className="text-xs font-semibold text-ink-2">Time Limit</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from(
                  new Set([
                    recommendedMinutes,
                    Math.max(3, Math.round(recommendedMinutes * 0.75)),
                    Math.min(180, Math.round(recommendedMinutes * 1.25)),
                    10,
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
                      {formatExamEstimate(mins)}
                      {mins === recommendedMinutes ? ' (Est.)' : ''}
                    </button>
                  ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
            <p className="text-xs text-ink-muted">
              {questionSource === 'ai'
                ? `Generated fresh with verified answers & shuffled A/B/C/D options`
                : `Randomised question order & shuffled A/B/C/D options`}
            </p>
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg btn-accent text-sm font-semibold cursor-pointer shrink-0"
            >
              {questionSource === 'ai' ? (
                <Sparkles className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              {timerEnabled
                ? `Start Timed Quiz (${formatExamEstimate(timerMinutes)})`
                : `Start ${previewCount}-Question Quiz`}
            </button>
          </div>
        </div>
      ) : finished ? (
        <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-8 space-y-6">
          <div className="space-y-2">
            <p className={`text-xs font-semibold ${expiredByTime ? 'text-red-500' : 'text-accent'}`}>
              {expiredByTime ? 'Time Expired — Quiz Auto-Submitted' : 'Quiz Completed'}
            </p>
            <h2 className="text-2xl font-bold text-ink tabular-nums">
              You scored{' '}
              {answers.filter((a) => a.chosen === a.question.correctIndex).length} /{' '}
              {questions.length} (
              {Math.round(
                (answers.filter((a) => a.chosen === a.question.correctIndex).length /
                  questions.length) *
                  100
              )}
              %)
            </h2>
            <p className="text-sm text-ink-2 tabular-nums">
              +{xpEarned} XP added to your student profile and leaderboard ranking. Any missed
              questions were saved to your Mistake Notebook.
            </p>
          </div>

          <div className="divide-y divide-[color:var(--border-hairline)] border border-hairline rounded-xl">
            {answers.map((item, idx) => {
              const isCorrect = item.chosen === item.question.correctIndex;
              return (
                <div key={item.question.id} className="p-4 space-y-1.5">
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm font-medium text-ink">
                      {idx + 1}. <MathText text={item.question.question} />
                    </p>
                  </div>
                  {!isCorrect && item.chosenLabel && (
                    <p className="text-xs text-red-500 pl-6">
                      Your status: <MathText text={item.chosenLabel} />
                    </p>
                  )}
                  <p className="text-xs text-ink-2 pl-6">
                    Correct answer:{' '}
                    <span className="font-semibold text-ink">
                      <MathText text={item.question.options[item.question.correctIndex]} />
                    </span>
                  </p>
                  <p className="text-xs text-ink-muted pl-6">
                    <MathText text={item.question.explanation} />
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            {expiredByTime && alarmPlaying && (
              <button
                type="button"
                onClick={() => stopTimerAlarm()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg status-danger border text-sm font-bold cursor-pointer"
              >
                <BellOff className="w-4 h-4" />
                Stop Alarm
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                stopTimerAlarm();
                resetToSetup();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-sm font-medium text-ink-2 cursor-pointer"
            >
              <Settings2 className="w-4 h-4" />
              Change Timer Mode
            </button>
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-accent text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        </div>
      ) : currentQuestion ? (
        <div className="max-w-3xl mx-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted tabular-nums">
            <span>
              Question {currentIdx + 1} of {questions.length} · {currentQuestion.difficulty} ·{' '}
              {currentQuestion.marks} {currentQuestion.marks === 1 ? 'mark' : 'marks'} · Topic{' '}
              {getTopicById(currentQuestion.topicId)?.code}
            </span>

            {timerEnabled ? (
              <div
                className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border ${
                  lowTimeWarning ? 'status-danger' : 'border-hairline bg-subtle text-ink'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span className="font-mono font-bold tabular-nums">
                  {formatExamDuration(secondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerPaused((p) => !p)}
                  title={timerPaused ? 'Resume timer' : 'Pause timer'}
                  className="p-0.5 rounded hover-bg-hover cursor-pointer"
                >
                  {timerPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ) : (
              <span>Untimed Practice</span>
            )}
          </div>

          <div className="h-1.5 w-full bg-subtle rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${((currentIdx + 1) / questions.length) * 100}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>

          {currentQuestion.caseContext && (
            <div className="bg-subtle border border-hairline rounded-lg p-4 space-y-1">
              <p className="text-xs font-semibold text-ink-2">Case Context</p>
              <p className="text-sm text-ink-2 leading-relaxed">
                {currentQuestion.caseContext}
              </p>
            </div>
          )}

          <h2 className="text-lg font-bold text-ink leading-snug">
            <MathText text={currentQuestion.question} />
          </h2>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;
              let btnStyle = 'bg-surface border-hairline text-ink hover-bg-subtle';
              if (submitted) {
                if (isCorrectOption) {
                  btnStyle = 'status-success font-medium';
                } else if (isSelected && !isCorrectOption) {
                  btnStyle = 'status-danger';
                } else {
                  btnStyle = 'bg-surface border-hairline text-ink-muted opacity-70';
                }
              } else if (isSelected) {
                btnStyle = 'bg-accent-soft text-ink font-medium';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg border text-left text-sm transition-colors ${btnStyle} ${
                    submitted ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-ink-muted shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span><MathText text={opt} /></span>
                  </span>
                  {submitted && isCorrectOption && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                  {submitted && isSelected && !isCorrectOption && (
                    <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div
              className={`rounded-xl p-4 border text-sm space-y-1 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'status-success'
                  : 'status-warn'
              }`}
            >
              <p className="text-xs font-bold">
                {selectedOption === currentQuestion.correctIndex
                  ? 'Correct — Mark Scheme Explanation'
                  : 'Incorrect — Mark Scheme Explanation'}
              </p>
              <p className="text-xs leading-relaxed">
                <MathText text={currentQuestion.explanation} />
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={resetToSetup}
              className="text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
            >
              ← Exit to Setup
            </button>

            {!submitted ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheckAnswer}
                className="px-5 py-2.5 rounded-lg btn-accent disabled:opacity-40 text-sm font-medium transition-colors cursor-pointer"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleNext()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg btn-accent text-sm font-medium transition-colors cursor-pointer"
              >
                {currentIdx + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
