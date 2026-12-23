import { FULL_CV_PATH, FULL_CV_SECTIONS, fullCvSection } from '../lib/full-cv';

interface ToolRegistry {
  registerTool: (tool: object, options: { signal: AbortSignal }) => unknown;
  waitForToolsUntil?: (settled: Promise<unknown>) => void;
}

declare global {
  interface Window {
    toolManager?: Partial<ToolRegistry>;
  }
  interface Document {
    modelContext?: Partial<ToolRegistry>;
  }
  interface Navigator {
    modelContext?: Partial<ToolRegistry>;
  }
}

const canRegister = (candidate?: Partial<ToolRegistry>): candidate is ToolRegistry =>
  typeof candidate?.registerTool === 'function';

const isOmitted = (value: unknown) => value === undefined || value === null || value === '';

const choose = <Option extends string>(options: readonly Option[], value: unknown) =>
  typeof value === 'string'
    ? options.find((option) => option.toLowerCase() === value.trim().toLowerCase())
    : undefined;

const unknownChoice = (name: string, options: readonly string[]) => ({
  error: `Unknown ${name}. Use one of: ${options.join(', ')}`,
});

interface ReadCvInput {
  section?: unknown;
}

async function readCv({ section }: ReadCvInput = {}) {
  const wanted = choose(FULL_CV_SECTIONS, section);
  if (!isOmitted(section) && !wanted) return unknownChoice('section', FULL_CV_SECTIONS);
  const response = await fetch(`${import.meta.env.BASE_URL}${FULL_CV_PATH}`).catch(() => undefined);
  if (!response?.ok) return { error: 'The CV could not be loaded. Try again.' };
  const cv = await response.text();
  const markdown = wanted ? fullCvSection(cv, wanted) : cv;
  return markdown === undefined ? { error: `The CV has no ${wanted} section` } : { markdown };
}

const readCvProperties = {
  title: 'Read the CV',
  description:
    'Returns the CV of the person this site belongs to as Markdown. Without arguments it returns the whole CV: summary, work experience with achievements, skills, education, certifications, open source, volunteering, languages and contact links. Pass `section` to get only that part. A failure is returned as `error`.',
  inputSchema: {
    type: 'object',
    properties: {
      section: {
        type: 'string',
        enum: FULL_CV_SECTIONS,
        description: 'The one section of the CV to return. Omit it for the whole CV.',
      },
    },
  },
  outputSchema: {
    type: 'object',
    properties: { markdown: { type: 'string' }, error: { type: 'string' } },
  },
  annotations: { readOnlyHint: true },
};

const CV_VERSIONS = ['short', 'full'] as const;

interface DownloadCvInput {
  version?: unknown;
}

function downloadCv({ version }: DownloadCvInput = {}) {
  const wanted = isOmitted(version) ? 'short' : choose(CV_VERSIONS, version);
  if (!wanted) return Promise.resolve(unknownChoice('version', CV_VERSIONS));
  const link = document.querySelector<HTMLAnchorElement>(`header a[data-cv="${wanted}"]`);
  if (!link) return Promise.resolve({ error: `This page has no link to the ${wanted} CV` });
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.src = link.href;
  document.body.append(frame);
  return Promise.resolve({ version: wanted, url: link.href, status: 'requested' });
}

const downloadCvProperties = {
  title: 'Download the CV as PDF',
  description:
    'Asks the browser to download the CV as a PDF file, without leaving the page, and returns the address of the file. It cannot confirm that the file was saved. The short version is two pages; the full version is about six pages.',
  inputSchema: {
    type: 'object',
    properties: {
      version: {
        type: 'string',
        enum: CV_VERSIONS,
        description: 'Which PDF to download. Defaults to short.',
      },
    },
  },
  outputSchema: {
    type: 'object',
    properties: {
      version: { type: 'string', enum: CV_VERSIONS },
      url: { type: 'string' },
      status: { type: 'string', enum: ['requested'] },
      error: { type: 'string' },
    },
  },
  annotations: { readOnlyHint: false },
};

const tool = (name: string, properties: object, execute: (input?: object) => Promise<object>) => ({
  name,
  ...properties,
  naturalLanguageProperties: properties,
  execute,
});

const tools = [
  tool('get-cv', readCvProperties, readCv),
  tool('download-cv', downloadCvProperties, downloadCv),
];

export function initWebMcp() {
  const registry = [window.toolManager, document.modelContext, navigator.modelContext].find(
    canRegister,
  );
  if (!registry) return;

  const controller = new AbortController();
  const registered = Promise.all(
    tools.map((definition) =>
      Promise.resolve()
        .then(() => registry.registerTool(definition, { signal: controller.signal }))
        .catch((error: unknown) => {
          console.warn(`The WebMCP tool ${definition.name} was not registered`, error);
        }),
    ),
  );
  try {
    registry.waitForToolsUntil?.(registered);
  } catch (error) {
    console.warn('The browser was not asked to wait for the WebMCP tools', error);
  }
  return () => controller.abort();
}
