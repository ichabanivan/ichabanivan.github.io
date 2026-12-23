import { profile } from '../../data/cv';
import { Box } from '../../ui';
import { hitArea, underlined } from '../../styles/a11y.css';
import { vars } from '../../styles/theme.css';

interface FooterProps {
  year: number;
  updated?: string;
}

const dayMonthYear = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

export function Footer({ year, updated }: FooterProps) {
  return (
    <Box
      as="footer"
      display={{ default: 'flex', print: 'none' }}
      flexWrap="wrap"
      justifyContent="space-between"
      gap="2 6"
      padding={`7 ${vars.space.gutter}`}
      borderTop={`1px solid ${vars.color.line}`}
      fontSize={14}
      color={vars.color.muted}
    >
      <p>
        © {year} {profile.name}
      </p>
      <p>{profile.location}</p>
      {updated && (
        <p>
          Last updated{' '}
          <time dateTime={updated}>{dayMonthYear.format(new Date(updated.slice(0, 10)))}</time>
        </p>
      )}
      <Box
        as="button"
        type="button"
        data-consent-open
        hidden
        className={`${hitArea} ${underlined}`}
        padding="0"
        border={0}
        background="none"
        color={{ default: 'inherit', hover: vars.color.textStrong }}
        fontSize="inherit"
        cursor="pointer"
      >
        Cookie settings
      </Box>
    </Box>
  );
}
