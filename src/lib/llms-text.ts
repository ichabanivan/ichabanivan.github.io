import {
  certifications,
  currentEmployer,
  education,
  experience,
  languages,
  openSource,
  profile,
  skills,
  volunteering,
  type Certification,
  type Employer,
  type Position,
  type Project,
} from '../data/cv';
import { FULL_CV_PATH, FULL_CV_SECTIONS, type FullCvSection } from './full-cv';

const bullet = (text: string) => `- ${text}`;
const bullets = (items: string[] = []) => items.map(bullet).join('\n');
const link = (label: string, url: string, note?: string) =>
  bullet(`[${label}](${url})${note ? `: ${note}` : ''}`);
const block = (title: string, lines: string[]) => [`**${title}**`, '', ...lines].join('\n');
const chapter = (title: string, lines: string[]) => [`## ${title}`, '', ...lines].join('\n');
const technologies = (tech?: string[]) => (tech ? `Technologies: ${tech.join(', ')}` : '');
const period = ({ start, end }: Pick<Position, 'start' | 'end'>) =>
  `${start.label} to ${end.label}`;

const projectDetails = (project: Project) => [
  `**Project: ${project.name}**${project.client ? ` (${project.client})` : ''}: ${project.description}`,
  bullets(project.highlights),
  technologies(project.tech),
];

const positionDetails = (position: Position) => [
  `#### ${position.title}${position.client ? `, ${position.client.name}` : ''} (${period(position)})`,
  position.summary ?? '',
  bullets(position.highlights),
  technologies(position.tech),
  ...(position.projects ?? []).flatMap(projectDetails),
];

const employerDetails = (employer: Employer) => [
  `### ${employer.company} (${employer.location})`,
  employer.description,
  ...employer.positions.flatMap(positionDetails),
];

const headline = `${profile.title} at ${currentEmployer.company} based in ${profile.location}. Works with ${profile.stack.join(', ')}.`;

const skillLines = () => skills.map(({ group, items }) => bullet(`${group}: ${items.join(', ')}`));
const educationLines = () =>
  education.map(({ degree, school, start, end }) =>
    bullet(`${degree}, ${school} (${period({ start, end })})`),
  );
const languageLines = () => languages.map(({ name, level }) => bullet(`${name}: ${level}`));

const credentialNote = ({ issuer, year }: Certification) =>
  [issuer, year].filter(Boolean).join(', ');

const pageLinks = (siteUrl: string) => [
  link('CV site', siteUrl, 'experience, skills, education, certificates and contact details'),
  link('Full CV as Markdown', new URL(FULL_CV_PATH, siteUrl).href),
  link('CV as PDF (short, two pages)', profile.cvPdf),
  link('Full CV as PDF', profile.cvFullPdf),
];

const contactLinks = () => [
  link('Email', `mailto:${profile.email}`),
  link('LinkedIn', profile.linkedin),
  link('GitHub', profile.github),
  link('Telegram', profile.telegram),
];

const paragraphs = (parts: string[]) => parts.filter(Boolean).join('\n\n');
const markdown = (sections: string[]) => `${paragraphs(sections)}\n`;

export function buildLlmsText(siteUrl: string): string {
  const positions = experience.flatMap((employer) =>
    employer.positions.map((position) =>
      bullet(
        `${position.title}, ${employer.company} (${period(position)}, ${employer.location}): ${position.summary ?? employer.description}`,
      ),
    ),
  );
  const verifiableCredentials = certifications.flatMap((certification) =>
    certification.url
      ? [link(certification.title, certification.url, credentialNote(certification))]
      : [],
  );

  return markdown([
    `# ${profile.name}`,
    `> ${headline}`,
    ...profile.summary,
    block('Experience', positions),
    block('Skills', skillLines()),
    block('Education', educationLines()),
    block('Languages', languageLines()),
    chapter('Pages', pageLinks(siteUrl)),
    chapter('Contact', contactLinks()),
    chapter('Optional', verifiableCredentials),
  ]);
}

export function buildFullCvText(siteUrl: string, updated: string): string {
  const sections: Record<FullCvSection, string[]> = {
    Summary: [paragraphs(profile.summary)],
    Experience: [paragraphs(experience.flatMap(employerDetails))],
    Skills: skillLines(),
    Education: education.flatMap(({ degree, school, location, start, end, details }) => [
      bullet(`${degree}, ${school}, ${location} (${period({ start, end })})`),
      ...details.map((detail) => `  ${bullet(detail)}`),
    ]),
    Certifications: certifications.map((certification) =>
      certification.url
        ? link(certification.title, certification.url, credentialNote(certification))
        : bullet(`${certification.title}: ${credentialNote(certification)}`),
    ),
    'Open source': openSource.map(({ name, url, role, maintained, description }) =>
      link(name, url, `${role}, ${maintained.from} to ${maintained.to}. ${description}`),
    ),
    Volunteering: volunteering.map(({ role, organization, start, end, note }) =>
      bullet(`${role}, ${organization} (${period({ start, end })}): ${note}`),
    ),
    Languages: languageLines(),
    Pages: pageLinks(siteUrl),
    Contact: contactLinks(),
  };

  return markdown([
    `# ${profile.name}`,
    `> ${headline}`,
    `Last updated: ${updated.slice(0, 10)}`,
    ...FULL_CV_SECTIONS.map((section) =>
      chapter(section, sections[section].length ? sections[section] : ['None']),
    ),
  ]);
}
