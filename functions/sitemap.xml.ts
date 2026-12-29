import { resolveBaseUrl, type PagesContext } from './_lib/env';
import { sitemapEntries } from './_lib/sitemapPaths';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const baseUrl = resolveBaseUrl(context.request, context.env);
  const today = new Date().toISOString().slice(0, 10);
  const urls = sitemapEntries()
    .map(
      (entry) =>
        `  <url>\n` +
        `    <loc>${escapeXml(baseUrl + entry.path)}</loc>\n` +
        `    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>\n`
    )
    .join('');
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls +
    `</urlset>\n`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
