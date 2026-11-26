import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';
import { GradientBackground, ParticleEffect } from '../components/Background';

const Scene04_Picsart: React.FC = () => {
  const frame = useCurrentFrame();

return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <GradientBackground color1={theme.colors.background} color2="#FFEAA7" />

{/* Title */}
      <div
        style={{
          marginBottom: 60,
          opacity: interpolate(frame, [0, 20], [0, 1]),
          transform: `translateY(${interpolate(frame, [0, 20], [30, 0])}px)`,
        }}
      >
        <h2
          style={{
            fontSize: theme.typography.sizes.h2,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            color: theme.colors.accent,
            margin: 0,
            textAlign: 'center',
          }}
        >
          Picsart AI
        </h2>
        <p
          style={{
            fontSize: theme.typography.sizes.small,
            fontFamily: theme.typography.fontFamily,
            color: theme.colors.textLight,
            margin: '10px 0 0 0',
            textAlign: 'center',
          }}
        >
          Picsart-এ ব্যাকগ্রাউন্ডে লিখো তাজমহল।
        </p>
      </div>

{/* Process Steps */}
      <div
        style={{
          display: 'flex',
          gap: 40,
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          maxWidth: 1200,
          padding: '0 40px',
        }}
      >
        {[
          { emoji: '📸', label: 'ছবি', step: 0 },
          { emoji: '✍️', label: 'লেখো', step: 1 },
          { emoji: '✨', label: 'জাদু', step: 2 },
          { emoji: '📸', label: 'নতুন ছবি', step: 3 },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              textAlign: 'center',
              opacity: interpolate(frame, [30 + idx * 40, 50 + idx * 40], [0, 1]),
              transform: `scale(${interpolate(frame, [30 + idx * 40, 50 + idx * 40], [0.7, 1])})`,
            }}
          >
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: 20,
                backgroundColor: theme.colors.accent + '30',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 48,
                marginBottom: 15,
                border: `3px solid ${theme.colors.accent}`,
              }}
            >
              {item.emoji}
            </div>
            <p
              style={{
                fontSize: theme.typography.sizes.small,
                fontFamily: theme.typography.fontFamily,
                color: theme.colors.text,
                margin: 0,
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>

{/* Result Showcase */}
      <div
        style={{
          marginTop: 80,
          padding: 40,
          backgroundColor: theme.colors.white + '80',
          borderRadius: 20,
          maxWidth: 600,
          textAlign: 'center',
          opacity: interpolate(frame, [200, 220], [0, 1]),
          backdropFilter: 'blur(10px)',
        }}
      >
        <p
          style={{
            fontSize: theme.typography.sizes.body,
            fontFamily: theme.typography.fontFamily,
            color: theme.colors.text,
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          তোমার ছবির পেছনে তাজমহল চলে আসবে।{' '}
          <span style={{ color: theme.colors.accent, fontWeight: 700 }}>একদম রিয়েল।</span>
        </p>
      </div>

<ParticleEffect count={20} color={theme.colors.accent} duration={300} />
    </div>
  );
};

export default Scene04_Picsart;
