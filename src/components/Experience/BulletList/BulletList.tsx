import type { ReactNode } from 'react';
import { Box } from '../../../ui';
import { vars } from '../../../styles/theme.css';

export interface BulletListItem {
  key: string;
  content: ReactNode;
}

export interface BulletListProps {
  items: BulletListItem[];
  ordered?: boolean;
}

export function BulletList({ items, ordered }: BulletListProps) {
  return (
    <Box
      as={ordered ? 'ol' : 'ul'}
      display="grid"
      gap={{ default: '3', print: '0' }}
      maxWidth={{ default: '56ch', print: 'none' }}
      marginTop={{ default: '3', print: '1' }}
    >
      {items.map((item, index) => (
        <Box
          as="li"
          key={item.key}
          position="relative"
          paddingLeft={{ default: '6', print: '4' }}
          breakInside={{ print: 'avoid-page' }}
        >
          {ordered ? (
            <Box
              as="span"
              aria-hidden
              position="absolute"
              left={0}
              fontWeight={600}
              color={vars.color.accentText}
            >
              {index + 1}.
            </Box>
          ) : (
            <Box
              as="span"
              aria-hidden
              position="absolute"
              top="0.7em"
              left={0}
              width={{ default: 10, print: '4pt' }}
              height={{ default: 2, print: 1 }}
              background={vars.color.accent}
            />
          )}
          {item.content}
        </Box>
      ))}
    </Box>
  );
}
