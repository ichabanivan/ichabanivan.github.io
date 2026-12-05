import { Text } from '../../ui';
import { vars } from '../../styles/theme.css';
import { Strong } from './Strong';

interface TechnologiesLineProps {
  tech: string[];
}

export function TechnologiesLine({ tech }: TechnologiesLineProps) {
  return (
    <Text
      marginTop={{ default: '5', print: '1' }}
      padding={{ default: '4', print: '0' }}
      borderLeft={{ default: `2px solid ${vars.color.accent}`, print: 0 }}
      borderRadius="0 10px 10px 0"
      background={{ default: vars.color.surface, print: 'none' }}
      fontSize={{ default: 14, print: 'inherit' }}
      color={vars.color.muted}
    >
      <Strong>Technologies:</Strong> {tech.join(', ')}
    </Text>
  );
}
