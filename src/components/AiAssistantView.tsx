import { Fragment, useEffect, useMemo, useState } from 'react';
import { AlertCircle, BookOpenCheck, Send } from 'lucide-react';
import { getUnitsForSubject } from '../data/curriculum';
import { getSubjectCode, getSubjectMeta, SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { useStudy } from '../context/StudyContext';
import { FlaskSticker } from './StudyDoodleStickers';
import type { SubjectKey } from '../types/study';

interface AnswerResult {
  question: string;
  valid: boolean;
  text: string;
}

const SUB_MAP: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
};

const SUP_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '−': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  n: 'ⁿ', i: 'ⁱ',
};

const mapChars = (s: string, m: Record<string, string>) =>
  s.split('').map((c) => m[c] ?? c).join('');

function formatChemistryMathText(raw: string): string {
  let out = raw
    .replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (_m, i: string) => `\n\n@@EQ:${i.trim()}@@\n\n`)
    .replace(/\\\[\s*([\s\S]*?)\s*\\\]/g, (_m, i: string) => `\n\n@@EQ:${i.trim()}@@\n\n`)
    .replace(/\$([^$\n]+)\$/g, '$1')
    .replace(/\\\(([^)\n]+)\\\)/g, '$1');

  for (let pass = 0; pass < 2; pass++) {
    out = out.replace(/\\(?:text|mathrm|mathbf|textbf|mathit)\{([^{}]*)\}/g, '$1');
  }

  return out
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1) / ($2)')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\rightleftharpoons/g, ' ⇌ ')
    .replace(/\\leftrightarrow/g, ' ↔ ')
    .replace(/\\rightarrow|\\longrightarrow|\\to\b/g, ' → ')
    .replace(/\\leftarrow/g, ' ← ')
    .replace(/\\times/g, ' × ')
    .replace(/\\div/g, ' ÷ ')
    .replace(/\\approx/g, ' ≈ ')
    .replace(/\\neq/g, ' ≠ ')
    .replace(/\\leq/g, ' ≤ ')
    .replace(/\\geq/g, ' ≥ ')
    .replace(/\\pm/g, '±')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\circ|\\degree|\^\{\\circ\}|\^\\circ/g, '°')
    .replace(/\\,|\\;|\\ /g, ' ')
    .replace(/_\{([^{}]+)\}/g, (_m, i: string) => mapChars(i, SUB_MAP))
    .replace(/\^\{([^{}]+)\}/g, (_m, i: string) => mapChars(i, SUP_MAP))
    .replace(/([A-Za-z)\]])_([0-9+-])/g, (_m, p: string, c: string) => `${p}${mapChars(c, SUB_MAP)}`)
    .replace(/([A-Za-z0-9)\]])\^([0-9+-])/g, (_m, p: string, c: string) => `${p}${mapChars(c, SUP_MAP)}`)
    .replace(/ {2,}/g, ' ');
}

