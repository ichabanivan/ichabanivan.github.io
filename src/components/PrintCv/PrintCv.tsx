import {
  education,
  experience,
  languages,
  profile,
  shortSkills,
  type DateLabel,
  type Position,
  type Project,
} from '../../data/cv';
import { RichText } from '../Experience/RichText';
import * as styles from './PrintCv.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SITE_URL = import.meta.env.SITE;

const shortDate = ({ iso, label }: DateLabel) => {
  if (!iso) return label;
  const [year, month] = iso.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

const period = (start: DateLabel, end: DateLabel) => `${shortDate(start)} - ${shortDate(end)}`;

const bareUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

interface TechnologiesProps {
  tech?: string[];
}

function Technologies({ tech }: TechnologiesProps) {
  if (!tech) return null;
  return (
    <p className={styles.line}>
      <strong>Technologies Scope:</strong> {tech.join(', ')}
    </p>
  );
}

interface BulletsProps {
  items?: string[];
}

function Bullets({ items }: BulletsProps) {
  if (!items?.length) return null;
  return (
    <ul className={styles.bullets}>
      {items.map((text) => (
        <li key={text}>
          <RichText text={text} />
        </li>
      ))}
    </ul>
  );
}

interface ProjectEntryProps {
  project: Project;
}

function ProjectEntry({ project }: ProjectEntryProps) {
  return (
    <>
      <p className={styles.project}>
        <strong>Project: {project.name}</strong> - {project.description}
      </p>
      <Technologies tech={project.tech} />
      <Bullets items={project.highlights} />
    </>
  );
}

interface PositionEntryProps {
  position: Position;
  company: string;
}

function PositionEntry({ position, company }: PositionEntryProps) {
  return (
    <>
      <h4 className={styles.positionRow}>
        <span>
          {position.title}
          <span className={styles.employerSuffix}>, {company}</span>
        </span>
        <span>{period(position.start, position.end)}</span>
      </h4>
      <Technologies tech={position.tech} />
      <Bullets items={position.highlights} />
      {position.projects?.map((project) => (
        <ProjectEntry key={project.name} project={project} />
      ))}
    </>
  );
}

export function PrintCv() {
  return (
    <div className={styles.root} data-print-cv data-nosnippet>
      <header className={styles.centered}>
        <p className={styles.name}>{profile.name}</p>
        <p className={styles.title}>{profile.title}</p>
        <p>
          {profile.location} | <a href={`mailto:${profile.email}`}>{profile.email}</a> |{' '}
          <a href={profile.linkedin}>{bareUrl(profile.linkedin)}</a>
        </p>
        <p>
          GitHub: <a href={profile.github}>{profile.github}</a> | Website:{' '}
          <a href={SITE_URL}>{SITE_URL}</a>
        </p>
      </header>

      <h2 className={styles.sectionTitle}>Summary</h2>
      {profile.summary.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h2 className={styles.sectionTitle}>Skills</h2>
      {shortSkills.map(({ group, items }) => (
        <p key={group} className={styles.line}>
          <strong>{group}:</strong> {items.join(', ')}
        </p>
      ))}

      <h2 className={styles.sectionTitle}>Professional Experience</h2>
      {experience.map((employer) => (
        <section key={employer.company}>
          <h3 className={styles.company}>
            {employer.company}
            <span className={styles.location}>, {employer.location}</span>
          </h3>
          <p className={styles.description}>{employer.description}</p>
          {employer.positions.map((position) => (
            <PositionEntry
              key={`${position.title}|${position.start.iso}`}
              position={position}
              company={employer.company}
            />
          ))}
        </section>
      ))}

      <h2 className={styles.sectionTitle}>Education</h2>
      {education.map((entry) => (
        <div key={entry.degree}>
          <p className={styles.row}>
            <strong>{entry.degree}</strong>
            <span>{period(entry.start, entry.end)}</span>
          </p>
          <p className={styles.row}>
            <span>{entry.school}</span>
            <span>{entry.location}</span>
          </p>
        </div>
      ))}

      <h2 className={styles.sectionTitle}>Languages</h2>
      <ul className={styles.bullets}>
        <li>
          {languages.map(({ name, level, certificate }, index) => (
            <span key={name}>
              {index > 0 && ', '}
              {name} ({level}
              {certificate && (
                <>
                  ; <a href={certificate.url}>{certificate.label}</a>
                </>
              )}
              )
            </span>
          ))}
        </li>
      </ul>
    </div>
  );
}
