import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';
import { StaggerText } from '../components/Typography';
import { GradientBackground, ParticleEffect } from '../components/Background';

const Scene01_Opening: React.FC = () => {
  const frame = useCurrentFrame();

return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <GradientBackground
        color1={theme.colors.background}
        color2="#F3E8FF"
      />

{/* Animated Circle Background */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          backgroundColor: theme.colors.primary,
          opacity: interpolate(frame, [0, 20], [0.1, 0.05]),
          transform: `scale(${interpolate(frame, [0, 52], [1, 1.2])})`,
          zIndex: 1,
        }}
      />

{/* Main Text */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: 1000,
          padding: '0 40px',
        }}
      >
        <div
          style={{
            fontSize: theme.typography.sizes.h2,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            color: theme.colors.primary,
            marginBottom: 20,
            opacity: interpolate(frame, [0, 15], [0, 1]),
            transform: `translateY(${interpolate(frame, [0, 15], [30, 0])}px)`,
          }}
        >
          তোমার ছবির ব্যাকগ্রাউন্ড পছন্দ না?
        </div>

<div
          style={{
            fontSize: theme.typography.sizes.body,
            fontFamily: theme.typography.fontFamily,
            color: theme.colors.text,
            opacity: interpolate(frame, [10, 30], [0, 1]),
            transform: `translateY(${interpolate(frame, [10, 30], [20, 0])}px)`,
            lineHeight: 1.6,
          }}
        >
          এক ক্লিকে দুবাই, প্যারিস নিয়ে যাবো।
        </div>
      </div>

<ParticleEffect count={15} color={theme.colors.accent} />
    </div>
  );
};

export default Scene01_Opening;
