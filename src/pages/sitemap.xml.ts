import type { APIRoute } from 'astro';
import { contentModifiedDate } from '../lib/content-date';
import { siteUrl } from '../lib/site-url';

export const GET: APIRoute = ({ site }) => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl(site)}</loc>
    <lastmod>${contentModifiedDate()}</lastmod>
  </url>
</urlset>
`;
  return new Response(sitemap, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
