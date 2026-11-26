import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const MorphCircle: React.FC<{
  fromRadius: number;
  toRadius: number;
  duration: number;
  color: string;
}> = ({ fromRadius, toRadius, duration, color }) => {
  const frame = useCurrentFrame();
  const progress = Math.min(frame / duration, 1);

const radius = interpolate(progress, [0, 1], [fromRadius, toRadius]);

return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(-50%, -50%)`,
        width: radius * 2,
        height: radius * 2,
        borderRadius: '50%',
        backgroundColor: color,
        opacity: 1 - progress * 0.5,
      }}
    />
  );
};

export const SlideTransition: React.FC<{
  direction: 'left' | 'right' | 'up' | 'down';
  duration: number;
  color: string;
}> = ({ direction, duration, color }) => {
  const frame = useCurrentFrame();
  const progress = Math.min(frame / duration, 1);

let transform = '';
  if (direction === 'left') transform = `translateX(${interpolate(progress, [0, 1], [0, -100])}%)`;
  if (direction === 'right') transform = `translateX(${interpolate(progress, [0, 1], [0, 100])}%)`;
  if (direction === 'up') transform = `translateY(${interpolate(progress, [0, 1], [0, -100])}%)`;
  if (direction === 'down') transform = `translateY(${interpolate(progress, [0, 1], [0, 100])}%)`;

return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: color,
        transform,
        zIndex: 100,
      }}
    />
  );
};

export const ScaleReveal: React.FC<{
  duration: number;
  delay?: number;
  children: React.ReactNode;
}> = ({ duration, delay = 0, children }) => {
  const frame = useCurrentFrame();
  const progress = Math.min(Math.max(frame - delay, 0) / duration, 1);

return (
    <div
      style={{
        transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
        opacity: progress,
      }}
    >
      {children}
    </div>
  );
};
