import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';
import { GradientBackground } from '../components/Background';

const Scene03_Photoroom: React.FC = () => {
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
      <GradientBackground color1={theme.colors.background} color2="#FCE7F3" />

{/* Two-Column Layout */}
      <div
        style={{
          display: 'flex',
          gap: 60,
          alignItems: 'center',
          justifyContent: 'center',
          maxWidth: 1200,
          padding: '0 40px',
        }}
      >
        {/* Left: Before */}
        <div
          style={{
            flex: 1,
            opacity: interpolate(frame, [0, 20], [0, 1]),
            transform: `translateX(${interpolate(frame, [0, 20], [-50, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#F3E8FF',
              borderRadius: 16,
              padding: 40,
              textAlign: 'center',
              marginBottom: 30,
            }}
          >
            <div
              style={{
                fontSize: 80,
                marginBottom: 15,
              }}
            >
              📷
            </div>
            <p
              style={{
                fontSize: theme.typography.sizes.small,
                fontFamily: theme.typography.fontFamily,
                color: theme.colors.text,
              }}
            >
              সাধারণ ছবি
            </p>
          </div>
        </div>

{/* Arrow */}
        <div
          style={{
            fontSize: 40,
            color: theme.colors.secondary,
            opacity: interpolate(frame, [20, 40], [0, 1]),
            animation: `pulse ${frame > 20 ? '1s infinite' : 'none'}`,
          }}
        >
          →
        </div>

{/* Right: After */}
        <div
          style={{
            flex: 1,
            opacity: interpolate(frame, [30, 50], [0, 1]),
            transform: `translateX(${interpolate(frame, [30, 50], [50, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: theme.colors.secondary + '20',
              borderRadius: 16,
              padding: 40,
              textAlign: 'center',
              marginBottom: 30,
              borderLeft: `4px solid ${theme.colors.secondary}`,
            }}
          >
            <div
              style={{
                fontSize: 80,
                marginBottom: 15,
              }}
            >
              🏙️
            </div>
            <p
              style={{
                fontSize: theme.typography.sizes.small,
                fontFamily: theme.typography.fontFamily,
                color: theme.colors.text,
              }}
            >
              দুবাই, অফিস, সাদা — যা খুশি
            </p>
          </div>
        </div>
      </div>

{/* Tool Info */}
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: interpolate(frame, [100, 120], [0, 1]),
        }}
      >
        <h3
          style={{
            fontSize: theme.typography.sizes.h3,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            color: theme.colors.secondary,
            margin: 0,
          }}
        >
          Photoroom
        </h3>
        <p
          style={{
            fontSize: theme.typography.sizes.small,
            color: theme.colors.textLight,
            margin: '10px 0 0 0',
          }}
        >
          photoroom.com
        </p>
      </div>
    </div>
  );
};

export default Scene03_Photoroom;
