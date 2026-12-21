import { jsonResponse, type PagesContext } from '../../_lib/env';

const MAX_COMMUNITY_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_BASE64_CHARS = Math.ceil((MAX_COMMUNITY_FILE_BYTES * 4) / 3) + 1024;

const ALLOWED_UPLOAD_EXTS: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

const uploadRateMap = new Map<string, number[]>();

function asciiSlice(bytes: Uint8Array, start: number, end: number): string {
  let out = '';
  for (let i = start; i < end && i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i]);
  }
  return out;
}

function hasValidMagicBytes(ext: string, bytes: Uint8Array): boolean {
  if (ext === '.pdf') {
    return bytes.length >= 5 && asciiSlice(bytes, 0, 5) === '%PDF-';
  }
  if (ext === '.png') {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47
    );
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return (
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff
    );
  }
  if (ext === '.webp') {
    return (
      bytes.length >= 12 &&
      asciiSlice(bytes, 0, 4) === 'RIFF' &&
      asciiSlice(bytes, 8, 12) === 'WEBP'
    );
  }
  if (ext === '.txt' || ext === '.md') {
    const limit = Math.min(bytes.length, 4096);
    for (let i = 0; i < limit; i++) {
      if (bytes[i] === 0) return false;
    }
    return true;
  }
  return false;
}

function getBaseName(fileName: string): string {
  const parts = fileName.split(/[\\/]/);
  return parts[parts.length - 1] || '';
}

function getExtension(fileName: string): string {
  const idx = fileName.lastIndexOf('.');
  return idx >= 0 ? fileName.slice(idx).toLowerCase() : '';
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const bucket = context.env.COMMUNITY_FILES;
  if (!bucket) {
    return jsonResponse(
      {
        error:
          'File uploads are not connected to storage yet. Add an R2 bucket binding named COMMUNITY_FILES in Cloudflare Pages > Settings > Bindings, or share a Google Drive link instead.',
      },
      503
    );
  }

  const clientIp =
    (context.request.headers.get('cf-connecting-ip') ||
      context.request.headers.get('x-forwarded-for') ||
      'unknown')
      .split(',')[0]
      .trim();
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const recent = (uploadRateMap.get(clientIp) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= 15) {
    return jsonResponse(
      {
        error:
          'Upload limit reached (15 files per hour). Try again later or share a Google Drive link.',
      },
      429
    );
  }

  let body: { fileName?: unknown; contentBase64?: unknown };
  try {
    body = (await context.request.json()) as typeof body;
  } catch {
    return jsonResponse({ error: 'Invalid upload request.' }, 400);
  }

  const rawName = typeof body?.fileName === 'string' ? body.fileName.trim() : '';
  const rawBase64 =
    typeof body?.contentBase64 === 'string' ? body.contentBase64.trim() : '';

  if (!rawName || !rawBase64) {
    return jsonResponse({ error: 'Missing file name or file data.' }, 400);
  }

  const cleanOriginalName = getBaseName(rawName)
    .replace(/[^a-zA-Z0-9._ -]/g, '_')
    .slice(0, 140);
  const ext = getExtension(cleanOriginalName);
  const contentType = ALLOWED_UPLOAD_EXTS[ext];
  if (!contentType) {
    return jsonResponse(
      {
        error: 'Unsupported file type. Allowed formats: PDF, PNG, JPG, WEBP, TXT, MD.',
      },
      400
    );
  }

  const stripped = rawBase64.includes(',')
    ? rawBase64.slice(rawBase64.indexOf(',') + 1)
    : rawBase64;
  if (stripped.length > MAX_BASE64_CHARS) {
    return jsonResponse({ error: 'File must be between 1 byte and 5 MB.' }, 400);
  }

  let bytes: Uint8Array;
  try {
    const binary = atob(stripped);
    bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
  } catch {
    return jsonResponse({ error: 'Invalid file encoding.' }, 400);
  }

  if (bytes.length === 0 || bytes.length > MAX_COMMUNITY_FILE_BYTES) {
    return jsonResponse({ error: 'File must be between 1 byte and 5 MB.' }, 400);
  }

  if (!hasValidMagicBytes(ext, bytes)) {
    return jsonResponse(
      { error: 'File content does not match the declared file type.' },
      400
    );
  }

  const storedName = `${crypto.randomUUID()}${ext}`;

  try {
    await bucket.put(storedName, bytes, {
      httpMetadata: { contentType },
    });
    recent.push(now);
    uploadRateMap.set(clientIp, recent);
    return jsonResponse({
      fileUrl: `/api/community/files/${storedName}`,
      fileName: cleanOriginalName,
      fileSizeBytes: bytes.length,
    });
  } catch {
    return jsonResponse({ error: 'Could not save uploaded file right now.' }, 500);
  }
}
