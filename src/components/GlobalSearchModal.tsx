import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  FileSpreadsheet,
  FileText,
  Layers,
  MessageSquareHeart,
  NotebookPen,
  Search,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { ALL_TOPICS, getSubjectForTopicId } from '../data/curriculum';
import { getSubjectCode, getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { fetchCommunityResources } from '../lib/firebase';
import { useStudy } from '../context/StudyContext';
import type { CommunityResourceRecord, SubjectKey, WorkspaceTab } from '../types/study';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onSelectTopic: (topicId: string, tab?: WorkspaceTab) => void;
  onOpenSubject: (subjectKey: SubjectKey) => void;
}

const TOOL_LINKS: Array<{
  tab: WorkspaceTab;
  label: string;
  desc: string;
  icon: typeof BookOpen;
  keywords: string;
}> = [
  { tab: 'revision', label: 'Revision Notes', desc: 'Structured syllabus notes & tips', icon: BookOpen, keywords: 'notes study guide summary' },
  { tab: 'flashcards', label: 'Flashcards', desc: 'Spaced-repetition active recall', icon: Layers, keywords: 'cards spaced repetition sm2 recall' },
  { tab: 'quizzes', label: 'Quizzes & Mocks', desc: 'Topic questions & timed mocks', icon: FileText, keywords: 'quiz test exam questions mock' },
  { tab: 'pastpapers', label: 'Past Papers & Boundaries', desc: 'Papers, mark schemes & grades', icon: FileSpreadsheet, keywords: 'past papers mark scheme grade boundary' },
  { tab: 'daily', label: 'Daily 5 Challenge', desc: 'Quick daily streak questions', icon: Target, keywords: 'daily streak challenge' },
  { tab: 'planner', label: 'Study Planner', desc: 'Tasks & exam countdowns', icon: CalendarDays, keywords: 'planner schedule tasks countdown' },
  { tab: 'mistakes', label: 'Mistake Notebook', desc: 'Review missed quiz questions', icon: NotebookPen, keywords: 'mistakes errors wrong' },
  { tab: 'weaknesses', label: 'Weakness Detector', desc: 'Lowest-scoring topics', icon: TrendingUp, keywords: 'weakness analytics score' },
  { tab: 'assistant', label: 'AI Assistant', desc: 'Step-by-step explanations', icon: Sparkles, keywords: 'ai help tutor explain' },
  { tab: 'community', label: 'Community Materials', desc: 'Student-shared sheets & links', icon: Users, keywords: 'community sheets uploads shared' },
  { tab: 'leaderboard', label: 'Leaderboard', desc: 'Points, streaks & rankings', icon: Trophy, keywords: 'leaderboard rank points' },
  { tab: 'feedback', label: 'Send Feedback', desc: 'Bugs, requests & ideas', icon: MessageSquareHeart, keywords: 'feedback bug contact' },
  { tab: 'settings', label: 'Settings & Data', desc: 'Subjects, boards, export & account', icon: Settings, keywords: 'settings export delete account board' },
];

