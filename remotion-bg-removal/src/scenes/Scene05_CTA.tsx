import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';
import { GradientBackground } from '../components/Background';

const Scene05_CTA: React.FC = () => {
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
      <GradientBackground color1={theme.colors.background} color2="#DDD6FE" />

{/* Free Reminders */}
      <div
        style={{
          marginBottom: 60,
          maxWidth: 900,
          padding: '0 40px',
          opacity: interpolate(frame, [0, 20], [0, 1]),
        }}
      >
        <h3
          style={{
            fontSize: theme.typography.sizes.h3,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            color: theme.colors.primary,
            textAlign: 'center',
            margin: '0 0 30px 0',
          }}
        >
          মনে রাখবে,
        </h3>

<div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
          }}
        >
          {[
            { title: 'remove.bg', desc: 'প্রতিদিন ২-৩টা ছবি ফ্রি' },
            { title: 'Photoroom', desc: 'প্রতিদিন ২-৩টা ছবি ফ্রি' },
            { title: 'Picsart', desc: '১০০% ফ্রি' },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: theme.colors.white,
                padding: 25,
                borderRadius: 12,
                opacity: interpolate(frame, [30 + idx * 15, 50 + idx * 15], [0, 1]),
                transform: `translateY(${interpolate(frame, [30 + idx * 15, 50 + idx * 15], [20, 0])}px)`,
                border: `2px solid ${theme.colors.accent}20`,
              }}
            >
              <p
                style={{
                  fontSize: theme.typography.sizes.small,
                  fontFamily: theme.typography.fontFamily,
                  fontWeight: 700,
                  color: theme.colors.primary,
                  margin: '0 0 8px 0',
                }}
              >
                {item.title}
              </p>
              <p
                style={{
                  fontSize: 16,
                  fontFamily: theme.typography.fontFamily,
                  color: theme.colors.textLight,
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

{/* CTA Buttons */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          alignItems: 'center',
          opacity: interpolate(frame, [100, 120], [0, 1]),
        }}
      >
        <button
          style={{
            backgroundColor: theme.colors.secondary,
            color: theme.colors.white,
            border: 'none',
            borderRadius: 50,
            padding: '16px 40px',
            fontSize: theme.typography.sizes.body,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: `0 10px 30px ${theme.colors.secondary}40`,
            transform: `scale(${interpolate(frame, [100, 110], [0.9, 1])})`,
          }}
        >
          কমেন্টে BG লিখো
        </button>

<p
          style={{
            fontSize: theme.typography.sizes.small,
            fontFamily: theme.typography.fontFamily,
            color: theme.colors.text,
            margin: 0,
            opacity: interpolate(frame, [120, 140], [0, 1]),
          }}
        >
          লিংক পাঠিয়ে দিচ্ছি।
        </p>

{/* Final CTA */}
        <div
          style={{
            marginTop: 40,
            padding: 30,
            backgroundColor: theme.colors.primary + '10',
            borderRadius: 16,
            textAlign: 'center',
            border: `2px solid ${theme.colors.primary}`,
            opacity: interpolate(frame, [200, 220], [0, 1]),
          }}
        >
          <p
            style={{
              fontSize: theme.typography.sizes.body,
              fontFamily: theme.typography.fontFamily,
              fontWeight: 700,
              color: theme.colors.primary,
              margin: 0,
            }}
          >
            toolsxbangla ফলো দিয়ে রাখো
          </p>
        </div>
      </div>
    </div>
  );
};

export default Scene05_CTA;
