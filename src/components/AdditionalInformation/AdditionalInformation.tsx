import { volunteering, languages, openSource } from '../../data/cv';
import { Box, PrintOnly } from '../../ui';
import { vars } from '../../styles/theme.css';
import { NEW_TAB_HINT_ID } from '../../styles/hints';
import { Section } from '../Section';
import { InfoCard } from './InfoCard';

export function AdditionalInformation() {
  return (
    <Section id="additional" navTarget="certifications" index="06" title="Additional Information">
      <Box
        display={{ default: 'grid', print: 'block' }}
        gridTemplateColumns={{ default: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }}
        gap="4"
      >
        <InfoCard title="Languages">
          {languages.map((language, i) => (
            <Box as="li" key={language.name} display={{ print: 'inline' }}>
              {language.name}{' '}
              <Box as="span" color={vars.color.muted}>
                ({language.level})
              </Box>
              {i < languages.length - 1 && <PrintOnly>, </PrintOnly>}
            </Box>
          ))}
        </InfoCard>
        <InfoCard title="Volunteering">
          {volunteering.map((item) => (
            <Box as="li" key={item.organization + item.start.iso} display={{ print: 'inline' }}>
              {item.organization}: {item.role},{' '}
              <time dateTime={item.start.iso}>{item.start.label}</time> to{' '}
              <time dateTime={item.end.iso}>{item.end.label}</time>. {item.note}
            </Box>
          ))}
        </InfoCard>
        <InfoCard title="Open Source" gridColumn={{ md: '1 / -1' }}>
          {openSource.map((project) => (
            <Box as="li" key={project.url} display={{ print: 'block' }}>
              <Box
                as="a"
                href={project.url}
                target="_blank"
                rel="noopener"
                aria-describedby={NEW_TAB_HINT_ID}
                data-track="open_source_click"
                data-track-project={project.name}
                fontWeight={500}
                color={{ default: vars.color.textStrong, hover: vars.color.muted }}
                transition={`color ${vars.duration.base} ${vars.ease}`}
              >
                {project.name}
              </Box>{' '}
              <Box as="span" color={vars.color.muted}>
                ({project.role.toLowerCase()}, {project.maintained.from}–{project.maintained.to})
              </Box>
              : {project.description}
            </Box>
          ))}
        </InfoCard>
      </Box>
    </Section>
  );
}
