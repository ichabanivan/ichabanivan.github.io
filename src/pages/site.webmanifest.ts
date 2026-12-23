import type { APIRoute } from 'astro';
import { profile } from '../data/cv';
import { BG } from '../styles/background';

const icon = (src: string, sizes: string, purpose: string) => ({
  src,
  sizes,
  type: 'image/png',
  purpose,
});

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: `${profile.name}, ${profile.title}`,
      short_name: profile.name,
      start_url: '.',
      scope: '.',
      display: 'standalone',
      theme_color: BG,
      background_color: BG,
      icons: [
        icon('icon-192.png', '192x192', 'any'),
        icon('icon-512.png', '512x512', 'any'),
        icon('icon-512-maskable.png', '512x512', 'maskable'),
      ],
    }),
    { headers: { 'content-type': 'application/manifest+json; charset=utf-8' } },
  );
