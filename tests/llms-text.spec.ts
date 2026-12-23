import { expect } from '@playwright/test';
import { test } from './page';

test('serves llms.txt as Markdown that starts with a top-level heading', async ({ request }) => {
  const response = await request.get('/llms.txt');
  expect(response.status()).toBe(200);
  const text = await response.text();
  expect(text).toMatch(/^# \S/);
  expect(text).toContain('\n## Pages\n');
});

test('serves the whole CV as Markdown with the date it was last updated', async ({ request }) => {
  const response = await request.get('/llms-full.txt');
  expect(response.status()).toBe(200);
  const text = await response.text();
  expect(text).toMatch(/^# \S/);
  expect(text).toMatch(/\nLast updated: \d{4}-\d{2}-\d{2}\n/);
  expect(text).toContain('\n## Open source\n');
});
