import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';

interface TextProps {
  children: string;
  size?: 'h1' | 'h2' | 'h3' | 'body' | 'small';
  color?: string;
  weight?: 400 | 500 | 700;
  align?: 'left' | 'center' | 'right';
  opacity?: number;
  animation?: 'fadeIn' | 'slideUp' | 'scaleIn' | 'none';
  animationStart?: number;
  animationDuration?: number;
}

export const Text: React.FC<TextProps> = ({
  children,
  size = 'body',
  color = theme.colors.text,
  weight = 400,
  align = 'left',
  opacity = 1,
  animation = 'none',
  animationStart = 0,
  animationDuration = 15,
}) => {
  const frame = useCurrentFrame();
  const fontSize = theme.typography.sizes[size];

let animatedOpacity = opacity;
  let animatedTransform = 'translateY(0px) scale(1)';

if (animation !== 'none' && frame >= animationStart) {
    const progress = Math.min(
      (frame - animationStart) / animationDuration,
      1
    );

if (animation === 'fadeIn') {
      animatedOpacity = interpolate(progress, [0, 1], [0, opacity]);
    } else if (animation === 'slideUp') {
      const translateY = interpolate(progress, [0, 1], [30, 0]);
      animatedOpacity = interpolate(progress, [0, 1], [0, opacity]);
      animatedTransform = `translateY(${translateY}px)`;
    } else if (animation === 'scaleIn') {
      const scale = interpolate(progress, [0, 1], [0.8, 1]);
      animatedOpacity = interpolate(progress, [0, 1], [0, opacity]);
      animatedTransform = `scale(${scale})`;
    }
  }

return (
    <div
      style={{
        fontSize,
        fontFamily: theme.typography.fontFamily,
        fontWeight: weight,
        color,
        textAlign: align,
        opacity: animatedOpacity,
        transform: animatedTransform,
        transition: 'none',
        lineHeight: 1.4,
        letterSpacing: 0,
      }}
    >
      {children}
    </div>
  );
};

export const StaggerText: React.FC<{
  text: string;
  startFrame: number;
  staggerDelay?: number;
  color?: string;
  size?: 'h1' | 'h2' | 'h3' | 'body' | 'small';
}> = ({ text, startFrame, staggerDelay = 3, color = theme.colors.text, size = 'body' }) => {
  const words = text.split(' ');
  const frame = useCurrentFrame();

return (
    <div style={{ display: 'flex', gap: '0.5em', flexWrap: 'wrap' }}>
      {words.map((word, index) => {
        const wordStartFrame = startFrame + index * staggerDelay;
        const wordProgress = Math.max(0, Math.min((frame - wordStartFrame) / 10, 1));

return (
          <span
            key={index}
            style={{
              opacity: wordProgress,
              transform: `translateY(${(1 - wordProgress) * 20}px)`,
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
