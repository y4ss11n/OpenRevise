import type {
  ExamSeriesRow,
  PaperLinkSource,
  PaperVariantLinks,
  PastPaperResponse,
  PastPaperYearGroup,
  SubjectKey,
} from '../../src/types/study';

export const SYNC_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

export const ATTRIBUTION_NOTICE =
  'All past paper PDFs, mark schemes, and inserts are provided and hosted by external third-party educational archives (PapaCambridge, Physics & Maths Tutor, BestExamHelp, Dynamic Papers, Cambridge International, and Pearson Edexcel). This workspace streams verified public PDFs inline for free student revision and does not claim ownership over copyrighted exam papers.';

export const CAIE_SUBJECT_FOLDERS: Record<string, string> = {
  '0450': 'cambridge-igcse/business-studies-0450',
  '7115': 'cambridge-o-level/business-studies-7115',
  '0580': 'cambridge-igcse/mathematics-0580',
  '4024': 'cambridge-o-level/mathematics-d-4024',
  '0606': 'cambridge-igcse/mathematics-additional-0606',
  '4037': 'cambridge-o-level/mathematics-additional-4037',
  '0500': 'cambridge-igcse/english-first-language-0500',
  '0510': 'cambridge-igcse/english-as-a-second-language-0510',
  '0511': 'cambridge-igcse/english-as-a-second-language-count-in-oral-0511',
  '0475': 'cambridge-igcse/literature-in-english-0475',
  '2010': 'cambridge-o-level/literature-in-english-2010',
  '0625': 'cambridge-igcse/physics-0625',
  '5054': 'cambridge-o-level/physics-5054',
  '0620': 'cambridge-igcse/chemistry-0620',
  '5070': 'cambridge-o-level/chemistry-5070',
  '0610': 'cambridge-igcse/biology-0610',
  '5090': 'cambridge-o-level/biology-5090',
  '0653': 'cambridge-igcse/science-combined-0653',
  '5129': 'cambridge-o-level/science-combined-5129',
  '0417': 'cambridge-igcse/information-and-communication-technology-0417',
  '0478': 'cambridge-igcse/computer-science-0478',
  '2210': 'cambridge-o-level/computer-science-2210',
  '0455': 'cambridge-igcse/economics-0455',
  '2281': 'cambridge-o-level/economics-2281',
  '0452': 'cambridge-igcse/accounting-0452',
  '7707': 'cambridge-o-level/accounting-7707',
  '0460': 'cambridge-igcse/geography-0460',
  '2217': 'cambridge-o-level/geography-2217',
  '0470': 'cambridge-igcse/history-0470',
  '2147': 'cambridge-o-level/history-2147',
  '0457': 'cambridge-igcse/global-perspectives-0457',
  '2069': 'cambridge-o-level/global-perspectives-2069',
  '0680': 'cambridge-igcse/environmental-management-0680',
  '5014': 'cambridge-o-level/environmental-management-5014',
  '0520': 'cambridge-igcse/french-foreign-language-0520',
  '7156': 'cambridge-o-level/french-7156',
  '0530': 'cambridge-igcse/spanish-foreign-language-0530',
  '7160': 'cambridge-o-level/spanish-7160',
};

export const VALID_CAIE_CODES = Object.keys(CAIE_SUBJECT_FOLDERS);

const PMT_EDEXCEL_PAGES: Partial<
  Record<SubjectKey, Record<string, Array<{ tierLabel?: string; url: string }>>>
