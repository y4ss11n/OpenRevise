import { getSubjectCode, getSubjectMeta } from '../data/subjectsCatalog';
import type { ExamBoard, SubjectKey, WorkspaceTab } from '../types/study';
import { buildPath } from './routes';

// Canonical public origin for SEO. The app is also served from Cloud Run
// (run.app), Vercel previews and Cloudflare, but Google should only ever
// index/share the clean ai.studio address, so canonical/OG URLs always use
// this origin regardless of which host served the page. Override with
// VITE_SITE_URL if OpenRevise ever moves to its own domain.
export const SITE_ORIGIN = (
  import.meta.env.VITE_SITE_URL || 'https://openrevise.ai.studio'
).replace(/\/+$/, '');

interface SeoMeta {
  title: string;
  description: string;
}

const DEFAULT_META: SeoMeta = {
  title: 'OpenRevise – Free IGCSE & Edexcel Study Platform',
  description:
    'Free revision notes, flashcards, quizzes, inline past papers, and community study sheets for Cambridge IGCSE/O Level and Pearson Edexcel students.',
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function getSeoForState(
  tab: WorkspaceTab,
  subjectKey: SubjectKey,
  board: ExamBoard
): SeoMeta {
  const subject = getSubjectMeta(subjectKey);
  const code = getSubjectCode(subjectKey, board);
  const boardLabel = board === 'EDX' ? 'Edexcel' : 'Cambridge IGCSE';

  switch (tab) {
    case 'overview':
      return DEFAULT_META;
    case 'revision':
      return {
        title: `${subject.name} (${code}) Revision Notes – OpenRevise`,
        description: `Structured ${boardLabel} ${subject.name} (${code}) revision notes, definitions, formulas, and examiner tips on OpenRevise.`,
      };
    case 'flashcards':
      return {
        title: `${subject.name} (${code}) Flashcards – OpenRevise`,
        description: `Active recall and spaced-repetition flashcards for ${boardLabel} ${subject.name} (${code}). Free forever on OpenRevise.`,
      };
    case 'quizzes':
      return {
        title: `${subject.name} (${code}) Practice Quizzes – OpenRevise`,
        description: `Test yourself with exam-style ${boardLabel} ${subject.name} (${code}) quizzes, timed mocks, and instant mark-scheme explanations.`,
      };
    case 'pastpapers':
      return {
        title: `${subject.name} (${code}) Past Papers & Grade Boundaries – OpenRevise`,
        description: `Browse ${boardLabel} ${subject.name} (${code}) past papers, mark schemes, completion tracking, and customizable grade-boundary calculators.`,
      };
    case 'daily':
      return {
        title: 'Daily 5 Challenge – OpenRevise',
        description:
          'Build your daily revision streak with 5 quick exam-style questions across your IGCSE and Edexcel subjects.',
      };
    case 'planner':
      return {
        title: 'Study Planner & Exam Countdown – OpenRevise',
        description:
          'Plan daily revision tasks and track upcoming Cambridge IGCSE and Edexcel exam dates synced to your OpenRevise account.',
      };
    case 'weaknesses':
      return {
        title: 'Weakness Detector – OpenRevise',
        description:
          'Spot your lowest-scoring topics automatically and focus revision where it earns the most marks.',
      };
    case 'mistakes':
      return {
        title: `${subject.name} Mistake Notebook – OpenRevise`,
        description: `Review missed ${boardLabel} ${subject.name} quiz questions with clear mark-scheme explanations until mastered.`,
      };
    case 'assistant':
      return {
        title: `Study Assistant (${subject.name}) – OpenRevise`,
        description: `Ask quick syllabus questions and get step-by-step explanations for ${boardLabel} ${subject.name} (${code}).`,
      };
    case 'leaderboard':
      return {
        title: 'Student Leaderboard – OpenRevise',
        description: 'See top streaks, XP, and revised topics across the OpenRevise community.',
      };
    case 'community':
      return {
        title: 'Community Study Materials – OpenRevise',
        description:
          'Discover and share free student-made IGCSE and Edexcel revision sheets, PDFs, and study links.',
      };
    case 'feedback':
      return {
        title: 'Send Feedback – OpenRevise',
        description:
          'Report bugs, request subjects, or share ideas to help improve OpenRevise for everyone.',
      };
    case 'settings':
      return {
        title: 'Settings & Subjects – OpenRevise',
        description:
          'Manage enrolled subjects, exam boards, year level, data export, and account settings on OpenRevise.',
      };
    case 'about':
      return {
        title: 'About OpenRevise – Free IGCSE & Edexcel Revision',
        description:
          'Learn how OpenRevise helps Cambridge CAIE and Pearson Edexcel students revise smarter for free.',
      };
    case 'privacy':
      return {
        title: 'Privacy Policy – OpenRevise',
        description:
          'Read how OpenRevise collects, protects, exports, and deletes your account and study data.',
      };
    case 'terms':
      return {
        title: 'Terms of Use – OpenRevise',
        description:
          'Terms and guidelines for using OpenRevise study tools, past paper links, and community uploads.',
      };
    case 'admin':
      return {
        title: 'Admin Panel – OpenRevise',
        description: 'Owner controls and moderation workspace.',
      };
    default:
      return DEFAULT_META;
  }
}

export function updateDocumentSeo(params: {
  tab: WorkspaceTab;
  subjectKey: SubjectKey;
  board: ExamBoard;
  topic?: { id: string; title: string; subtitle?: string } | null;
}) {
  if (typeof document === 'undefined') return;
  let meta = getSeoForState(params.tab, params.subjectKey, params.board);
  // Topic-level notes pages get topic-specific titles/descriptions, which is
  // what students actually search for (e.g. "HCF LCM notes Edexcel").
  if (params.tab === 'revision' && params.topic) {
    const subject = getSubjectMeta(params.subjectKey);
    const code = getSubjectCode(params.subjectKey, params.board);
    const boardLabel = params.board === 'EDX' ? 'Edexcel' : 'Cambridge IGCSE';
    meta = {
      title: `${params.topic.title} Notes – ${boardLabel} ${subject.name} (${code}) | OpenRevise`,
      description:
        params.topic.subtitle ||
        `Free ${boardLabel} ${subject.name} (${code}) revision notes on ${params.topic.title}, with flashcards, quizzes and past papers on OpenRevise.`,
    };
  }
  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);

  const canonicalUrl = `${SITE_ORIGIN}${buildPath(params)}`;
  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', `${SITE_ORIGIN}/og-image.jpg`);
  upsertMeta('name', 'twitter:image', `${SITE_ORIGIN}/og-image.jpg`);
}
