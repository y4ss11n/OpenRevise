import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenText,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FileUp,
  Image as ImageIcon,
  Link2,
  Loader2,
  LogIn,
  Plus,
  Search,
  ShieldCheck,
  ThumbsUp,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EmailVerifyBanner } from './AuthModal';
import { GlobeSticker } from './StudyDoodleStickers';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import {
  createCommunityResource,
  deleteCommunityResource,
  fetchCommunityResources,
  fetchUserVotedResourceIds,
  toggleCommunityVote,
  updateCommunityResourceStatus,
} from '../lib/firebase';
import type {
  CommunityResourceRecord,
  CommunityResourceStatus,
  CommunityResourceType,
  ExamBoard,
  SubjectKey,
} from '../types/study';

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.txt', '.md'];

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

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

function parseFriendlyError(err: unknown, fallback: string): string {
  if (!(err instanceof Error)) return fallback;
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed?.error) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Please sign in with a verified Google account to complete this action.';
      }
      return parsed.error;
    }
  } catch {
    // not JSON
  }
  return err.message || fallback;
}

function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isImageFile(fileName: string): boolean {
  const lower = fileName.toLowerCase();
  return (
    lower.endsWith('.png') ||
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    lower.endsWith('.webp')
  );
}

function isPdfFile(fileName: string): boolean {
  return fileName.toLowerCase().endsWith('.pdf');
}

function typeLabel(type: CommunityResourceType): string {
  if (type === 'sheet') return 'Revision Sheet';
  if (type === 'file') return 'Uploaded File';
  return 'External Link';
}