> = {
  maths: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-igcse-a-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-igcse-a-paper-2/' }],
  },
  add_maths: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-igcse-further-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-maths/edexcel-igcse-further-paper-2/' }],
  },
  english: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-language/edexcel-igcse-a-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-language/edexcel-igcse-a-paper-2/' }],
  },
  literature: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-literature/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-english-literature/edexcel-igcse-paper-2/' }],
  },
  physics: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-physics/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-physics/edexcel-igcse-paper-2/' }],
  },
  chemistry: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-chemistry/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-chemistry/edexcel-igcse-paper-2/' }],
  },
  biology: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-biology/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-biology/edexcel-igcse-paper-2/' }],
  },
  combined_science: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-biology/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-chemistry/edexcel-igcse-paper-1/' }],
    '3': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-physics/edexcel-igcse-paper-1/' }],
  },
  cs: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-computer-science/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-computer-science/edexcel-igcse-paper-2/' }],
  },
  economics: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-economics/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-economics/edexcel-igcse-paper-2/' }],
  },
  geography: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-geography/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-geography/edexcel-igcse-paper-2/' }],
  },
  history: {
    '1': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-history/edexcel-igcse-paper-1/' }],
    '2': [{ url: 'https://www.physicsandmathstutor.com/past-papers/gcse-history/edexcel-igcse-paper-2/' }],
  },
};

interface CachedCaieSync {
  verifiedMap: Record<string, boolean>;
  lastSyncedAt: string;
  newlyDiscoveredCount: number;
}

interface CachedEdxCatalog {
  years: PastPaperYearGroup[];
  lastSyncedAt: string;
  newlyDiscoveredCount: number;
  archiveNote?: string;
}

const caieCache = new Map<string, CachedCaieSync>();
const edxCache = new Map<string, CachedEdxCatalog>();

export function buildCaiePdfUrl(
  source: PaperLinkSource,
  subjectCode: string,
  year: number,
  fileName: string
): string {
  const folder = CAIE_SUBJECT_FOLDERS[subjectCode] || 'cambridge-igcse/business-studies-0450';
  switch (source) {
    case 'BestExamHelp':
      return `https://bestexamhelp.com/exam/${folder}/${year}/${fileName}`;
    case 'Dynamic Papers':
      return `https://dynamicpapers.com/wp-content/uploads/2015/09/${fileName.replace('.pdf', '')}.pdf`;
    case 'PapaCambridge':
    case 'PMT (Physics & Maths Tutor)':
    default:
      return `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/${fileName}`;
  }
}

export function isPdfMagicHeader(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 5) return false;
  const head = new Uint8Array(buffer, 0, 5);
  return (
    head[0] === 0x25 && // %
    head[1] === 0x50 && // P
    head[2] === 0x44 && // D
    head[3] === 0x46 && // F
    head[4] === 0x2d    // -
  );
}

async function probePdfExists(url: string): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2800);
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; OpenReviseSync/1.0)',
      },
    });
    const contentType = res.headers.get('content-type') || '';
    return res.ok && (contentType.includes('pdf') || contentType.includes('octet-stream'));
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function getCaieSeriesDefs(subjectCode: string): Array<{
  series: 'Oct/Nov' | 'May/June' | 'Feb/March';
  codePrefix: 'w' | 's' | 'm';
  variantSuffixes: string[];
}> {
  const oLevelCodes = [
    '7115', '4024', '4037', '2010', '5054', '5070', '5090', '5129',
    '2210', '2281', '7707', '2217', '2147', '2069', '5014', '7156', '7160',
  ];
  if (oLevelCodes.includes(subjectCode)) {
    return [
      { series: 'Oct/Nov', codePrefix: 'w', variantSuffixes: ['1', '2'] },
      { series: 'May/June', codePrefix: 's', variantSuffixes: ['1', '2'] },
    ];
  }
  return [
    { series: 'Oct/Nov', codePrefix: 'w', variantSuffixes: ['1', '2', '3'] },
    { series: 'May/June', codePrefix: 's', variantSuffixes: ['1', '2', '3'] },
    { series: 'Feb/March', codePrefix: 'm', variantSuffixes: ['2'] },
  ];
}

