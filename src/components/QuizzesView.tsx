import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Settings2,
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
import { useStudy } from '../context/StudyContext';
import {
  getUnseenCount,
  markQuestionsSeen,
  pickUnseenFirst,
} from '../utils/questionRotation';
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

const QUIZ_TIME_OPTIONS = [5, 10, 15, 30, 45];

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
    topicProgress,
    recordQuizResult,
  } = useStudy();
  const userId = profile.uid || 'guest';
  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );
  const [quizScope, setQuizScope] = useState<'topic' | 'unit' | 'subject' | 'mixed_all' | 'mixed_subject'>('topic');
  const [quizStarted, setQuizStarted] = useState(false);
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

  const { fullPool, targetSize, scopeKey } = useMemo(() => {
    if (quizScope === 'mixed_all') {
      const pool = enrolledSubjects.flatMap((sk) => getQuestionsForSubject(sk));
      return {
        fullPool: pool.length > 0 ? pool : getQuestionsForSubject(activeSubject),
        targetSize: 10,
        scopeKey: 'quiz_mixed_all',
      };
    }
    if (quizScope === 'mixed_subject') {
      const pool = getQuestionsForSubject(activeSubject);
      return {
        fullPool: pool,
        targetSize: 10,
        scopeKey: `quiz_mixed_${activeSubject}`,
      };
    }
    if (quizScope === 'subject') {
      const pool = getQuestionsForSubject(activeSubject);
      return {
        fullPool: pool,
        targetSize: pool.length,
        scopeKey: `quiz_subject_${activeSubject}`,
      };
    }
    if (quizScope === 'unit') {
      const pool = getQuestionsForSubject(activeSubject).filter(
        (q) => q.unitId === topic.unitId
      );
      return {
        fullPool: pool,
        targetSize: pool.length,
        scopeKey: `quiz_unit_${topic.unitId}`,
      };
    }
    return {
      fullPool: topic.questions,
      targetSize: topic.questions.length,
      scopeKey: `quiz_topic_${topic.id}`,
    };
  }, [quizScope, topic, activeSubject, enrolledSubjects]);

  const previewCount = Math.min(targetSize, fullPool.length);
  const unseenCount = useMemo(
    () => getUnseenCount(fullPool, scopeKey, userId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fullPool, scopeKey, userId, finished, quizStarted]
  );

  const questions = quizStarted ? sessionQuestions : fullPool.slice(0, previewCount);

  const recommendedMinutes = useMemo(() => {
    if (quizScope === 'mixed_all' || quizScope === 'mixed_subject') {
      return Math.max(5, Math.min(15, previewCount));
    }
    if (previewCount <= 4) return 5;
    if (previewCount <= 10) return 10;
    if (previewCount <= 15) return 15;
    return 30;
  }, [quizScope, previewCount]);

  const resetToSetup = useCallback(() => {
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
    setTimerMinutes(recommendedMinutes);
  }, [selectedTopicId, quizScope, activeSubject, resetToSetup, recommendedMinutes]);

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

  const startQuiz = () => {
    const { picked, poolExhaustedAndReset } = pickUnseenFirst(
      fullPool,
      targetSize,
      scopeKey,
      userId
    );
    setSessionQuestions(picked);
    setPoolCycledNotice(poolExhaustedAndReset);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswers([]);
    setFinished(false);
    setXpEarned(0);
    setExpiredByTime(false);
    setTimerPaused(false);
    setSecondsLeft(timerMinutes * 60);
    setQuizStarted(true);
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
    setActiveSubject(nextSubject);
    const first = getTopicsForSubject(nextSubject)[0];
    if (first) onSelectTopic(first.id);
  };

  const progressStats = topicProgress[topic.id];
  const lowTimeWarning = timerEnabled && secondsLeft <= 30;

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-ink">{subjectMeta.name} Quizzes</h1>
          <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
            {topic.code} {topic.title} · Best score: {progressStats?.bestQuizScore ?? 0}% · Attempts:{' '}
            {progressStats?.quizAttempts ?? 0}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={activeSubject}
            onChange={(e) => handleSubjectChange(e.target.value as SubjectKey)}
            aria-label="Choose quiz subject"
            className="px-3 py-2 text-xs font-medium bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
          >
            {mySubjects.map((s) => {
              const sb = getSubjectBoard(s.key);
              return (
                <option key={s.key} value={s.key}>
                  {s.name} ({sb === 'EDX' ? `EDX ${s.edxCode}` : `CIE ${s.caieCode}`})
                </option>
              );
            })}
          </select>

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
              10 Mixed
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

          {quizScope !== 'subject' && quizScope !== 'mixed_all' && quizScope !== 'mixed_subject' && (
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

      {!quizStarted ? (
        <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-accent">Before You Start</p>
            <h2 className="text-xl font-bold text-ink">
              {quizScope === 'mixed_all'
                ? 'Exam Practice — All Subjects (10 Mixed)'
                : quizScope === 'mixed_subject'
                ? `${subjectMeta.name} — Exam Practice (10 Mixed)`
                : quizScope === 'subject'
                ? `${subjectMeta.name} — Full Subject Quiz`
                : quizScope === 'unit'
                ? `${topic.code.replace(/\.\d+$/, '')} — Full Unit Quiz`
                : `${topic.code} ${topic.title}`}
            </h2>
            <p className="text-sm text-ink-2 tabular-nums">
              {previewCount} exam-style questions ·{' '}
              {unseenCount > 0
                ? `${unseenCount} of ${fullPool.length} unseen`
                : `All ${fullPool.length} seen — cycles fresh`}{' '}
              · Recommended pacing: ~
              {quizScope === 'mixed_all' || quizScope === 'mixed_subject'
                ? Math.max(1, previewCount)
                : recommendedMinutes}{' '}
              min
            </p>
            {poolCycledNotice && (
              <p className="text-xs text-accent">
                You completed every unique question in this pool — questions have been reshuffled for another pass.
              </p>
            )}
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
                {QUIZ_TIME_OPTIONS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setTimerMinutes(mins)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      timerMinutes === mins
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end pt-2">
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-accent text-sm font-semibold cursor-pointer"
            >
              <Play className="w-4 h-4" />
              {timerEnabled ? `Start Timed Quiz (${timerMinutes} min)` : 'Start Untimed Quiz'}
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
                      {idx + 1}. {item.question.question}
                    </p>
                  </div>
                  {!isCorrect && item.chosenLabel && (
                    <p className="text-xs text-red-500 pl-6">Your status: {item.chosenLabel}</p>
                  )}
                  <p className="text-xs text-ink-2 pl-6">
                    Correct answer:{' '}
                    <span className="font-semibold text-ink">
                      {item.question.options[item.question.correctIndex]}
                    </span>
                  </p>
                  <p className="text-xs text-ink-muted pl-6">{item.question.explanation}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={resetToSetup}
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
            {currentQuestion.question}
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
                    <span>{opt}</span>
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
              <p className="text-xs leading-relaxed">{currentQuestion.explanation}</p>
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
