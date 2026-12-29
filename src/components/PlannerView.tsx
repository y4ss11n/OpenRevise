import { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { getTopicsForSubject } from '../data/curriculum';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { SimpleExamTimer } from './SimpleExamTimer';
import type { SubjectKey } from '../types/study';

function daysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function PlannerView() {
  const {
    user,
    cloudSynced,
    activeSubject,
    enrolledSubjects,
    topicProgress,
    plannerTasks,
    plannerExams,
    addPlannerTask,
    togglePlannerTask,
    deletePlannerTask,
    addPlannerExam,
    deletePlannerExam,
  } = useStudy();

  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSubject, setTaskSubject] = useState<SubjectKey>(activeSubject);
  const [taskDue, setTaskDue] = useState('');
  const [taskPriority, setTaskPriority] = useState<'high' | 'normal'>('normal');
  const [taskFilter, setTaskFilter] = useState<'all' | 'pending' | 'done'>('all');

  // Exam countdown form state
  const [examSubject, setExamSubject] = useState<SubjectKey>(activeSubject);
  const [examPaper, setExamPaper] = useState('Paper 1');
  const [examDate, setExamDate] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addPlannerTask({
      subjectKey: taskSubject,
      title: taskTitle.trim(),
      dueDate: taskDue,
      priority: taskPriority,
    });
    setTaskTitle('');
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examDate) return;
    addPlannerExam({
      subjectKey: examSubject,
      paperLabel: examPaper.trim() || 'Exam Paper',
      examDate,
    });
    setExamDate('');
  };

  const handleAutoPlan = () => {
    const existingTitles = new Set(plannerTasks.map((t) => t.title.toLowerCase()));
    let added = 0;
    for (const sk of enrolledSubjects) {
      if (added >= 4) break;
      const topics = getTopicsForSubject(sk);
      const nextUnstudied = topics.find((t) => !topicProgress[t.id]?.notesRead);
      const targetTopic = nextUnstudied ?? topics[0];
      if (!targetTopic) continue;
      const meta = getSubjectMeta(sk);
      const title = `Revise ${meta.name}: ${targetTopic.code} ${targetTopic.title}`;
      if (!existingTitles.has(title.toLowerCase())) {
        addPlannerTask({
          subjectKey: sk,
          title,
          dueDate: '',
          priority: nextUnstudied ? 'high' : 'normal',
        });
        existingTitles.add(title.toLowerCase());
        added++;
      }
    }
  };

  const visibleTasks = plannerTasks.filter((t) => {
    if (taskFilter === 'pending') return !t.completed;
    if (taskFilter === 'done') return t.completed;
    return true;
  });

  const sortedExams = [...plannerExams].sort((a, b) =>
    a.examDate.localeCompare(b.examDate)
  );

  const pendingCount = plannerTasks.filter((t) => !t.completed).length;

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-ink">Study Planner</h1>
          <p className="text-xs text-ink-2 tabular-nums">
            Organise revision tasks across your {mySubjects.length} subjects, track exam countdowns, and time your focus sessions · {pendingCount} pending{' '}
            {pendingCount === 1 ? 'task' : 'tasks'} ·{' '}
            {user?.emailVerified && cloudSynced
              ? 'Synced to your account'
              : 'Sign in to sync across devices'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAutoPlan}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-accent text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Auto-Plan My Next Topics
        </button>
      </div>

      {/* Study Focus / Mock Timer */}
      <SimpleExamTimer defaultMinutes={30} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Tasks Column */}
        <section className="lg:col-span-7 bg-surface border border-hairline rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-ink">Revision Tasks</h2>

            <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'pending', label: 'To Do' },
                  { id: 'done', label: 'Done' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTaskFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    taskFilter === tab.id
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddTask} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Add study task (e.g. Complete 0580 Paper 2)..."
              className="sm:col-span-6 px-3 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink focus:outline-none focus:border-accent"
            />
            <select
              value={taskSubject}
              onChange={(e) => setTaskSubject(e.target.value as SubjectKey)}
              aria-label="Task subject"
              className="sm:col-span-3 px-2.5 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
            >
              {mySubjects.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={taskDue}
              onChange={(e) => setTaskDue(e.target.value)}
              aria-label="Task due date"
              className="sm:col-span-3 px-2.5 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink"
            />
            <div className="sm:col-span-12 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-ink-muted">Priority:</span>
                {(['normal', 'high'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setTaskPriority(p)}
                    className={`px-2.5 py-1 rounded-md border text-xs font-semibold capitalize cursor-pointer ${
                      taskPriority === p
                        ? 'bg-accent-soft border-accent text-accent'
                        : 'bg-surface border-hairline text-ink-2'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-accent text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Task
              </button>
            </div>
          </form>

          {visibleTasks.length === 0 ? (
            <div className="border border-hairline bg-subtle rounded-xl p-6 text-center space-y-1.5">
              <p className="text-sm font-semibold text-ink">No tasks in this view</p>
              <p className="text-xs text-ink-2">
                Add a revision goal above or click Auto-Plan My Next Topics to populate tasks from your syllabus.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[color:var(--border-hairline)] border border-hairline rounded-xl">
              {visibleTasks.map((t) => {
                const meta = getSubjectMeta(t.subjectKey);
                return (
                  <li
                    key={t.id}
                    className="p-3.5 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => togglePlannerTask(t.id)}
                      className="flex items-start gap-3 text-left min-w-0 cursor-pointer"
                    >
                      {t.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium leading-snug ${
                            t.completed ? 'line-through text-ink-muted' : 'text-ink'
                          }`}
                        >
                          {t.title}
                        </p>
                        <p className="text-[11px] text-ink-muted mt-0.5 tabular-nums">
                          {meta.name}
                          {t.dueDate ? ` · Due ${t.dueDate}` : ''}
                          {t.priority === 'high' ? ' · High Priority' : ''}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => deletePlannerTask(t.id)}
                      aria-label="Delete task"
                      className="p-1.5 rounded-md text-ink-muted hover:text-red-500 hover-bg-subtle shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Exam Dates & Countdown Column */}
        <section className="lg:col-span-5 bg-surface border border-hairline rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" />
            <h2 className="text-base font-bold text-ink">Exam Dates &amp; Countdowns</h2>
          </div>

          <form onSubmit={handleAddExam} className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <select
                value={examSubject}
                onChange={(e) => setExamSubject(e.target.value as SubjectKey)}
                aria-label="Exam subject"
                className="px-2.5 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink cursor-pointer"
              >
                {mySubjects.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={examPaper}
                onChange={(e) => setExamPaper(e.target.value)}
                placeholder="e.g. Paper 2"
                className="px-2.5 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                required
                aria-label="Exam date"
                className="flex-1 px-2.5 py-2 text-xs bg-surface border border-hairline rounded-lg text-ink"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-accent text-xs font-semibold shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Exam
              </button>
            </div>
          </form>

          {sortedExams.length === 0 ? (
            <div className="border border-hairline bg-subtle rounded-xl p-6 text-center space-y-1.5">
              <p className="text-sm font-semibold text-ink">No exam dates added yet</p>
              <p className="text-xs text-ink-2">
                Add your upcoming mock or final exam dates to keep a live countdown.
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {sortedExams.map((ex) => {
                const meta = getSubjectMeta(ex.subjectKey);
                const days = daysUntil(ex.examDate);
                return (
                  <li
                    key={ex.id}
                    className="p-3.5 rounded-xl border border-hairline bg-subtle flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-ink truncate">
                        {meta.name} · {ex.paperLabel}
                      </p>
                      <p className="text-[11px] text-ink-muted tabular-nums mt-0.5">
                        {ex.examDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {days !== null && (
                        <span
                          className={`text-xs font-mono font-bold tabular-nums px-2 py-1 rounded border ${
                            days < 0
                              ? 'border-hairline text-ink-muted'
                              : days <= 14
                              ? 'status-warn'
                              : 'bg-surface border-hairline text-accent'
                          }`}
                        >
                          {days < 0 ? 'Completed' : days === 0 ? 'Today' : `${days}d left`}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => deletePlannerExam(ex.id)}
                        aria-label="Remove exam date"
                        className="p-1.5 rounded-md text-ink-muted hover:text-red-500 hover-bg-hover cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
