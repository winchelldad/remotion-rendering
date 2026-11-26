import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {PhotoFrame, Subject} from '../components/PhotoFrame';
import {Taj} from '../components/Landscapes';
import {Sparkle} from '../components/UI';
import {Annotation, Eyebrow, Ghost, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {camera, progress, springAt} from '../utils/anim';

const S = TIMING.scenes.picsart;
const DUR = S.end - S.start;
const L = {
  name: TIMING.cues.picsartName - S.start,
  prompt: TIMING.cues.picsartPrompt - S.start,
  look: TIMING.cues.look - S.start,
  taj: TIMING.cues.tajAppears - S.start,
  real: TIMING.cues.real - S.start,
};

export const Scene05Picsart: React.FC = () => {
  const f = useCurrentFrame();
  const frameIn = springAt(f, 12, 'heavy');
  const promptIn = springAt(f, L.prompt - 6, 'settle');
  const typed = progress(f, L.prompt + 8, 16);
  const tajP = progress(f, L.taj, 26);
  const real = springAt(f, L.real, 'pop');
  const sparkleP = progress(f, L.taj + 6, 22);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere
        variant="dark"
        glow={{x: 74, y: 40, color: 'rgba(239,90,60,0.22)', size: 1300}}
        grid
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 22% 70%, rgba(14,111,105,0.22) 0%, transparent 55%)',
        }}
      />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.035, 1, 8)}}>
        <Ghost
          text="AI"
          size={520}
          stroke
          color="rgba(255,252,246,0.06)"
          style={{position: 'absolute', left: -40, bottom: -60}}
        />

        <div style={{position: 'absolute', left: 120, top: 132, width: 820}}>
          <Eyebrow delay={2} color={COLORS.goldSoft} lineColor={COLORS.coral}>
            TOOL 03 · PICSART AI
          </Eyebrow>

          <div style={{marginTop: 22}}>
            <Words text="আর তিন নম্বর" size={38} delay={4} weight={500} color="rgba(255,252,246,0.66)" />
          </div>

          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 2}}>
            <Words text="Picsart" size={112} delay={L.name} font={FONTS.latin} color={COLORS.paper} />
            <Words text="AI" size={112} delay={L.name + 5} font={FONTS.latin} weight={700} color={COLORS.coral} />
          </div>

          <div
            style={{
              marginTop: 54,
              opacity: promptIn,
              transform: `translateY(${(1 - promptIn) * 24}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.bengali,
                fontSize: 24,
                fontWeight: 500,
                color: 'rgba(255,252,246,0.52)',
                marginBottom: 12,
              }}
            >
              ব্যাকগ্রাউন্ডে লিখো
            </div>
            <div
              style={{
                width: 720,
                height: 86,
                borderRadius: 16,
                background: 'rgba(255,252,246,0.06)',
                border: `1px solid rgba(255,252,246,0.16)`,
                display: 'flex',
                alignItems: 'center',
                padding: '0 22px',
                gap: 14,
                boxShadow: '0 24px 50px -30px rgba(0,0,0,0.8)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M12 3 L13.8 9 L20 10.8 L13.8 12.6 L12 19 L10.2 12.6 L4 10.8 L10.2 9 Z" fill={COLORS.gold} />
              </svg>
              <span style={{fontFamily: FONTS.latin, fontSize: 22, fontWeight: 500, color: 'rgba(255,252,246,0.6)'}}>
                Background:
              </span>
              <span
                style={{
                  fontFamily: FONTS.bengali,
                  fontSize: 36,
                  fontWeight: 600,
                  color: COLORS.paper,
                  whiteSpace: 'nowrap',
                  display: 'inline-block',
                  clipPath: `inset(0 ${(1 - typed) * 100}% 0 0)`,
                }}
              >
                তাজমহল
              </span>
              <span
                style={{
                  width: 3,
                  height: 34,
                  background: COLORS.coral,
                  opacity: typed > 0.9 ? 0.3 : 1,
                  marginLeft: -10,
                }}
              />
              <div
                style={{
                  marginLeft: 'auto',
                  padding: '8px 18px',
                  borderRadius: 999,
                  background: typed > 0.95 ? COLORS.coral : 'rgba(255,252,246,0.1)',
                  fontFamily: FONTS.latin,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: COLORS.paper,
                }}
              >
                GENERATE
              </div>
            </div>
          </div>

          <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 26}}>
            <Annotation delay={L.look} label="দেখো," color={COLORS.paper} />
          </div>
        </div>

        {/* portrait stage */}
        <div
          style={{
            position: 'absolute',
            left: 1170,
            top: 196,
            opacity: Math.min(1, frameIn * 1.5),
            transform: `translateY(${(1 - frameIn) * 50}px) rotate(${3.4 - frameIn * 1.2}deg)`,
          }}
        >
          <PhotoFrame
            width={512}
            height={650}
            rotate={0}
            subject={false}
            subjectRim={COLORS.gold}
            style={{padding: 16}}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 30%, #33403E 0%, #1B2423 55%, #0F1413 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: `inset(${(1 - tajP) * 100}% 0 0 0)`,
              }}
            >
              <Taj />
            </div>
            {/* generated bloom */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 20%, rgba(246,227,185,0.55) 0%, transparent 55%)',
                opacity: tajP * (1 - progress(f, L.taj + 24, 26)),
              }}
            />
            <Subject
              height="82%"
              rim={COLORS.gold}
              style={{position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)'}}
            />

            {/* contact-sheet ticks */}
            <div style={{position: 'absolute', left: 0, right: 0, top: 8, display: 'flex', justifyContent: 'space-between', padding: '0 10px'}}>
              {new Array(9).fill(0).map((_, i) => (
                <div key={i} style={{width: 2, height: 8, background: 'rgba(255,252,246,0.35)'}} />
              ))}
            </div>
          </PhotoFrame>

          {/* sparkles */}
          {[
            {x: -34, y: 120, d: 0},
            {x: 480, y: 70, d: 3},
            {x: 508, y: 330, d: 6},
            {x: -26, y: 430, d: 9},
            {x: 240, y: -26, d: 5},
          ].map((sp, i) => (
            <Sparkle
              key={i}
              size={i === 2 ? 34 : 24}
              color={i % 2 === 0 ? COLORS.gold : COLORS.coral}
              progress={Math.max(0, Math.min(1, sparkleP * 1.4 - sp.d * 0.04))}
              style={{position: 'absolute', left: sp.x, top: sp.y}}
            />
          ))}

          <div
            style={{
              position: 'absolute',
              right: -58,
              bottom: 74,
              transform: `scale(${real}) rotate(${-7 + real * 7}deg)`,
              opacity: real,
              padding: '14px 26px',
              borderRadius: 12,
              background: COLORS.coral,
              color: COLORS.paper,
              fontFamily: FONTS.bengali,
              fontSize: 30,
              fontWeight: 700,
              boxShadow: '0 22px 40px -20px rgba(0,0,0,0.7)',
            }}
          >
            একদম রিয়েল
            <div
              style={{
                fontFamily: FONTS.latin,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2.6,
                opacity: 0.8,
                marginTop: 2,
              }}
            >
              AI GENERATED BACKDROP
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 100,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            opacity: springAt(f, 6, 'ui'),
          }}
        >
          <span style={{fontFamily: FONTS.latin, fontSize: 20, fontWeight: 500, letterSpacing: 2, color: 'rgba(255,252,246,0.5)'}}>03</span>
          <span style={{width: 64, height: 2, background: 'rgba(255,252,246,0.2)'}} />
          <span style={{fontFamily: FONTS.latin, fontSize: 20, fontWeight: 700, letterSpacing: 2, color: COLORS.paper}}>03</span>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 120,
            bottom: 84,
            fontFamily: FONTS.latin,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 4,
            color: 'rgba(255,252,246,0.28)',
            opacity: springAt(f, 30, 'ui'),
          }}
        >
          PROMPT → BACKDROP → REALITY
        </div>
      </div>
    </AbsoluteFill>
  );
};