export function CommunityResourcesView() {
  const { user, isAdmin, profile, activeSubject, getSubjectBoard, signIn, openAuthModal } = useStudy();

  const [resources, setResources] = useState<CommunityResourceRecord[]>([]);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<SubjectKey | 'all'>('all');
  const [boardFilter, setBoardFilter] = useState<ExamBoard | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<CommunityResourceType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'helpful'>('newest');

  // Modals & action state
  const [uploadOpen, setUploadOpen] = useState(false);
  const [activeResource, setActiveResource] = useState<CommunityResourceRecord | null>(null);
  const [votingId, setVotingId] = useState<string | null>(null);
  const [moderatingId, setModeratingId] = useState<string | null>(null);
  const [reviewTab, setReviewTab] = useState<'pending' | 'rejected'>('pending');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Curated Vault explorer state

  // Contribute Form
  const [formType, setFormType] = useState<CommunityResourceType>('sheet');
  const [formSubject, setFormSubject] = useState<SubjectKey>(activeSubject);
  const [formBoard, setFormBoard] = useState<ExamBoard>(() => getSubjectBoard(activeSubject));
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formLink, setFormLink] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadResources = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const list = await fetchCommunityResources({
        userId: user?.uid,
        asAdmin: isAdmin,
      });
      setResources(list);
      const approvedIds = list.filter((r) => r.status === 'approved').map((r) => r.id);
      if (user && approvedIds.length > 0) {
        const ids = await fetchUserVotedResourceIds(approvedIds, user.uid);
        setVotedIds(new Set(ids));
      } else {
        setVotedIds(new Set());
      }
    } catch (err) {
      setLoadError(parseFriendlyError(err, 'Unable to load community materials right now.'));
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadResources();
  }, [loadResources]);

  const openContributeModal = () => {
    setFormSubject(activeSubject);
    setFormBoard(getSubjectBoard(activeSubject));
    setFormError(null);
    setUploadOpen(true);
  };

  const resetForm = () => {
    setFormTitle('');
    setFormDescription('');
    setFormContent('');
    setFormLink('');
    setSelectedFile(null);
    setFormError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const file = e.target.files?.[0] || null;
    if (!file) {
      setSelectedFile(null);
      return;
    }
    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setFormError('Unsupported file format. Choose PDF, PNG, JPG, WEBP, TXT, or MD.');
      setSelectedFile(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFormError('File is larger than 5 MB. Share a Google Drive or Notion link instead.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };

  const readFileAsBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Could not read file data.'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read selected file.'));
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setFormError('Please sign in with Google before sharing a resource.');
      return;
    }
    setFormError(null);

    const trimmedTitle = formTitle.trim();
    if (trimmedTitle.length < 3) {
      setFormError('Please enter a title (at least 3 characters).');
      return;
    }
    if (formType === 'sheet' && formContent.trim().length < 20) {
      setFormError('Please write at least 20 characters for your revision sheet.');
      return;
    }
    if (formType === 'link' && !isSafeHttpsUrl(formLink.trim())) {
      setFormError('Please paste a valid secure link starting with https://');
      return;
    }
    if (formType === 'file' && !selectedFile) {
      setFormError('Please pick a file to upload (max 5 MB).');
      return;
    }

    setSubmitting(true);
    try {
      let uploadedMeta: { fileUrl: string; fileName: string; fileSizeBytes: number } | null = null;
      if (formType === 'file' && selectedFile) {
        const contentBase64 = await readFileAsBase64(selectedFile);
        const uploadRes = await fetch('/api/community/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: selectedFile.name,
            contentBase64,
          }),
        });
        const payload = (await uploadRes.json()) as {
          fileUrl?: string;
          fileName?: string;
          fileSizeBytes?: number;
          error?: string;
        };
        if (!uploadRes.ok || !payload.fileUrl) {
          throw new Error(payload.error || 'File upload failed. Please try again.');
        }
        uploadedMeta = {
          fileUrl: payload.fileUrl,
          fileName: payload.fileName || selectedFile.name,
          fileSizeBytes: payload.fileSizeBytes || selectedFile.size,
        };
      }

      const created = await createCommunityResource({
        authorId: user.uid,
        authorName: profile.displayName || user.displayName || 'Student',
        subjectKey: formSubject,
        board: formBoard,
        resourceType: formType,
        title: trimmedTitle,
        description: formDescription.trim(),
        content: formType === 'sheet' ? formContent.trim() : '',
        externalUrl: formType === 'link' ? formLink.trim() : '',
        fileUrl: uploadedMeta?.fileUrl || '',
        fileName: uploadedMeta?.fileName || '',
        fileSizeBytes: uploadedMeta?.fileSizeBytes || 0,
        asAdmin: isAdmin,
      });

      setResources((prev) => [created, ...prev]);
      resetForm();
      setUploadOpen(false);
      setActionNotice(
        isAdmin
          ? 'Your material is now live for all students.'
          : 'Submitted for review! It will appear publicly once approved by the owner.'
      );
      window.setTimeout(() => setActionNotice(null), 5000);
    } catch (err) {
      setFormError(parseFriendlyError(err, 'Could not publish this resource right now.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleVote = async (resourceId: string) => {
    if (!user) {
      setActionNotice('Sign in with Google to upvote helpful materials.');
      window.setTimeout(() => setActionNotice(null), 3500);
      return;
    }
    setVotingId(resourceId);
    try {
      const result = await toggleCommunityVote(resourceId, user.uid);
      setResources((prev) =>
        prev.map((item) =>
          item.id === resourceId ? { ...item, helpfulCount: result.helpfulCount } : item
        )
      );
      setVotedIds((prev) => {
        const next = new Set(prev);
        if (result.voted) next.add(resourceId);
        else next.delete(resourceId);
        return next;
      });
      if (activeResource?.id === resourceId) {
        setActiveResource((prev) =>
          prev ? { ...prev, helpfulCount: result.helpfulCount } : null
        );
      }
    } catch (err) {
      setActionNotice(parseFriendlyError(err, 'Could not record vote right now.'));
      window.setTimeout(() => setActionNotice(null), 3500);
    } finally {
      setVotingId(null);
    }
  };

  const handleDelete = async (resourceId: string) => {
    setDeletingId(resourceId);
    try {
      await deleteCommunityResource(resourceId);
      setResources((prev) => prev.filter((item) => item.id !== resourceId));
      if (activeResource?.id === resourceId) setActiveResource(null);
      setConfirmDeleteId(null);
      setActionNotice('Resource removed.');
      window.setTimeout(() => setActionNotice(null), 3000);
    } catch (err) {
      setActionNotice(parseFriendlyError(err, 'Could not delete resource.'));
      window.setTimeout(() => setActionNotice(null), 3500);
    } finally {
      setDeletingId(null);
    }
  };

  const handleModerate = async (resourceId: string, nextStatus: CommunityResourceStatus) => {
    setModeratingId(resourceId);
    try {
      await updateCommunityResourceStatus(resourceId, nextStatus);
      setResources((prev) =>
        prev.map((item) =>
          item.id === resourceId ? { ...item, status: nextStatus, updatedAtMs: Date.now() } : item
        )
      );
      if (activeResource?.id === resourceId) {
        setActiveResource((prev) => (prev ? { ...prev, status: nextStatus } : null));
      }
      setActionNotice(
        nextStatus === 'approved'
          ? 'Material approved and published to the community.'
          : 'Material rejected and kept hidden from students.'
      );
      window.setTimeout(() => setActionNotice(null), 3500);
    } catch (err) {
      setActionNotice(parseFriendlyError(err, 'Could not update approval status.'));
      window.setTimeout(() => setActionNotice(null), 3500);
    } finally {
      setModeratingId(null);
    }
  };

  const approvedResources = useMemo(
    () => resources.filter((item) => item.status === 'approved'),
    [resources]
  );

  const pendingResources = useMemo(
    () => resources.filter((item) => item.status === 'pending'),
    [resources]
  );

  const rejectedResources = useMemo(
    () => resources.filter((item) => item.status === 'rejected'),
    [resources]
  );

  const myNonApprovedResources = useMemo(
    () =>
      user && !isAdmin
        ? resources.filter((item) => item.authorId === user.uid && item.status !== 'approved')
        : [],
    [resources, user, isAdmin]
  );

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = approvedResources.filter((item) => {
      if (subjectFilter !== 'all' && item.subjectKey !== subjectFilter) return false;
      if (boardFilter !== 'all' && item.board !== boardFilter) return false;
      if (typeFilter !== 'all' && item.resourceType !== typeFilter) return false;
      if (!q) return true;
      const subjectName = getSubjectMeta(item.subjectKey).name.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.authorName.toLowerCase().includes(q) ||
        subjectName.includes(q)
      );
    });
    return sortBy === 'helpful'
      ? [...list].sort((a, b) => b.helpfulCount - a.helpfulCount || b.createdAtMs - a.createdAtMs)
      : [...list].sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [approvedResources, searchQuery, subjectFilter, boardFilter, typeFilter, sortBy]);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="subject-banner-grid p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <span className="sticker-tag-dark">
            <Users className="w-3.5 h-3.5" />
            Community hub
          </span>
          <div className="flex items-center gap-3">
            <GlobeSticker className="w-11 h-11 shrink-0 -rotate-6" />
            <h1 className="text-3xl sm:text-4xl font-bold text-[color:var(--ink-strong)]">
              Community materials
            </h1>
          </div>
          <p className="text-sm text-ink-2 leading-relaxed">
            Browse revision sheets, summary PDFs, diagrams, and helpful links shared by other
            IGCSE &amp; O Level students — or contribute your own notes to help everyone revise.
          </p>
        </div>

        <button
          type="button"
          onClick={openContributeModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl btn-accent text-sm font-bold shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Share material
        </button>
      </section>

      {actionNotice && (
        <div className="sticker-card px-4 py-3 text-xs font-semibold text-accent flex items-center justify-between gap-3">
          <span>{actionNotice}</span>
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            aria-label="Dismiss notice"
            className="text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Owner Approval Queue (Verified Admin Only) */}
      {isAdmin && (
        <section className="relative pt-2.5">
          <span className="sticker-tag-dark absolute left-5 top-0 z-10">
            <ShieldCheck className="w-3.5 h-3.5" />
            Approval queue ({pendingResources.length} pending)
          </span>
          <div className="sticker-card p-5 pt-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-hairline">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setReviewTab('pending')}
                  className={`px-3 py-1 rounded-lg border text-xs font-bold cursor-pointer tabular-nums ${
                    reviewTab === 'pending' ? 'btn-accent' : 'bg-surface border-hairline text-ink-2'
                  }`}
                >
                  Pending ({pendingResources.length})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewTab('rejected')}
                  className={`px-3 py-1 rounded-lg border text-xs font-bold cursor-pointer tabular-nums ${
                    reviewTab === 'rejected' ? 'btn-accent' : 'bg-surface border-hairline text-ink-2'
                  }`}
                >
                  Rejected ({rejectedResources.length})
                </button>
              </div>
              <p className="text-[11px] font-medium text-ink-muted">
                Only approved materials are visible to students.
              </p>
            </div>

            {(reviewTab === 'pending' ? pendingResources : rejectedResources).length === 0 ? (
              <p className="text-sm text-ink-muted py-2">
                {reviewTab === 'pending'
                  ? 'All caught up — no materials are waiting for approval.'
                  : 'No rejected submissions.'}
              </p>
            ) : (
              <div className="divide-y divide-[color:var(--border-hairline)]">
                {(reviewTab === 'pending' ? pendingResources : rejectedResources).map((item) => {
                  const subMeta = getSubjectMeta(item.subjectKey);
                  return (
                    <div
                      key={`mod-${item.id}`}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded bg-subtle border border-hairline text-[10px] font-bold text-ink-2">
                            {typeLabel(item.resourceType)}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-accent-soft border border-[color:var(--accent-soft-border)] text-[10px] font-bold text-accent">
                            {subMeta.name} · {item.board === 'EDX' ? 'EDX' : 'CIE'}
                          </span>
                          <span className="text-[11px] text-ink-muted">
                            by <strong className="text-ink">{item.authorName}</strong>
                            {item.createdAtMs ? ` · ${formatDate(item.createdAtMs)}` : ''}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-[color:var(--ink-strong)] truncate">
                          {item.title}
                        </p>
                        {item.description && (
                          <p className="text-xs text-ink-2 line-clamp-2">{item.description}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {item.resourceType === 'link' && isSafeHttpsUrl(item.externalUrl) ? (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink"
                          >
                            Preview
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveResource(item)}
                            className="px-2.5 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
                          >
                            Preview
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={moderatingId === item.id}
                          onClick={() => void handleModerate(item.id, 'approved')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg btn-accent text-xs font-bold cursor-pointer disabled:opacity-60"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve
                        </button>

                        {item.status !== 'rejected' && (
                          <button
                            type="button"
                            disabled={moderatingId === item.id}
                            onClick={() => void handleModerate(item.id, 'rejected')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[color:var(--danger-border)] bg-[color:var(--danger-bg)] text-[color:var(--danger-text)] text-xs font-bold cursor-pointer disabled:opacity-60"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={() => void handleDelete(item.id)}
                          aria-label={`Delete ${item.title}`}
                          className="p-1.5 rounded-lg text-ink-muted hover:text-[color:var(--danger-text)] hover:bg-[color:var(--danger-bg)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Student's own pending/rejected submissions */}
      {myNonApprovedResources.length > 0 && (
        <section className="relative pt-2.5">
          <span className="sticker-tag-light absolute left-5 top-0 z-10">
            <Clock className="w-3.5 h-3.5" />
            Your submissions ({myNonApprovedResources.length})
          </span>
          <div className="sticker-card p-5 pt-7 divide-y divide-[color:var(--border-hairline)]">
            {myNonApprovedResources.map((item) => (
              <div
                key={`mine-${item.id}`}
                className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded border text-[10px] font-bold ${
                        item.status === 'pending' ? 'status-warn' : 'status-danger'
                      }`}
                    >
                      {item.status === 'pending' ? 'Pending approval' : 'Not approved'}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      {getSubjectMeta(item.subjectKey).name}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-ink mt-1 truncate">{item.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id)}
                  className="text-xs font-semibold text-ink-muted hover:text-[color:var(--danger-text)] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <section className="sticker-card p-4 sm:p-5 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_auto] gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, subjects, or contributor..."
              aria-label="Search community materials"
              className="w-full rounded-lg border border-hairline bg-subtle/40 pl-10 pr-9 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as SubjectKey | 'all')}
            aria-label="Filter by subject"
            className="rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-accent"
          >
            <option value="all">All subjects</option>
            {SUBJECTS_CATALOG.map((sub) => (
              <option key={sub.key} value={sub.key}>
                {sub.name}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-lg border border-hairline bg-subtle/60 p-1">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'CAIE', label: 'CIE' },
                { id: 'EDX', label: 'Edexcel' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBoardFilter(opt.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  boardFilter === opt.id ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'All types' },
                { id: 'sheet', label: 'Revision sheets' },
                { id: 'file', label: 'Files' },
                { id: 'link', label: 'Links' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTypeFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  typeFilter === opt.id
                    ? 'bg-accent-soft border-[color:var(--accent-soft-border)] text-accent'
                    : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-ink-muted font-medium">Sort:</span>
            <button
              type="button"
              onClick={() => setSortBy('newest')}
              className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                sortBy === 'newest' ? 'btn-accent' : 'text-ink-2 hover-bg-subtle'
              }`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => setSortBy('helpful')}
              className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                sortBy === 'helpful' ? 'btn-accent' : 'text-ink-2 hover-bg-subtle'
              }`}
            >
              Most helpful
            </button>
          </div>
        </div>
      </section>

      {/* Resource Feed */}
      {loading ? (
        <div className="sticker-card p-12 flex flex-col items-center justify-center gap-3 text-ink-muted">
          <Loader2 className="w-6 h-6 animate-spin text-accent" />
          <p className="text-sm font-medium">Loading community materials...</p>
        </div>
      ) : loadError ? (
        <div className="sticker-card p-6 space-y-3 border-[color:var(--danger-border)]">
          <p className="text-sm font-semibold text-[color:var(--danger-text)]">{loadError}</p>
          <button
            type="button"
            onClick={() => void loadResources()}
            className="px-4 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
          >
            Try again
          </button>
        </div>
      ) : filteredResources.length === 0 ? (
        <div className="sticker-card p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-accent-soft border border-[color:var(--accent-soft-border)] mx-auto flex items-center justify-center">
            <BookOpenText className="w-6 h-6 text-accent" />
          </div>
          <h2 className="text-xl font-bold text-[color:var(--ink-strong)]">
            {approvedResources.length === 0
              ? 'Be the first to share notes'
              : 'No materials match your filters'}
          </h2>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            {approvedResources.length === 0
              ? 'Upload a PDF revision sheet, write quick topic notes, or share a trusted Drive link to kick off the OpenRevise community.'
              : 'Try clearing a filter or searching with fewer keywords.'}
          </p>
          <button
            type="button"
            onClick={openContributeModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg btn-accent text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Share material
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredResources.map((item) => {
            const subMeta = getSubjectMeta(item.subjectKey);
            const hasVoted = votedIds.has(item.id);
            const canDelete = Boolean(user && (user.uid === item.authorId || isAdmin));
            const Icon =
              item.resourceType === 'sheet'
                ? FileText
                : item.resourceType === 'link'
                ? Link2
                : isImageFile(item.fileName)
                ? ImageIcon
                : FileUp;

            return (
              <article
                key={item.id}
                className="sticker-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent-soft border border-[color:var(--accent-soft-border)] text-[11px] font-bold text-accent">
                        <Icon className="w-3 h-3" />
                        {typeLabel(item.resourceType)}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-subtle border border-hairline text-[11px] font-semibold text-ink-2">
                        {subMeta.name}
                      </span>
                      <span className="font-mono px-1.5 py-0.5 rounded bg-subtle text-[10px] font-bold text-ink-muted">
                        {item.board === 'EDX' ? 'EDX' : 'CIE'}
                      </span>
                    </div>

                    {canDelete && (
                      <div className="flex items-center gap-1">
                        {confirmDeleteId === item.id ? (
                          <>
                            <button
                              type="button"
                              disabled={deletingId === item.id}
                              onClick={() => void handleDelete(item.id)}
                              className="px-2 py-1 rounded bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] text-[11px] font-bold text-[color:var(--danger-text)] cursor-pointer"
                            >
                              {deletingId === item.id ? 'Removing...' : 'Confirm'}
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
                            aria-label={`Delete ${item.title}`}
                            className="p-1.5 rounded-md text-ink-muted hover:text-[color:var(--danger-text)] hover:bg-[color:var(--danger-bg)] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[color:var(--ink-strong)] leading-snug">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-ink-2 mt-1 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    )}
                    {item.resourceType === 'sheet' && !item.description && item.content && (
                      <p className="text-xs text-ink-2 mt-1 leading-relaxed line-clamp-3 whitespace-pre-wrap">
                        {item.content}
                      </p>
                    )}
                    {item.resourceType === 'file' && item.fileName && (
                      <p className="font-mono text-[11px] text-ink-muted mt-1.5 truncate">
                        {item.fileName}
                        {item.fileSizeBytes > 0 ? ` · ${formatBytes(item.fileSizeBytes)}` : ''}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] text-ink-muted truncate">
                    By <span className="font-semibold text-ink">{item.authorName}</span>
                    {item.createdAtMs ? ` · ${formatDate(item.createdAtMs)}` : ''}
                  </p>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={votingId === item.id}
                      onClick={() => void handleToggleVote(item.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                        hasVoted
                          ? 'bg-accent-soft border-[color:var(--accent-soft-border)] text-accent'
                          : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'fill-current' : ''}`} />
                      {item.helpfulCount}
                    </button>

                    {item.resourceType === 'link' && isSafeHttpsUrl(item.externalUrl) ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-accent text-xs font-bold"
                      >
                        Open
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveResource(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-accent text-xs font-bold cursor-pointer"
                      >
                        {item.resourceType === 'sheet' ? 'Read sheet' : 'View file'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Contribute Modal */}
      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b221e]/40 backdrop-blur-[2px]"
          onClick={() => setUploadOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Share study material"
        >
          <div
            className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto sticker-card p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setUploadOpen(false)}
              aria-label="Close share modal"
              className="absolute right-4 top-4 w-8 h-8 rounded-full border border-hairline bg-surface hover-bg-subtle flex items-center justify-center text-ink-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-8 space-y-1">
              <span className="sticker-tag-light">Contribute</span>
              <h2 className="text-2xl font-bold text-[color:var(--ink-strong)] pt-1">
                Share course material
              </h2>
              <p className="text-xs text-ink-2">
                Help fellow students by posting revision sheets, summary PDFs, or trusted links.
              </p>
            </div>

            {!user ? (
              <div className="rounded-xl border border-hairline bg-subtle/50 p-5 text-center space-y-3">
                <p className="text-sm font-semibold text-ink">
                  Sign in or create an account to share materials with the community.
                </p>
                <p className="text-xs text-ink-muted">
                  Only your display name appears publicly — your email is never shown.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void signIn()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg btn-accent text-xs font-bold cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signin')}
                    className="px-4 py-2.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-bold text-ink cursor-pointer"
                  >
                    Sign in with email
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signup')}
                    className="px-4 py-2.5 rounded-lg border border-hairline bg-subtle hover-bg-hover text-xs font-bold text-ink cursor-pointer"
                  >
                    Create account
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
                <EmailVerifyBanner />
                {/* Mode tabs */}
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-subtle border border-hairline">
                  {(
                    [
                      { id: 'sheet', label: 'Revision sheet', icon: FileText },
                      { id: 'file', label: 'Upload file', icon: FileUp },
                      { id: 'link', label: 'External link', icon: Link2 },
                    ] as const
                  ).map(({ id, label, icon: TabIcon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setFormType(id);
                        setFormError(null);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        formType === id ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr] gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-ink">Subject</span>
                    <select
                      value={formSubject}
                      onChange={(e) => {
                        const next = e.target.value as SubjectKey;
                        setFormSubject(next);
                        setFormBoard(getSubjectBoard(next));
                      }}
                      className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-accent"
                    >
                      {SUBJECTS_CATALOG.map((sub) => (
                        <option key={sub.key} value={sub.key}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="space-y-1">
                    <span className="block text-xs font-semibold text-ink">Exam board</span>
                    <div className="grid grid-cols-2 rounded-lg border border-hairline bg-subtle p-0.5 h-[38px]">
                      {(['CAIE', 'EDX'] as const).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormBoard(b)}
                          className={`rounded-md text-xs font-bold cursor-pointer ${
                            formBoard === b ? 'btn-accent' : 'text-ink-2'
                          }`}
                        >
                          {b === 'CAIE' ? 'CIE' : 'Edexcel'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink">Title</span>
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={140}
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Organic Chemistry Reactions Cheat Sheet"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink">
                    Short description <span className="text-ink-muted font-normal">(optional)</span>
                  </span>
                  <input
                    type="text"
                    maxLength={500}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="What topics or exam papers does this cover?"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                  />
                </label>

                {formType === 'sheet' && (
                  <label className="block space-y-1">
                    <span className="flex items-center justify-between text-xs font-semibold text-ink">
                      <span>Revision notes / cheat sheet</span>
                      <span className="font-mono text-[11px] font-normal text-ink-muted tabular-nums">
                        {formContent.length}/20000
                      </span>
                    </span>
                    <textarea
                      required
                      rows={8}
                      maxLength={20000}
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      placeholder="Write definitions, formulas, bullet-point summaries, or exam tips..."
                      className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent font-mono text-[13px] leading-relaxed"
                    />
                  </label>
                )}

                {formType === 'file' && (
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-ink">
                      Choose file (max 5 MB)
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md"
                      onChange={handleFileChange}
                      className="w-full text-xs text-ink-2 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border file:border-hairline file:bg-subtle file:text-xs file:font-bold file:text-ink hover:file:bg-hover cursor-pointer"
                    />
                    {selectedFile && (
                      <p className="font-mono text-[11px] text-accent">
                        Ready: {selectedFile.name} ({formatBytes(selectedFile.size)})
                      </p>
                    )}
                    <p className="text-[11px] text-ink-muted leading-relaxed">
                      Supported: PDF, PNG, JPG, WEBP, TXT, MD up to 5 MB. For larger files or
                      permanent cloud hosting, paste a Google Drive or Notion link in the External
                      link tab.
                    </p>
                  </div>
                )}

                {formType === 'link' && (
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-ink">HTTPS link</span>
                    <input
                      type="url"
                      required
                      maxLength={500}
                      value={formLink}
                      onChange={(e) => setFormLink(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                    />
                    <span className="block text-[11px] text-ink-muted">
                      Only secure https:// links (Google Drive, Notion, Quizlet, YouTube, etc.) are
                      allowed.
                    </span>
                  </label>
                )}

                {formError && (
                  <p className="text-xs font-semibold text-[color:var(--danger-text)] bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                {!isAdmin && (
                  <p className="text-[11px] text-ink-2 bg-subtle/60 border border-hairline rounded-lg px-3 py-2 leading-relaxed">
                    Submissions are reviewed by the creator before going live so the community stays
                    accurate and safe.
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setUploadOpen(false)}
                    className="px-4 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink-2 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-lg btn-accent text-xs font-bold cursor-pointer disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {submitting
                      ? isAdmin
                        ? 'Publishing...'
                        : 'Submitting...'
                      : isAdmin
                      ? 'Publish to community'
                      : 'Submit for approval'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Reader / File Preview Modal */}
      {activeResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b221e]/45 backdrop-blur-[2px]"
          onClick={() => setActiveResource(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeResource.title}
        >
          <div
            className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto sticker-card p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveResource(null)}
              aria-label="Close viewer"
              className="absolute right-4 top-4 w-8 h-8 rounded-full border border-hairline bg-surface hover-bg-subtle flex items-center justify-center text-ink-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-8">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="sticker-tag-dark">{typeLabel(activeResource.resourceType)}</span>
                <span className="sticker-tag-light">
                  {getSubjectMeta(activeResource.subjectKey).name} ·{' '}
                  {activeResource.board === 'EDX' ? 'Edexcel' : 'CIE'}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[color:var(--ink-strong)] pt-1">
                {activeResource.title}
              </h2>
              {activeResource.description && (
                <p className="text-sm text-ink-2">{activeResource.description}</p>
              )}
              <p className="text-xs text-ink-muted">
                Shared by <span className="font-semibold text-ink">{activeResource.authorName}</span>
                {activeResource.createdAtMs ? ` · ${formatDate(activeResource.createdAtMs)}` : ''}
              </p>
            </div>

            {activeResource.resourceType === 'sheet' && (
              <div className="rounded-xl border border-hairline bg-subtle/35 p-5 max-h-[55vh] overflow-y-auto">
                <pre className="whitespace-pre-wrap break-words font-sans text-sm text-ink leading-relaxed">
                  {activeResource.content}
                </pre>
              </div>
            )}

            {activeResource.resourceType === 'file' && activeResource.fileUrl && (
              <div className="space-y-3">
                {isImageFile(activeResource.fileName) && (
                  <div className="rounded-xl border border-hairline bg-subtle/40 p-2 overflow-hidden">
                    <img
                      src={activeResource.fileUrl}
                      alt={activeResource.title}
                      className="max-h-[55vh] w-auto mx-auto rounded-lg object-contain"
                    />
                  </div>
                )}

                {isPdfFile(activeResource.fileName) && (
                  <iframe
                    src={activeResource.fileUrl}
                    title={activeResource.title}
                    className="w-full h-[55vh] rounded-xl border border-hairline bg-subtle/40"
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted truncate">
                    {activeResource.fileName}
                    {activeResource.fileSizeBytes > 0
                      ? ` · ${formatBytes(activeResource.fileSizeBytes)}`
                      : ''}
                  </span>
                  <a
                    href={activeResource.fileUrl}
                    download={activeResource.fileName || 'study-material'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-accent text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download file
                  </a>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
              {activeResource.status === 'approved' ? (
                <button
                  type="button"
                  disabled={votingId === activeResource.id}
                  onClick={() => void handleToggleVote(activeResource.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                    votedIds.has(activeResource.id)
                      ? 'bg-accent-soft border-[color:var(--accent-soft-border)] text-accent'
                      : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                  }`}
                >
                  <ThumbsUp
                    className={`w-3.5 h-3.5 ${
                      votedIds.has(activeResource.id) ? 'fill-current' : ''
                    }`}
                  />
                  Helpful ({activeResource.helpfulCount})
                </button>
              ) : isAdmin ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={moderatingId === activeResource.id}
                    onClick={() => void handleModerate(activeResource.id, 'approved')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-accent text-xs font-bold cursor-pointer disabled:opacity-60"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve &amp; publish
                  </button>
                  {activeResource.status !== 'rejected' && (
                    <button
                      type="button"
                      disabled={moderatingId === activeResource.id}
                      onClick={() => void handleModerate(activeResource.id, 'rejected')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[color:var(--danger-border)] bg-[color:var(--danger-bg)] text-[color:var(--danger-text)] text-xs font-bold cursor-pointer disabled:opacity-60"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  )}
                </div>
              ) : (
                <span className="text-xs font-semibold text-ink-muted">
                  {activeResource.status === 'pending'
                    ? 'Waiting for owner approval'
                    : 'Not approved for public feed'}
                </span>
              )}

              <button
                type="button"
                onClick={() => setActiveResource(null)}
                className="px-4 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
