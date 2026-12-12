import { certifications, type Certification } from '../../data/cv';
import type { DocumentImages } from '../../lib/documents';
import { Box } from '../../ui';
import { Section } from '../Section';
import { CertificateCard } from './CertificateCard';

const certificateKey = (certificate: Certification) =>
  `${certificate.title}|${certificate.issuer}|${certificate.year ?? ''}`;

interface CertificationsProps {
  documents: DocumentImages;
}

export function Certifications({ documents }: CertificationsProps) {
  return (
    <Section id="certifications" index="05" title="Certifications">
      <Box
        as="ul"
        display={{ default: 'grid', print: 'block' }}
        gridTemplateColumns="repeat(auto-fill, minmax(min(100%, 250px), 1fr))"
        gap="4"
      >
        {certifications.map((certificate) => (
          <CertificateCard
            key={certificateKey(certificate)}
            certificate={certificate}
            image={certificate.image && documents[certificate.image]}
          />
        ))}
      </Box>
    </Section>
  );
}
