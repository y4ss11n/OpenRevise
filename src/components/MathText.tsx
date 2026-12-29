import React from 'react';

interface MathTextProps {
  text: string;
}

/**
 * Renders plain math/revision text with:
 * - Standard school-math operator glyphs (+, -, ×, ÷, ±, =, ≤, ≥, ≠) via `.math-op`
 *   so signs always render as normal textbook dashes, plus, times, and divide symbols.
 * - Real HTML <sup> superscripts for caret exponents like 27^(-2/3), (1 + r/100)^n, e^(2x), 8^x.
 * - Automatic normalisation of stray Unicode minus signs (U+2212) to ASCII '-'.
 *
 * Uses zero regex lookbehinds for 100% compatibility across Safari, iOS WebKit, Firefox, and Chrome.
 */
export const MathText: React.FC<MathTextProps> = ({ text }) => {
  if (!text) return null;

  const normalised = text.replace(/\u2212/g, '-');

  // Match base^(exp) or base^exp without lookbehind
  const supPattern = /([A-Za-z0-9)\]])\^(?:\(([^()]+)\)|(-?[A-Za-z0-9]+))/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = supPattern.exec(normalised)) !== null) {
    const baseEnd = match.index + match[1].length;
    if (baseEnd > lastIndex) {
      nodes.push(renderOperators(normalised.slice(lastIndex, baseEnd), `t-${keyIdx++}`));
    }
    const exp = match[2] ?? match[3] ?? '';
    nodes.push(
      <sup key={`sup-${keyIdx++}`} className="math-sup">
        {renderOperators(exp, `s-${keyIdx++}`)}
      </sup>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < normalised.length) {
    nodes.push(renderOperators(normalised.slice(lastIndex), `t-${keyIdx++}`));
  }

  return <>{nodes}</>;
};

const PURE_MATH_OPS = new Set(['+', '×', '÷', '±', '=', '≠', '≤', '≥']);
const MINUS_BEFORE_CHARS = new Set([' ', '\t', '(', '[', '{', '=', '^', ',', ';', ':', '×', '÷', '±', '+']);
const MINUS_AFTER_RE = /^[\dA-Za-z(\[√∛π]/;
const WORD_CHAR_RE = /[A-Za-z]/;

function isMathMinus(str: string, i: number): boolean {
  const prev = i > 0 ? str[i - 1] : '';
  const next = i + 1 < str.length ? str[i + 1] : '';

  // Never treat hyphen inside hyphenated English words like "reverse-percentage" or "step-by-step"
  if (WORD_CHAR_RE.test(prev) && WORD_CHAR_RE.test(next)) {
    return false;
  }

  // Spaced subtraction: " - "
  if ((prev === ' ' || prev === '\t') && (next === ' ' || next === '\t')) {
    return true;
  }

  // Leading negative or negative after operator/bracket/start: "-0.5", "(-2/3)", "[-b"
  if ((i === 0 || MINUS_BEFORE_CHARS.has(prev)) && MINUS_AFTER_RE.test(next)) {
    return true;
  }

  // Trailing minus before space: "1- r" or "x- "
  if ((/[\dA-Za-z)\]]/.test(prev)) && (next === ' ' || next === '\t')) {
    return true;
  }

  return false;
}

function renderOperators(segment: string, keyPrefix: string): React.ReactNode {
  if (!segment) return null;

  const parts: React.ReactNode[] = [];
  let buffer = '';
  let idx = 0;

  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    const isOp = PURE_MATH_OPS.has(ch) || (ch === '-' && isMathMinus(segment, i));

    if (isOp) {
      if (buffer) {
        parts.push(buffer);
        buffer = '';
      }
      parts.push(
        <span key={`${keyPrefix}-op-${idx++}`} className="math-op">
          {ch}
        </span>,
      );
    } else {
      buffer += ch;
    }
  }

  if (buffer) {
    parts.push(buffer);
  }

  if (parts.length === 1 && typeof parts[0] === 'string') {
    return parts[0];
  }

  return <React.Fragment key={keyPrefix}>{parts}</React.Fragment>;
}
