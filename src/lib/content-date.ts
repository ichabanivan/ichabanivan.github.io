import { execFileSync } from 'node:child_process';

const CONTENT_PATHS = ['src/data/cv.ts'];

const git = (...args: string[]) =>
  execFileSync('git', args, { cwd: import.meta.dirname, encoding: 'utf8' }).trim();

function fullHistory(...args: string[]) {
  if (git('rev-parse', '--is-shallow-repository') === 'true')
    throw new Error('Dates need the full git history; this is a shallow clone');
  return git(...args);
}

export function siteCreatedDate(): string {
  const rootCommits = fullHistory('log', '--max-parents=0', '--format=%cI');
  const oldest = rootCommits.split('\n').at(-1);
  if (!oldest) throw new Error('No git history found');
  return oldest;
}

export function contentModifiedDate(): string {
  const fromRepositoryRoot = CONTENT_PATHS.map((path) => `:(top)${path}`);
  const committed = fullHistory('log', '-1', '--format=%cI', '--', ...fromRepositoryRoot);
  if (!committed) throw new Error(`No git history found for ${CONTENT_PATHS.join(', ')}`);
  return committed;
}
