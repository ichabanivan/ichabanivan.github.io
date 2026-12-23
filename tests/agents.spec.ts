import { expect, type Page } from '@playwright/test';
import { collectProblems, test } from './page';

interface ToolResult {
  markdown: string;
  url: string;
  error?: string;
}

interface RegisteredTool {
  name: string;
  description: string;
  naturalLanguageProperties: { description: string };
  inputSchema: { properties: { section: { enum: string[] } } };
  execute: (
    input: { section?: string | null; version?: string | null },
    options: { signal: AbortSignal },
  ) => Promise<ToolResult>;
}

interface AgentWindow {
  toolManager: {
    registerTool: (tool: RegisteredTool) => Promise<void>;
    waitForToolsUntil?: (settled: Promise<unknown>) => void;
  };
  registeredTools: RegisteredTool[];
  toolsSettled?: boolean;
}

interface CatalogEntry {
  identifier: string;
  type: string;
  url: string;
}

const TOOL_NAMES = ['get-cv', 'download-cv'];

async function openWithToolRegistry(page: Page) {
  await page.addInitScript(() => {
    const agent = window as unknown as AgentWindow;
    agent.registeredTools = [];
    agent.toolManager = {
      registerTool: (tool) => {
        agent.registeredTools.push(tool);
        return Promise.resolve();
      },
      waitForToolsUntil: (settled) => {
        void settled.then(() => {
          agent.toolsSettled = true;
        });
      },
    };
  });
  await page.goto('/');
  const registered = () =>
    page.evaluate(() =>
      (window as unknown as AgentWindow).registeredTools.map((tool) => ({
        name: tool.name,
        flat: tool.description,
        nested: tool.naturalLanguageProperties.description,
      })),
    );
  await expect.poll(async () => (await registered()).map((tool) => tool.name)).toEqual(TOOL_NAMES);
  return registered();
}

test('registers WebMCP tools described in both shapes of the API and says when they are ready', async ({
  page,
}) => {
  for (const tool of await openWithToolRegistry(page)) {
    expect(tool.flat).not.toBe('');
    expect(tool.nested).toBe(tool.flat);
  }
  await expect
    .poll(() => page.evaluate(() => (window as unknown as AgentWindow).toolsSettled))
    .toBe(true);
});

test('returns the whole CV or one section of it through a WebMCP tool', async ({ page }) => {
  const problems = collectProblems(page);
  await openWithToolRegistry(page);

  const cv = await page.evaluate(async () => {
    const [cvTool] = (window as unknown as AgentWindow).registeredTools;
    const options = { signal: new AbortController().signal };
    const names = cvTool.inputSchema.properties.section.enum;
    const whole = await cvTool.execute({}, options);
    const parts = await Promise.all(names.map((section) => cvTool.execute({ section }, options)));
    const unknown = await cvTool.execute({ section: 'Hobbies' }, options);
    const lowerCase = await cvTool.execute({ section: names[1].toLowerCase() }, options);
    const empty = await cvTool.execute({ section: null }, options);
    return {
      whole: whole.markdown,
      names,
      parts: parts.map((part) => part.markdown),
      unknown: unknown.error,
      lowerCase: lowerCase.markdown,
      empty: empty.markdown,
    };
  });

  expect(cv.whole).toMatch(/^# \S/);
  expect(cv.names.length).toBeGreaterThan(1);
  cv.parts.forEach((markdown, index) => {
    expect(markdown.startsWith(`## ${cv.names[index]}\n`)).toBe(true);
    expect(markdown.match(/^## /gm)).toHaveLength(1);
    expect(cv.whole).toContain(markdown);
  });
  expect(cv.unknown).toContain(cv.names.join(', '));
  expect(cv.lowerCase).toBe(cv.parts[1]);
  expect(cv.empty).toBe(cv.whole);
  expect(problems).toEqual([]);
});

test('downloads the short or the full CV through a WebMCP tool without leaving the page', async ({
  page,
}) => {
  const requested: string[] = [];
  await page.route('https://docs.google.com/**', (route) => {
    requested.push(route.request().url());
    return route.fulfill({
      contentType: 'application/pdf',
      headers: { 'content-disposition': 'attachment; filename="cv.pdf"' },
      body: '%PDF-1.4',
    });
  });
  await openWithToolRegistry(page);

  const outcome = await page.evaluate(async () => {
    const downloadTool = (window as unknown as AgentWindow).registeredTools[1];
    const options = { signal: new AbortController().signal };
    const byDefault = await downloadTool.execute({ version: null }, options);
    const full = await downloadTool.execute({ version: 'FULL' }, options);
    const unknown = await downloadTool.execute({ version: 'long' }, options);
    return { byDefault: byDefault.url, full: full.url, unknown: unknown.error };
  });

  const short = await page.locator('header a[data-cv="short"]').getAttribute('href');
  expect(outcome.byDefault).toBe(short);
  expect(outcome.full).toBe(await page.locator('header a[data-cv="full"]').getAttribute('href'));
  expect(outcome.full).not.toBe(short);
  expect(outcome.unknown).toContain('short, full');
  await expect.poll(() => [...requested].sort()).toEqual([outcome.byDefault, outcome.full].sort());
  expect(new URL(page.url()).pathname).toBe('/');
});

test('survives a browser that rejects the WebMCP tool', async ({ page }) => {
  const problems = collectProblems(page);
  await page.addInitScript(() => {
    (window as unknown as AgentWindow).toolManager = {
      registerTool: () => Promise.reject(new Error('rejected')),
    };
  });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/portrait-pending/);
  expect(problems).toEqual([]);
});

test('publishes an AI Catalog whose entries resolve, linked from the page', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const catalogHref = await page.locator('link[rel="ai-catalog"]').getAttribute('href');
  expect(catalogHref).toBe('/.well-known/ai-catalog.json');
  const mirrorHref = await page
    .locator('link[rel="alternate"][type="text/markdown"]')
    .getAttribute('href');
  const mirror = await request.get(mirrorHref ?? '');
  expect(mirror.status()).toBe(200);
  expect(mirror.headers()['content-type']).toContain('text/markdown');

  const response = await request.get(catalogHref ?? '');
  expect(response.status()).toBe(200);
  const catalog = (await response.json()) as { specVersion: string; entries: CatalogEntry[] };
  expect(catalog.specVersion).toMatch(/^\d+\.\d+$/);
  expect(catalog.entries.length).toBeGreaterThan(0);
  for (const entry of catalog.entries) {
    expect(entry.identifier).toMatch(/^urn:air:/);
    expect(entry.type).not.toBe('');
    const artifact = await request.get(new URL(entry.url).pathname);
    expect(artifact.status()).toBe(200);
    expect(artifact.headers()['content-type']).toContain(entry.type);
  }
});