function renderInline(line: string): React.ReactNode {
  return line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-surface border border-hairline font-mono text-[12px] text-accent">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic text-ink">{part.slice(1, -1)}</em>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const rawLines = formatChemistryMathText(text).split('\n');
  type Seg =
    | { kind: 'h' | 'eq' | 'p'; content: string }
    | { kind: 'ul' | 'ol'; items: string[] };
  const segments: Seg[] = [];

  for (const raw of rawLines) {
    const t = raw.trim();
    if (!t) continue;
    if (t.startsWith('@@EQ:') && t.endsWith('@@')) {
      segments.push({ kind: 'eq', content: t.slice(5, -2).trim() });
    } else if (/^#{1,4}\s+/.test(t)) {
      segments.push({ kind: 'h', content: t.replace(/^#{1,4}\s+/, '') });
    } else if (/^[-*•]\s+/.test(t)) {
      const item = t.replace(/^[-*•]\s+/, '');
      const prev = segments[segments.length - 1];
      if (prev?.kind === 'ul') prev.items.push(item);
      else segments.push({ kind: 'ul', items: [item] });
    } else if (/^\d+[.)]\s+/.test(t)) {
      const item = t.replace(/^\d+[.)]\s+/, '');
      const prev = segments[segments.length - 1];
      if (prev?.kind === 'ol') prev.items.push(item);
      else segments.push({ kind: 'ol', items: [item] });
    } else if ((t.includes('→') || t.includes('⇌')) && t.length <= 95 && !t.includes('**') && !t.includes('. ')) {
      segments.push({ kind: 'eq', content: t });
    } else {
      segments.push({ kind: 'p', content: t });
    }
  }

  return (
    <div className="space-y-2.5 text-[14px] leading-relaxed text-ink">
      {segments.map((seg, idx) => {
        if (seg.kind === 'h') return <h4 key={idx} className="text-sm font-bold text-accent pt-1">{renderInline(seg.content)}</h4>;
        if (seg.kind === 'eq') {
          return (
            <div key={idx} className="px-3.5 py-2.5 rounded-lg bg-surface border border-hairline font-mono text-[13px] font-semibold text-ink overflow-x-auto">
              {seg.content}
            </div>
          );
        }
        if (seg.kind === 'ul') {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-1.5">
              {seg.items.map((item, i) => <li key={i}>{renderInline(item)}</li>)}
            </ul>
          );
        }
        if (seg.kind === 'ol') {
          return (
            <ol key={idx} className="list-decimal pl-5 space-y-1.5">
              {seg.items.map((item, i) => <li key={i}>{renderInline(item)}</li>)}
            </ol>
          );
        }
        if (seg.kind === 'p') return <p key={idx}>{renderInline(seg.content)}</p>;
        return null;
      })}
    </div>
  );
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'her', 'was',
  'one', 'our', 'out', 'with', 'that', 'this', 'from', 'what', 'when', 'where',
  'which', 'how', 'why', 'who', 'does', 'explain', 'give', 'tell', 'about', 'into',
]);

