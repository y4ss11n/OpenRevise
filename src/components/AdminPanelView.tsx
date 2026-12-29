import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  Flame,
  Inbox,
  Layers,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  computeLevelFromPoints,
  getSubjectForTopicId,
  getTodayDateString,
  getTopicById,
} from '../data/curriculum';
import { getSubjectMeta } from '../data/subjectsCatalog';
import {
  deleteCommunityResource,
  deleteFeedbackEntry,
  fetchAdminStudentTopicProgress,
  fetchAllStudentProfiles,
  fetchCommunityResources,
  fetchFeedbackEntries,
  updateCommunityResourceStatus,
  updateFeedbackStatus,
} from '../lib/firebase';
import type {
  CommunityResourceRecord,
  CommunityResourceStatus,
  FeedbackCategory,
  FeedbackEntryRecord,
  FeedbackStatus,
  StudentProfile,
  TopicProgressRecord,
} from '../types/study';

type AdminTab = 'students' | 'approvals' | 'feedback' | 'activity';
type StudentSort = 'points' | 'streak' | 'topics' | 'quizzes' | 'recent';

const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  improvement: 'Improvement',
  bug: 'Bug report',
  content: 'Notes / questions',
  subject_request: 'Subject request',
  other: 'Other',
};

const FEEDBACK_STATUS_META: Record<FeedbackStatus, { label: string; className: string }> = {
  new: {
    label: 'New',
    className: 'bg-accent-soft border-[color:var(--accent-soft-border)] text-accent',
  },
  reviewed: {
    label: 'Reviewed',
    className: 'bg-subtle border-hairline text-ink-2',
  },
  planned: {
    label: 'Planned',
    className: 'status-warn',
  },
  resolved: {
    label: 'Resolved',
    className: 'status-success',
  },
};

const RESOURCE_STATUS_META: Record<
  CommunityResourceStatus,
  { label: string; className: string }
> = {
  pending: { label: 'Pending', className: 'status-warn' },
  approved: { label: 'Approved', className: 'status-success' },
  rejected: {
    label: 'Rejected',
    className:
      'bg-[color:var(--danger-bg)] border-[color:var(--danger-border)] text-[color:var(--danger-text)]',
  },
};

const ALL_FEEDBACK_STATUSES: FeedbackStatus[] = ['new', 'reviewed', 'planned', 'resolved'];
const COMMUNITY_FILE_URL_REGEX =
  /^\/api\/community\/files\/[a-zA-Z0-9_-]+\.(pdf|png|jpg|jpeg|webp|txt|md)$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatDate(ms: number): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

function formatPracticeDate(dateStr: string): string {
  if (!dateStr) return 'Never';
  const today = getTodayDateString();
  if (dateStr === today) return 'Today';
  return dateStr;
}

function formatExamBoard(code: string): 'CAIE' | 'Edexcel' {
  return code === 'EDX' ? 'Edexcel' : 'CAIE';
}

function parseFriendlyError(err: unknown, fallback: string): string {
  if (!(err instanceof Error)) return fallback;
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed?.error) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Owner permissions are required to load this panel.';
      }
      return parsed.error;
    }
  } catch {
    // plain error message
  }
  return err.message || fallback;
}

