import { jsonResponse, type PagesContext } from '../../_lib/env';
import { isPdfMagicHeader } from '../../_lib/pastPapers';

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { searchParams } = new URL(context.request.url);
  const rawRel = (searchParams.get('path') || '').trim();

  if (
    !rawRel ||
    rawRel.length > 300 ||
    rawRel.includes('..') ||
    rawRel.includes('://') ||
    rawRel.includes('@') ||
    rawRel.includes('\\') ||
    rawRel.startsWith('/') ||
    !rawRel.toLowerCase().endsWith('.pdf')
  ) {
    return jsonResponse({ error: 'Invalid PMT PDF path.' }, 400);
  }

  const encodedSegments = rawRel
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  const targetUrl = `https://pmt.physicsandmathstutor.com/download/${encodedSegments}`;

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
        const lastPart = rawRel.split('/').pop() || 'paper.pdf';
        const safeFile = lastPart.replace(/[^a-zA-Z0-9._-]/g, '_');
        return new Response(buffer, {
          status: 200,
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `inline; filename="${safeFile}"`,
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'public, max-age=86400',
          },
        });
      }
    }
    return jsonResponse({ error: 'PDF unavailable from upstream archive.' }, 404);
  } catch {
    return jsonResponse({ error: 'Failed to reach upstream archive.' }, 502);
  } finally {
    clearTimeout(timeout);
  }
}
