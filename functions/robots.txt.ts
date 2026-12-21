import { resolveBaseUrl, type PagesContext } from './_lib/env';

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const baseUrl = resolveBaseUrl(context.request, context.env);
  const body = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /uploads/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
