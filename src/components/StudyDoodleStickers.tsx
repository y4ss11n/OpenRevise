import React from 'react';

interface StickerProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Playful white-outlined flat study stickers matching the hero layout,
 * tinted in crisp seafoam / mint / cream tones for the emerald-teal palette.
 */
export function LightbulbSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 96 96" className={className} style={style} aria-hidden="true">
      <g stroke="#ffffff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="#ffffff">
        <path d="M48 16c-14 0-24 10-24 23 0 9 5 15 10 20 3 3 4 6 4 10h20c0-4 1-7 4-10 5-5 10-11 10-20 0-13-10-23-24-23z" />
        <rect x="38" y="72" width="20" height="8" rx="3" />
      </g>
      <path
        d="M48 16c-14 0-24 10-24 23 0 9 5 15 10 20 3 3 4 6 4 10h20c0-4 1-7 4-10 5-5 10-11 10-20 0-13-10-23-24-23z"
        fill="#a7f3d0"
        stroke="#0f766e"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M41 44c0-5 3-8 7-8s7 3 7 8c0 4-3 6-4 10h-6c-1-4-4-6-4-10z"
        fill="#fef08a"
        stroke="#0f766e"
        strokeWidth="2.4"
      />
      <rect x="38" y="70" width="20" height="8" rx="3" fill="#e2f6f0" stroke="#0f766e" strokeWidth="2.5" />
      <line x1="41" y1="64" x2="55" y2="64" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
      <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round">
        <line x1="48" y1="5" x2="48" y2="10" />
        <line x1="20" y1="18" x2="24" y2="22" />
        <line x1="76" y1="18" x2="72" y2="22" />
      </g>
    </svg>
  );
}

export function StopwatchSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 92 96" className={className} style={style} aria-hidden="true">
      <g stroke="#ffffff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="#ffffff">
        <circle cx="46" cy="54" r="28" />
        <rect x="39" y="12" width="14" height="8" rx="3" />
        <line x1="66" y1="29" x2="72" y2="23" />
      </g>
      <rect x="39" y="12" width="14" height="9" rx="3" fill="#fef3c7" stroke="#0f766e" strokeWidth="2.5" />
      <line x1="65" y1="30" x2="72" y2="23" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="46" cy="54" r="28" fill="#ccfbf1" stroke="#0f766e" strokeWidth="3" />
      <circle cx="46" cy="54" r="21" fill="#ffffff" stroke="#14b8a6" strokeWidth="2" />
      <path d="M46 54 L46 39" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 54 L57 60" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      <circle cx="46" cy="54" r="3" fill="#0f766e" />
    </svg>
  );
}

export function RocketSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 96 96" className={className} style={style} aria-hidden="true">
      <g stroke="#ffffff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="#ffffff">
        <path d="M68 18c-16 0-30 10-38 26l-10 4 10 12 12 10 4 10 12-10c14-10 22-26 22-42 0-5-5-10-12-10z" />
        <path d="M26 62 L14 82 L34 70" />
      </g>
      <path d="M25 60 L14 80 L34 69 Z" fill="#fdba74" stroke="#0f766e" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M32 42 L18 46 L26 58 Z"
        fill="#5eead4"
        stroke="#0f766e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M46 72 L54 84 L62 68 Z"
        fill="#5eead4"
        stroke="#0f766e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M72 20c-16 0-32 12-40 30l14 14c18-8 30-24 30-40 0-3-1-4-4-4z"
        fill="#e6fffa"
        stroke="#0f766e"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="57" cy="39" r="7" fill="#38bdf8" stroke="#0f766e" strokeWidth="2.5" />
    </svg>
  );
}

export function GlobeSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 96 96" className={className} style={style} aria-hidden="true">
      <circle cx="48" cy="48" r="34" fill="#ffffff" stroke="#ffffff" strokeWidth="8" />
      <circle cx="48" cy="48" r="32" fill="#99f6e4" stroke="#0f766e" strokeWidth="3" />
      <path
        d="M34 24c4 5 11 5 12 11 1 6-8 7-9 13-1 7 8 10 10 16 1 5-3 10-7 13-11-5-19-16-19-29 0-10 5-19 13-24z"
        fill="#34d399"
        stroke="#0f766e"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M58 26c6 3 12 10 14 18-5 2-9 6-8 11 1 4 4 6 5 9-5 7-13 12-21 12 2-7 10-10 10-18 0-8-8-10-6-18 1-5 3-10 6-14z"
        fill="#34d399"
        stroke="#0f766e"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="48" r="32" fill="none" stroke="#0f766e" strokeWidth="3" />
    </svg>
  );
}

