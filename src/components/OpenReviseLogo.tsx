import { useId } from 'react';

interface OpenReviseLogoProps {
  size?: number;
  className?: string;
}

export function OpenReviseLogo({ size = 32, className = '' }: OpenReviseLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `or-bg-${uid}`;
  const rimId = `or-rim-${uid}`;
  const topId = `or-top-${uid}`;
  const crownId = `or-crown-${uid}`;
  const tasselId = `or-tassel-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 drop-shadow-[0_4px_10px_rgba(11,61,54,0.32)] ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#167A6C" />
          <stop offset="52%" stopColor="#0E5A50" />
          <stop offset="100%" stopColor="#083B34" />
        </linearGradient>
        <linearGradient id={rimId} x1="32" y1="2" x2="32" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8F5EC" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#99F6E4" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#052722" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={topId} x1="14" y1="18" x2="50" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor="#EFE9D8" />
        </linearGradient>
        <linearGradient id={crownId} x1="20" y1="30" x2="44" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF8F2" />
          <stop offset="100%" stopColor="#C9E8E0" />
        </linearGradient>
        <linearGradient id={tasselId} x1="47" y1="28" x2="50" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Deep Emerald Squircle Badge */}
      <rect x="3" y="3" width="58" height="58" rx="15" fill={`url(#${bgId})`} />
      <rect
        x="3.75"
        y="3.75"
        width="56.5"
        height="56.5"
        rx="14.25"
        stroke={`url(#${rimId})`}
        strokeWidth="1.5"
      />

      {/* Soft Upper Sheen */}
      <ellipse cx="26" cy="18" rx="20" ry="12" fill="#E6F4F0" fillOpacity="0.12" />

      {/* Warm Cream Dimensional Skullcap / Crown */}
      <path
        d="M20.5 31.5V40.8C20.5 42.3 21.3 43.7 22.6 44.5C25.3 46.1 28.6 47 32 47C35.4 47 38.7 46.1 41.4 44.5C42.7 43.7 43.5 42.3 43.5 40.8V31.5L32 37.2L20.5 31.5Z"
        fill={`url(#${crownId})`}
      />
      <path
        d="M20.5 34.2L32 39.8L43.5 34.2V31.5L32 37.2L20.5 31.5V34.2Z"
        fill="#0B3D36"
        fillOpacity="0.2"
      />

      {/* Warm Cream Faceted Mortarboard Top */}
      <path
        d="M32 16.5L11.5 26.8C10.8 27.15 10.8 28.15 11.5 28.5L32 38.8L52.5 28.5C53.2 28.15 53.2 27.15 52.5 26.8L32 16.5Z"
        fill={`url(#${topId})`}
      />
      <path
        d="M32 16.5V38.8L52.5 28.5C53.2 28.15 53.2 27.15 52.5 26.8L32 16.5Z"
        fill="#99D8C8"
        fillOpacity="0.22"
      />

      {/* Warm Gold Tassel Cord & Drop */}
      <path
        d="M32 27.4L47.5 31.8V41.5"
        stroke={`url(#${tasselId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="27.2" r="2.2" fill="#FCD34D" />
      <path
        d="M47.5 40.5C45.9 40.5 44.8 42.2 44.8 44.4C44.8 45.9 45.7 46.8 47.5 46.8C49.3 46.8 50.2 45.9 50.2 44.4C50.2 42.2 49.1 40.5 47.5 40.5Z"
        fill={`url(#${tasselId})`}
      />
    </svg>
  );
}
