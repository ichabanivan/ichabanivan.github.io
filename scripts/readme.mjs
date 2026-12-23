import { readFile, writeFile } from 'node:fs/promises';
import { SITE } from '../site.mjs';
import { currentEmployer, profile } from '../src/data/cv.ts';
import { FULL_CV_PATH } from '../src/lib/full-cv.ts';

const README = new URL('../README.md', import.meta.url);
const FIRST_WRITTEN_HEADING = '\n## ';
const site = new URL('/', SITE).href;
const link = (label, url) => `[${label}](${url})`;

const block = [
  `# ${profile.name}: CV site`,
  `${profile.title} at ${currentEmployer.company}, based in ${profile.location}. Works with ${profile.stack.join(', ')}.`,
  ...profile.summary,
  [
    `- **Live:** ${site}`,
    `- **Storybook:** ${site}storybook/`,
    `- **CV:** ${link('short PDF', profile.cvPdf)}, ${link('full PDF', profile.cvFullPdf)}, ${link('Markdown', `${site}${FULL_CV_PATH}`)}`,
    `- **Profiles:** ${link('LinkedIn', profile.linkedin)}, ${link('GitHub', profile.github)}`,
  ].join('\n'),
  'Single-page CV built with Astro, React, vanilla-extract and GSAP.',
].join('\n\n');

const current = await readFile(README, 'utf8');
const written = current.indexOf(FIRST_WRITTEN_HEADING);
if (written === -1) throw new Error('README.md needs a second-level heading after the CV block');
const next = `${block}\n${current.slice(written)}`;

if (next === current) process.exit(0);
if (process.argv.includes('--check')) {
  console.error('README.md is out of date with src/data/cv.ts. Run `npm run readme`.');
  process.exit(1);
}
await writeFile(README, next);
console.log('README.md updated');