function getProbePaperNumber(subjectCode: string, requestedPaper: string): string {
  if (
    ['0625', '0620', '0610', '0653'].includes(subjectCode) &&
    ['1', '2', '3', '4', '5', '6'].includes(requestedPaper)
  ) {
    return requestedPaper;
  }
  if (
    [
      '0580', '4024', '0475', '2010', '0460', '2217',
      '0470', '2147', '0520', '7156', '0530', '7160',
    ].includes(subjectCode) &&
    ['1', '2', '3', '4'].includes(requestedPaper)
  ) {
    return requestedPaper;
  }
  return requestedPaper === '2' || requestedPaper === '3' || requestedPaper === '4'
    ? requestedPaper
    : '1';
}

function subjectHasInsert(subjectCode: string, paper: string): boolean {
  if (subjectCode === '0450' || subjectCode === '7115') return paper === '2';
  if (subjectCode === '0460' || subjectCode === '2217') return paper === '2';
  if (subjectCode === '0457' || subjectCode === '2069') return paper === '1';
  if (subjectCode === '0500' || subjectCode === '0510' || subjectCode === '0511') return true;
  return false;
}

async function syncCaieRecentYears(
  subjectCode: string,
  paper: string,
  force = false
): Promise<CachedCaieSync> {
  const cacheKey = `${subjectCode}_${paper}`;
  const existing = caieCache.get(cacheKey);
  if (
    !force &&
    existing &&
    Date.now() - new Date(existing.lastSyncedAt).getTime() < SYNC_TTL_MS
  ) {
    return existing;
  }

  const currentYear = new Date().getFullYear();
  const probeYears = [currentYear, currentYear - 1];
  const seriesDefs = getCaieSeriesDefs(subjectCode);
  const probePaper = getProbePaperNumber(subjectCode, paper);
  const probes: Array<{ key: string; url: string }> = [];

  for (const year of probeYears) {
    const yy = String(year).slice(-2);
    for (const def of seriesDefs) {
      const repSuffix = def.variantSuffixes.includes('2') ? '2' : def.variantSuffixes[0];
      const fileName = `${subjectCode}_${def.codePrefix}${yy}_qp_${probePaper}${repSuffix}.pdf`;
      const url = buildCaiePdfUrl('PapaCambridge', subjectCode, year, fileName);
      probes.push({ key: `${year}_${def.codePrefix}`, url });
    }
  }

  const results = await Promise.all(
    probes.map(async (p) => ({
      key: p.key,
      exists: await probePdfExists(p.url),
    }))
  );

  const verifiedMap: Record<string, boolean> = {};
  let newlyDiscoveredCount = 0;

  for (const r of results) {
    verifiedMap[r.key] = r.exists;
    if (r.exists && existing && !existing.verifiedMap[r.key]) {
      newlyDiscoveredCount++;
    }
  }

  if (!existing) {
    newlyDiscoveredCount = results.filter((r) => r.exists).length;
  }

  const entry: CachedCaieSync = {
    verifiedMap,
    lastSyncedAt: new Date().toISOString(),
    newlyDiscoveredCount,
  };
  caieCache.set(cacheKey, entry);
  return entry;
}

