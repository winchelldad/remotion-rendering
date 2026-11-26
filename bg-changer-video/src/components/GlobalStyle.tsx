import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {COLORS, FONTS} from '../theme';

const fontFace = (family: string, file: string, weight: number, range?: string) => `
@font-face {
  font-family: '${family}';
  src: url('${staticFile(`fonts/${file}`)}') format('woff2');
  font-weight: ${weight};
  font-style: normal;
  font-display: block;
  ${range ? `unicode-range: ${range};` : ''}
}
`;

const BENGALI_RANGE =
  'U+0980-09FF, U+200C-200D, U+25CC, U+0964-0965, U+A8F0-A8FF';
const LATIN_RANGE =
  'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';

const css = `
${[400, 500, 600, 700]
  .map((w) =>
    fontFace(
      'Hind Siliguri',
      `hind-siliguri-bengali-${w}-normal.woff2`,
      w,
      BENGALI_RANGE,
    ),
  )
  .join('\n')}
${[400, 500, 600, 700]
  .map((w) =>
    fontFace(
      'Hind Siliguri',
      `hind-siliguri-latin-${w}-normal.woff2`,
      w,
      LATIN_RANGE,
    ),
  )
  .join('\n')}
${fontFace('Space Grotesk', 'space-grotesk-latin-500-normal.woff2', 500)}
${fontFace('Space Grotesk', 'space-grotesk-latin-700-normal.woff2', 700)}

* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: ${COLORS.bg}; }
body {
  font-family: ${FONTS.bengali};
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
`;

export const GlobalStyle: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <style dangerouslySetInnerHTML={{__html: css}} />
  </AbsoluteFill>
);
