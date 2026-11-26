import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {PhotoFrame} from '../components/PhotoFrame';
import {Dubai, Paris} from '../components/Landscapes';
import {Cursor} from '../components/PhotoFrame';
import {Eyebrow, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {camera, progress, springAt} from '../utils/anim';

const DUR = TIMING.scenes.promise.end - TIMING.scenes.promise.start;
const FRAME_W = 790;
const FRAME_H = 470;

export const Scene02Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = springAt(f, 0, 'heavy');
  const swapStart = 30;
  const click = progress(f, 6, 12);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere glow={{x: 22, y: 70, color: 'rgba(14,111,105,0.16)', size: 1100}} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.03, 1, 12)}}>
        <div style={{position: 'absolute', left: 120, top: 150, width: 800}}>
          <Eyebrow delay={0} lineColor={COLORS.teal}>
            BACKGROUND SWAP · ONE CLICK
          </Eyebrow>

          <div style={{marginTop: 42}}>
            <Words text="এক ক্লিকে" size={86} delay={2} />
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 10}}>
            <Words text="দুবাই" size={118} delay={5} color={COLORS.coral} />
            <svg
              width="76"
              height="34"
              viewBox="0 0 76 34"
              style={{marginTop: 8, opacity: springAt(f, 7, 'ui'), transform: `translateX(${(1 - springAt(f, 7, 'ui')) * -10}px)`}}
            >
              <path d="M2 17 H64" stroke={COLORS.ink} strokeWidth="3" strokeLinecap="round" />
              <path d="M54 6 L66 17 L54 28" fill="none" stroke={COLORS.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Words text="প্যারিস" size={118} delay={9} color={COLORS.teal} />
          </div>

          <div
            style={{
              marginTop: 36,
              fontFamily: FONTS.bengali,
              fontSize: 26,
              fontWeight: 500,
              color: COLORS.inkSoft,
              opacity: springAt(f, 13, 'ui'),
            }}
          >
            ব্যাকগ্রাউন্ড বদলে যাবে
          </div>
        </div>

        {/* wide print */}
        <div
          style={{
            position: 'absolute',
            left: 1000,
            top: 272,
            opacity: Math.min(1, card * 1.5),
            transform: `translateY(${(1 - card) * 70}px) rotate(${-3.5 + card * 1.5}deg)`,
          }}
        >
          <PhotoFrame width={FRAME_W} height={FRAME_H} rotate={0} caption="ONE PHOTO · TWO CITIES" padding={16}>
            <Dubai />
            {new Array(6).fill(0).map((_, i) => {
              const p = progress(f, swapStart + i * 2.2, 20);
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: (i * FRAME_W) / 6,
                    top: 0,
                    width: FRAME_W / 6 + 1,
                    height: '100%',
                    overflow: 'hidden',
                    clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: -(i * FRAME_W) / 6,
                      top: 0,
                      width: FRAME_W,
                      height: '100%',
                    }}
                  >
                    <Paris />
                  </div>
                </div>
              );
            })}

            {/* click ripple */}
            <div style={{position: 'absolute', inset: 0, opacity: 1 - click}}>
              <div
                style={{
                  position: 'absolute',
                  left: 320,
                  top: 250,
                  width: 40 + click * 150,
                  height: 40 + click * 150,
                  marginLeft: -(40 + click * 150) / 2,
                  marginTop: -(40 + click * 150) / 2,
                  border: `3px solid ${COLORS.paper}`,
                  borderRadius: '50%',
                  opacity: 0.9,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 320,
                  top: 250,
                  width: 16,
                  height: 16,
                  marginLeft: -8,
                  marginTop: -8,
                  background: COLORS.paper,
                  borderRadius: '50%',
                }}
              />
            </div>
          </PhotoFrame>

          <Cursor
            style={{
              left: 336 + progress(f, 0, 26) * 60,
              top: 276 + progress(f, 0, 26) * 66,
              transform: `scale(${0.9 + click * 0.1})`,
              opacity: 1 - progress(f, 20, 10),
            }}
          />

          <div
            style={{
              position: 'absolute',
              right: -36,
              top: -36,
              padding: '10px 20px',
              borderRadius: 999,
              background: COLORS.ink,
              color: COLORS.paper,
              fontFamily: FONTS.latin,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 2.4,
              transform: `scale(${springAt(f, 22, 'pop')}) rotate(4deg)`,
            }}
          >
            1 CLICK
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