export async function buildCaieCatalog(
  subjectKey: SubjectKey,
  subjectCode: string,
  paper: string,
  source: PaperLinkSource,
  forceSync: boolean
): Promise<PastPaperResponse> {
  const syncData = await syncCaieRecentYears(subjectCode, paper, forceSync);
  const currentYear = new Date().getFullYear();
  const minYear = 2018;
  const seriesDefs = getCaieSeriesDefs(subjectCode);
  const years: PastPaperYearGroup[] = [];
  const hasInsert = subjectHasInsert(subjectCode, paper);

  for (let year = currentYear; year >= minYear; year--) {
    const yy = String(year).slice(-2);
    const seriesRows: ExamSeriesRow[] = [];

    for (const def of seriesDefs) {
      const probeKey = `${year}_${def.codePrefix}`;
      const isRecentYear = year >= currentYear - 1;
      const isPublished = isRecentYear ? Boolean(syncData.verifiedMap[probeKey]) : true;
      if (!isPublished) continue;

      const variants: PaperVariantLinks[] = def.variantSuffixes.map((vSuffix) => {
        const component = `${paper}${vSuffix}`;
        const qpFile = `${subjectCode}_${def.codePrefix}${yy}_qp_${component}.pdf`;
        const msFile = `${subjectCode}_${def.codePrefix}${yy}_ms_${component}.pdf`;
        const inFile = `${subjectCode}_${def.codePrefix}${yy}_in_${component}.pdf`;

        const makeInline = (type: 'qp' | 'ms' | 'in') =>
          `/api/past-papers/pdf?board=CAIE&subjectCode=${encodeURIComponent(
            subjectCode
          )}&year=${year}&series=${def.codePrefix}&type=${type}&component=${component}&source=${encodeURIComponent(
            source
          )}`;

        return {
          variant: component,
          qpUrl: buildCaiePdfUrl(source, subjectCode, year, qpFile),
          msUrl: buildCaiePdfUrl(source, subjectCode, year, msFile),
          inUrl: hasInsert ? buildCaiePdfUrl(source, subjectCode, year, inFile) : undefined,
          qpInlineUrl: makeInline('qp'),
          msInlineUrl: makeInline('ms'),
          inInlineUrl: hasInsert ? makeInline('in') : undefined,
          verified: isRecentYear ? Boolean(syncData.verifiedMap[probeKey]) : true,
        };
      });

      seriesRows.push({
        series: def.series,
        codePrefix: def.codePrefix,
        variants,
      });
    }

    if (seriesRows.length > 0) {
      years.push({ year, series: seriesRows });
    }
  }

  return {
    board: 'CAIE',
    subjectKey,
    subjectCode,
    paper,
    source,
    lastSyncedAt: syncData.lastSyncedAt,
    newlyDiscoveredCount: syncData.newlyDiscoveredCount,
    years,
    attribution: ATTRIBUTION_NOTICE,
  };
}

function makePmtInlineUrl(fullUrl: string): string {
  const prefix = 'https://pmt.physicsandmathstutor.com/download/';
  const rawRel = fullUrl.startsWith(prefix) ? fullUrl.slice(prefix.length) : '';
  let decodedRel = rawRel;
  try {
    decodedRel = decodeURIComponent(rawRel);
  } catch {
    decodedRel = rawRel;
  }
  return `/api/past-papers/pmt-pdf?path=${encodeURIComponent(decodedRel)}`;
}

