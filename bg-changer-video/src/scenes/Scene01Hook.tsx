import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {PhotoFrame} from '../components/PhotoFrame';
import {BusyRoom} from '../components/Landscapes';
import {Eyebrow, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {camera, springAt} from '../utils/anim';

const DUR = TIMING.scenes.hook.end - TIMING.scenes.hook.start;

export const Scene01Hook: React.FC = () => {
  const f = useCurrentFrame();

  const cardIn = springAt(f, 1, 'heavy');
  const stamp = springAt(f, 30, 'pop');
  const note = springAt(f, 26, 'ui');

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere glow={{x: 80, y: 32, color: 'rgba(239,90,60,0.22)', size: 1250}} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.045, 1, 8), transformOrigin: '55% 55%'}}>
        {/* ghost editorial word */}
        <div
          style={{
            position: 'absolute',
            left: -30,
            bottom: -64,
            fontFamily: FONTS.latin,
            fontSize: 330,
            fontWeight: 700,
            letterSpacing: -14,
            color: 'rgba(25,20,16,0.045)',
            whiteSpace: 'nowrap',
          }}
        >
          BACKGROUND
        </div>

        <div style={{position: 'absolute', left: 120, top: 150, width: 980}}>
          <Eyebrow delay={2}>TOOLS-X BANGLA · PHOTO EDIT</Eyebrow>

          <div style={{marginTop: 58}}>
            <Words text="তোমার ছবির" size={92} delay={5} />
            <Words text="ব্যাকগ্রাউন্ড" size={124} delay={11} color={COLORS.coral} />
            <Words text="পছন্দ না?" size={92} delay={19} />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginTop: 44,
              opacity: note,
              transform: `translateY(${(1 - note) * 12}px)`,
            }}
          >
            <div style={{width: 46, height: 3, background: COLORS.teal, borderRadius: 2}} />
            <span style={{fontFamily: FONTS.bengali, fontSize: 28, fontWeight: 500, color: COLORS.inkSoft}}>
              এক ক্লিকে বদলে ফেলো
            </span>
          </div>
        </div>

        {/* printed photo */}
        <div
          style={{
            position: 'absolute',
            left: 1300,
            top: 232,
            opacity: Math.min(1, cardIn * 1.4),
            transform: `scale(${0.86 + cardIn * 0.14}) rotate(${-12 + cardIn * 7}deg)`,
            transformOrigin: '50% 60%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: -18,
              background: 'rgba(255,252,246,0.55)',
              transform: 'rotate(-3deg)',
              borderRadius: 6,
            }}
          />
          <PhotoFrame width={470} height={586} rotate={0} caption="BEFORE" subject subjectHeight="80%">
            <BusyRoom />
          </PhotoFrame>

          {/* hand-drawn emphasis ring */}
          <svg
            viewBox="0 0 300 300"
            width={300}
            height={300}
            style={{position: 'absolute', top: -96, right: -52, opacity: stamp, transform: `scale(${0.6 + stamp * 0.4}) rotate(-14deg)`}}
          >
            <ellipse
              cx="150"
              cy="150"
              rx="112"
              ry="104"
              fill="none"
              stroke={COLORS.coral}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="640 40"
              transform="rotate(-8 150 150)"
            />
            <text
              x="150"
              y="196"
              textAnchor="middle"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="150"
              fontWeight="700"
              fill={COLORS.coral}
            >
              ?
            </text>
          </svg>

          {/* corner tape */}
          <div
            style={{
              position: 'absolute',
              left: -26,
              top: -26,
              width: 92,
              height: 132,
              background: 'rgba(217,164,65,0.78)',
              transform: 'rotate(-38deg)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
            }}
          />
        </div>

        {/* right margin note */}
        <div
          style={{
            position: 'absolute',
            right: 64,
            top: 540,
            writingMode: 'vertical-rl',
            fontFamily: FONTS.latin,
            fontSize: 15,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: COLORS.inkFaint,
            opacity: note,
          }}
        >
          One click · new world
        </div>
      </div>
    </AbsoluteFill>
  );
};
