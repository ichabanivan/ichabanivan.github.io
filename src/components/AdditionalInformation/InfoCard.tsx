import type { ReactNode } from 'react';
import { Box, Card, PrintOnly, Text, type StyleProps } from '../../ui';
import { vars } from '../../styles/theme.css';

interface InfoCardProps {
  title: string;
  children: ReactNode;
  gridColumn?: StyleProps['gridColumn'];
}

export function InfoCard({ title, children, gridColumn }: InfoCardProps) {
  return (
    <Card data-reveal marginBottom={{ print: '1' }} gridColumn={gridColumn}>
      <Text as="h3" variant="eyebrow" display={{ print: 'inline' }}>
        {title}
        <PrintOnly>: </PrintOnly>
      </Text>
      <Box
        as="ul"
        display={{ default: 'grid', print: 'inline' }}
        gap={{ default: '3', print: '1' }}
        marginTop={{ default: '4', print: '1' }}
        color={vars.color.text}
      >
        {children}
      </Box>
    </Card>
  );
}
