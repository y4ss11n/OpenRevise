import { useMemo } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Target,
} from 'lucide-react';
import { getTopicsForSubject } from '../data/curriculum';
import { getSubjectMeta } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import type { SubjectKey, WorkspaceTab } from '../types/study';

interface WeaknessDetectorViewProps {
  onSelectTopic: (topicId: string, tab?: WorkspaceTab) => void;
  onNavigate: (tab: WorkspaceTab) => void;
}

interface TopicDiagnostic {
  topicId: string;
  topicCode: string;
  topicTitle: string;
  subjectKey: SubjectKey;
  subjectName: string;
  bestQuizScore: number;
  quizAttempts: number;
  openMistakes: number;
  totalMistakes: number;
  severity: 'weakness' | 'developing' | 'strong';
}

export function WeaknessDetectorView({
  onSelectTopic,
  onNavigate,
}: WeaknessDetectorViewProps) {
  const {
    enrolledSubjects,
    topicProgress,
    mistakes,
    setActiveSubject,
  } = useStudy();

  const diagnostics = useMemo<TopicDiagnostic[]>(() => {
    const mistakeCounts = new Map<string, { open: number; total: number }>();
    for (const m of mistakes) {
      const curr = mistakeCounts.get(m.topicId) ?? { open: 0, total: 0 };
      curr.total += 1;
      if (!m.resolved) curr.open += 1;
      mistakeCounts.set(m.topicId, curr);
    }

    const items: TopicDiagnostic[] = [];
    for (const sk of enrolledSubjects) {
      const topics = getTopicsForSubject(sk);
      const meta = getSubjectMeta(sk);
      for (const topic of topics) {
        const prog = topicProgress[topic.id];
        const mInfo = mistakeCounts.get(topic.id) ?? { open: 0, total: 0 };
        const hasData = (prog?.quizAttempts ?? 0) > 0 || mInfo.total > 0;
        if (!hasData) continue;

        const score = prog?.bestQuizScore ?? 0;
        let severity: TopicDiagnostic['severity'] = 'strong';
        if (score < 55 || mInfo.open >= 2) {
          severity = 'weakness';
        } else if (score < 80 || mInfo.open === 1) {
          severity = 'developing';
        }

        items.push({
          topicId: topic.id,
          topicCode: topic.code,
          topicTitle: topic.title,
          subjectKey: sk,
          subjectName: meta.name,
          bestQuizScore: score,
          quizAttempts: prog?.quizAttempts ?? 0,
          openMistakes: mInfo.open,
          totalMistakes: mInfo.total,
          severity,
        });
      }
    }

    const order = { weakness: 0, developing: 1, strong: 2 };
    return items.sort((a, b) => {
      if (order[a.severity] !== order[b.severity]) {
        return order[a.severity] - order[b.severity];
      }
      return b.openMistakes - a.openMistakes || a.bestQuizScore - b.bestQuizScore;
    });
  }, [enrolledSubjects, topicProgress, mistakes]);

  const handleOpenTopic = (item: TopicDiagnostic, tab: WorkspaceTab) => {
    setActiveSubject(item.subjectKey);
    onSelectTopic(item.topicId, tab);
  };

  const weakCount = diagnostics.filter((d) => d.severity === 'weakness').length;

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold text-ink">Weakness Detector</h1>
        <p className="text-sm text-ink-2 leading-relaxed max-w-4xl">
          Built strictly from your graded quizzes and logged mistakes across your enrolled subjects. A topic is flagged for review whenever quiz scores fall under 55% or unresolved mistakes accumulate—it is a targeted study aid, not a grade prediction.
        </p>
      </div>

      {diagnostics.length === 0 ? (
        <div className="bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-sm font-bold text-ink">No results to analyse yet.</h2>
            <p className="text-xs text-ink-2 leading-relaxed">
              Finish a topic quiz or complete today’s Daily Practice challenge. Quizzes and missed questions are grouped by subject and topic automatically.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('quizzes')}
              className="px-4 py-2 rounded-lg btn-accent text-xs font-semibold cursor-pointer"
            >
              Topic Quizzes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('daily')}
              className="px-4 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
            >
              Daily Practice
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-surface border border-hairline rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-semibold text-ink">
              <Target className="w-4 h-4 text-accent" />
              <span className="tabular-nums">
                Analysed {diagnostics.length} {diagnostics.length === 1 ? 'topic' : 'topics'} ·{' '}
                {weakCount} {weakCount === 1 ? 'topic needs focus' : 'topics need focus'}
              </span>
            </div>
            <span className="text-ink-muted">
              Sorted by highest priority first
            </span>
          </div>

          <div className="space-y-3">
            {diagnostics.map((item) => {
              const badgeStyle =
                item.severity === 'weakness'
                  ? 'status-danger'
                  : item.severity === 'developing'
                  ? 'status-warn'
                  : 'status-success';
              const badgeLabel =
                item.severity === 'weakness'
                  ? 'Needs Focus'
                  : item.severity === 'developing'
                  ? 'Developing'
                  : 'Strong';

              return (
                <div
                  key={item.topicId}
                  className="bg-surface border border-hairline rounded-xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${badgeStyle}`}
                      >
                        {badgeLabel}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {item.subjectName} · {item.topicCode}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-ink">{item.topicTitle}</h3>
                    <p className="text-xs text-ink-2 tabular-nums">
                      Best quiz score: <strong className="text-ink">{item.bestQuizScore}%</strong> ({item.quizAttempts}{' '}
                      {item.quizAttempts === 1 ? 'attempt' : 'attempts'}) · Open mistakes:{' '}
                      <strong className="text-ink">{item.openMistakes}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenTopic(item, 'revision')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Revise Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenTopic(item, 'quizzes')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
                    >
                      {item.severity === 'weakness' ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      )}
                      Retake Quiz
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
