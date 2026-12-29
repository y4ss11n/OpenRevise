/**
 * Public, indexable URL paths for the sitemap.
 *
 * Keep the subject slugs in sync with SUBJECT_SLUGS in src/lib/routes.ts
 * (the client router) and with the copy in server.ts (AI Studio host).
 * Topic-level note URLs are intentionally not listed yet: subject pages
 * link through to them, and listing hundreds of near-duplicate topic URLs
 * before Search Console shows demand would dilute crawl budget.
 */

const SUBJECT_SLUGS = [
  'maths',
  'additional-maths',
  'english',
  'english-second-language',
  'literature',
  'biology',
  'chemistry',
  'physics',
  'combined-science',
  'computer-science',
  'ict',
  'business-studies',
  'economics',
  'accounting',
  'geography',
  'history',
  'global-perspectives',
  'environmental-management',
  'french',
  'spanish',
];

const BOARDS = ['edexcel', 'cambridge'];

// Subject-scoped tools, in the order students search for them.
const SUBJECT_TOOLS: Array<{ segment: string; priority: string }> = [
  { segment: 'notes', priority: '0.9' },
  { segment: 'past-papers', priority: '0.9' },
  { segment: 'flashcards', priority: '0.8' },
  { segment: 'quizzes', priority: '0.8' },
];

// Public pages that are not subject-scoped. Private/account screens
// (settings, admin, planner, mistakes, weaknesses) are deliberately absent.
const STATIC_PAGES: Array<{ path: string; priority: string }> = [
  { path: '/leaderboard', priority: '0.6' },
  { path: '/community', priority: '0.6' },
  { path: '/daily', priority: '0.6' },
  { path: '/feedback', priority: '0.4' },
  { path: '/about', priority: '0.5' },
  { path: '/privacy', priority: '0.3' },
  { path: '/terms', priority: '0.3' },
];

export interface SitemapEntry {
  path: string;
  priority: string;
  changefreq: string;
}

export function sitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
  ];
  for (const tool of SUBJECT_TOOLS) {
    for (const board of BOARDS) {
      for (const slug of SUBJECT_SLUGS) {
        entries.push({
          path: `/${tool.segment}/${board}-${slug}`,
          priority: tool.priority,
          changefreq: 'weekly',
        });
      }
    }
  }
  for (const page of STATIC_PAGES) {
    entries.push({ path: page.path, priority: page.priority, changefreq: 'monthly' });
  }
  return entries;
}
