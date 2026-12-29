import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Inbox,
  Loader2,
  LogIn,
  Mail,
  MessageSquareHeart,
  Send,
  Trash2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EmailVerifyBanner } from './AuthModal';
import {
  deleteFeedbackEntry,
  fetchFeedbackEntries,
  submitFeedbackEntry,
  updateFeedbackStatus,
} from '../lib/firebase';
import type { FeedbackCategory, FeedbackEntryRecord, FeedbackStatus } from '../types/study';

const CATEGORY_OPTIONS: Array<{ id: FeedbackCategory; label: string }> = [
  { id: 'improvement', label: 'Improvement' },
  { id: 'bug', label: 'Bug report' },
  { id: 'content', label: 'Notes / questions' },
  { id: 'subject_request', label: 'Subject request' },
  { id: 'other', label: 'Other' },
];

const STATUS_META: Record<FeedbackStatus, { label: string; className: string }> = {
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

const ALL_STATUSES: FeedbackStatus[] = ['new', 'reviewed', 'planned', 'resolved'];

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

function categoryLabel(cat: FeedbackCategory): string {
  return CATEGORY_OPTIONS.find((c) => c.id === cat)?.label || 'Other';
}

function parseFriendlyError(err: unknown, fallback: string): string {
  if (!(err instanceof Error)) return fallback;
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed?.error) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Please sign in with a verified Google account to send or view feedback.';
      }
      return parsed.error;
    }
  } catch {
    // not JSON
  }
  return err.message || fallback;
}