export function GlobalSearchModal({
  open,
  onClose,
  onNavigate,
  onSelectTopic,
  onOpenSubject,
}: GlobalSearchModalProps) {
  const { getSubjectBoard, setActiveSubject, user } = useStudy();
  const [query, setQuery] = useState('');
  const [communityItems, setCommunityItems] = useState<CommunityResourceRecord[]>([]);
  const fetchedCommunityRef = useRef(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    if (!fetchedCommunityRef.current) {
      fetchedCommunityRef.current = true;
      void fetchCommunityResources({ userId: user?.uid })
        .then((items) => setCommunityItems(items.filter((i) => i.status === 'approved')))
        .catch(() => {
          // non-fatal
        });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, user?.uid]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        tools: TOOL_LINKS.slice(0, 6),
        subjects: SUBJECTS_CATALOG.slice(0, 4),
        topics: [],
        community: [],
      };
    }

    const tools = TOOL_LINKS.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.keywords.includes(q)
    ).slice(0, 5);

    const subjects = SUBJECTS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.caieCode.toLowerCase().includes(q) ||
        (s.caieOLevelCode && s.caieOLevelCode.toLowerCase().includes(q)) ||
        s.edxCode.toLowerCase().includes(q)
    ).slice(0, 5);

    const topics = ALL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q)
    ).slice(0, 8);

    const community = communityItems
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.subjectKey.toLowerCase().includes(q)
      )
      .slice(0, 4);

    return { tools, subjects, topics, community };
  }, [query, communityItems]);

  if (!open) return null;

  const hasAny =
    results.tools.length > 0 ||
    results.subjects.length > 0 ||
    results.topics.length > 0 ||
    results.community.length > 0;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[10vh] px-4 bg-[#0b221e]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[600px] sticker-card or-glass-strong overflow-hidden flex flex-col max-h-[76vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hairline bg-surface/70">
          <Search className="w-4 h-4 text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to notes, flashcards, past papers, topics, or community sheets..."
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="px-1.5 py-0.5 rounded border border-hairline bg-subtle text-[10px] font-mono text-ink-muted hover:text-ink cursor-pointer"
          >
            ESC
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 space-y-4">
          {!hasAny ? (
            <p className="px-3 py-6 text-center text-xs text-ink-muted">
              No results found for &ldquo;{query}&rdquo;. Try searching a topic, code (like 0610),
              or tool.
            </p>
          ) : (
            <>
              {results.topics.length > 0 && (
                <div className="space-y-1">
                  <p className="px-2.5 text-[10px] font-extrabold tracking-wider uppercase text-ink-muted">
                    Topics
                  </p>
                  {results.topics.map((t) => {
                    const subMeta = getSubjectMeta(getSubjectForTopicId(t.id));
                    return (
                      <div
                        key={t.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover-bg-subtle"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTopic(t.id, 'revision');
                            onClose();
                          }}
                          className="flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <p className="text-xs font-semibold text-ink truncate">
                            <span className="font-mono text-accent mr-1.5">{t.code}</span>
                            {t.title}
                          </p>
                          <p className="text-[11px] text-ink-muted truncate">{subMeta.name}</p>
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectTopic(t.id, 'flashcards');
                              onClose();
                            }}
                            className="px-2 py-1 rounded border border-hairline text-[10px] font-semibold text-ink-2 hover:text-ink hover-bg-hover cursor-pointer"
                          >
                            Cards
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectTopic(t.id, 'quizzes');
                              onClose();
                            }}
                            className="px-2 py-1 rounded border border-hairline text-[10px] font-semibold text-ink-2 hover:text-ink hover-bg-hover cursor-pointer"
                          >
                            Quiz
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {results.subjects.length > 0 && (
                <div className="space-y-1">
                  <p className="px-2.5 text-[10px] font-extrabold tracking-wider uppercase text-ink-muted">
                    Subjects
                  </p>
                  {results.subjects.map((sub) => {
                    const board = getSubjectBoard(sub.key);
                    const code = getSubjectCode(sub.key, board);
                    return (
                      <div
                        key={sub.key}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover-bg-subtle"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onOpenSubject(sub.key);
                            onClose();
                          }}
                          className="flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <span className="text-xs font-bold text-ink">{sub.name}</span>
                          <span className="ml-2 font-mono text-[10px] text-ink-muted">
                            {board === 'EDX' ? 'Edexcel' : 'CIE'} {code}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSubject(sub.key);
                            onNavigate('pastpapers');
                            onClose();
                          }}
                          className="px-2 py-1 rounded border border-hairline text-[10px] font-semibold text-ink-2 hover:text-ink hover-bg-hover cursor-pointer shrink-0"
                        >
                          Past Papers
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {results.community.length > 0 && (
                <div className="space-y-1">
                  <p className="px-2.5 text-[10px] font-extrabold tracking-wider uppercase text-ink-muted">
                    Community Sheets
                  </p>
                  {results.community.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onNavigate('community');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left hover-bg-subtle cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink truncate">{item.title}</p>
                        <p className="text-[11px] text-ink-muted truncate">
                          {getSubjectMeta(item.subjectKey).name} · by {item.authorName}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                    </button>
                  ))}
                </div>
              )}

              {results.tools.length > 0 && (
                <div className="space-y-1">
                  <p className="px-2.5 text-[10px] font-extrabold tracking-wider uppercase text-ink-muted">
                    {query.trim() ? 'Tools & Pages' : 'Quick Jump'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {results.tools.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <button
                          key={tool.tab}
                          type="button"
                          onClick={() => {
                            onNavigate(tool.tab);
                            onClose();
                          }}
                          className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left hover-bg-subtle cursor-pointer"
                        >
                          <Icon className="w-4 h-4 text-accent shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink truncate">{tool.label}</p>
                            <p className="text-[10px] text-ink-muted truncate">{tool.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
