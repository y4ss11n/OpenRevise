import { jsonResponse, type PagesContext } from '../../../_lib/env';

const SAFE_SERVED_FILE_REGEX = /^[a-zA-Z0-9_-]+\.(pdf|png|jpg|jpeg|webp|txt|md)$/;

const ALLOWED_TYPES: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

export async function onRequestGet(
  context: PagesContext<{ fileName: string }>
): Promise<Response> {
  const safeName = String(context.params.fileName || '');
  if (!SAFE_SERVED_FILE_REGEX.test(safeName)) {
    return jsonResponse({ error: 'Invalid file reference.' }, 400);
  }

  const bucket = context.env.COMMUNITY_FILES;
  if (!bucket) {
    return jsonResponse(
      { error: 'File storage binding (COMMUNITY_FILES) is not configured.' },
      503
    );
  }

  const object = await bucket.get(safeName);
  if (!object) {
    return jsonResponse({ error: 'File not found.' }, 404);
  }

  const extIdx = safeName.lastIndexOf('.');
  const ext = extIdx >= 0 ? safeName.slice(extIdx).toLowerCase() : '';
  const contentType =
    object.httpMetadata?.contentType || ALLOWED_TYPES[ext] || 'application/octet-stream';
  const isInline =
    ext === '.pdf' ||
    ext === '.png' ||
    ext === '.jpg' ||
    ext === '.jpeg' ||
    ext === '.webp';

  return new Response(object.body, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=86400',
      'Content-Disposition': `${isInline ? 'inline' : 'attachment'}; filename="${safeName}"`,
    },
  });
}
