import type { APIRoute } from 'astro';
import { contentModifiedDate } from '../lib/content-date';
import { buildFullCvText } from '../lib/llms-text';
import { siteUrl } from '../lib/site-url';

export const GET: APIRoute = ({ site }) =>
  new Response(buildFullCvText(siteUrl(site), contentModifiedDate()), {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
