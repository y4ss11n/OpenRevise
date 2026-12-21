import { jsonResponse, type PagesContext } from '../_lib/env';
import {
  ATTRIBUTION_NOTICE,
  VALID_CAIE_CODES,
  buildCaieCatalog,
  fetchPmtEdexcelCatalog,
} from '../_lib/pastPapers';
import type {
  ExamBoard,
  PaperLinkSource,
  PastPaperResponse,
  SubjectKey,
} from '../../src/types/study';

const VALID_KEYS: SubjectKey[] = [
  'maths', 'add_maths', 'english', 'esl', 'literature',
  'biology', 'chemistry', 'physics', 'combined_science',
  'cs', 'ict', 'business', 'economics', 'accounting',
  'geography', 'history', 'global_perspectives',
  'environmental_mgmt', 'french', 'spanish',
];

const VALID_SOURCES: PaperLinkSource[] = [
  'PapaCambridge',
  'BestExamHelp',
  'PMT (Physics & Maths Tutor)',
  'Dynamic Papers',
];

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { searchParams } = new URL(context.request.url);
  const rawBoard = searchParams.get('board') || 'CAIE';
  const rawSubjectKey = (searchParams.get('subjectKey') || 'business') as SubjectKey;
  const rawSubjectCode = searchParams.get('subjectCode') || '0450';
  const rawPaper = searchParams.get('paper') || '1';
  const rawSource = searchParams.get('source') || 'PapaCambridge';
  const forceSync = searchParams.get('sync') === 'true';

  const board: ExamBoard = rawBoard === 'EDX' ? 'EDX' : 'CAIE';
  const subjectKey: SubjectKey = VALID_KEYS.includes(rawSubjectKey)
    ? rawSubjectKey
    : 'business';
  const paper = /^[1-6]$/.test(rawPaper) ? rawPaper : '1';
  const source: PaperLinkSource = VALID_SOURCES.includes(rawSource as PaperLinkSource)
    ? (rawSource as PaperLinkSource)
    : board === 'EDX'
    ? 'PMT (Physics & Maths Tutor)'
    : 'PapaCambridge';

  try {
    if (board === 'EDX') {
      const edxData = await fetchPmtEdexcelCatalog(
        subjectKey,
        rawSubjectCode,
        paper,
        forceSync
      );
      const payload: PastPaperResponse = {
        board: 'EDX',
        subjectKey,
        subjectCode: rawSubjectCode,
        paper,
        source: 'PMT (Physics & Maths Tutor)',
        lastSyncedAt: edxData.lastSyncedAt,
        newlyDiscoveredCount: edxData.newlyDiscoveredCount,
        years: edxData.years,
        attribution: ATTRIBUTION_NOTICE,
        archiveNote: edxData.archiveNote,
      };
      return jsonResponse(payload);
    }

    const subjectCode = VALID_CAIE_CODES.includes(rawSubjectCode)
      ? rawSubjectCode
      : '0450';
    const catalog = await buildCaieCatalog(
      subjectKey,
      subjectCode,
      paper,
      source,
      forceSync
    );
    return jsonResponse(catalog);
  } catch {
    return jsonResponse({ error: 'Unable to sync past paper directory right now.' }, 500);
  }
}
