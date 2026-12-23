import type { APIRoute } from 'astro';
import { buildLlmsText } from '../lib/llms-text';
import { siteUrl } from '../lib/site-url';

export const GET: APIRoute = ({ site }) =>
  new Response(buildLlmsText(siteUrl(site)), {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