export async function fetchPmtEdexcelCatalog(
  subjectKey: SubjectKey,
  subjectCode: string,
  paper: string,
  forceSync: boolean
): Promise<CachedEdxCatalog> {
  const cacheKey = `${subjectKey}_${paper}`;
  const existing = edxCache.get(cacheKey);
  if (
    !forceSync &&
    existing &&
    Date.now() - new Date(existing.lastSyncedAt).getTime() < SYNC_TTL_MS
  ) {
    return existing;
  }

  const pageConfigs = PMT_EDEXCEL_PAGES[subjectKey]?.[paper];
  if (!pageConfigs || pageConfigs.length === 0) {
    const emptyEntry: CachedEdxCatalog = {
      years: [],
      lastSyncedAt: new Date().toISOString(),
      newlyDiscoveredCount: 0,
      archiveNote: `Direct automated PDF indexing on Physics & Maths Tutor is not available for Pearson Edexcel ${subjectCode}. Use the Dynamic Papers or Pearson Edexcel official archive links in the Sites card on the left, or switch to Cambridge CAIE for instant in-site PDFs.`,
    };
    edxCache.set(cacheKey, emptyEntry);
    return emptyEntry;
  }

  const pdfLinks: string[] = [];
  for (const cfg of pageConfigs) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    try {
      const res = await fetch(cfg.url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; OpenReviseSync/1.0)' },
      });
      if (res.ok) {
        const html = await res.text();
        const matches =
          html.match(/https:\/\/pmt\.physicsandmathstutor\.com\/download\/[^"']+\.pdf/gi) || [];
        pdfLinks.push(...matches);
      }
    } catch {
      // ignore timeout and continue
    } finally {
      clearTimeout(timeout);
    }
  }

  interface Bucket {
    qpUrl?: string;
    msUrl?: string;
  }
  const tree = new Map<number, Map<string, Map<string, Bucket>>>();

  for (const rawUrl of Array.from(new Set(pdfLinks))) {
    const decoded = decodeURIComponent(rawUrl);
    const fileName = decoded.split('/').pop() || '';
    const yearMatch = fileName.match(/\b(201[6-9]|202[0-9])\b/);
    if (!yearMatch) continue;
    const year = Number(yearMatch[1]);
    if (year < 2018) continue;

    const seriesMatch = fileName.match(/\b(January|June|November|May)\b/i);
    const series = seriesMatch
      ? seriesMatch[1].toLowerCase() === 'january'
        ? 'Jan'
        : seriesMatch[1].toLowerCase() === 'november'
        ? 'Oct/Nov'
        : 'May/June'
      : 'May/June';

    const isMs = /\bMS\b/i.test(fileName);
    const isQp = /\bQP\b/i.test(fileName);
    if (!isMs && !isQp) continue;

    const isRegional = /\(R\)/i.test(fileName);
    let tierTag = '';
    if (decoded.includes('/Paper-1H/') || decoded.includes('/Paper-2H/')) tierTag = 'H';
    else if (decoded.includes('/Paper-1F/') || decoded.includes('/Paper-2F/')) tierTag = 'F';

    const variantLabel = `${paper}${tierTag}${isRegional ? 'R' : ''}`;

    if (!tree.has(year)) tree.set(year, new Map());
    const seriesMap = tree.get(year)!;
    if (!seriesMap.has(series)) seriesMap.set(series, new Map());
    const varMap = seriesMap.get(series)!;
    if (!varMap.has(variantLabel)) varMap.set(variantLabel, {});
    const bucket = varMap.get(variantLabel)!;

    if (isQp && !bucket.qpUrl) bucket.qpUrl = rawUrl;
    if (isMs && !bucket.msUrl) bucket.msUrl = rawUrl;
  }

  const years: PastPaperYearGroup[] = Array.from(tree.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, seriesMap]) => {
      const seriesOrder = ['Oct/Nov', 'May/June', 'Jan'];
      const seriesRows: ExamSeriesRow[] = Array.from(seriesMap.entries())
        .sort((a, b) => seriesOrder.indexOf(a[0]) - seriesOrder.indexOf(b[0]))
        .map(([series, varMap]) => {
          const variants: PaperVariantLinks[] = Array.from(varMap.entries())
            .sort((a, b) => a[0].localeCompare(b[0]))
            .filter(([, b]) => Boolean(b.qpUrl || b.msUrl))
            .map(([variant, b]) => ({
              variant,
              qpUrl: b.qpUrl || b.msUrl || '',
              msUrl: b.msUrl || b.qpUrl || '',
              qpInlineUrl: b.qpUrl ? makePmtInlineUrl(b.qpUrl) : undefined,
              msInlineUrl: b.msUrl ? makePmtInlineUrl(b.msUrl) : undefined,
              verified: true,
            }));

          return {
            series,
            codePrefix: series === 'Jan' ? 'j' : series === 'Oct/Nov' ? 'n' : 's',
            variants,
          };
        })
        .filter((s) => s.variants.length > 0);

      return { year, series: seriesRows };
    })
    .filter((y) => y.series.length > 0);

  const entry: CachedEdxCatalog = {
    years,
    lastSyncedAt: new Date().toISOString(),
    newlyDiscoveredCount: years.length,
  };
  edxCache.set(cacheKey, entry);
  return entry;
}
