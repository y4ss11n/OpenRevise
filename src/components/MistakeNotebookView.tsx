import { useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardList } from 'lucide-react';
import { getSubjectForTopicId, getTopicById } from '../data/curriculum';
import { getSubjectMeta } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import type { WorkspaceTab } from '../types/study';

interface MistakeNotebookViewProps {
  onSelectTopic: (topicId: string, tab?: WorkspaceTab) => void;
}

export function MistakeNotebookView({ onSelectTopic }: MistakeNotebookViewProps) {
  const { mistakes, resolveMistake, setActiveSubject } = useStudy();
  const [filter, setFilter] = useState<'open' | 'resolved' | 'all'>('open');

  const filtered = mistakes.filter((m) => {
    if (filter === 'open') return !m.resolved;
    if (filter === 'resolved') return m.resolved;
    return true;
  });

  const openCount = mistakes.filter((m) => !m.resolved).length;

  const handleReviseTopic = (topicId: string) => {
    const subjectKey = getSubjectForTopicId(topicId);
    setActiveSubject(subjectKey);
    onSelectTopic(topicId, 'revision');
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-ink">Mistake Notebook</h1>
          <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
            {openCount} open {openCount === 1 ? 'question' : 'questions'} to review · Automatically captured across all subjects
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg self-start sm:self-auto">
          {(['open', 'resolved', 'all'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              {tab === 'open' ? 'Needs Review' : tab === 'resolved' ? 'Resolved' : 'All'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-hairline rounded-xl p-10 text-center space-y-3">
          <ClipboardList className="w-8 h-8 text-ink-muted mx-auto" />
          <h2 className="text-base font-bold text-ink">
            {filter === 'open' ? 'No unresolved mistakes' : 'No logged mistakes yet'}
          </h2>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            Whenever you miss a question in any subject quiz or Daily Practice, it appears here with the full mark-scheme explanation.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const topic = getTopicById(item.topicId);
            const subjectMeta = getSubjectMeta(getSubjectForTopicId(item.topicId));
            return (
              <div
                key={item.id}
                className="bg-surface border border-hairline rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-ink-muted">
                    {subjectMeta.name} · Topic {topic?.code ?? item.topicId} ·{' '}
                    {topic?.title ?? 'Syllabus Topic'} ·{' '}
                    {item.resolved ? 'Resolved' : 'Needs review'}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleReviseTopic(item.topicId)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:opacity-80 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Revise Topic
                    </button>
                    {!item.resolved && (
                      <button
                        type="button"
                        onClick={() => void resolveMistake(item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border status-success text-xs font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Resolved
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm font-bold text-ink">{item.questionText}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="border status-danger rounded-lg p-3">
                    <p className="font-semibold">Your Answer</p>
                    <p className="mt-0.5">{item.selectedAnswer}</p>
                  </div>
                  <div className="border status-success rounded-lg p-3">
                    <p className="font-semibold">Correct Answer</p>
                    <p className="mt-0.5">{item.correctAnswer}</p>
                  </div>
                </div>

                <p className="text-xs text-ink-2 leading-relaxed">
                  <span className="font-semibold text-ink">Mark Scheme Note: </span>
                  {item.explanation}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
