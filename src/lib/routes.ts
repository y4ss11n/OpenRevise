import type { ExamBoard, SubjectKey, WorkspaceTab } from '../types/study';

/**
 * Clean, shareable URL paths for every workspace screen.
 *
 * Examples:
 *   /                                        overview
 *   /notes/edexcel-maths                     revision notes for a subject
 *   /notes/edexcel-maths/hcf-lcm--m1_3       a specific topic
 *   /past-papers/cambridge-biology           past papers for a subject
 *   /flashcards/edexcel-chemistry            flashcards
 *   /quizzes/cambridge-physics               quizzes
 *   /leaderboard, /community, /about ...     tool / legal pages
 *
 * Legacy links that used query parameters
 * (/?subject=maths&board=EDX&view=revision) are still parsed, and the app
 * rewrites them to the clean path on load.
 */

export const SUBJECT_SLUGS: Record<SubjectKey, string> = {
  maths: 'maths',
  add_maths: 'additional-maths',
  english: 'english',
  esl: 'english-second-language',
  literature: 'literature',
  biology: 'biology',
  chemistry: 'chemistry',
  physics: 'physics',
  combined_science: 'combined-science',
  cs: 'computer-science',
  ict: 'ict',
  business: 'business-studies',
  economics: 'economics',
  accounting: 'accounting',
  geography: 'geography',
  history: 'history',
  global_perspectives: 'global-perspectives',
  environmental_mgmt: 'environmental-management',
  french: 'french',
  spanish: 'spanish',
};

const SUBJECT_BY_SLUG: Record<string, SubjectKey> = Object.fromEntries(
  Object.entries(SUBJECT_SLUGS).map(([key, slug]) => [slug, key as SubjectKey])
) as Record<string, SubjectKey>;

/** Tabs that are scoped to a subject + exam board and get subject URLs. */
export const SUBJECT_TABS: WorkspaceTab[] = [
  'revision',
  'flashcards',
  'quizzes',
  'pastpapers',
];

const TAB_SEGMENTS: Partial<Record<WorkspaceTab, string>> = {
  revision: 'notes',
  flashcards: 'flashcards',
  quizzes: 'quizzes',
  pastpapers: 'past-papers',
  daily: 'daily',
  planner: 'planner',
  weaknesses: 'weaknesses',
  assistant: 'assistant',
  mistakes: 'mistakes',
  leaderboard: 'leaderboard',
  community: 'community',
  feedback: 'feedback',
  settings: 'settings',
  about: 'about',
  privacy: 'privacy',
  terms: 'terms',
  admin: 'admin',
};

const TAB_BY_SEGMENT: Record<string, WorkspaceTab> = {
  ...Object.fromEntries(
    Object.entries(TAB_SEGMENTS).map(([tab, segment]) => [segment, tab as WorkspaceTab])
  ),
  // Friendly aliases / old names.
  revision: 'revision',
  pastpapers: 'pastpapers',
  home: 'overview',
  overview: 'overview',
};

export function boardSlug(board: ExamBoard): string {
  return board === 'EDX' ? 'edexcel' : 'cambridge';
}

function parseBoardSlug(value: string | null | undefined): ExamBoard | undefined {
  if (!value) return undefined;
  const v = value.toLowerCase();
  if (v === 'edexcel' || v === 'edx' || v === 'pearson') return 'EDX';
  if (v === 'cambridge' || v === 'caie' || v === 'cie') return 'CAIE';
  return undefined;
}

export function slugifyTopicTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/g, '');
}

/** Topic URL segment: readable title slug + stable topic id, e.g. "hcf-lcm--m1_3". */
export function topicSegment(topic: { id: string; title: string }): string {
  const slug = slugifyTopicTitle(topic.title);
  return slug ? `${slug}--${topic.id}` : topic.id;
}

export function topicIdFromSegment(segment: string): string {
  const idx = segment.lastIndexOf('--');
  return idx >= 0 ? segment.slice(idx + 2) : segment;
}

export interface RouteState {
  tab: WorkspaceTab;
  subjectKey?: SubjectKey;
  board?: ExamBoard;
  topicId?: string;
  /** True when the URL used the legacy ?view=&subject=&board= format. */
  legacy: boolean;
}

export function buildPath(params: {
  tab: WorkspaceTab;
  subjectKey: SubjectKey;
  board: ExamBoard;
  topic?: { id: string; title: string } | null;
}): string {
  const { tab, subjectKey, board, topic } = params;
  if (tab === 'overview') return '/';
  const segment = TAB_SEGMENTS[tab];
  if (!segment) return '/';
  if (SUBJECT_TABS.includes(tab)) {
    const base = `/${segment}/${boardSlug(board)}-${SUBJECT_SLUGS[subjectKey]}`;
    // Topic-level deep links only make sense for the notes reader.
    if (tab === 'revision' && topic) return `${base}/${topicSegment(topic)}`;
    return base;
  }
  return `/${segment}`;
}

function parseSubjectSegment(
  segment: string
): { subjectKey: SubjectKey; board: ExamBoard } | null {
  const dash = segment.indexOf('-');
  if (dash <= 0) return null;
  const board = parseBoardSlug(segment.slice(0, dash));
  const subjectKey = SUBJECT_BY_SLUG[segment.slice(dash + 1)];
  if (!board || !subjectKey) return null;
  return { subjectKey, board };
}

const ALL_TABS: WorkspaceTab[] = [
  'overview',
  'revision',
  'flashcards',
  'quizzes',
  'daily',
  'pastpapers',
  'planner',
  'weaknesses',
  'assistant',
  'mistakes',
  'leaderboard',
  'community',
  'feedback',
  'admin',
  'settings',
  'about',
  'privacy',
  'terms',
];

function isSubjectKey(value: string | null): value is SubjectKey {
  return !!value && value in SUBJECT_SLUGS;
}

/**
 * Parse a pathname + query string into workspace state.
 * Returns null for paths that are not app routes (assets, /api, unknown),
 * so callers can leave the URL alone.
 */
export function parseRoute(pathname: string, search: string): RouteState | null {
  const params = new URLSearchParams(search);

  // Legacy query-param links: /?subject=maths&board=EDX&view=revision
  const legacyView = params.get('view');
  if (legacyView && (ALL_TABS as string[]).includes(legacyView)) {
    const subject = params.get('subject');
    return {
      tab: legacyView as WorkspaceTab,
      subjectKey: isSubjectKey(subject) ? subject : undefined,
      board: parseBoardSlug(params.get('board')),
      legacy: true,
    };
  }

  const segments = pathname.split('/').filter(Boolean).map(decodeURIComponent);
  if (segments.length === 0) return { tab: 'overview', legacy: false };

  const tab = TAB_BY_SEGMENT[segments[0].toLowerCase()];
  if (!tab) return null;
  if (tab === 'overview') return { tab, legacy: false };

  if (SUBJECT_TABS.includes(tab)) {
    if (segments.length === 1) return { tab, legacy: false };
    const parsed = parseSubjectSegment(segments[1].toLowerCase());
    if (!parsed) return { tab, legacy: false };
    return {
      tab,
      subjectKey: parsed.subjectKey,
      board: parsed.board,
      topicId: segments[2] ? topicIdFromSegment(segments[2]) : undefined,
      legacy: false,
    };
  }

  return { tab, legacy: false };
}