export function FlaskSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 96 96" className={className} style={style} aria-hidden="true">
      <g stroke="#ffffff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="#ffffff">
        <path d="M38 18h20v6l-3 2v14l20 34c2 4-1 10-6 10H27c-5 0-8-6-6-10l20-34V26l-3-2v-6z" />
      </g>
      <path
        d="M38 18h20v6l-3 2v14l20 34c2 4-1 10-6 10H27c-5 0-8-6-6-10l20-34V26l-3-2v-6z"
        fill="#e6fffa"
        stroke="#0f766e"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M30 58c8-4 14 4 22 0 5-2 9-1 11 1l10 17c1 3-1 6-4 6H27c-3 0-5-3-4-6l7-18z"
        fill="#5eead4"
        stroke="#0f766e"
        strokeWidth="2.4"
      />
      <circle cx="41" cy="68" r="3" fill="#ffffff" />
      <circle cx="54" cy="74" r="2.5" fill="#ffffff" />
      <circle cx="48" cy="49" r="3" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.5" />
    </svg>
  );
}

export function BooksSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 100 90" className={className} style={style} aria-hidden="true">
      <g stroke="#ffffff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="#ffffff">
        <rect x="14" y="20" width="70" height="20" rx="5" />
        <rect x="18" y="42" width="68" height="20" rx="5" />
        <rect x="12" y="62" width="72" height="18" rx="5" />
      </g>
      <rect x="14" y="20" width="70" height="20" rx="5" fill="#bfdbfe" stroke="#0f766e" strokeWidth="3" />
      <rect x="24" y="25" width="48" height="10" rx="2" fill="#ffffff" stroke="#0f766e" strokeWidth="1.8" />
      <rect x="18" y="42" width="68" height="20" rx="5" fill="#a7f3d0" stroke="#0f766e" strokeWidth="3" />
      <rect x="28" y="48" width="44" height="8" rx="2" fill="#e6fffa" />
      <rect x="12" y="62" width="72" height="18" rx="5" fill="#fde68a" stroke="#0f766e" strokeWidth="3" />
      <line x1="26" y1="71" x2="72" y2="71" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function AbacusSticker({ className = '', style }: StickerProps) {
  return (
    <svg viewBox="0 0 96 86" className={className} style={style} aria-hidden="true">
      <rect x="12" y="14" width="72" height="58" rx="8" fill="#ffffff" stroke="#ffffff" strokeWidth="9" />
      <rect x="12" y="14" width="72" height="58" rx="8" fill="#e6fffa" stroke="#0f766e" strokeWidth="3.5" />
      <line x1="16" y1="30" x2="80" y2="30" stroke="#0f766e" strokeWidth="2.5" />
      <line x1="16" y1="45" x2="80" y2="45" stroke="#0f766e" strokeWidth="2.5" />
      <line x1="16" y1="60" x2="80" y2="60" stroke="#0f766e" strokeWidth="2.5" />
      {[28, 40, 58, 70].map((x) => (
        <circle key={`r1-${x}`} cx={x} cy="30" r="5" fill="#fb923c" stroke="#0f766e" strokeWidth="2" />
      ))}
      {[26, 48, 60].map((x) => (
        <circle key={`r2-${x}`} cx={x} cy="45" r="5" fill="#5eead4" stroke="#0f766e" strokeWidth="2" />
      ))}
      {[28, 40, 52, 68].map((x) => (
        <circle key={`r3-${x}`} cx={x} cy="60" r="5" fill="#60a5fa" stroke="#0f766e" strokeWidth="2" />
      ))}
    </svg>
  );
}

interface SubjectStickerBadgeProps {
  subjectKey: string;
  size?: number;
}

/**
 * Playful white-outlined flat circular mini sticker icon for each subject,
 * harmonised with the emerald-teal, mint, amber, and warm-cream palette.
 */
