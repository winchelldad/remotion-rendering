import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {springAt} from '../utils/anim';

type Highlight = {color?: string; font?: string; weight?: number};

type WordsProps = {
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  weight?: number;
  font?: string;
  align?: 'left' | 'center' | 'right';
  lineHeight?: number;
  stagger?: number;
  highlights?: Record<number, Highlight>;
  style?: React.CSSProperties;
};

/**
 * Word-by-word mask reveal. Splits on spaces only — Bengali conjuncts and
 * kar-chihna are never broken apart.
 */
export const Words: React.FC<WordsProps> = ({
  text,
  delay = 0,
  size = 92,
  color = COLORS.ink,
  weight = 700,
  font = FONTS.bengali,
  align = 'left',
  lineHeight = 1.24,
  stagger = 3.2,
  highlights = {},
  style,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent:
          align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        columnGap: size * 0.2,
        fontFamily: font,
        fontSize: size,
        fontWeight: weight,
        lineHeight,
        letterSpacing: 0,
        color,
        ...style,
      }}
    >
      {words.map((word, i) => {
        const p = springAt(frame, delay + i * stagger, 'type');
        const hl = highlights[i] ?? {};
        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              paddingTop: '0.2em',
              paddingBottom: '0.24em',
              marginTop: '-0.2em',
              marginBottom: '-0.24em',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - p) * 112}%)`,
                opacity: p < 0.02 ? 0 : 1,
                color: hl.color ?? color,
                fontFamily: hl.font ?? font,
                fontWeight: hl.weight ?? weight,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const Eyebrow: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
  lineColor?: string;
  style?: React.CSSProperties;
}> = ({children, delay = 0, color = COLORS.inkSoft, lineColor = COLORS.coral, style}) => {
  const frame = useCurrentFrame();
  const p = springAt(frame, delay, 'ui');
  const line = springAt(frame, delay, 'type');
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        opacity: p,
        transform: `translateX(${(1 - p) * -14}px)`,
        fontFamily: FONTS.latin,
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: 3.4,
        textTransform: 'uppercase',
        color,
        ...style,
      }}
    >
      <span
        style={{
          display: 'inline-block',
          width: 54 * line,
          height: 3,
          background: lineColor,
          borderRadius: 2,
        }}
      />
      {children}
    </div>
  );
};

export const Ghost: React.FC<{
  text: string;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
  stroke?: boolean;
  font?: string;
}> = ({text, size = 420, color = 'rgba(25,20,16,0.05)', style, stroke = false, font = FONTS.latin}) => {
  return (
    <div
      style={{
        fontFamily: font,
        fontSize: size,
        fontWeight: 700,
        lineHeight: 0.8,
        letterSpacing: -size * 0.02,
        color: stroke ? 'transparent' : color,
        WebkitTextStroke: stroke ? `2px ${color}` : undefined,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const Annotation: React.FC<{
  label: string;
  delay?: number;
  color?: string;
  align?: 'left' | 'right';
  style?: React.CSSProperties;
}> = ({label, delay = 0, color = COLORS.ink, align = 'left', style}) => {
  const frame = useCurrentFrame();
  const p = springAt(frame, delay, 'ui');
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: align === 'right' ? 'row-reverse' : 'row',
        alignItems: 'center',
        gap: 12,
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
        fontFamily: FONTS.bengali,
        fontSize: 27,
        fontWeight: 600,
        color,
        ...style,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: COLORS.coral,
          boxShadow: `0 0 0 5px rgba(239,90,60,0.16)`,
          flexShrink: 0,
        }}
      />
      {label}
    </div>
  );
};

export const Rule: React.FC<{delay?: number; width?: number; color?: string; style?: React.CSSProperties}> = ({
  delay = 0,
  width = 120,
  color = COLORS.line,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = springAt(frame, delay, 'type');
  return (
    <div style={{width, height: 1.5, background: color, transformOrigin: 'left center', transform: `scaleX(${p})`, ...style}} />
  );
};
