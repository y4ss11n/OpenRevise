import { useEffect, useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  getFlashcardsForSubject,
  getSubjectForTopicId,
  getTodayDateString,
  getTopicById,
  getTopicsForSubject,
  getUnitsForSubject,
} from '../data/curriculum';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { MathText } from './MathText';
import { LightbulbSticker } from './StudyDoodleStickers';
import {
  formatIntervalLabel,
  isCardDue,
  previewIntervals,
} from '../lib/spacedRepetition';
import type { FlashcardRating, SubjectKey } from '../types/study';

interface FlashcardsViewProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
}

interface FeedbackState {
  tone: 'success' | 'info' | 'warn';
  text: string;
}

type FilterMode = 'all' | 'due' | 'unmastered';

const RATING_OPTIONS: Array<{
  id: FlashcardRating;
  label: string;
  shortcut: string;
  className: string;
}> = [
  {
    id: 'again',
    label: 'Again',
    shortcut: '1',
    className:
      'bg-[color:var(--danger-bg)] border-[color:var(--danger-border)] text-[color:var(--danger-text)] hover:opacity-90',
  },
  {
    id: 'hard',
    label: 'Hard',
    shortcut: '2',
    className: 'status-warn border hover:opacity-90',
  },
  {
    id: 'good',
    label: 'Good',
    shortcut: '3',
    className: 'bg-accent-soft border-[color:var(--accent-soft-border)] text-ink hover:opacity-90',
  },
  {
    id: 'easy',
    label: 'Easy',
    shortcut: '4',
    className: 'btn-accent border hover:opacity-95',
  },
];