export function FeedbackView() {
  const { user, isAdmin, profile, signIn, openAuthModal } = useStudy();

  const [category, setCategory] = useState<FeedbackCategory>('improvement');
  const [pageContext, setPageContext] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedOk, setSubmittedOk] = useState<'emailed' | 'saved' | null>(null);
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null);

  const [entries, setEntries] = useState<FeedbackEntryRecord[]>([]);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [entriesError, setEntriesError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus | 'all'>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadEntries = useCallback(async () => {
    if (!user) {
      setEntries([]);
      return;
    }
    setLoadingEntries(true);
    setEntriesError(null);
    try {
      const list = await fetchFeedbackEntries(user.uid, isAdmin);
      setEntries(list);
    } catch (err) {
      setEntriesError(parseFriendlyError(err, 'Could not load feedback messages right now.'));
    } finally {
      setLoadingEntries(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadEntries();
  }, [loadEntries]);

  useEffect(() => {
    if (!isAdmin) return;
    void fetch('/api/feedback/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { emailConfigured?: boolean } | null) => {
        if (data && typeof data.emailConfigured === 'boolean') {
          setEmailConfigured(data.emailConfigured);
        }
      })
      .catch(() => {
        // ignore status check error
      });
  }, [isAdmin]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !user.email || !user.emailVerified) {
      setSubmitError('Please sign in with a verified Google account before sending feedback.');
      return;
    }
    setSubmitError(null);
    setSubmittedOk(null);

    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setSubmitError('Please write at least 5 characters so we know how to help.');
      return;
    }

    setSubmitting(true);
    try {
      const authorName = profile.displayName || user.displayName || 'Student';
      const verifiedEmail = user.email.trim();
      const created = await submitFeedbackEntry({
        authorId: user.uid,
        authorName,
        authorEmail: verifiedEmail,
        category,
        message: trimmed,
        pageContext: pageContext.trim(),
      });
      setEntries((prev) => [created, ...prev]);

      let emailed = false;
      try {
        const idToken = await user.getIdToken();
        const notifyRes = await fetch('/api/feedback/notify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            category,
            authorName,
            pageContext: pageContext.trim(),
            message: trimmed,
          }),
        });
        if (notifyRes.ok) {
          const data = (await notifyRes.json()) as { sent?: boolean };
          emailed = Boolean(data?.sent);
        }
      } catch {
        // feedback is already safely saved in the Owner Feedback Inbox
      }

      setMessage('');
      setPageContext('');
      setSubmittedOk(emailed ? 'emailed' : 'saved');
    } catch (err) {
      setSubmitError(parseFriendlyError(err, 'Could not send feedback right now.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (feedbackId: string, nextStatus: FeedbackStatus) => {
    setUpdatingId(feedbackId);
    try {
      await updateFeedbackStatus(feedbackId, nextStatus);
      setEntries((prev) =>
        prev.map((item) =>
          item.id === feedbackId ? { ...item, status: nextStatus, updatedAtMs: Date.now() } : item
        )
      );
    } catch (err) {
      setEntriesError(parseFriendlyError(err, 'Could not update feedback status.'));
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (feedbackId: string) => {
    setUpdatingId(feedbackId);
    try {
      await deleteFeedbackEntry(feedbackId);
      setEntries((prev) => prev.filter((item) => item.id !== feedbackId));
      setConfirmDeleteId(null);
    } catch (err) {
      setEntriesError(parseFriendlyError(err, 'Could not delete feedback entry.'));
    } finally {
      setUpdatingId(null);
    }
  };

  const statusCounts = useMemo(() => {
    const counts: Record<FeedbackStatus | 'all', number> = {
      all: entries.length,
      new: 0,
      reviewed: 0,
      planned: 0,
      resolved: 0,
    };
    for (const item of entries) {
      counts[item.status] += 1;
    }
    return counts;
  }, [entries]);

  const visibleEntries = useMemo(
    () =>
      statusFilter === 'all' ? entries : entries.filter((item) => item.status === statusFilter),
    [entries, statusFilter]
  );

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="subject-banner-grid p-6 sm:p-7 space-y-2">
        <span className="sticker-tag-dark">
          <MessageSquareHeart className="w-3.5 h-3.5" />
          Feedback
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[color:var(--ink-strong)]">
          Have any feedback?
        </h1>
        <p className="text-sm text-ink-2 max-w-2xl leading-relaxed">
          Tell me what to improve, fix, add, or update on OpenRevise. Every message goes directly
          to the creator — your email stays private and is never shown publicly.
        </p>
      </section>

      {/* Submission Form */}
      <section className="relative pt-2.5">
        <span className="sticker-tag-light absolute left-5 top-0 z-10">Send a message</span>
        <div className="sticker-card p-6 pt-7">
          {!user ? (
            <div className="text-center py-4 space-y-3">
              <p className="text-sm font-semibold text-ink">
                Sign in or create an account to send feedback directly to the creator.
              </p>
              <p className="text-xs text-ink-muted max-w-md mx-auto">
                Signing in prevents spam and lets you check the status of your suggestions later.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => void signIn()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-accent text-xs font-bold cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  Continue with Google
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('signin')}
                  className="px-4 py-2.5 rounded-xl border border-hairline bg-surface hover-bg-subtle text-xs font-bold text-ink cursor-pointer"
                >
                  Sign in with email
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('signup')}
                  className="px-4 py-2.5 rounded-xl border border-hairline bg-subtle hover-bg-hover text-xs font-bold text-ink cursor-pointer"
                >
                  Create account
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
              <EmailVerifyBanner />
              {user.email && (
                <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-subtle border border-hairline px-3 py-2 text-xs text-ink-2">
                  <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>
                    Sending as <strong className="text-ink">{profile.displayName || user.displayName || 'Student'}</strong> — your verified account email is attached automatically for replies.
                  </span>
                </div>
              )}

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-ink">What is this about?</span>
                <div className="flex flex-wrap gap-2">
                  {CATEGORY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCategory(opt.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        category === opt.id
                          ? 'btn-accent font-bold'
                          : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink">
                  Page or subject <span className="text-ink-muted font-normal">(optional)</span>
                </span>
                <input
                  type="text"
                  maxLength={100}
                  value={pageContext}
                  onChange={(e) => setPageContext(e.target.value)}
                  placeholder="e.g. Biology Notes, Past Papers, Flashcards"
                  className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                />
              </label>

              <label className="block space-y-1">
                <span className="flex items-center justify-between text-xs font-semibold text-ink">
                  <span>Your message</span>
                  <span className="font-mono text-[11px] font-normal text-ink-muted tabular-nums">
                    {message.length}/2000
                  </span>
                </span>
                <textarea
                  required
                  minLength={5}
                  maxLength={2000}
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submittedOk) setSubmittedOk(null);
                  }}
                  placeholder="Share a bug, missing topic, new subject you want, or anything that would make studying better..."
                  className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent leading-relaxed"
                />
              </label>

              {submitError && (
                <p className="text-xs font-semibold text-[color:var(--danger-text)] bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] rounded-lg px-3 py-2">
                  {submitError}
                </p>
              )}

              {submittedOk && (
                <div className="flex items-center gap-2 text-xs font-semibold status-success border rounded-lg px-3 py-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {submittedOk === 'emailed'
                      ? 'Thanks! Your feedback was saved and emailed to the creator so they can reply directly to you.'
                      : 'Thanks! Your feedback was saved directly in the creator’s inbox.'}
                  </span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-accent text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {submitting ? 'Sending...' : 'Send feedback'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Owner Inbox (Admin) OR User's Own Messages */}
      {user && (
        <section className="relative pt-2.5">
          <span className={isAdmin ? 'sticker-tag-dark absolute left-5 top-0 z-10' : 'sticker-tag-light absolute left-5 top-0 z-10'}>
            <Inbox className="w-3.5 h-3.5" />
            {isAdmin ? 'Owner Feedback Inbox' : 'Your submitted feedback'}
          </span>

          <div className="sticker-card p-6 pt-7 space-y-4">
            {isAdmin && (
              <div className="space-y-3 pb-2 border-b border-hairline">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setStatusFilter('all')}
                      className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer tabular-nums ${
                        statusFilter === 'all' ? 'btn-accent' : 'bg-surface border-hairline text-ink-2'
                      }`}
                    >
                      All ({statusCounts.all})
                    </button>
                    {ALL_STATUSES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer tabular-nums ${
                          statusFilter === st ? 'btn-accent' : 'bg-surface border-hairline text-ink-2'
                        }`}
                      >
                        {STATUS_META[st].label} ({statusCounts[st]})
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] font-medium text-ink-muted">
                    Private owner inbox
                  </p>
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
                        ? "Email forwarding is active — new feedback is sent privately with Reply-To set to the student's verified email."
                        : 'Email forwarding needs a free Resend API key (RESEND_API_KEY) added in Secrets/Variables to send email alerts. Until then, all feedback appears here.'}
                    </span>
                  </div>
                )}
              </div>
            )}

            {loadingEntries ? (
              <div className="py-8 flex items-center justify-center gap-2 text-sm text-ink-muted">
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
                Loading messages...
              </div>
            ) : entriesError ? (
              <p className="text-xs font-semibold text-[color:var(--danger-text)] bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] rounded-lg px-3 py-2">
                {entriesError}
              </p>
            ) : visibleEntries.length === 0 ? (
              <p className="text-sm text-ink-muted py-4">
                {isAdmin
                  ? 'No feedback messages in this view yet.'
                  : 'You have not sent any feedback yet.'}
              </p>
            ) : (
              <div className="divide-y divide-[color:var(--border-hairline)]">
                {visibleEntries.map((item) => {
                  const st = STATUS_META[item.status];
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
                            {categoryLabel(item.category)}
                          </span>
                          {item.pageContext && (
                            <span className="text-[11px] font-mono text-ink-muted">
                              {item.pageContext}
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-ink-muted flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                          {isAdmin && (
                            <>
                              <span className="font-semibold text-ink">{item.authorName}</span>
                              {item.authorEmail &&
                                item.authorId !== user.uid &&
                                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.authorEmail) && (
                                  <a
                                    href={`mailto:${encodeURIComponent(item.authorEmail)}?subject=${encodeURIComponent(`Re: OpenRevise Feedback (${categoryLabel(item.category)})`)}`}
                                    className="font-mono text-accent hover:underline"
                                  >
                                    {item.authorEmail}
                                  </a>
                                )}
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{formatDate(item.createdAtMs)}</span>
                        </p>
                      </div>

                      <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap break-words">
                        {item.message}
                      </p>

                      {isAdmin && (
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {ALL_STATUSES.map((nextSt) => (
                              <button
                                key={nextSt}
                                type="button"
                                disabled={updatingId === item.id || item.status === nextSt}
                                onClick={() => void handleStatusChange(item.id, nextSt)}
                                className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer disabled:opacity-50 ${
                                  item.status === nextSt
                                    ? 'btn-accent'
                                    : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                                }`}
                              >
                                {STATUS_META[nextSt].label}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-1">
                            {confirmDeleteId === item.id ? (
                              <>
                                <button
                                  type="button"
                                  disabled={updatingId === item.id}
                                  onClick={() => void handleDelete(item.id)}
                                  className="px-2 py-1 rounded bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] text-[11px] font-bold text-[color:var(--danger-text)] cursor-pointer"
                                >
                                  Confirm delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1 rounded text-[11px] font-semibold text-ink-muted hover:text-ink cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.id)}
                                aria-label="Delete feedback message"
                                className="p-1.5 rounded-md text-ink-muted hover:text-[color:var(--danger-text)] hover:bg-[color:var(--danger-bg)] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
