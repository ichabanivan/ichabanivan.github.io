import { globalStyle, style } from '@vanilla-extract/css';
import { media } from '../../styles/media';

const GRAY = '#666 !important';

export const root = style({
  display: 'none',
  '@media': { [media.print]: { display: 'block' } },
  fontSize: '10pt',
  lineHeight: 1.35,
});

export const screenOnly = style({ '@media': { [media.print]: { display: 'none' } } });

export const centered = style({ textAlign: 'center' });

export const name = style({ fontSize: '14pt', fontWeight: 700 });

export const title = style({ fontSize: '14pt' });

export const sectionTitle = style({
  marginTop: '10pt',
  marginBottom: '4pt',
  borderBottom: '1px solid #000',
  fontSize: '12pt',
  fontWeight: 400,
  textTransform: 'uppercase',
});

export const company = style({ marginTop: '8pt', fontSize: '11pt', fontWeight: 400 });

export const location = style({ fontSize: '10pt', color: GRAY });

export const description = style({
  marginBottom: '4pt',
  fontStyle: 'italic',
  textAlign: 'justify',
  color: GRAY,
});

export const row = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '12pt',
  breakAfter: 'avoid',
});

export const positionRow = style([row, { marginTop: '6pt', fontWeight: 400 }]);

export const employerSuffix = style({ fontSize: '9pt', color: GRAY });

export const line = style({ marginBottom: '3pt' });

export const project = style({ marginTop: '6pt', marginBottom: '3pt' });

export const bullets = style({ paddingLeft: '36pt', listStyle: 'disc' });

globalStyle(`${bullets} > li`, { marginBottom: '3pt', paddingLeft: 0 });

globalStyle(`${root} strong`, { fontWeight: 700 });

globalStyle(`${root} a`, { textDecoration: 'underline', color: '#1155cc !important' });
