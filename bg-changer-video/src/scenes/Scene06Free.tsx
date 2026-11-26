import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {Eyebrow, Ghost, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {camera, progress, springAt} from '../utils/anim';

const S = TIMING.scenes.free;
const DUR = S.end - S.start;
const L = {
  limits: TIMING.cues.freeLimits - S.start,
  picsart: TIMING.cues.picsartFree - S.start,
};

const FreeCard: React.FC<{
  name: string;
  accent: string;
  big: string;
  caption: string;
  delay: number;
  dark?: boolean;
  mini?: number;
}> = ({name, accent, big, caption, delay, dark = false, mini = 3}) => {
  const f = useCurrentFrame();
  const p = springAt(f, delay, 'heavy');
  const fill = progress(f, delay + 8, 18);
  return (
    <div
      style={{
        width: 520,
        height: 424,
        borderRadius: 20,
        background: dark ? COLORS.ink : COLORS.paper,
        border: `1px solid ${dark ? 'rgba(255,252,246,0.1)' : COLORS.lineSoft}`,
        boxShadow: dark
          ? '0 40px 70px -40px rgba(25,20,16,0.8)'
          : '0 34px 60px -38px rgba(45,32,18,0.55)',
        padding: 32,
        position: 'relative',
        overflow: 'hidden',
        opacity: Math.min(1, p * 1.4),
        transform: `translateY(${(1 - p) * 60}px) scale(${0.96 + p * 0.04})`,
      }}
    >
      <div style={{position: 'absolute', left: 0, top: 0, height: 7, width: `${fill * 100}%`, background: accent}} />

      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <span
          style={{
            fontFamily: FONTS.latin,
            fontSize: 30,
            fontWeight: 700,
            color: dark ? COLORS.paper : COLORS.ink,
            letterSpacing: 0,
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: FONTS.bengali,
            fontSize: 16,
            fontWeight: 600,
            color: dark ? 'rgba(255,252,246,0.6)' : COLORS.inkFaint,
            border: `1px solid ${dark ? 'rgba(255,252,246,0.18)' : COLORS.line}`,
            borderRadius: 999,
            padding: '4px 12px',
          }}
        >
          প্রতিদিন
        </span>
      </div>

      <div
        style={{
          marginTop: 28,
          fontFamily: FONTS.bengali,
          fontSize: dark ? 104 : 88,
          fontWeight: 700,
          lineHeight: 1,
          color: dark ? COLORS.goldSoft : accent,
          letterSpacing: 0,
        }}
      >
        {big}
      </div>

      <div
        style={{
          marginTop: 10,
          fontFamily: FONTS.bengali,
          fontSize: 30,
          fontWeight: 600,
          color: dark ? COLORS.paper : COLORS.ink,
        }}
      >
        {caption}
      </div>

      <div style={{marginTop: 26, display: 'flex', gap: 8}}>
        {new Array(3).fill(0).map((_, i) => {
          const on = i < mini;
          const appear = progress(f, delay + 14 + i * 5, 10);
          return (
            <div
              key={i}
              style={{
                width: 54,
                height: 66,
                borderRadius: 6,
                border: `1.5px solid ${dark ? 'rgba(255,252,246,0.22)' : COLORS.line}`,
                background: on
                  ? `linear-gradient(160deg, ${accent}33 0%, ${accent}14 100%)`
                  : 'transparent',
                opacity: 0.4 + appear * 0.6,
                display: 'grid',
                placeItems: 'center',
                transform: `translateY(${(1 - appear) * 8}px)`,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke={dark ? 'rgba(255,252,246,0.55)' : COLORS.inkSoft} strokeWidth="1.8" />
                <circle cx="9" cy="10" r="2" fill={on ? accent : 'transparent'} />
                <path d="M4 18 L10 12 L14 16 L17 13 L20 18" fill="none" stroke={on ? accent : COLORS.inkFaint} strokeWidth="1.8" />
              </svg>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          right: 24,
          bottom: 20,
          fontFamily: FONTS.latin,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2.4,
          color: dark ? 'rgba(255,252,246,0.3)' : 'rgba(25,20,16,0.25)',
        }}
      >
        FREE DAILY
      </div>
    </div>
  );
};

export const Scene06Free: React.FC = () => {
  const f = useCurrentFrame();
  const stamp = springAt(f, L.picsart + 6, 'pop');
  const ring = progress(f, L.picsart + 6, 22);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere glow={{x: 84, y: 22, color: 'rgba(14,111,105,0.16)', size: 1100}} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.025, 1, 8)}}>
        <Ghost text="FREE" size={360} style={{position: 'absolute', right: -60, bottom: -50, color: 'rgba(25,20,16,0.045)'}} />

        <div style={{position: 'absolute', left: 120, top: 96}}>
          <Eyebrow delay={2} lineColor={COLORS.gold}>
            REMEMBER · FREE LIMITS
          </Eyebrow>
          <div style={{marginTop: 20, display: 'flex', alignItems: 'flex-end', gap: 20}}>
            <Words text="মনে রাখবে" size={78} delay={4} />
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: COLORS.coral,
                marginBottom: 26,
                transform: `scale(${springAt(f, 10, 'pop')})`,
              }}
            />
          </div>
        </div>

        <div style={{position: 'absolute', left: 120, top: 306, display: 'flex', gap: 24}}>
          <FreeCard name="remove.bg" accent={COLORS.coral} big="২–৩" caption="ছবি ফ্রি" delay={L.limits} mini={3} />
          <FreeCard name="Photoroom" accent={COLORS.teal} big="২–৩" caption="ছবি ফ্রি" delay={L.limits + 6} mini={3} />

          <div style={{position: 'relative'}}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 20,
                border: '2px dashed rgba(25,20,16,0.16)',
                background: 'rgba(255,252,246,0.28)',
                display: 'grid',
                placeItems: 'center',
                opacity: Math.max(0, 1 - progress(f, L.picsart - 4, 10)),
              }}
            >
              <div style={{textAlign: 'center', color: COLORS.inkFaint}}>
                <div style={{fontFamily: FONTS.latin, fontSize: 64, fontWeight: 700, lineHeight: 1}}>03</div>
                <div style={{fontFamily: FONTS.latin, fontSize: 12, fontWeight: 700, letterSpacing: 4, marginTop: 8}}>
                  PICSART
                </div>
              </div>
            </div>
            <FreeCard
              name="Picsart"
              accent={COLORS.gold}
              big="১০০%"
              caption="শতাংশ ফ্রি"
              delay={L.picsart}
              dark
              mini={3}
            />
            <div
              style={{
                position: 'absolute',
                right: -18,
                top: -30,
                width: 150,
                height: 150,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                background: COLORS.gold,
                border: `7px solid ${COLORS.paper}`,
                boxShadow: '0 22px 40px -22px rgba(40,28,16,0.6)',
                transform: `scale(${stamp}) rotate(${-12 + stamp * 4}deg)`,
                opacity: stamp,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.bengali,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.1,
                  textAlign: 'center',
                }}
              >
                ফ্রি
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: -18,
                  borderRadius: '50%',
                  border: `2px solid ${COLORS.gold}`,
                  opacity: 0.4 * (1 - ring),
                  transform: `scale(${1 + ring * 0.5})`,
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 120,
            bottom: 74,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            opacity: springAt(f, L.limits + 20, 'ui'),
          }}
        >
          <div style={{width: 42, height: 3, background: COLORS.coral, borderRadius: 2}} />
          <span style={{fontFamily: FONTS.bengali, fontSize: 25, fontWeight: 500, color: COLORS.inkSoft}}>
            তিনটে টুল · প্রতিদিন ফ্রি
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