export function FlashcardsView({ selectedTopicId, onSelectTopic }: FlashcardsViewProps) {
  const {
    getSubjectBoard,
    activeSubject,
    enrolledSubjects,
    profile,
    setActiveSubject,
    setEnrolledSubjects,
    masteredCardIds,
    flashcardReviews,
    reviewFlashcard,
  } = useStudy();
  const [scope, setScope] = useState<'topic' | 'unit' | 'subject' | 'all'>('topic');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [grading, setGrading] = useState(false);

  const today = getTodayDateString();

  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );
  const otherSubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => !enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );

  const subjectUnits = getUnitsForSubject(activeSubject);
  const subjectTopics = getTopicsForSubject(activeSubject);
  const currentTopic =
    subjectTopics.find((t) => t.id === selectedTopicId) ?? subjectTopics[0];

  const baseCards = useMemo(() => {
    if (scope === 'all') {
      return enrolledSubjects.flatMap((sk) => getFlashcardsForSubject(sk));
    }
    if (scope === 'subject') return getFlashcardsForSubject(activeSubject);
    if (scope === 'unit') {
      const unit = subjectUnits.find((u) => u.id === currentTopic.unitId);
      return unit ? unit.topics.flatMap((t) => t.flashcards) : currentTopic.flashcards;
    }
    return currentTopic.flashcards;
  }, [scope, currentTopic, activeSubject, enrolledSubjects, subjectUnits]);

  const orderedCards = useMemo(() => {
    if (!shuffledOrder) return baseCards;
    const map = new Map(baseCards.map((c) => [c.id, c]));
    const ordered = shuffledOrder.map((id) => map.get(id)).filter(Boolean);
    return ordered.length === baseCards.length ? (ordered as typeof baseCards) : baseCards;
  }, [baseCards, shuffledOrder]);

  const dueCount = useMemo(
    () => baseCards.filter((c) => isCardDue(flashcardReviews[c.id], today)).length,
    [baseCards, flashcardReviews, today]
  );

  const masteredCount = useMemo(
    () => baseCards.filter((c) => masteredCardIds[c.id]).length,
    [baseCards, masteredCardIds]
  );

  const learningCount = useMemo(
    () =>
      baseCards.filter((c) => {
        const rev = flashcardReviews[c.id];
        return rev && !rev.mastered;
      }).length,
    [baseCards, flashcardReviews]
  );

  const upcomingNextDue = useMemo(() => {
    const futureDates = baseCards
      .map((c) => flashcardReviews[c.id]?.dueDate)
      .filter((d): d is string => Boolean(d) && d > today)
      .sort();
    return futureDates[0] ?? null;
  }, [baseCards, flashcardReviews, today]);

  const deck = useMemo(() => {
    if (filterMode === 'due') {
      return orderedCards.filter((c) => isCardDue(flashcardReviews[c.id], today));
    }
    if (filterMode === 'unmastered') {
      return orderedCards.filter((c) => !masteredCardIds[c.id]);
    }
    return orderedCards;
  }, [orderedCards, filterMode, flashcardReviews, masteredCardIds, today]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setShuffledOrder(null);
    setFeedback(null);
  }, [selectedTopicId, scope, activeSubject]);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 3800);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const safeIndex = deck.length > 0 ? index % deck.length : 0;
  const card = deck[safeIndex] ?? deck[0];
  const currentReview = card ? flashcardReviews[card.id] : undefined;
  const isCurrentMastered = card ? Boolean(masteredCardIds[card.id]) : false;
  const nextIntervals = useMemo(
    () => previewIntervals(currentReview, today),
    [currentReview, today]
  );

  const handleRate = async (rating: FlashcardRating) => {
    if (!card || deck.length === 0 || grading) return;
    setGrading(true);
    try {
      const result = await reviewFlashcard(card.topicId, card.id, rating);
      setFlipped(false);

      if (result) {
        const nextLabel = formatIntervalLabel(result.intervalDays, rating);
        if (rating === 'again') {
          setFeedback({
            tone: 'warn',
            text: 'Scheduled for Today — keep practicing to lock it in.',
          });
        } else if (result.pointsEarned > 0) {
          setFeedback({
            tone: 'success',
            text: `+${result.pointsEarned} pts! Next review in ${nextLabel} (${result.dueDate}).`,
          });
        } else {
          setFeedback({
            tone: 'info',
            text: `Saved · Next review in ${nextLabel} (${result.dueDate}).`,
          });
        }
      }

      if (deck.length > 1) {
        if (filterMode === 'due' && rating !== 'again') {
          setIndex((i) => i % Math.max(1, deck.length - 1));
        } else if (filterMode === 'unmastered' && (rating === 'good' || rating === 'easy')) {
          setIndex((i) => i % Math.max(1, deck.length - 1));
        } else {
          setIndex((i) => (i + 1) % deck.length);
        }
      } else {
        setIndex(0);
      }
    } finally {
      setGrading(false);
    }
  };

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement ||
        deck.length === 0
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setFlipped(false);
        setIndex((i) => (i + 1) % deck.length);
      } else if (e.code === 'ArrowLeft') {
        setFlipped(false);
        setIndex((i) => (i - 1 + deck.length) % deck.length);
      } else if (flipped && !grading) {
        if (e.key === '1') void handleRate('again');
        else if (e.key === '2') void handleRate('hard');
        else if (e.key === '3') void handleRate('good');
        else if (e.key === '4') void handleRate('easy');
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const handleShuffle = () => {
    const ids = [...baseCards.map((c) => c.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setIndex(0);
    setFlipped(false);
  };

  const handleSubjectChange = (nextSubject: SubjectKey) => {
    if (!enrolledSubjects.includes(nextSubject)) {
      setEnrolledSubjects([...enrolledSubjects, nextSubject]);
    }
    setActiveSubject(nextSubject);
    const first = getTopicsForSubject(nextSubject)[0];
    if (first) onSelectTopic(first.id);
  };

  const cardTopic = card ? getTopicById(card.topicId) : undefined;
  const cardSubjectMeta = card ? getSubjectMeta(getSubjectForTopicId(card.topicId)) : undefined;

  return (
    <div className="space-y-6">
      <div className="or-glass or-glass-sheen border border-hairline rounded-2xl p-5 space-y-4">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <LightbulbSticker className="w-10 h-10 shrink-0 rotate-6" />
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-ink">Active Recall &amp; Spaced Repetition</h1>
              <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                {dueCount} due today · {masteredCount} of {baseCards.length} mastered · {profile.points} pts total · Space to flip, 1–4 to rate
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {scope !== 'all' && (
              <select
                value={activeSubject}
                onChange={(e) => handleSubjectChange(e.target.value as SubjectKey)}
                aria-label="Select subject"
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
            )}

            <div className="flex items-center gap-1 p-1 bg-subtle border border-hairline rounded-lg">
              {(['topic', 'unit', 'subject', 'all'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setScope(mode)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    scope === mode
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {mode === 'topic'
                    ? 'Topic'
                    : mode === 'unit'
                    ? 'Unit'
                    : mode === 'subject'
                    ? 'Subject'
                    : 'My Subjects'}
                </button>
              ))}
            </div>

            {(scope === 'topic' || scope === 'unit') && (
              <select
                value={currentTopic.id}
                onChange={(e) => onSelectTopic(e.target.value)}
                aria-label="Select topic"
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

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
          </div>
        </div>

        {/* Spaced Repetition Queue Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `All cards (${baseCards.length})` },
                { id: 'due', label: `Due today (${dueCount})` },
                {
                  id: 'unmastered',
                  label: `Needs review (${baseCards.length - masteredCount})`,
                },
              ] as Array<{ id: FilterMode; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFilterMode(opt.id);
                  setIndex(0);
                  setFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                  filterMode === opt.id
                    ? 'btn-accent'
                    : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
                }`}
              >
                {opt.id === 'due' && <CalendarClock className="w-3.5 h-3.5" />}
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-muted tabular-nums">
            <span>{learningCount} relearning</span>
            {upcomingNextDue && (
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-accent" />
                Next scheduled: {upcomingNextDue}
              </span>
            )}
          </div>
        </div>
      </div>

      {deck.length === 0 ? (
        <div className="max-w-3xl mx-auto bg-surface border border-hairline rounded-xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h2 className="text-lg font-bold text-ink">
            {filterMode === 'due'
              ? 'All caught up for today!'
              : `All ${baseCards.length} cards in this deck are mastered!`}
          </h2>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            {filterMode === 'due' && upcomingNextDue
              ? `You’ve reviewed every card due today. Your next card comes back on ${upcomingNextDue}, or browse all cards anytime.`
              : 'Switch back to All cards to practice again, or pick another topic or unit.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterMode('all');
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-accent text-xs font-semibold cursor-pointer"
          >
            Review All {baseCards.length} Cards
          </button>
        </div>
      ) : (
        card && (
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted tabular-nums">
              <span>
                Card {safeIndex + 1} of {deck.length} · {cardSubjectMeta?.name} · {card.category}
              </span>
              <span className="flex items-center gap-2">
                {currentReview && (
                  <span>
                    {currentReview.dueDate <= today
                      ? 'Due today'
                      : `Next: ${currentReview.dueDate}`}
                    {currentReview.intervalDays > 0
                      ? ` · ${formatIntervalLabel(currentReview.intervalDays)} interval`
                      : ''}
                  </span>
                )}
                <span
                  className={
                    isCurrentMastered
                      ? 'font-semibold text-emerald-600'
                      : ''
                  }
                >
                  {isCurrentMastered ? 'Mastered ✓' : currentReview ? 'Learning' : 'New'}
                </span>
              </span>
            </div>

            <div className="h-1.5 w-full bg-subtle rounded-full overflow-hidden">
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${((safeIndex + 1) / deck.length) * 100}%`,
                  backgroundColor: 'var(--accent)',
                }}
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-2.5 text-xs font-semibold flex items-center gap-2 ${
                  feedback.tone === 'success'
                    ? 'status-success'
                    : feedback.tone === 'warn'
                    ? 'status-warn'
                    : 'bg-accent-soft text-ink'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="perspective-1000">
              <div
                role="button"
                tabIndex={0}
                aria-label={flipped ? 'Show prompt' : 'Reveal answer'}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                className={`grid w-full text-left transition-transform duration-300 transform-style-3d cursor-pointer select-none ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                <div className="[grid-area:1/1] min-h-[290px] backface-hidden bg-surface border border-hairline rounded-xl p-8 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span>Prompt · {card.category}</span>
                    <span>Click card or press Space to reveal</span>
                  </div>
                  <div className="my-auto py-6 text-center">
                    <p className="text-xl md:text-2xl font-bold text-ink text-balance leading-snug">
                      <MathText text={card.front} />
                    </p>
                  </div>
                  <div className="text-center text-xs text-ink-muted">
                    {cardSubjectMeta?.name} · Topic {cardTopic?.code}
                  </div>
                </div>

                <div className="[grid-area:1/1] min-h-[290px] backface-hidden rotate-y-180 btn-accent border rounded-xl p-8 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between text-xs text-white/75">
                    <span>Mark Scheme Answer</span>
                    <span>Rate recall below (keys 1–4)</span>
                  </div>
                  <div className="my-auto py-6 text-center">
                    <p className="text-base md:text-lg font-medium text-white leading-relaxed max-w-xl mx-auto">
                      <MathText text={card.back} />
                    </p>
                  </div>
                  <div className="text-center text-xs text-white/75">
                    {cardSubjectMeta?.name} · Topic {cardTopic?.code} · {cardTopic?.title}
                  </div>
                </div>
              </div>
            </div>

            {/* Spaced Repetition Rating Bar */}
            <div className="bg-surface border border-hairline rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
                <span className="font-semibold text-ink">
                  {flipped
                    ? 'How well did you recall this card?'
                    : 'Reveal the answer first, or rate directly:'}
                </span>
                <span className="tabular-nums">
                  {currentReview
                    ? `Reps: ${currentReview.reps} · Ease: ${(currentReview.ease / 100).toFixed(2)}x`
                    : 'First review'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {RATING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={grading}
                    onClick={() => void handleRate(opt.id)}
                    className={`px-3 py-2.5 rounded-lg border text-center transition-all cursor-pointer disabled:opacity-60 ${opt.className}`}
                  >
                    <span className="block text-xs font-bold">
                      {opt.label}{' '}
                      <span className="opacity-65 font-mono text-[10px]">({opt.shortcut})</span>
                    </span>
                    <span className="block text-[11px] opacity-85 tabular-nums mt-0.5">
                      {nextIntervals[opt.id]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i - 1 + deck.length) % deck.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i + 1) % deck.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {flipped ? 'Show Prompt' : 'Flip Card'}
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
