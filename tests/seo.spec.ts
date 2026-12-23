import { expect } from '@playwright/test';
import { test } from './page';

interface GraphNode {
  '@type': string;
  dateCreated?: string;
  dateModified?: string;
  alternateName?: string;
  description?: string;
  image?: string[];
}

test('describes the person and the page in structured data', async ({ page, request }) => {
  await page.goto('/');
  const source = await page.locator('script[type="application/ld+json"]').textContent();
  const { '@graph': graph } = JSON.parse(source ?? '') as { '@graph': GraphNode[] };
  const profilePage = graph.find((node) => node['@type'] === 'ProfilePage');
  const person = graph.find((node) => node['@type'] === 'Person');

  expect(Date.parse(profilePage?.dateCreated ?? '')).not.toBeNaN();
  expect(Date.parse(profilePage?.dateCreated ?? '')).toBeLessThanOrEqual(
    Date.parse(profilePage?.dateModified ?? ''),
  );
  expect(person?.alternateName).toMatch(/\S/);
  expect(person?.description).not.toBe(
    await page.locator('meta[name="description"]').getAttribute('content'),
  );
  expect(person?.image).toHaveLength(2);
  for (const image of person?.image ?? []) {
    const { pathname, search } = new URL(image);
    expect((await request.get(pathname + search)).status()).toBe(200);
  }

  await expect(page.locator('footer time')).toHaveAttribute(
    'datetime',
    profilePage?.dateModified ?? '',
  );
});

test('names a sitemap with a modification date in robots.txt', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  const sitemapUrl = /^Sitemap: (\S+)$/m.exec(robots)?.[1] ?? '';
  expect(robots).not.toContain('Disallow');

  const index = await (await request.get(new URL(sitemapUrl).pathname)).text();
  const pagesUrl = /<loc>([^<]+)<\/loc>/.exec(index)?.[1] ?? '';
  const pages = await (await request.get(new URL(pagesUrl).pathname)).text();
  expect(pages).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}T/);
  expect(await (await request.get('/sitemap.xml')).text()).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}T/);
});

test('serves a web app manifest', async ({ request }) => {
  const manifest = (await (await request.get('/site.webmanifest')).json()) as { icons: unknown[] };
  expect(manifest.icons).toHaveLength(3);
});
