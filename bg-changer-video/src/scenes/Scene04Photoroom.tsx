import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Atmosphere} from '../components/Atmosphere';
import {Browser} from '../components/UI';
import {Checker, Subject} from '../components/PhotoFrame';
import {BusyRoomWide, Dubai, Office, WhiteStudio} from '../components/Landscapes';
import {Annotation, Eyebrow, Ghost, Words} from '../components/Typography';
import {COLORS, FONTS, TIMING} from '../theme';
import {camera, progress, springAt} from '../utils/anim';

const S = TIMING.scenes.photoroom;
const DUR = S.end - S.start;
const L = {
  url: TIMING.cues.photoroomUrl - S.start,
  removed: TIMING.cues.anyBackground - S.start,
  three: TIMING.cues.threeBackgrounds - S.start,
};

const SELECTED = (f: number) => {
  if (f < L.three) return -1;
  if (f < L.three + 22) return 0;
  if (f < L.three + 44) return 1;
  return 2;
};

const SWATCHES = [
  {label: 'দুবাই', Scene: Dubai},
  {label: 'অফিস', Scene: Office},
  {label: 'সাদা', Scene: WhiteStudio},
];

export const Scene04Photoroom: React.FC = () => {
  const f = useCurrentFrame();
  const browserIn = springAt(f, 1, 'heavy');
  const removed = progress(f, L.removed, 14);
  const selected = SELECTED(f);
  const urlChars = Math.floor(Math.max(0, f - (L.url - 8)) * 0.5);

  const bgOpacity = (index: number) => {
    if (selected === -1) return 0;
    const appeared = progress(f, L.three + index * 22, 12);
    return selected === index ? appeared : 0;
  };

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Atmosphere glow={{x: 30, y: 28, color: 'rgba(239,90,60,0.14)', size: 1200}} />

      <div style={{position: 'absolute', inset: 0, transform: camera(f, DUR, 1.03, 1, 10)}}>
        <Ghost text="02" size={300} style={{position: 'absolute', left: -26, top: 620, color: 'rgba(25,20,16,0.055)'}} />

        <div style={{position: 'absolute', left: 120, top: 132, width: 650}}>
          <Eyebrow delay={2} lineColor={COLORS.teal}>
            TOOL 02 · PHOTOROOM
          </Eyebrow>

          <div style={{marginTop: 34}}>
            <Words text="দ্বিতীয়টা," size={46} delay={4} weight={600} color={COLORS.inkSoft} />
          </div>
          <div style={{marginTop: 4}}>
            <Words text="Photoroom" size={108} delay={8} font={FONTS.latin} />
          </div>

          <div style={{marginTop: 38, width: 600}}>
            <Words
              text="ব্যাকগ্রাউন্ড রিমুভ করে"
              size={40}
              delay={L.removed}
              weight={500}
              color={COLORS.inkSoft}
            />
            <Words
              text="যেকোনো ব্যাকগ্রাউন্ড লাগাও"
              size={40}
              delay={L.removed + 8}
              weight={700}
            />
          </div>

          <div style={{marginTop: 34}}>
            <Annotation delay={L.removed + 16} label="দুবাই · অফিস · সাদা" />
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 832,
            top: 168,
            opacity: Math.min(1, browserIn * 1.6),
            transform: `translateY(${(1 - browserIn) * 44}px) scale(${0.97 + browserIn * 0.03})`,
          }}
        >
          <Browser url="photoroom.com" typedChars={Math.min(urlChars, 13)} width={800} height={610}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: '#F1E9DA',
              }}
            />
            {/* preview */}
            <div
              style={{
                position: 'absolute',
                left: 46,
                top: 40,
                width: 708,
                height: 430,
                borderRadius: 12,
                overflow: 'hidden',
                boxShadow: '0 24px 44px -26px rgba(40,28,16,0.5)',
              }}
            >
              <div style={{position: 'absolute', inset: 0, opacity: 1 - removed}}>
                <BusyRoomWide />
              </div>
              <Checker size={30} style={{opacity: removed}} />
              {SWATCHES.map(({Scene}, i) => (
                <div key={i} style={{position: 'absolute', inset: 0, opacity: bgOpacity(i)}}>
                  <Scene />
                </div>
              ))}

              <Subject
                height="84%"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '48%',
                  transform: 'translateX(-50%)',
                  opacity: 0.4 + removed * 0.6,
                }}
              />

              <div style={{position: 'absolute', left: 20, top: 18, display: 'flex', gap: 8}}>
                <span
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(255,252,246,0.92)',
                    fontFamily: FONTS.latin,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: COLORS.ink,
                  }}
                >
                  {removed > 0.4 ? 'CUTOUT' : 'ORIGINAL'}
                </span>
              </div>

              <div
                style={{
                  position: 'absolute',
                  right: 18,
                  bottom: 16,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: COLORS.ink,
                  color: COLORS.paper,
                  fontFamily: FONTS.bengali,
                  fontSize: 17,
                  fontWeight: 600,
                  opacity: removed,
                }}
              >
                {selected === -1 ? 'ব্যাকগ্রাউন্ড রিমুভড' : `ব্যাকগ্রাউন্ড · ${SWATCHES[selected].label}`}
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 22,
                display: 'flex',
                justifyContent: 'center',
                gap: 10,
                opacity: springAt(f, 20, 'ui'),
              }}
            >
              {['REMOVE', 'REPLACE', 'EXPORT'].map((s, i) => (
                <span
                  key={s}
                  style={{
                    padding: '6px 16px',
                    borderRadius: 999,
                    border: `1px solid ${COLORS.line}`,
                    background: i === 1 && removed > 0.4 ? COLORS.coral : 'transparent',
                    color: i === 1 && removed > 0.4 ? COLORS.paper : COLORS.inkFaint,
                    fontFamily: FONTS.latin,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 2,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </Browser>
        </div>

        {/* background swatches */}
        <div style={{position: 'absolute', left: 832, top: 806, display: 'flex', gap: 18}}>
          {SWATCHES.map(({label, Scene}, i) => {
            const appear = springAt(f, L.three + i * 4, 'ui');
            const isSel = selected === i;
            return (
              <div
                key={label}
                style={{
                  width: 254,
                  height: 132,
                  opacity: appear,
                  transform: `translateY(${(1 - appear) * 26}px)`,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: COLORS.bgDeep,
                    border: `1px solid rgba(25,20,16,0.14)`,
                    boxShadow: isSel ? `0 0 0 3px ${COLORS.coral}, 0 16px 30px -18px rgba(40,28,16,0.55)` : '0 12px 26px -20px rgba(40,28,16,0.5)',
                    transform: `scale(${isSel ? 1.04 : 1})`,
                  }}
                >
                  <Scene />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: 10,
                    bottom: 10,
                    padding: '4px 12px',
                    borderRadius: 999,
                    background: isSel ? COLORS.coral : 'rgba(255,252,246,0.94)',
                    color: isSel ? COLORS.paper : COLORS.ink,
                    fontFamily: FONTS.bengali,
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  {label}
                </div>
              </div>
            );
          })}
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
          <span style={{fontFamily: FONTS.latin, fontSize: 20, fontWeight: 700, letterSpacing: 2, color: COLORS.ink}}>02</span>
          <span style={{width: 64, height: 2, background: COLORS.line}} />
          <span style={{fontFamily: FONTS.latin, fontSize: 20, fontWeight: 500, letterSpacing: 2, color: COLORS.inkFaint}}>03</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
