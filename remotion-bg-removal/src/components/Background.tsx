import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';

export const GradientBackground: React.FC<{
  color1?: string;
  color2?: string;
  angle?: number;
}> = ({ color1 = theme.colors.background, color2 = theme.colors.primary }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
        zIndex: 0,
      }}
    />
  );
};

export const AnimatedGradient: React.FC<{
  fromColor: string;
  toColor: string;
  duration: number;
  startFrame?: number;
}> = ({ fromColor, toColor, duration, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const progress = Math.min((frame - startFrame) / duration, 1);

const currentHue = interpolate(progress, [0, 1], [
    parseInt(fromColor.slice(1), 16),
    parseInt(toColor.slice(1), 16),
  ]);

return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `#${Math.round(currentHue).toString(16).padStart(6, '0')}`,
        zIndex: 0,
      }}
    />
  );
};

export const ParticleEffect: React.FC<{
  count?: number;
  color?: string;
  duration?: number;
}> = ({ count = 20, color = theme.colors.accent, duration = 60 }) => {
  const frame = useCurrentFrame();

return (
    <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
      {Array.from({ length: count }).map((_, i) => {
        const delay = (i / count) * 30;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const opacity = interpolate(
          (frame - delay) % duration,
          [0, 15, duration - 15, duration],
          [0, 1, 1, 0]
        );

return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: 4,
              height: 4,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: Math.max(0, opacity),
              pointerEvents: 'none',
            }}
          />
        );
      })}
    </div>
  );
};
