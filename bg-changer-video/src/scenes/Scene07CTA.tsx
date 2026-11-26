import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {PaperPlane} from '../components/UI';
import {Eyebrow, Ghost, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {camera, progress, springAt} from '../utils/anim';

const S = TIMING.scenes.cta;
const DUR = S.end - S.start;
const L = {
  link: TIMING.cues.linkSent - S.start,
  follow: TIMING.cues.follow - S.start,
};

const CURTAIN = 104;

export const Scene07CTA: React.FC = () => {
  const f = useCurrentFrame();
  const cardIn = springAt(f, 4, 'heavy');
  const typed = progress(f, 16, 14);
  const press = progress(f, L.link - 8, 10);
  const plane = progress(f, L.link, 26);
  const logo = springAt(f, CURTAIN + 8, 'heavy');
  const followFill = progress(f, L.follow + 8, 24);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere glow={{x: 76, y: 62, color: 'rgba(239,90,60,0.18)', size: 1200}} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.02, 1, 8)}}>
        {/* ---------- phase A : comment ---------- */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 1 - progress(f, CURTAIN, 12),
            transform: `translateY(${-progress(f, CURTAIN, 12) * 34}px)`,
          }}
        >
          <Ghost text="BG" size={420} style={{position: 'absolute', left: -50, bottom: -70, color: 'rgba(25,20,16,0.05)'}} />

          <div style={{position: 'absolute', left: 120, top: 214, width: 940}}>
            <Eyebrow delay={2}>COMMENT · GET THE LINK</Eyebrow>
            <div style={{marginTop: 30}}>
              <Words text="লিংক লাগলে" size={78} delay={4} />
              <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
                <Words text="কমেন্টে" size={78} delay={9} />
                <Words text="BG" size={112} delay={13} font={FONTS.latin} color={COLORS.coral} />
                <Words text="লিখো" size={78} delay={17} />
              </div>
            </div>

            <div
              style={{
                marginTop: 38,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                opacity: springAt(f, L.link, 'ui'),
                transform: `translateY(${(1 - springAt(f, L.link, 'ui')) * 12}px)`,
              }}
            >
              <div style={{width: 44, height: 3, background: COLORS.teal, borderRadius: 2}} />
              <span style={{fontFamily: FONTS.bengali, fontSize: 27, fontWeight: 600, color: COLORS.teal}}>
                লিংক পাঠিয়ে দিচ্ছি
              </span>
            </div>
          </div>

          {/* comment card */}
          <div
            style={{
              position: 'absolute',
              left: 1170,
              top: 268,
              width: 610,
              opacity: Math.min(1, cardIn * 1.5),
              transform: `translateY(${(1 - cardIn) * 54}px) rotate(${-2 + cardIn * 1.2}deg)`,
            }}
          >
            <div
              style={{
                borderRadius: 22,
                background: COLORS.paper,
                boxShadow: '0 46px 80px -40px rgba(40,28,16,0.6)',
                border: `1px solid ${COLORS.lineSoft}`,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: 54,
                  background: COLORS.ink,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 22px',
                  gap: 10,
                }}
              >
                <div style={{width: 8, height: 8, borderRadius: '50%', background: COLORS.coral}} />
                <span style={{fontFamily: FONTS.latin, fontSize: 12, fontWeight: 700, letterSpacing: 3, color: 'rgba(255,252,246,0.7)'}}>
                  LIVE COMMENTS
                </span>

              </div>

              <div style={{padding: '26px 24px 30px'}}>
                <div style={{display: 'flex', gap: 14}}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: '50%',
                      background: `linear-gradient(140deg, ${COLORS.coral}, ${COLORS.gold})`,
                      display: 'grid',
                      placeItems: 'center',
                      color: COLORS.paper,
                      fontFamily: FONTS.bengali,
                      fontSize: 20,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    তু
                  </div>
                  <div style={{flex: 1}}>
                    <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
                      <span style={{fontFamily: FONTS.bengali, fontSize: 17, fontWeight: 700, color: COLORS.ink}}>তুমি</span>
                      <span style={{fontFamily: FONTS.latin, fontSize: 11, letterSpacing: 1, color: COLORS.inkFaint}}>NOW</span>
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        display: 'inline-flex',
                        alignItems: 'center',
                        minWidth: 96,
                        padding: '12px 22px',
                        borderRadius: '6px 18px 18px 18px',
                        background: COLORS.bgDeep,
                        fontFamily: FONTS.latin,
                        fontSize: 30,
                        fontWeight: 700,
                        letterSpacing: 1,
                        color: COLORS.coral,
                        overflow: 'hidden',
                      }}
                    >
                      <span style={{width: typed * 60, overflow: 'hidden', display: 'inline-block', whiteSpace: 'nowrap'}}>BG</span>
                      <span
                        style={{
                          width: 2.5,
                          height: 30,
                          background: COLORS.coral,
                          display: 'inline-block',
                          marginLeft: 2,
                          opacity: typed > 0.95 ? 0.25 : 1,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div style={{height: 1, background: COLORS.lineSoft, margin: '24px 0 16px'}} />

                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <div
                    style={{
                      flex: 1,
                      height: 50,
                      borderRadius: 999,
                      border: `1px solid ${COLORS.line}`,
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 18px',
                      fontFamily: FONTS.bengali,
                      fontSize: 17,
                      color: COLORS.inkFaint,
                    }}
                  >
                    আপনার কমেন্ট লিখুন…
                  </div>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: press > 0.1 ? COLORS.coral : COLORS.ink,
                      display: 'grid',
                      placeItems: 'center',
                      transform: `scale(${1 - press * 0.12})`,
                    }}
                  >
                    <PaperPlane size={22} color={COLORS.paper} />
                  </div>
                </div>
              </div>
            </div>

            {/* flying reply */}
            <div
              style={{
                position: 'absolute',
                left: 140 + plane * 420,
                top: 150 - plane * 260,
                opacity: plane > 0 ? 1 - Math.max(0, plane - 0.7) / 0.3 : 0,
                transform: `rotate(${-18 - plane * 12}deg) scale(${0.7 + plane * 0.5})`,
              }}
            >
              <PaperPlane size={64} color={COLORS.teal} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: 120,
                top: 40,
                width: 380,
                height: 300,
                borderTop: `2px dashed ${COLORS.teal}`,
                borderRight: `2px dashed ${COLORS.teal}`,
                borderRadius: 40,
                opacity: plane * 0.4,
              }}
            />
          </div>
        </div>

        {/* ---------- phase B : end card ---------- */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: progress(f, CURTAIN + 4, 12),
            transform: `translateY(${(1 - progress(f, CURTAIN + 4, 12)) * 34}px)`,
          }}
        >
          <Ghost text="BG" size={460} style={{position: 'absolute', left: -30, bottom: -90, color: 'rgba(25,20,16,0.05)'}} />
          <div
            style={{
              position: 'absolute',
              width: 720,
              height: 720,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(239,90,60,0.14) 0%, transparent 65%)',
              left: 600,
              top: 160,
            }}
          />

          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 300,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: Math.min(1, logo * 1.4),
              transform: `scale(${0.93 + logo * 0.07})`,
            }}
          >
            <Eyebrow delay={CURTAIN + 6} style={{justifyContent: 'center'}}>
              THANK YOU FOR WATCHING
            </Eyebrow>

            <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 32}}>
              <Words text="Tools-X" size={158} delay={CURTAIN + 8} font={FONTS.latin} />
              <Words text="Bangla" size={158} delay={CURTAIN + 13} font={FONTS.latin} color={COLORS.coral} />
            </div>

            <div style={{width: 560, height: 2, background: COLORS.line, marginTop: 26}} />

            <div style={{marginTop: 30}}>
              <Words
                text="ফলো দিয়ে রাখো"
                size={44}
                delay={CURTAIN + 20}
                weight={600}
                color={COLORS.inkSoft}
                align="center"
              />
            </div>

            <div
              style={{
                marginTop: 34,
                width: 320,
                height: 76,
                borderRadius: 999,
                border: `2px solid ${COLORS.ink}`,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: springAt(f, L.follow, 'ui'),
                transform: `scale(${0.94 + springAt(f, L.follow, 'ui') * 0.06})`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${followFill * 100}%`,
                  background: COLORS.coral,
                }}
              />
              <span
                style={{
                  position: 'relative',
                  fontFamily: FONTS.latin,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: followFill > 0.5 ? COLORS.paper : COLORS.ink,
                }}
              >
                {followFill > 0.5 ? 'FOLLOWED ✓' : 'FOLLOW'}
              </span>
            </div>

            <div
              style={{
                marginTop: 26,
                fontFamily: FONTS.latin,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 4,
                color: COLORS.inkFaint,
                opacity: springAt(f, L.follow + 18, 'ui'),
              }}
            >
              BG CHANGER · 3 TOOLS
            </div>
          </div>
        </div>


      </div>
    </AbsoluteFill>
  );
};