function buildSyllabusPayload(subjectKey: SubjectKey, question: string) {
  const units = getUnitsForSubject(subjectKey);
  const syllabusOutline = units
    .map((u) => `Unit ${u.number} ${u.title}: ${u.topics.map((t) => `${t.code} ${t.title}`).join('; ')}`)
    .join('\n')
    .slice(0, 2200);

  const keywords = question
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

  const scored: Array<{ score: number; text: string }> = [];
  for (const unit of units) {
    for (const topic of unit.topics) {
      for (const note of topic.notes) {
        const parts = [
          `[${topic.code} ${topic.title} — ${note.heading}]`,
          note.summary,
          note.points ? note.points.join(' · ') : '',
          note.formula ? `${note.formula.label}: ${note.formula.expression} (${note.formula.example})` : '',
          note.examinerTip ? `Examiner tip: ${note.examinerTip}` : '',
        ].filter(Boolean);
        const text = parts.join('\n');
        const lower = text.toLowerCase();
        let score = 0;
        for (const kw of keywords) {
          if (lower.includes(kw)) score += 1;
        }
        if (score > 0) scored.push({ score, text });
      }
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const notesContext = scored
    .slice(0, 3)
    .map((s) => s.text)
    .join('\n\n')
    .slice(0, 3200);

  return { syllabusOutline, notesContext };
}

export function AiAssistantView() {
  const { getSubjectBoard, activeSubject, enrolledSubjects, gradeLevel } = useStudy();

  const [focusSubject, setFocusSubject] = useState<SubjectKey>(activeSubject);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mySubjects = useMemo(
    () => SUBJECTS_CATALOG.filter((s) => enrolledSubjects.includes(s.key)),
    [enrolledSubjects]
  );

  useEffect(() => {
    if (enrolledSubjects.includes(activeSubject)) {
      setFocusSubject(activeSubject);
    }
  }, [activeSubject, enrolledSubjects]);

  const subjectMeta = getSubjectMeta(focusSubject);
  const focusBoard = getSubjectBoard(focusSubject);
  const subjectCode = getSubjectCode(focusSubject, focusBoard);

  const askQuestion = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setInput('');
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const { syllabusOutline, notesContext } = buildSyllabusPayload(focusSubject, trimmed);
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          board: focusBoard,
          subjectName: subjectMeta.name,
          subjectCode,
          gradeLevel,
          syllabusOutline,
          notesContext,
        }),
      });

      const data = (await res.json()) as { valid?: boolean; reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Unable to get a response from AI Assistant.');
      }

      setResult({
        question: trimmed,
        valid: data.valid !== false,
        text: data.reply,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI Assistant.');
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    {
      label: 'Explain a key topic',
      prompt: `Explain a core concept from the ${subjectMeta.name} (${subjectCode}) syllabus notes step by step with an example.`,
    },
    {
      label: 'Practice question',
      prompt: `Give me one ${focusBoard} ${subjectMeta.name} (${subjectCode}) exam-style practice question based on the syllabus.`,
    },
    {
      label: 'Mark-scheme tips',
      prompt: `Summarise the key mark-scheme terms and examiner tips from the ${subjectMeta.name} (${subjectCode}) notes.`,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <FlaskSticker className="w-10 h-10 shrink-0 rotate-6" />
          <div className="space-y-1 min-w-0">
            <h1 className="text-2xl font-bold text-ink">AI Assistant</h1>
            <p className="text-sm text-ink-2">
              Answers strictly from your {subjectMeta.name} ({subjectCode}) syllabus & notes. No chat memory, mistakes, or weaknesses are saved here.
            </p>
          </div>
        </div>

        <select
          value={focusSubject}
          onChange={(e) => {
            setFocusSubject(e.target.value as SubjectKey);
            setResult(null);
            setError(null);
          }}
          aria-label="Assistant subject context"
          className="px-3 py-2 text-xs font-semibold bg-surface border border-hairline rounded-lg text-ink cursor-pointer shrink-0"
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
      </div>

      <section className="bg-surface border border-hairline rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 min-h-[340px]">
        <div className="space-y-4">
          {!result && !loading && !error && (
            <p className="text-sm text-ink-2">
              Ask a single question about {subjectMeta.name} ({subjectCode}) syllabus topics or revision notes. Off-syllabus questions are marked as invalid.
            </p>
          )}

          {loading && (
            <div className="bg-subtle border border-hairline rounded-xl px-4 py-3 text-xs text-ink-muted">
              Checking {subjectMeta.name} ({subjectCode}) syllabus & notes...
            </div>
          )}

          {error && (
            <div className="status-danger border rounded-xl px-4 py-3 text-xs">
              {error}
            </div>
          )}

          {result && (
            <div className="space-y-3">
              <div className="px-4 py-2.5 rounded-lg bg-subtle border border-hairline text-xs text-ink-2">
                <span className="font-semibold text-ink">Question: </span>
                {result.question}
              </div>

              {result.valid ? (
                <div className="rounded-xl px-4 py-4 bg-subtle border border-hairline space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                    <BookOpenCheck className="w-3.5 h-3.5" />
                    Syllabus & Notes Answer
                  </div>
                  <FormattedMessage text={result.text} />
                </div>
              ) : (
                <div className="status-danger border rounded-xl px-4 py-4 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Invalid Question — Not Related to Syllabus
                  </div>
                  <p className="text-sm leading-relaxed">{result.text}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-3 pt-3 border-t border-hairline">
          <div className="flex flex-wrap items-center gap-2">
            {quickPrompts.map((qp) => (
              <button
                key={qp.label}
                type="button"
                disabled={loading}
                onClick={() => void askQuestion(qp.prompt)}
                className="px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink transition-colors cursor-pointer disabled:opacity-50"
              >
                {qp.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void askQuestion(input);
            }}
            className="flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${subjectMeta.name} syllabus or notes...`}
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-sm bg-surface border border-hairline rounded-lg text-ink focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg btn-accent disabled:opacity-40 text-sm font-semibold cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              Ask
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