export function SubjectStickerBadge({ subjectKey, size = 36 }: SubjectStickerBadgeProps) {
  const s = { width: size, height: size };

  if (subjectKey === 'biology' || subjectKey === 'environmental_mgmt' || subjectKey === 'combined_science') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="2" />
        <path d="M24 34V18" stroke="#0e5a50" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 22c-6-6-11-3-10 3 4 2 8 1 10-3z" fill="#4ade80" stroke="#0e5a50" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 20c6-7 12-4 11 3-4 2-9 1-11-3z" fill="#22c55e" stroke="#0e5a50" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="17" y="31" width="14" height="7" rx="2" fill="#f59e0b" stroke="#0e5a50" strokeWidth="1.8" />
      </svg>
    );
  }

  if (subjectKey === 'chemistry') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="2" />
        <path d="M20 12h8v5l6 13c1 2-1 5-3 5H17c-2 0-4-3-3-5l6-13v-5z" fill="#ffffff" stroke="#0e5a50" strokeWidth="2" strokeLinejoin="round" />
        <path d="M16.5 26c4-2 8 2 15 0l2.5 5c0.6 1.5-0.4 3-2 3H16c-1.6 0-2.6-1.5-2-3l2.5-5z" fill="#2dd4bf" stroke="#0e5a50" strokeWidth="1.6" />
        <circle cx="22" cy="10" r="2" fill="#99f6e4" stroke="#0e5a50" strokeWidth="1.4" />
        <circle cx="28" cy="8" r="1.6" fill="#5eead4" stroke="#0e5a50" strokeWidth="1.2" />
      </svg>
    );
  }

  if (subjectKey === 'physics') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#fff7ed" stroke="#fed7aa" strokeWidth="2" />
        <path d="M32 13c-6 1-11 6-14 13l5 5c7-3 12-8 13-14 0-2-2-4-4-4z" fill="#e6fffa" stroke="#0e5a50" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="26" cy="21" r="2.8" fill="#38bdf8" stroke="#0e5a50" strokeWidth="1.6" />
        <path d="M17 28l-4 7 7-4z" fill="#fb923c" stroke="#0e5a50" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M19 20l-5 1 4 4zM28 29l-1 5-4-4z" fill="#5eead4" stroke="#0e5a50" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (subjectKey === 'maths' || subjectKey === 'add_maths') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="2" />
        <rect x="12" y="14" width="24" height="20" rx="3" fill="#ffffff" stroke="#0e5a50" strokeWidth="2" />
        <line x1="12" y1="21" x2="36" y2="21" stroke="#0e5a50" strokeWidth="1.6" />
        <line x1="12" y1="27" x2="36" y2="27" stroke="#0e5a50" strokeWidth="1.6" />
        <circle cx="18" cy="21" r="2.4" fill="#fb923c" stroke="#0e5a50" strokeWidth="1.3" />
        <circle cx="28" cy="21" r="2.4" fill="#fb923c" stroke="#0e5a50" strokeWidth="1.3" />
        <circle cx="22" cy="27" r="2.4" fill="#2dd4bf" stroke="#0e5a50" strokeWidth="1.3" />
        <circle cx="30" cy="27" r="2.4" fill="#60a5fa" stroke="#0e5a50" strokeWidth="1.3" />
      </svg>
    );
  }

  if (subjectKey === 'business' || subjectKey === 'economics' || subjectKey === 'accounting') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#fefce8" stroke="#fde68a" strokeWidth="2" />
        <rect x="13" y="21" width="9" height="14" rx="1.5" fill="#e2f2ee" stroke="#0e5a50" strokeWidth="1.8" />
        <rect x="20" y="13" width="11" height="22" rx="1.5" fill="#ffffff" stroke="#0e5a50" strokeWidth="1.8" />
        <rect x="29" y="24" width="6" height="11" rx="1" fill="#99f6e4" stroke="#0e5a50" strokeWidth="1.8" />
        <line x1="23" y1="18" x2="28" y2="18" stroke="#0e5a50" strokeWidth="1.5" />
        <line x1="23" y1="22" x2="28" y2="22" stroke="#0e5a50" strokeWidth="1.5" />
        <line x1="23" y1="26" x2="28" y2="26" stroke="#0e5a50" strokeWidth="1.5" />
      </svg>
    );
  }

  if (subjectKey === 'cs' || subjectKey === 'ict') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />
        <rect x="13" y="15" width="22" height="14" rx="2" fill="#e6fffa" stroke="#0e5a50" strokeWidth="2" />
        <path d="M10 31h28l-2 4H12l-2-4z" fill="#cbd5e1" stroke="#0e5a50" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M20 20l-2.5 2 2.5 2M28 20l2.5 2-2.5 2" stroke="#0e5a50" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (subjectKey === 'geography' || subjectKey === 'global_perspectives') {
    return (
      <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#ecfeff" stroke="#a5f3fc" strokeWidth="2" />
        <circle cx="24" cy="24" r="11" fill="#99f6e4" stroke="#0e5a50" strokeWidth="2" />
        <path d="M18 17c3 2 2 5 0 7 2 3 5 3 4 7-5-2-8-6-8-10 0-2 2-3 4-4z" fill="#34d399" stroke="#0e5a50" strokeWidth="1.4" />
        <path d="M29 15c3 2 5 5 5 9-2 1-4 1-5 3-1-3-3-5-1-8 0-2 0-3 1-4z" fill="#34d399" stroke="#0e5a50" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" style={s} className="shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#f5f3ef" stroke="#dfd9cb" strokeWidth="2" />
      <rect x="13" y="14" width="22" height="7" rx="2" fill="#99f6e4" stroke="#0e5a50" strokeWidth="1.8" />
      <rect x="15" y="21" width="20" height="7" rx="2" fill="#bfdbfe" stroke="#0e5a50" strokeWidth="1.8" />
      <rect x="12" y="28" width="22" height="6" rx="2" fill="#fde68a" stroke="#0e5a50" strokeWidth="1.8" />
    </svg>
  );
}

/** Playful minimalist scholar emblem used on Profile / Greeting cards */
export function ScholarStickerAvatar({ size = 56 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" style={{ width: size, height: size }} className="shrink-0" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#e6f4f0" stroke="#0e5a50" strokeWidth="2.5" />
      <path d="M16 27l16-8 16 8-16 8-16-8z" fill="#0e5a50" stroke="#0b3d36" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 30v9c0 3 4.5 6 10 6s10-3 10-6v-9" fill="#5eead4" stroke="#0b3d36" strokeWidth="2" strokeLinejoin="round" />
      <line x1="46" y1="28" x2="46" y2="39" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="46" cy="40" r="2.2" fill="#f59e0b" />
    </svg>
  );
}
