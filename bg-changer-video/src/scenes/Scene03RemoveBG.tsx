import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {Browser, Stopwatch, ToolTag} from '../components/UI';
import {Checker, Cursor, Subject} from '../components/PhotoFrame';
import {BusyRoom} from '../components/Landscapes';
import {Annotation, Eyebrow, Ghost, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {CLAMP, camera, progress, springAt} from '../utils/anim';

const S = TIMING.scenes.removebg;
const DUR = S.end - S.start;

// local cues (scene starts at 4.79s)
const L = {
  url: TIMING.cues.removebgUrl - S.start,
  upload: TIMING.cues.upload - S.start,
  gone: TIMING.cues.gone - S.start,
  oneSecond: TIMING.cues.oneSecond - S.start,
};

const BR_X = 392;
const BR_Y = 238;
const BR_W = 1136;
const BR_H = 596;

export const Scene03RemoveBG: React.FC = () => {
  const f = useCurrentFrame();

  const browserIn = springAt(f, 1, 'heavy');
  const urlChars = Math.floor(Math.max(0, f - (L.url - 8)) * 0.62);
  const photoIn = springAt(f, L.upload, 'settle');
  const gone = progress(f, L.gone, 12);
  const scanP = progress(f, L.upload + 12, 22, (t) => t);
  const scanning = f >= L.upload + 12 && f <= L.upload + 34;
  const timerP = progress(f, L.oneSecond, 24);

  // cursor route: idle → url bar → upload zone
  const cx = interpolate(
    f,
    [40, 64, 78, 80, 106, 116],
    [1320, 700, 560, 560, 690, 700],
    {...CLAMP},
  );
  const cy = interpolate(
    f,
    [40, 64, 78, 80, 106, 116],
    [830, 360, 268, 268, 566, 578],
    {...CLAMP},
  );
  const clickUrl = progress(f, 78, 10);
  const clickUpload = progress(f, L.upload - 2, 10);

  const subjectIn = springAt(f, L.gone + 4, 'pop');

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere glow={{x: 70, y: 22, color: 'rgba(217,164,65,0.2)', size: 1150}} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.025, 1, 6)}}>
        <Ghost
          text="01"
          size={330}
          style={{position: 'absolute', left: 1652, top: 12, color: 'rgba(25,20,16,0.06)'}}
        />

        <div style={{position: 'absolute', left: 120, top: 92, width: 1300}}>
          <Eyebrow delay={2}>TOOL 01 · REMOVE.BG</Eyebrow>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 16}}>
            <Words text="প্রথমে যাও" size={52} delay={5} weight={600} />
            <Words
              text="remove.bg"
              size={52}
              delay={9}
              font={FONTS.latin}
              weight={700}
              color={COLORS.coral}
            />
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
          <span style={{fontFamily: FONTS.latin, fontSize: 20, fontWeight: 700, letterSpacing: 2, color: COLORS.ink}}>
            01
          </span>
          <span style={{width: 64, height: 2, background: COLORS.line}} />
          <span style={{fontFamily: FONTS.latin, fontSize: 20, fontWeight: 500, letterSpacing: 2, color: COLORS.inkFaint}}>
            03
          </span>
        </div>

        <div
          style={{
            position: 'absolute',
            left: BR_X,
            top: BR_Y,
            opacity: Math.min(1, browserIn * 1.6),
            transform: `translateY(${(1 - browserIn) * 46}px) scale(${0.965 + browserIn * 0.035})`,
          }}
        >
          <Browser url="remove.bg" typedChars={Math.min(urlChars, 9)} width={BR_W} height={BR_H}>
            {/* upload panel */}
            <div
              style={{
                position: 'absolute',
                left: 44,
                top: 40,
                width: 452,
                height: 470,
                borderRadius: 16,
                background: '#FBF5EA',
                border: `2px dashed ${COLORS.line}`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 22,
                  fontFamily: FONTS.latin,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: COLORS.inkFaint,
                }}
              >
                UPLOAD
              </div>

              {/* empty state */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 18,
                  opacity: (1 - photoIn) * (f > L.upload - 8 ? 1 : 0.85),
                }}
              >
                <svg width="62" height="62" viewBox="0 0 62 62">
                  <circle cx="31" cy="31" r="30" fill={COLORS.paper} stroke={COLORS.line} strokeWidth="2" />
                  <path d="M31 20 V40 M21 30 H41" stroke={COLORS.ink} strokeWidth="3.4" strokeLinecap="round" />
                </svg>
                <div style={{fontFamily: FONTS.bengali, fontSize: 24, fontWeight: 600, color: COLORS.inkSoft}}>
                  ছবি আপলোড করো
                </div>
              </div>

              {/* uploaded photo */}
              <div
                style={{
                  position: 'absolute',
                  left: 111,
                  top: 78,
                  width: 230,
                  height: 310,
                  borderRadius: 10,
                  overflow: 'hidden',
                  opacity: Math.min(1, photoIn * 1.5),
                  transform: `translateY(${(1 - photoIn) * -60}px) scale(${0.9 + photoIn * 0.1})`,
                  boxShadow: '0 18px 30px -16px rgba(40,28,16,0.5)',
                }}
              >
                <div style={{position: 'absolute', inset: 0, opacity: 1 - gone * 0.12}}>
                  <BusyRoom />
                </div>
                <Subject height="84%" style={{position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)'}} />
                {scanning ? (
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: `${scanP * 100}%`,
                      height: 52,
                      transform: 'translateY(-50%)',
                      background:
                        'linear-gradient(to bottom, rgba(239,90,60,0) 0%, rgba(239,90,60,0.36) 60%, rgba(239,90,60,0.9) 100%)',
                      borderBottom: `2px solid ${COLORS.coral}`,
                    }}
                  />
                ) : null}
              </div>

              <div
                style={{
                  position: 'absolute',
                  bottom: 22,
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  fontFamily: FONTS.latin,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: COLORS.inkFaint,
                  opacity: photoIn,
                }}
              >
                ORIGINAL · JPG
              </div>
            </div>

            {/* arrow */}
            <div
              style={{
                position: 'absolute',
                left: 510,
                top: 244,
                opacity: springAt(f, 40, 'ui'),
              }}
            >
              <svg width="72" height="54" viewBox="0 0 72 54">
                <path d="M6 27 H54" stroke={COLORS.line} strokeWidth="3" strokeLinecap="round" strokeDasharray="7 9" />
                <path d="M44 15 L58 27 L44 39" fill="none" stroke={COLORS.coral} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* result panel */}
            <div
              style={{
                position: 'absolute',
                right: 40,
                top: 40,
                width: 552,
                height: 470,
                borderRadius: 16,
                background: '#F1E9DA',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 22,
                  fontFamily: FONTS.latin,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: COLORS.inkFaint,
                }}
              >
                RESULT
              </div>

              <div
                style={{
                  position: 'absolute',
                  left: 126,
                  top: 70,
                  width: 300,
                  height: 352,
                  borderRadius: 10,
                  overflow: 'hidden',
                  background: '#E7DFD2',
                  boxShadow: 'inset 0 0 0 1px rgba(25,20,16,0.06)',
                }}
              >
                <Checker size={30} style={{opacity: gone}} />
                {gone > 0.02 ? (
                  <Subject
                    height="86%"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: '50%',
                      transform: `translateX(-50%) scale(${0.92 + subjectIn * 0.08})`,
                      opacity: gone,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'grid',
                      placeItems: 'center',
                      fontFamily: FONTS.latin,
                      fontSize: 40,
                      color: 'rgba(25,20,16,0.14)',
                    }}
                  >
                    —
                  </div>
                )}
              </div>

              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 18,
                  textAlign: 'center',
                  fontFamily: FONTS.latin,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: COLORS.teal,
                  opacity: gone,
                }}
              >
                ✓ BACKGROUND REMOVED
              </div>
            </div>

            <Cursor
              style={{
                left: cx - BR_X,
                top: cy - BR_Y,
                transform: `scale(${1 - clickUrl * 0.12 - clickUpload * 0.12})`,
                opacity: 1 - progress(f, L.upload + 20, 12),
              }}
            />
          </Browser>
        </div>

        {/* annotations below */}
        <div style={{position: 'absolute', left: 420, top: 872}}>
          <Annotation delay={L.upload} label="ছবি আপলোড করো" />
        </div>

        <div style={{position: 'absolute', left: 905, top: 900}}>
          <Annotation delay={L.gone} label="ব্যাকগ্রাউন্ড একদম গায়েব" color={COLORS.teal} />
        </div>

        <div
          style={{
            position: 'absolute',
            left: 1388,
            top: 858,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            opacity: springAt(f, L.oneSecond, 'ui'),
            transform: `translateY(${(1 - springAt(f, L.oneSecond, 'ui')) * 10}px)`,
          }}
        >
          <Stopwatch size={104} progress={timerP} label="1s" />
          <div>
            <div style={{fontFamily: FONTS.bengali, fontSize: 30, fontWeight: 700, color: COLORS.ink}}>এক সেকেন্ডে</div>
            <div style={{fontFamily: FONTS.latin, fontSize: 14, fontWeight: 700, letterSpacing: 2, color: COLORS.inkFaint, marginTop: 4}}>
              SPEED TEST
            </div>
          </div>
        </div>

        <div style={{position: 'absolute', left: 120, top: 872, opacity: springAt(f, 30, 'ui')}}>
          <ToolTag label="remove.bg" index="1" delay={30} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
