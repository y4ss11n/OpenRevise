import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CalendarCheck, CheckCircle2, Flame, RotateCcw, XCircle } from 'lucide-react';
import {
  getQuestionsForSubject,
  getSubjectForTopicId,
  getTodayDateString,
  getTopicById,
} from '../data/curriculum';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { markQuestionsSeen, pickUnseenFirst } from '../utils/questionRotation';
import type { QuizQuestion, SubjectKey } from '../types/study';
import { MathText } from './MathText';

export function DailyPracticeView() {
  const { profile, activeSubject, enrolledSubjects, recordQuizResult } = useStudy();
  const userId = profile.uid || 'guest';
  const [focusMode, setFocusMode] = useState<'all' | 'subject'>('all');
  const [roundNonce, setRoundNonce] = useState(0);
  const today = getTodayDateString();
  const activeMeta = getSubjectMeta(activeSubject);

  // Use a stable string key so array reference changes never cause question reshuffling
  const enrolledKey = useMemo(() => enrolledSubjects.slice().sort().join(','), [enrolledSubjects]);

  const pool = useMemo(() => {
    const allowedKeys =
      enrolledKey.length > 0
        ? (enrolledKey.split(',') as SubjectKey[])
        : (SUBJECTS_CATALOG.map((s) => s.key) as SubjectKey[]);
    return focusMode === 'all'
      ? allowedKeys.flatMap((sk) => getQuestionsForSubject(sk))
      : getQuestionsForSubject(activeSubject);
  }, [focusMode, activeSubject, enrolledKey]);

  const dailyScopeKey = focusMode === 'all' ? 'daily_all' : `daily_${activeSubject}`;
  const pickSignature = `${dailyScopeKey}|${enrolledKey}|${userId}|${roundNonce}`;

  const [dailyQuestions, setDailyQuestions] = useState<QuizQuestion[]>([]);
  const lastPickedSignatureRef = useRef<string>('');
  useEffect(() => {
    if (lastPickedSignatureRef.current === pickSignature) return;
    lastPickedSignatureRef.current = pickSignature;
    const { picked } = pickUnseenFirst(pool, 5, dailyScopeKey, userId);
    setDailyQuestions(picked);
  }, [pool, dailyScopeKey, userId, pickSignature]);

  const alreadyCompletedToday = profile.lastPracticeDate === today;

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Array<{ question: QuizQuestion; chosen: number }>>([]);
  const [finished, setFinished] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  useEffect(() => {
    setIdx(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers([]);
    setFinished(false);
    setEarnedXp(0);
  }, [focusMode, activeSubject]);

  const q = dailyQuestions[idx];

  const handleSubmit = () => {
    if (selected === null || !q) return;
    setSubmitted(true);
    setAnswers((prev) => [...prev, { question: q, chosen: selected }]);
  };

  const handleNext = async () => {
    if (idx + 1 < dailyQuestions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      setSubmitted(false);
      return;
    }

    const correctCount = answers.filter((a) => a.chosen === a.question.correctIndex).length;
    const scorePct = Math.round((correctCount / dailyQuestions.length) * 100);
    const missed = answers
      .filter((a) => a.chosen !== a.question.correctIndex)
      .map((a) => ({
        question: a.question,
        selectedText: a.question.options[a.chosen] || 'No answer',
      }));

    for (const ans of answers) {
      const qSubj = getSubjectForTopicId(ans.question.topicId);
      markQuestionsSeen(
        [ans.question.id],
        [
          dailyScopeKey,
          `daily_${qSubj}`,
          'daily_all',
          `quiz_topic_${ans.question.topicId}`,
          `quiz_unit_${ans.question.unitId}`,
          `quiz_subject_${qSubj}`,
          `quiz_mixed_${qSubj}`,
          'quiz_mixed_all',
        ],
        userId
      );
    }

    let xp = 0;
    try {
      xp = await recordQuizResult('daily', scorePct, correctCount, missed);
    } catch (err) {
      console.error('Error recording daily practice result:', err);
    }
    setEarnedXp(xp);
    setFinished(true);
  };

  const handleRestart = () => {
    setIdx(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers([]);
    setFinished(false);
    setEarnedXp(0);
    setRoundNonce((n) => n + 1);
  };

  const qSubjectMeta = q ? getSubjectMeta(getSubjectForTopicId(q.topicId)) : undefined;

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent">
            <CalendarCheck className="w-4 h-4" />
            <span>Daily 5-Question Challenge · {today}</span>
          </div>
          <h1 className="text-xl font-bold text-ink">Daily Practice</h1>
          <p className="text-xs text-ink-2">
            Practice five mixed questions across your enrolled subjects—or focus on {activeMeta.name}. Complete once a day to extend your streak.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
            <button
              type="button"
              onClick={() => setFocusMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focusMode === 'all'
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              My Subjects Mix
            </button>
            <button
              type="button"
              onClick={() => setFocusMode('subject')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focusMode === 'subject'
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              {activeMeta.name} Focus
            </button>
          </div>

          <div className="flex items-center gap-3 border border-hairline rounded-lg px-4 py-2 bg-subtle">
            <Flame className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-xs text-ink-muted">Current Streak</p>
              <p className="text-sm font-bold text-ink tabular-nums">
                {profile.streak} {profile.streak === 1 ? 'day' : 'days'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {alreadyCompletedToday && !finished && idx === 0 && answers.length === 0 && (
        <div className="status-success border rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">
              You already completed today’s Daily Challenge and secured your streak. You can replay for extra practice below.
            </p>
          </div>
        </div>
      )}

      {finished ? (
        <div className="max-w-2xl mx-auto bg-surface border border-hairline rounded-xl p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-accent">Daily Practice Complete</p>
            <h2 className="text-2xl font-bold text-ink tabular-nums">
              Score: {answers.filter((a) => a.chosen === a.question.correctIndex).length} /{' '}
              {dailyQuestions.length}
            </h2>
            <p className="text-sm text-ink-2 tabular-nums">
              +{earnedXp} XP earned · Current streak: {profile.streak}{' '}
              {profile.streak === 1 ? 'day' : 'days'}
            </p>
          </div>

          <div className="divide-y divide-[color:var(--border-hairline)] border border-hairline rounded-xl">
            {answers.map((item, i) => {
              const ok = item.chosen === item.question.correctIndex;
              const meta = getSubjectMeta(getSubjectForTopicId(item.question.topicId));
              return (
                <div key={item.question.id} className="p-4 space-y-1">
                  <div className="flex items-start gap-2">
                    {ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-[11px] font-medium text-ink-muted">{meta.name}</p>
                      <p className="text-sm font-medium text-ink">
                        {i + 1}. <MathText text={item.question.question} />
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-ink-2 pl-6">
                    Answer:{' '}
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

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-accent text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Practice Again
            </button>
          </div>
        </div>
      ) : q ? (
        <div className="max-w-3xl mx-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
            <span>
              Daily Question {idx + 1} of {dailyQuestions.length} · {qSubjectMeta?.name} · Topic{' '}
              {getTopicById(q.topicId)?.code}
            </span>
            <span>{q.difficulty}</span>
          </div>

          <div className="h-1.5 w-full bg-subtle rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${((idx + 1) / dailyQuestions.length) * 100}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>

          {q.caseContext && (
            <div className="bg-subtle border border-hairline rounded-lg p-4 text-sm text-ink-2">
              {q.caseContext}
            </div>
          )}

          <h2 className="text-lg font-bold text-ink leading-snug">
            <MathText text={q.question} />
          </h2>

          <div className="space-y-2.5">
            {q.options.map((opt, optIdx) => {
              const isSelected = selected === optIdx;
              const isCorrect = optIdx === q.correctIndex;
              let style = 'bg-surface border-hairline text-ink hover-bg-subtle';
              if (submitted) {
                if (isCorrect) style = 'status-success font-medium';
                else if (isSelected) style = 'status-danger';
                else style = 'bg-surface border-hairline text-ink-muted opacity-70';
              } else if (isSelected) {
                style = 'bg-accent-soft text-ink font-medium';
              }
              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelected(optIdx)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg border text-left text-sm transition-colors ${style} ${
                    submitted ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-ink-muted">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span><MathText text={opt} /></span>
                  </span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="bg-subtle border border-hairline rounded-xl p-4 text-xs text-ink-2 leading-relaxed">
              <span className="font-bold text-ink">Explanation: </span>
              <MathText text={q.explanation} />
            </div>
          )}

          <div className="flex justify-end">
            {!submitted ? (
              <button
                type="button"
                disabled={selected === null}
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-lg btn-accent disabled:opacity-40 text-sm font-medium cursor-pointer"
              >
                Submit Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleNext()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg btn-accent text-sm font-medium cursor-pointer"
              >
                {idx + 1 < dailyQuestions.length ? 'Next Question' : 'Complete Daily 5'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
