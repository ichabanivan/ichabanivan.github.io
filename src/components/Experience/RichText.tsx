import { Fragment } from 'react';
import { Strong } from './Strong';

const BOLD_MARKER = /\*\*(.+?)\*\*/g;

interface RichTextProps {
  text: string;
}

export function RichText({ text }: RichTextProps) {
  const segments = text.split(BOLD_MARKER);
  return (
    <>
      {segments.map((segment, index) =>
        index % 2 === 1 ? (
          <Strong key={index}>{segment}</Strong>
        ) : (
          <Fragment key={index}>{segment}</Fragment>
        ),
      )}
    </>
  );
}
