import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';
import { GradientBackground } from '../components/Background';

const Scene02_RemoveBG: React.FC = () => {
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
      <GradientBackground color1={theme.colors.background} color2="#EDE9FE" />

{/* Tool Card */}
      <div
        style={{
          backgroundColor: theme.colors.white,
          borderRadius: 24,
          padding: 60,
          maxWidth: 800,
          boxShadow: `0 20px 40px rgba(99, 102, 241, 0.1)`,
          opacity: interpolate(frame, [0, 15], [0, 1]),
          transform: `scale(${interpolate(frame, [0, 15], [0.9, 1])})`,
          textAlign: 'center',
        }}
      >
        {/* Logo Circle */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            backgroundColor: theme.colors.primary,
            margin: '0 auto 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 60,
            color: theme.colors.white,
            opacity: interpolate(frame, [5, 20], [0, 1]),
          }}
        >
          ✂️
        </div>

<h3
          style={{
            fontSize: theme.typography.sizes.h3,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            color: theme.colors.primary,
            margin: '0 0 20px 0',
            opacity: interpolate(frame, [10, 25], [0, 1]),
          }}
        >
          remove.bg
        </h3>

<p
          style={{
            fontSize: theme.typography.sizes.body,
            fontFamily: theme.typography.fontFamily,
            color: theme.colors.text,
            lineHeight: 1.6,
            opacity: interpolate(frame, [15, 35], [0, 1]),
          }}
        >
          ছবি আপলোড করো, ব্যাকগ্রাউন্ড একদম গায়েব। এক সেকেন্ডে।
        </p>

{/* Free Limit Badge */}
        <div
          style={{
            marginTop: 30,
            padding: 15,
            backgroundColor: theme.colors.accent + '20',
            borderRadius: 12,
            fontSize: theme.typography.sizes.small,
            color: theme.colors.accent,
            fontWeight: 600,
            opacity: interpolate(frame, [30, 45], [0, 1]),
          }}
        >
          প্রতিদিন ২-৩টা ছবি ফ্রিতে
        </div>
      </div>
    </div>
  );
};

export default Scene02_RemoveBG;
