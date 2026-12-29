export interface R2ObjectBodyLike {
  body: ReadableStream<Uint8Array>;
  size: number;
  httpMetadata?: {
    contentType?: string;
  };
}

export interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: {
      httpMetadata?: {
        contentType?: string;
      };
    }
  ): Promise<unknown>;
  get(key: string): Promise<R2ObjectBodyLike | null>;
}

export interface Env {
  GEMINI_API_KEY?: string;
  RESEND_API_KEY?: string;
  OWNER_EMAIL?: string;
  FEEDBACK_FROM_EMAIL?: string;
  APP_URL?: string;
  SITE_URL?: string;
  FIREBASE_PROJECT_ID?: string;
  COMMUNITY_FILES?: R2BucketLike;
}

export interface PagesContext<P extends Record<string, string> = Record<string, string>> {
  request: Request;
  env: Env;
  params: P;
}

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

// Canonical public origin for SEO (sitemap/robots). Deliberately NOT
// derived from APP_URL or the request host, so Google only ever indexes
// the clean ai.studio address. Override with SITE_URL if OpenRevise ever
// moves to its own domain. Keep in sync with server.ts and src/lib/seo.ts.
export function resolveBaseUrl(_request: Request, env: Env): string {
  const configured = (env.SITE_URL || '').trim().replace(/\/+$/, '');
  if (configured.startsWith('https://') || configured.startsWith('http://')) {
    return configured;
  }
  return 'https://openrevise.ai.studio';
}
