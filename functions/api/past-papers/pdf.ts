import { jsonResponse, type PagesContext } from '../../_lib/env';
import {
  VALID_CAIE_CODES,
  buildCaiePdfUrl,
  isPdfMagicHeader,
} from '../../_lib/pastPapers';
import type { PaperLinkSource } from '../../../src/types/study';

const VALID_SOURCES: PaperLinkSource[] = [
  'PapaCambridge',
  'BestExamHelp',
  'PMT (Physics & Maths Tutor)',
  'Dynamic Papers',
];

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { searchParams } = new URL(context.request.url);
  const subjectCode = searchParams.get('subjectCode') || '';
  const rawYear = Number(searchParams.get('year'));
  const rawSeries = searchParams.get('series') || '';
  const rawType = searchParams.get('type') || '';
  const rawComponent = searchParams.get('component') || '';
  const rawSource = searchParams.get('source') || 'PapaCambridge';

  const validSubject = VALID_CAIE_CODES.includes(subjectCode);
  const validYear = Number.isInteger(rawYear) && rawYear >= 2015 && rawYear <= 2035;
  const series = ['m', 's', 'w'].includes(rawSeries) ? rawSeries : null;
  const docType = ['qp', 'ms', 'in'].includes(rawType) ? rawType : null;
  const validComponent = /^[1-6][123]$/.test(rawComponent);
  const source: PaperLinkSource = VALID_SOURCES.includes(rawSource as PaperLinkSource)
    ? (rawSource as PaperLinkSource)
    : 'PapaCambridge';

  if (!validSubject || !validYear || !series || !docType || !validComponent) {
    return jsonResponse({ error: 'Invalid past paper parameters.' }, 400);
  }

  const yy = String(rawYear).slice(-2);
  const fileName = `${subjectCode}_${series}${yy}_${docType}_${rawComponent}.pdf`;

  const candidateUrls = Array.from(
    new Set([
      buildCaiePdfUrl(source, subjectCode, rawYear, fileName),
      buildCaiePdfUrl('PapaCambridge', subjectCode, rawYear, fileName),
      buildCaiePdfUrl('BestExamHelp', subjectCode, rawYear, fileName),
    ])
  );

  for (const targetUrl of candidateUrls) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const upstream = await fetch(targetUrl, {
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; OpenRevisePdfViewer/1.0)' },
      });
      const contentType = upstream.headers.get('content-type') || '';
      const contentLength = Number(upstream.headers.get('content-length') || 0);

      if (
        upstream.ok &&
        (contentType.includes('pdf') || contentType.includes('octet-stream')) &&
        contentLength <= 25 * 1024 * 1024
      ) {
        const buffer = await upstream.arrayBuffer();
        if (buffer.byteLength <= 25 * 1024 * 1024 && isPdfMagicHeader(buffer)) {
          return new Response(buffer, {
            status: 200,
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `inline; filename="${fileName}"`,
              'X-Content-Type-Options': 'nosniff',
              'Cache-Control': 'public, max-age=86400',
            },
          });
        }
      }
    } catch {
      // try next source
    } finally {
      clearTimeout(timeout);
    }
  }

  return jsonResponse({ error: `Could not load ${fileName} inline.` }, 404);
}
