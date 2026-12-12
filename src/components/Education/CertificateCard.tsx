import type { Certification } from '../../data/cv';
import type { DocumentImage } from '../../lib/documents';
import { Box, Card, PrintOnly, Text, VerifyLink, type StyleProps } from '../../ui';
import { vars } from '../../styles/theme.css';
import { NEW_TAB_HINT_ID } from '../../styles/hints';
import { DocumentThumb } from '../DocumentThumb';

const TITLE_STYLE = {
  display: { print: 'inline' },
  fontSize: { default: 16, print: 'inherit' },
  fontWeight: { default: 600, print: 400 },
} satisfies StyleProps;

const META_STYLE = {
  display: { print: 'inline' },
  fontSize: { default: 14, print: 'inherit' },
} satisfies StyleProps;

const certificateMeta = (certificate: Certification) =>
  [certificate.issuer, certificate.year].filter(Boolean).join(', ');

interface CertificateCardProps {
  certificate: Certification;
  image?: DocumentImage;
}

export function CertificateCard({ certificate, image }: CertificateCardProps) {
  return (
    <Card
      as="li"
      data-reveal
      display={{ default: 'flex', print: 'block' }}
      flexDirection="column"
      gap="4"
      padding={{ default: '4', print: '0' }}
      marginBottom={{ print: '1' }}
    >
      {image && (
        <DocumentThumb
          image={image}
          caption={`${certificate.title}. ${certificateMeta(certificate)}`}
          verify={certificate.url}
        />
      )}
      <Box
        flex={1}
        display={{ default: 'flex', print: 'block' }}
        flexDirection="column"
        alignItems="flex-start"
        gap="1"
        padding={{ default: '1', print: '0' }}
      >
        <Text as="h3" variant="title" {...TITLE_STYLE}>
          {certificate.title}
          <PrintOnly>, </PrintOnly>
        </Text>
        <Text variant="meta" {...META_STYLE}>
          {certificate.issuer}
          {certificate.year && (
            <>
              , <time dateTime={String(certificate.year)}>{certificate.year}</time>
            </>
          )}
        </Text>
        {certificate.pdf && (
          <Box
            as="a"
            href={certificate.pdf}
            target="_blank"
            rel="noopener"
            aria-describedby={NEW_TAB_HINT_ID}
            data-track="certificate_open"
            data-track-document={`${certificate.title} (PDF)`}
            aria-label={`Open PDF: ${certificate.title}`}
            display={{ default: 'inline-flex', print: 'none' }}
            alignItems="center"
            gap="2"
            minHeight={44}
            fontSize={14}
            fontWeight={500}
            color={{ default: vars.color.muted, hover: vars.color.textStrong }}
            transition={`color ${vars.duration.base} ${vars.ease}`}
          >
            Open PDF
            <Box as="span" aria-hidden color={vars.color.accentText}>
              ↗
            </Box>
          </Box>
        )}
        {certificate.url && (
          <VerifyLink
            href={certificate.url}
            credentialName={certificate.title}
            display={{ default: 'flex', print: 'inline' }}
            justifyContent="space-between"
            gap="3"
            width={{ default: '100%', print: 'auto' }}
            minHeight={{ default: 44, print: 0 }}
            marginTop={{ default: 'auto', print: '0' }}
            paddingTop={{ default: '2', print: '0' }}
            borderTop={{ default: `1px solid ${vars.color.line}`, print: 0 }}
            fontSize={{ default: 14, print: 'inherit' }}
          />
        )}
      </Box>
    </Card>
  );
}
