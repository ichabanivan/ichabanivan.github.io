import type { APIRoute } from 'astro';
import { profile } from '../../data/cv';
import { FULL_CV_MARKDOWN_PATH } from '../../lib/full-cv';
import { siteUrl } from '../../lib/site-url';

export const GET: APIRoute = ({ site }) => {
  const home = siteUrl(site);
  const catalog = {
    specVersion: '0.9',
    host: { displayName: profile.name, identifier: home },
    entries: [
      {
        identifier: `urn:air:${new URL(home).hostname}:cv`,
        displayName: `${profile.name}: CV`,
        description:
          'The full CV as Markdown: experience, skills, education, certificates and contact links.',
        type: 'text/markdown',
        url: new URL(FULL_CV_MARKDOWN_PATH, home).href,
        representativeQueries: [
          `what is ${profile.name}'s work experience`,
          `which technologies does ${profile.name} work with`,
          `how to contact ${profile.name}`,
        ],
      },
    ],
  };
  return new Response(JSON.stringify(catalog, null, 2), {
    headers: { 'content-type': 'application/ai-catalog+json; charset=utf-8' },
  });
};