export function AdminPanelView() {
  const { user, isAdmin } = useStudy();

  const [activeTab, setActiveTab] = useState<AdminTab>('students');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<number | null>(null);

  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [resources, setResources] = useState<CommunityResourceRecord[]>([]);
  const [feedback, setFeedback] = useState<FeedbackEntryRecord[]>([]);
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null);

  // Student progress controls
  const [studentQuery, setStudentQuery] = useState('');
  const [studentSort, setStudentSort] = useState<StudentSort>('points');
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [studentTopics, setStudentTopics] = useState<TopicProgressRecord[]>([]);
  const [loadingTopics, setLoadingTopics] = useState(false);
  const [topicsError, setTopicsError] = useState<string | null>(null);

  // Approvals controls
  const [resourceFilter, setResourceFilter] = useState<CommunityResourceStatus | 'all'>(
    'pending'
  );
  const [expandedResourceId, setExpandedResourceId] = useState<string | null>(null);
  const [busyResourceId, setBusyResourceId] = useState<string | null>(null);
  const [confirmDeleteResId, setConfirmDeleteResId] = useState<string | null>(null);

  // Feedback controls
  const [feedbackFilter, setFeedbackFilter] = useState<FeedbackStatus | 'all'>('all');
  const [busyFeedbackId, setBusyFeedbackId] = useState<string | null>(null);
  const [confirmDeleteFbId, setConfirmDeleteFbId] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const [studentRows, resourceRows, feedbackRows] = await Promise.all([
        fetchAllStudentProfiles(),
        fetchCommunityResources({ userId: user.uid, asAdmin: true }),
        fetchFeedbackEntries(user.uid, true),
      ]);
      setStudents(studentRows);
      setResources(resourceRows);
      setFeedback(feedbackRows);
      setLastRefreshed(Date.now());
    } catch (err) {
      setError(parseFriendlyError(err, 'Could not load admin dashboard data right now.'));
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (!user || !isAdmin) return;
    void loadAll();
    void fetch('/api/feedback/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { emailConfigured?: boolean } | null) => {
        if (data && typeof data.emailConfigured === 'boolean') {
          setEmailConfigured(data.emailConfigured);
        }
      })
      .catch(() => {
        // non-fatal status check
      });
  }, [user, isAdmin, loadAll]);

  const handleSelectStudent = async (student: StudentProfile) => {
    if (!user || !isAdmin) return;
    if (selectedStudent?.uid === student.uid) {
      setSelectedStudent(null);
      setStudentTopics([]);
      setTopicsError(null);
      return;
    }
    setSelectedStudent(student);
    setLoadingTopics(true);
    setTopicsError(null);
    try {
      const rows = await fetchAdminStudentTopicProgress(student.uid);
      setStudentTopics(rows);
    } catch (err) {
      setStudentTopics([]);
      setTopicsError(parseFriendlyError(err, 'Could not load this student’s topic progress.'));
    } finally {
      setLoadingTopics(false);
    }
  };

  const handleResourceStatus = async (
    resourceId: string,
    status: CommunityResourceStatus
  ) => {
    if (!isAdmin) return;
    setBusyResourceId(resourceId);
    try {
      await updateCommunityResourceStatus(resourceId, status);
      setResources((prev) =>
        prev.map((item) =>
          item.id === resourceId ? { ...item, status, updatedAtMs: Date.now() } : item
        )
      );
    } catch (err) {
      setError(parseFriendlyError(err, 'Could not update submission status.'));
    } finally {
      setBusyResourceId(null);
    }
  };

  const handleDeleteResource = async (resourceId: string) => {
    if (!isAdmin) return;
    setBusyResourceId(resourceId);
    try {
      await deleteCommunityResource(resourceId);
      setResources((prev) => prev.filter((item) => item.id !== resourceId));
      setConfirmDeleteResId(null);
    } catch (err) {
      setError(parseFriendlyError(err, 'Could not delete submission.'));
    } finally {
      setBusyResourceId(null);
    }
  };

  const handleFeedbackStatus = async (feedbackId: string, status: FeedbackStatus) => {
    if (!isAdmin) return;
    setBusyFeedbackId(feedbackId);
    try {
      await updateFeedbackStatus(feedbackId, status);
      setFeedback((prev) =>
        prev.map((item) =>
          item.id === feedbackId ? { ...item, status, updatedAtMs: Date.now() } : item
        )
      );
    } catch (err) {
      setError(parseFriendlyError(err, 'Could not update feedback status.'));
    } finally {
      setBusyFeedbackId(null);
    }
  };

  const handleDeleteFeedback = async (feedbackId: string) => {
    if (!isAdmin) return;
    setBusyFeedbackId(feedbackId);
    try {
      await deleteFeedbackEntry(feedbackId);
      setFeedback((prev) => prev.filter((item) => item.id !== feedbackId));
      setConfirmDeleteFbId(null);
    } catch (err) {
      setError(parseFriendlyError(err, 'Could not delete feedback entry.'));
    } finally {
      setBusyFeedbackId(null);
    }
  };

  const todayStr = getTodayDateString();

  const metrics = useMemo(() => {
    const totalStudents = students.length;
    const activeToday = students.filter((s) => s.lastPracticeDate === todayStr).length;
    const activeStreaks = students.filter((s) => s.streak > 0).length;
    const totalPoints = students.reduce((sum, s) => sum + s.points, 0);
    const totalTopics = students.reduce((sum, s) => sum + s.topicsMastered, 0);
    const totalQuizzes = students.reduce((sum, s) => sum + s.quizzesCompleted, 0);
    const avgPoints = totalStudents > 0 ? Math.round(totalPoints / totalStudents) : 0;
    const avgTopics = totalStudents > 0 ? (totalTopics / totalStudents).toFixed(1) : '0.0';
    const avgQuizzes = totalStudents > 0 ? (totalQuizzes / totalStudents).toFixed(1) : '0.0';
    const caieCount = students.filter((s) => formatExamBoard(s.targetExam) === 'CAIE').length;
    const edxCount = totalStudents - caieCount;
    const pendingApprovals = resources.filter((r) => r.status === 'pending').length;
    const newFeedback = feedback.filter((f) => f.status === 'new').length;
    return {
      totalStudents,
      activeToday,
      activeStreaks,
      totalPoints,
      totalTopics,
      totalQuizzes,
      avgPoints,
      avgTopics,
      avgQuizzes,
      caieCount,
      edxCount,
      pendingApprovals,
      newFeedback,
      actionNeeded: pendingApprovals + newFeedback,
    };
  }, [students, resources, feedback, todayStr]);

  const { sortedStudents, rankByUid, filteredStudents } = useMemo(() => {
    const sortFn = (a: StudentProfile, b: StudentProfile) => {
      switch (studentSort) {
        case 'streak':
          return b.streak - a.streak || b.points - a.points;
        case 'topics':
          return b.topicsMastered - a.topicsMastered || b.points - a.points;
        case 'quizzes':
          return b.quizzesCompleted - a.quizzesCompleted || b.points - a.points;
        case 'recent':
          return (b.lastPracticeDate || '').localeCompare(a.lastPracticeDate || '');
        case 'points':
        default:
          return b.points - a.points;
      }
    };

    const sorted = [...students].sort(sortFn);
    const ranks = new Map<string, number>();
    sorted.forEach((s, idx) => ranks.set(s.uid, idx + 1));

    const q = studentQuery.trim().toLowerCase();
    const filtered = q
      ? sorted.filter(
          (s) =>
            s.displayName.toLowerCase().includes(q) ||
            formatExamBoard(s.targetExam).toLowerCase().includes(q) ||
            s.targetExam.toLowerCase().includes(q)
        )
      : sorted;

    return { sortedStudents: sorted, rankByUid: ranks, filteredStudents: filtered };
  }, [students, studentQuery, studentSort]);

  const resourceCounts = useMemo(() => {
    const counts: Record<CommunityResourceStatus | 'all', number> = {
      all: resources.length,
      pending: 0,
      approved: 0,
      rejected: 0,
    };
    for (const r of resources) counts[r.status] += 1;
    return counts;
  }, [resources]);

  const visibleResources = useMemo(
    () =>
      resourceFilter === 'all'
        ? resources
        : resources.filter((r) => r.status === resourceFilter),
    [resources, resourceFilter]
  );

  const feedbackCounts = useMemo(() => {
    const counts: Record<FeedbackStatus | 'all', number> = {
      all: feedback.length,
      new: 0,
      reviewed: 0,
      planned: 0,
      resolved: 0,
    };
    for (const f of feedback) counts[f.status] += 1;
    return counts;
  }, [feedback]);

  const visibleFeedback = useMemo(
    () =>
      feedbackFilter === 'all'
        ? feedback
        : feedback.filter((f) => f.status === feedbackFilter),
    [feedback, feedbackFilter]
  );

  // Strict defensive guard — never render admin controls for non-owners
  if (!user || !isAdmin) {
    return (
      <section className="sticker-card p-8 text-center space-y-3 max-w-lg mx-auto">
        <div className="w-11 h-11 rounded-xl bg-subtle border border-hairline flex items-center justify-center mx-auto text-ink-muted">
          <Lock className="w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold text-ink">Owner access only</h1>
        <p className="text-sm text-ink-2">
          This area is restricted to the site owner and cannot be viewed by other accounts.
        </p>
      </section>
    );
  }

  const caiePct =
    metrics.totalStudents > 0
      ? Math.round((metrics.caieCount / metrics.totalStudents) * 100)
      : 0;
  const edxPct = metrics.totalStudents > 0 ? 100 - caiePct : 0;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="subject-banner-grid p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="sticker-tag-dark">
              <ShieldCheck className="w-3.5 h-3.5" />
              Owner Controls
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[color:var(--ink-strong)]">
              Admin Panel
            </h1>
            <p className="text-sm text-ink-2 max-w-2xl leading-relaxed">
              Track student progress across topics, approve or reject community submissions, and
              manage your private feedback inbox from one place.
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadAll()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl btn-accent text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh data'}
            </button>
            {lastRefreshed && (
              <span className="text-[11px] text-ink-muted tabular-nums">
                Updated{' '}
                {new Date(lastRefreshed).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            )}
          </div>
        </div>
      </section>

      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] px-4 py-3 text-xs font-semibold text-[color:var(--danger-text)]">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="p-0.5 hover:opacity-80 cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="sticker-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
            <span>Total students</span>
            <Users className="w-4 h-4 text-accent" />
          </div>
          <p className="text-3xl font-bold text-ink tabular-nums">{metrics.totalStudents}</p>
          <p className="text-[11px] text-ink-2 tabular-nums">
            {metrics.activeToday} practiced today
          </p>
        </div>

        <div className="sticker-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
            <span>Active streaks</span>
            <Flame className="w-4 h-4 text-accent" />
          </div>
          <p className="text-3xl font-bold text-ink tabular-nums">{metrics.activeStreaks}</p>
          <p className="text-[11px] text-ink-2 tabular-nums">
            Avg {metrics.avgPoints.toLocaleString()} XP per student
          </p>
        </div>

        <div className="sticker-card p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
            <span>Topics &amp; quizzes</span>
            <BookOpen className="w-4 h-4 text-accent" />
          </div>
          <p className="text-3xl font-bold text-ink tabular-nums">
            {metrics.totalTopics.toLocaleString()}
          </p>
          <p className="text-[11px] text-ink-2 tabular-nums">
            {metrics.totalQuizzes.toLocaleString()} quizzes completed
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setActiveTab(metrics.pendingApprovals > 0 ? 'approvals' : 'feedback')
          }
          className="sticker-card p-4 space-y-1.5 text-left hover:border-accent transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
            <span>Action needed</span>
            <Clock className="w-4 h-4 text-accent" />
          </div>
          <p className="text-3xl font-bold text-ink tabular-nums">{metrics.actionNeeded}</p>
          <p className="text-[11px] text-ink-2 tabular-nums">
            {metrics.pendingApprovals} pending · {metrics.newFeedback} new feedback
          </p>
        </button>
      </section>

      {/* Section Tabs */}
      <nav
        aria-label="Admin panel sections"
        className="flex flex-wrap items-center gap-2 border-b border-hairline pb-3"
      >
        {(
          [
            {
              id: 'students',
              label: 'Student Progress',
              icon: Users,
              count: metrics.totalStudents,
            },
            {
              id: 'approvals',
              label: 'Approvals Queue',
              icon: FileCheck2,
              count: metrics.pendingApprovals,
              highlight: metrics.pendingApprovals > 0,
            },
            {
              id: 'feedback',
              label: 'Feedback Inbox',
              icon: Inbox,
              count: metrics.newFeedback,
              highlight: metrics.newFeedback > 0,
            },
            {
              id: 'activity',
              label: 'Overview & Activity',
              icon: BarChart3,
            },
          ] as Array<{
            id: AdminTab;
            label: string;
            icon: React.ComponentType<{ className?: string }>;
            count?: number;
            highlight?: boolean;
          }>
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'btn-accent font-bold'
                  : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : tab.highlight
                        ? 'status-warn border'
                        : 'bg-subtle text-ink-muted'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* TAB 1: STUDENT PROGRESS */}
      {activeTab === 'students' && (
        <section className="space-y-4">
          <div className="sticker-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studentQuery}
                  onChange={(e) => setStudentQuery(e.target.value)}
                  placeholder="Search students by name or exam board..."
                  className="w-full rounded-lg border border-hairline bg-surface pl-9 pr-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-ink-muted mr-1">Sort:</span>
                {(
                  [
                    { id: 'points', label: 'XP' },
                    { id: 'streak', label: 'Streak' },
                    { id: 'topics', label: 'Topics' },
                    { id: 'quizzes', label: 'Quizzes' },
                    { id: 'recent', label: 'Last active' },
                  ] as Array<{ id: StudentSort; label: string }>
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStudentSort(opt.id)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                      studentSort === opt.id
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {loading && students.length === 0 ? (
              <div className="py-10 flex items-center justify-center gap-2 text-sm text-ink-muted">
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
                Loading student progress...
              </div>
            ) : filteredStudents.length === 0 ? (
              <p className="text-sm text-ink-muted py-6 text-center">
                No matching students found yet.
              </p>
            ) : (() => {
              const isSearching = studentQuery.trim().length > 0;
              const displayedStudents = isSearching
                ? filteredStudents
                : sortedStudents.slice(0, 5);
              const outsideTopFive = isSearching ? [] : sortedStudents.slice(5);
              const myRank = rankByUid.get(user.uid) ?? 0;
              const myStudentOutside =
                !isSearching && myRank > 5 ? sortedStudents[myRank - 1] : null;

              const renderStudentRow = (student: StudentProfile, rank: number, highlightSelf = false) => {
                const level = computeLevelFromPoints(student.points);
                const isSelected = selectedStudent?.uid === student.uid;
                const isMe = student.uid === user.uid;
                return (
                  <tr
                    key={student.uid}
                    onClick={() => void handleSelectStudent(student)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-accent-soft/60'
                        : isMe || highlightSelf
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/60'
                          : 'hover:bg-[color:var(--bg-subtle)]'
                    }`}
                  >
                    <td className={`py-3 pr-2 w-12 font-mono font-bold tabular-nums ${isMe ? 'text-emerald-700 dark:text-emerald-300' : 'text-ink-muted'}`}>
                      #{rank}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-ink">
                      <span
                        className={`inline-flex items-center gap-2 ${
                          isMe
                            ? 'rounded-md bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 text-emerald-800 dark:text-emerald-200'
                            : ''
                        }`}
                      >
                        {student.displayName}
                        {isMe && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-200/80 dark:bg-emerald-800/70 text-[10px] font-bold text-emerald-900 dark:text-emerald-100">
                            You
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-md bg-subtle border border-hairline text-[11px] font-semibold text-ink-2">
                        {formatExamBoard(student.targetExam)}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums">
                      <span className="font-bold text-ink">
                        {student.points.toLocaleString()}
                      </span>
                      <span className="text-ink-muted ml-1">L{level.level}</span>
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums font-semibold text-ink">
                      {student.streak}d
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums text-ink-2">
                      {student.topicsMastered}
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums text-ink-2">
                      {student.quizzesCompleted}
                    </td>
                    <td className="py-3 pl-3 text-right tabular-nums text-ink-muted">
                      {formatPracticeDate(student.lastPracticeDate)}
                    </td>
                    <td className="py-3 pl-2 text-right">
                      <ChevronRight
                        className={`w-4 h-4 text-ink-muted inline transition-transform ${
                          isSelected ? 'rotate-90 text-accent' : ''
                        }`}
                      />
                    </td>
                  </tr>
                );
              };

              return (
                <div className="space-y-3">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-hairline text-[11px] font-semibold text-ink-muted">
                          <th className="py-2 pr-2 w-12">Rank</th>
                          <th className="py-2 pr-3">Student</th>
                          <th className="py-2 px-3">Board</th>
                          <th className="py-2 px-3 text-right">XP / Level</th>
                          <th className="py-2 px-3 text-right">Streak</th>
                          <th className="py-2 px-3 text-right">Topics</th>
                          <th className="py-2 px-3 text-right">Quizzes</th>
                          <th className="py-2 pl-3 text-right">Last active</th>
                          <th className="py-2 pl-2 w-6" aria-label="Details" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[color:var(--border-hairline)] text-xs">
                        {displayedStudents.map((student) =>
                          renderStudentRow(student, rankByUid.get(student.uid) ?? 0)
                        )}
                        {myStudentOutside && (
                          <>
                            <tr className="bg-subtle/60">
                              <td colSpan={9} className="py-1.5 px-3 text-center text-[10px] font-semibold text-ink-muted tracking-wide">
                                • • •  Your placement (outside Top 5)  • • •
                              </td>
                            </tr>
                            {renderStudentRow(myStudentOutside, myRank, true)}
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {outsideTopFive.length > 0 && (
                    <div className="rounded-lg border border-hairline bg-subtle/40 px-3.5 py-2.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-ink-2">
                          Outside Top 5
                        </span>
                        <span className="text-ink-muted">
                          Showing Top 5 students — search above to filter anyone
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {outsideTopFive.map((s) => {
                          const r = rankByUid.get(s.uid) ?? 0;
                          const isSelected = selectedStudent?.uid === s.uid;
                          const isMe = s.uid === user.uid;
                          return (
                            <button
                              key={s.uid}
                              type="button"
                              onClick={() => void handleSelectStudent(s)}
                              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-[11px] cursor-pointer transition-colors ${
                                isSelected
                                  ? 'btn-accent'
                                  : isMe
                                    ? 'bg-emerald-100 dark:bg-emerald-900/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100'
                                    : 'bg-surface border-hairline text-ink-2 hover:text-ink hover:border-accent/50'
                              }`}
                            >
                              <span className="font-mono font-bold opacity-80">#{r}</span>
                              <span className="font-semibold truncate max-w-[140px]">{s.displayName}</span>
                              {isMe && (
                                <span className="text-[10px] font-bold opacity-75">(You)</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
            <p className="text-[11px] text-ink-muted">
              Click any student row or placement chip to inspect their per-topic notes, flashcards, and quiz scores.
            </p>
          </div>

          {/* Per-Student Topic Drill-Down */}
          {selectedStudent && (
            <section className="relative pt-2.5">
              <span className="sticker-tag-dark absolute left-5 top-0 z-10">
                <Layers className="w-3.5 h-3.5" />
                Topic breakdown
              </span>
              <div className="sticker-card p-6 pt-7 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-hairline">
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-ink">{selectedStudent.displayName}</h2>
                    <p className="text-xs text-ink-muted tabular-nums">
                      {formatExamBoard(selectedStudent.targetExam)} ·{' '}
                      {selectedStudent.points.toLocaleString()} XP · {selectedStudent.streak} day
                      streak · Last active {formatPracticeDate(selectedStudent.lastPracticeDate)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStudent(null);
                      setStudentTopics([]);
                      setTopicsError(null);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink-2 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    Close
                  </button>
                </div>

                {loadingTopics ? (
                  <div className="py-8 flex items-center justify-center gap-2 text-xs text-ink-muted">
                    <Loader2 className="w-4 h-4 animate-spin text-accent" />
                    Loading topic progress...
                  </div>
                ) : topicsError ? (
                  <p className="text-xs font-semibold text-[color:var(--danger-text)] bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] rounded-lg px-3 py-2">
                    {topicsError}
                  </p>
                ) : studentTopics.length === 0 ? (
                  <p className="text-xs text-ink-muted py-4">
                    This student hasn’t recorded any topic-level progress yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {studentTopics.map((tp) => {
                      const topicObj = getTopicById(tp.topicId);
                      const subjectMeta = getSubjectMeta(getSubjectForTopicId(tp.topicId));
                      const flashPct =
                        tp.flashcardsTotal > 0
                          ? Math.round((tp.flashcardsMastered / tp.flashcardsTotal) * 100)
                          : 0;
                      return (
                        <div
                          key={tp.topicId}
                          className="rounded-xl border border-hairline bg-surface p-3.5 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-ink truncate">
                                {topicObj ? topicObj.title : tp.topicId}
                              </p>
                              <p className="text-[11px] text-ink-muted">
                                {subjectMeta.name}
                                {topicObj ? ` · ${topicObj.code}` : ''}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 px-2 py-0.5 rounded-md border text-[10px] font-bold ${
                                tp.notesRead
                                  ? 'status-success'
                                  : 'bg-subtle border-hairline text-ink-muted'
                              }`}
                            >
                              {tp.notesRead ? 'Notes read' : 'Unread'}
                            </span>
                          </div>

                          <div className="space-y-1.5 text-[11px]">
                            <div className="flex items-center justify-between text-ink-2 tabular-nums">
                              <span>Best quiz score</span>
                              <span className="font-bold text-ink">
                                {tp.bestQuizScore}% ({tp.quizAttempts}{' '}
                                {tp.quizAttempts === 1 ? 'attempt' : 'attempts'})
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[color:var(--accent)]"
                                style={{
                                  width: `${Math.max(0, Math.min(100, tp.bestQuizScore))}%`,
                                }}
                              />
                            </div>
                            <div className="flex items-center justify-between text-ink-muted tabular-nums pt-0.5">
                              <span>Flashcards mastered</span>
                              <span>
                                {tp.flashcardsMastered}/{tp.flashcardsTotal} ({flashPct}%)
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          )}
        </section>
      )}

      {/* TAB 2: APPROVALS QUEUE */}
      {activeTab === 'approvals' && (
        <section className="sticker-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-hairline">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'pending', label: 'Pending' },
                  { id: 'approved', label: 'Approved' },
                  { id: 'rejected', label: 'Rejected' },
                  { id: 'all', label: 'All' },
                ] as Array<{ id: CommunityResourceStatus | 'all'; label: string }>
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setResourceFilter(f.id)}
                  className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer tabular-nums ${
                    resourceFilter === f.id
                      ? 'btn-accent'
                      : 'bg-surface border-hairline text-ink-2 hover:text-ink'
                  }`}
                >
                  {f.label} ({resourceCounts[f.id]})
                </button>
              ))}
            </div>
            <p className="text-[11px] font-medium text-ink-muted">
              Only approved materials appear publicly
            </p>
          </div>

          {visibleResources.length === 0 ? (
            <p className="text-sm text-ink-muted py-6 text-center">
              No community submissions in this queue right now.
            </p>
          ) : (
            <div className="divide-y divide-[color:var(--border-hairline)]">
              {visibleResources.map((item) => {
                const st = RESOURCE_STATUS_META[item.status];
                const subj = getSubjectMeta(item.subjectKey);
                const isExpanded = expandedResourceId === item.id;
                const safeExternal =
                  item.resourceType === 'link' && item.externalUrl.startsWith('https://');
                const safeFile =
                  item.resourceType === 'file' && COMMUNITY_FILE_URL_REGEX.test(item.fileUrl);

                return (
                  <article key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${st.className}`}
                          >
                            {st.label}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-subtle border border-hairline text-[11px] font-semibold text-ink-2">
                            {subj.name} · {item.board === 'EDX' ? 'Edexcel' : 'CAIE'}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-subtle border border-hairline text-[11px] text-ink-muted capitalize">
                            {item.resourceType}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                        {item.description && (
                          <p className="text-xs text-ink-2 leading-relaxed">{item.description}</p>
                        )}
                      </div>
                      <p className="text-[11px] text-ink-muted whitespace-nowrap">
                        <span className="font-semibold text-ink">{item.authorName}</span> ·{' '}
                        {formatDate(item.createdAtMs)}
                      </p>
                    </div>

                    {item.resourceType === 'sheet' && item.content && (
                      <div className="space-y-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedResourceId(isExpanded ? null : item.id)
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          {isExpanded ? 'Hide revision sheet preview' : 'Preview revision sheet'}
                        </button>
                        {isExpanded && (
                          <pre className="rounded-lg bg-subtle border border-hairline p-3 text-xs text-ink whitespace-pre-wrap break-words max-h-64 overflow-y-auto font-sans leading-relaxed">
                            {item.content}
                          </pre>
                        )}
                      </div>
                    )}

                    {safeExternal && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline break-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        {item.externalUrl}
                      </a>
                    )}

                    {safeFile && (
                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        Open uploaded file: {item.fileName || 'attachment'}
                      </a>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={busyResourceId === item.id}
                            onClick={() => void handleResourceStatus(item.id, 'approved')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg status-success border text-xs font-bold cursor-pointer disabled:opacity-60"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                        {item.status !== 'rejected' && (
                          <button
                            type="button"
                            disabled={busyResourceId === item.id}
                            onClick={() => void handleResourceStatus(item.id, 'rejected')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs font-semibold text-ink-2 hover:text-ink cursor-pointer disabled:opacity-60"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {confirmDeleteResId === item.id ? (
                          <>
                            <button
                              type="button"
                              disabled={busyResourceId === item.id}
                              onClick={() => void handleDeleteResource(item.id)}
                              className="px-2.5 py-1 rounded-md bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] text-[11px] font-bold text-[color:var(--danger-text)] cursor-pointer"
                            >
                              Confirm delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteResId(null)}
                              className="px-2 py-1 text-[11px] font-semibold text-ink-muted hover:text-ink cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteResId(item.id)}
                            aria-label="Delete submission"
                            className="p-1.5 rounded-md text-ink-muted hover:text-[color:var(--danger-text)] hover:bg-[color:var(--danger-bg)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: FEEDBACK INBOX */}
      {activeTab === 'feedback' && (
        <section className="sticker-card p-6 space-y-4">
          <div className="space-y-3 pb-3 border-b border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFeedbackFilter('all')}
                  className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer tabular-nums ${
                    feedbackFilter === 'all'
                      ? 'btn-accent'
                      : 'bg-surface border-hairline text-ink-2'
                  }`}
                >
                  All ({feedbackCounts.all})
                </button>
                {ALL_FEEDBACK_STATUSES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setFeedbackFilter(st)}
                    className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer tabular-nums ${
                      feedbackFilter === st
                        ? 'btn-accent'
                        : 'bg-surface border-hairline text-ink-2'
                    }`}
                  >
                    {FEEDBACK_STATUS_META[st].label} ({feedbackCounts[st]})
                  </button>
                ))}
              </div>
              <p className="text-[11px] font-medium text-ink-muted">Private owner inbox</p>
            </div>

            {emailConfigured !== null && (
              <div
                className={`flex items-center gap-2 text-xs rounded-lg border px-3 py-2 ${
                  emailConfigured ? 'status-success' : 'status-warn'
                }`}
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {emailConfigured
                    ? 'Email forwarding is active — new feedback is emailed privately with Reply-To set to the student’s verified email.'
                    : 'Add RESEND_API_KEY in server secrets to enable email alerts. Messages are still saved right here.'}
                </span>
              </div>
            )}
          </div>

          {visibleFeedback.length === 0 ? (
            <p className="text-sm text-ink-muted py-6 text-center">
              No feedback messages in this view yet.
            </p>
          ) : (
            <div className="divide-y divide-[color:var(--border-hairline)]">
              {visibleFeedback.map((item) => {
                const st = FEEDBACK_STATUS_META[item.status];
                const showReplyEmail =
                  Boolean(item.authorEmail) &&
                  item.authorId !== user.uid &&
                  EMAIL_REGEX.test(item.authorEmail || '');
                return (
                  <article key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${st.className}`}
                        >
                          {st.label}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-subtle border border-hairline text-[11px] font-semibold text-ink-2">
                          {CATEGORY_LABELS[item.category]}
                        </span>
                        {item.pageContext && (
                          <span className="text-[11px] font-mono text-ink-muted">
                            {item.pageContext}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-ink-muted flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span className="font-semibold text-ink">{item.authorName}</span>
                        {showReplyEmail && item.authorEmail && (
                          <a
                            href={`mailto:${encodeURIComponent(item.authorEmail)}?subject=${encodeURIComponent(`Re: OpenRevise Feedback (${CATEGORY_LABELS[item.category]})`)}`}
                            className="font-mono text-accent hover:underline"
                          >
                            {item.authorEmail}
                          </a>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{formatDate(item.createdAtMs)}</span>
                      </p>
                    </div>

                    <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap break-words">
                      {item.message}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ALL_FEEDBACK_STATUSES.map((nextSt) => (
                          <button
                            key={nextSt}
                            type="button"
                            disabled={busyFeedbackId === item.id || item.status === nextSt}
                            onClick={() => void handleFeedbackStatus(item.id, nextSt)}
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer disabled:opacity-50 ${
                              item.status === nextSt
                                ? 'btn-accent'
                                : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                            }`}
                          >
                            {FEEDBACK_STATUS_META[nextSt].label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1">
                        {confirmDeleteFbId === item.id ? (
                          <>
                            <button
                              type="button"
                              disabled={busyFeedbackId === item.id}
                              onClick={() => void handleDeleteFeedback(item.id)}
                              className="px-2 py-1 rounded bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] text-[11px] font-bold text-[color:var(--danger-text)] cursor-pointer"
                            >
                              Confirm delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteFbId(null)}
                              className="px-2 py-1 rounded text-[11px] font-semibold text-ink-muted hover:text-ink cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteFbId(item.id)}
                            aria-label="Delete feedback message"
                            className="p-1.5 rounded-md text-ink-muted hover:text-[color:var(--danger-text)] hover:bg-[color:var(--danger-bg)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: OVERVIEW & ACTIVITY */}
      {activeTab === 'activity' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Exam Board Split + Averages */}
          <div className="sticker-card p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent" />
              <h2 className="text-base font-bold text-ink">Exam board split &amp; averages</h2>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-ink">Cambridge (CAIE)</span>
                  <span className="text-ink-2 tabular-nums">
                    {metrics.caieCount} students ({caiePct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-subtle overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[color:var(--accent)]"
                    style={{ width: `${caiePct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-ink">Pearson Edexcel</span>
                  <span className="text-ink-2 tabular-nums">
                    {metrics.edxCount} students ({edxPct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-subtle overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#3a9685]"
                    style={{ width: `${edxPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-hairline">
              <div className="rounded-lg bg-subtle border border-hairline p-3">
                <p className="text-[11px] font-medium text-ink-muted">Active today</p>
                <p className="text-xl font-bold text-ink tabular-nums mt-0.5">
                  {metrics.activeToday}
                </p>
              </div>
              <div className="rounded-lg bg-subtle border border-hairline p-3">
                <p className="text-[11px] font-medium text-ink-muted">Avg XP / student</p>
                <p className="text-xl font-bold text-ink tabular-nums mt-0.5">
                  {metrics.avgPoints.toLocaleString()}
                </p>
              </div>
              <div className="rounded-lg bg-subtle border border-hairline p-3">
                <p className="text-[11px] font-medium text-ink-muted">Avg topics / student</p>
                <p className="text-xl font-bold text-ink tabular-nums mt-0.5">
                  {metrics.avgTopics}
                </p>
              </div>
              <div className="rounded-lg bg-subtle border border-hairline p-3">
                <p className="text-[11px] font-medium text-ink-muted">Avg quizzes / student</p>
                <p className="text-xl font-bold text-ink tabular-nums mt-0.5">
                  {metrics.avgQuizzes}
                </p>
              </div>
            </div>
          </div>

          {/* Top 10 Leaderboard Snapshot */}
          <div className="sticker-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              <h2 className="text-base font-bold text-ink">Top 10 students snapshot</h2>
            </div>

            {students.length === 0 ? (
              <p className="text-xs text-ink-muted py-4">No student accounts recorded yet.</p>
            ) : (
              <div className="divide-y divide-[color:var(--border-hairline)]">
                {students.slice(0, 10).map((s, idx) => (
                  <div
                    key={s.uid}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-center font-bold text-ink-muted tabular-nums">
                        #{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-ink truncate">{s.displayName}</p>
                        <p className="text-[11px] text-ink-muted tabular-nums">
                          {formatExamBoard(s.targetExam)} · {s.topicsMastered} topics ·{' '}
                          {s.quizzesCompleted} quizzes
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="font-bold text-ink">{s.points.toLocaleString()} XP</p>
                      <p className="text-[11px] text-ink-muted">{s.streak}d streak</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
