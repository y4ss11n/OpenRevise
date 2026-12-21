import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import {
  getFlashcardsForSubject,
  getSubjectForTopicId,
  getTopicById,
  getTopicsForSubject,
  getUnitsForSubject,
} from '../data/curriculum';
import { getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import type { SubjectKey } from '../types/study';

interface FlashcardsViewProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
}

interface FeedbackState {
  tone: 'success' | 'info' | 'warn';
  text: string;
}

export function FlashcardsView({ selectedTopicId, onSelectTopic }: FlashcardsViewProps) {
  const {
    getSubjectBoard,
    activeSubject,
    enrolledSubjects,
    profile,
    setActiveSubject,
    masteredCardIds,
    markFlashcardKnown,
  } = useStudy();
  const [scope, setScope] = useState<'topic' | 'unit' | 'subject' | 'all'>('topic');
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [grading, setGrading] = useState(false);

  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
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

  const deck = useMemo(() => {
    if (!unmasteredOnly) return orderedCards;
    return orderedCards.filter((c) => !masteredCardIds[c.id]);
  }, [orderedCards, unmasteredOnly, masteredCardIds]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setShuffledOrder(null);
    setFeedback(null);
  }, [selectedTopicId, scope, activeSubject]);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 3500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const safeIndex = deck.length > 0 ? index % deck.length : 0;
  const card = deck[safeIndex] ?? deck[0];
  const masteredCount = baseCards.filter((c) => masteredCardIds[c.id]).length;
  const isCurrentMastered = card ? Boolean(masteredCardIds[card.id]) : false;

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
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
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [deck.length]);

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

  const handleGrade = async (known: boolean) => {
    if (!card || deck.length === 0 || grading) return;
    setGrading(true);
    try {
      const result = await markFlashcardKnown(card.topicId, card.id, known);
      setFlipped(false);

      if (known) {
        if (result && result.pointsEarned > 0) {
          const allDoneNow =
            baseCards.filter((c) => c.id === card.id || masteredCardIds[c.id]).length ===
            baseCards.length;
          setFeedback({
            tone: 'success',
            text: allDoneNow
              ? `+${result.pointsEarned} pts! Deck complete (${baseCards.length}/${baseCards.length} mastered).`
              : `+${result.pointsEarned} pts earned! Card marked Mastered.`,
          });
        } else {
          setFeedback({
            tone: 'info',
            text:
              deck.length > 1
                ? 'Already mastered ✓ — moved to next card.'
                : 'Already mastered ✓ — flip or switch topic for more cards.',
          });
        }
        if (!unmasteredOnly && deck.length > 1) {
          setIndex((i) => (i + 1) % deck.length);
        } else if (unmasteredOnly) {
          setIndex((i) => (deck.length > 1 ? i % (deck.length - 1) : 0));
        }
      } else {
        setFeedback({
          tone: 'warn',
          text: 'Marked Still Learning — kept in your review queue.',
        });
        if (deck.length > 1) {
          setIndex((i) => (i + 1) % deck.length);
        }
      }
    } finally {
      setGrading(false);
    }
  };

  const handleSubjectChange = (nextSubject: SubjectKey) => {
    setActiveSubject(nextSubject);
    const first = getTopicsForSubject(nextSubject)[0];
    if (first) onSelectTopic(first.id);
  };

  const cardTopic = card ? getTopicById(card.topicId) : undefined;
  const cardSubjectMeta = card ? getSubjectMeta(getSubjectForTopicId(card.topicId)) : undefined;

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-ink">Active Recall Flashcards</h1>
          <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
            {masteredCount} of {baseCards.length} mastered in this deck · {profile.points} pts total · Press Space to flip, Arrow keys to step
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {scope !== 'all' && (
            <select
              value={activeSubject}
              onChange={(e) => handleSubjectChange(e.target.value as SubjectKey)}
              aria-label="Select subject"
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
            onClick={() => {
              setUnmasteredOnly((v) => !v);
              setIndex(0);
              setFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              unmasteredOnly
                ? 'bg-accent-soft border-[color:var(--accent-soft-border)] text-ink font-semibold'
                : 'border-hairline bg-surface hover-bg-subtle text-ink-2'
            }`}
          >
            {unmasteredOnly ? 'Showing Unmastered' : 'Needs Review Only'}
          </button>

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

      {deck.length === 0 ? (
        <div className="max-w-3xl mx-auto bg-surface border border-hairline rounded-xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h2 className="text-lg font-bold text-ink">
            All {baseCards.length} cards in this deck are mastered!
          </h2>
          <p className="text-sm text-ink-2">
            Switch off &ldquo;Showing Unmastered&rdquo; to review all cards again, or pick another topic or unit.
          </p>
          <button
            type="button"
            onClick={() => {
              setUnmasteredOnly(false);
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
            <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
              <span>
                Card {safeIndex + 1} of {deck.length} · {cardSubjectMeta?.name} · {card.category}
              </span>
              <span
                className={
                  isCurrentMastered
                    ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                    : ''
                }
              >
                {isCurrentMastered ? 'Mastered ✓' : 'Learning'}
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
                      {card.front}
                    </p>
                  </div>
                  <div className="text-center text-xs text-ink-muted">
                    {cardSubjectMeta?.name} · Topic {cardTopic?.code}
                  </div>
                </div>

                <div className="[grid-area:1/1] min-h-[290px] backface-hidden rotate-y-180 btn-accent border rounded-xl p-8 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between text-xs text-white/75">
                    <span>Mark Scheme Answer</span>
                    <span>Click to flip back</span>
                  </div>
                  <div className="my-auto py-6 text-center">
                    <p className="text-base md:text-lg font-medium text-white leading-relaxed max-w-xl mx-auto">
                      {card.back}
                    </p>
                  </div>
                  <div className="text-center text-xs text-white/75">
                    {cardSubjectMeta?.name} · Topic {cardTopic?.code} · {cardTopic?.title}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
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

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={grading}
                  onClick={() => void handleGrade(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border status-warn text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Still Learning
                </button>
                <button
                  type="button"
                  disabled={grading}
                  onClick={() => void handleGrade(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-accent text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  <Check className="w-3.5 h-3.5" />
                  {isCurrentMastered
                    ? deck.length > 1
                      ? 'Mastered ✓ · Next'
                      : 'Mastered ✓'
                    : 'Got It (+10 pts)'}
                </button>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
