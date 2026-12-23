export const FULL_CV_PATH = 'llms-full.txt';
export const FULL_CV_MARKDOWN_PATH = 'cv.md';

export const FULL_CV_SECTIONS = [
  'Summary',
  'Experience',
  'Skills',
  'Education',
  'Certifications',
  'Open source',
  'Volunteering',
  'Languages',
  'Pages',
  'Contact',
] as const;

export type FullCvSection = (typeof FULL_CV_SECTIONS)[number];

export function fullCvSection(markdown: string, section: FullCvSection): string | undefined {
  return markdown
    .split(/\n(?=## )/)
    .find((part) => part.startsWith(`## ${section}\n`))
    ?.trimEnd();
}
