import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {COLORS, TIMING} from '../theme';
import {inProgress, progress} from '../utils/anim';

type Kind = 'iris' | 'panels' | 'wipe' | 'dark-shutter' | 'sweep' | 'fold';

const DUR = 22;

const Transition: React.FC<{kind: Kind; at: number}> = ({kind, at}) => {
  const frame = useCurrentFrame();
  const half = DUR / 2;

  if (kind === 'iris') {
    const grow = progress(frame, 0, half, (t) => t * t);
    const shrink = progress(frame, half, half);
    const covered = frame < half;
    const r = covered ? grow * 1250 : (1 - shrink) * 1250;
    return (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div
          style={{
            width: r * 2,
            height: r * 2,
            borderRadius: '50%',
            background: COLORS.coral,
            opacity: covered ? 1 : 0.96,
            transform: 'translate(260px, 180px)',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (kind === 'panels') {
    const cols = 6;
    return (
      <AbsoluteFill style={{display: 'flex'}}>
        {new Array(cols).fill(0).map((_, i) => {
          const delay = i * 1.1;
          const p = progress(frame, delay, half - 4);
          const exit = progress(frame, half + delay * 0.6, half - 4, (t) => t * t);
          const y = frame < half ? (1 - p) * 110 : -exit * 110;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: '100%',
                background: i % 3 === 1 ? COLORS.paper : COLORS.bg,
                transform: `translateY(${y}%)`,
                borderRight: `1px solid ${COLORS.lineSoft}`,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (kind === 'wipe') {
    const p = progress(frame, 0, DUR, (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2));
    return (
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: '55%',
            left: `${-55 + p * 210}%`,
            background: COLORS.paper,
            boxShadow: '0 0 80px rgba(40,28,16,0.2)',
            transform: 'skewX(-6deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: '14%',
            left: `${-14 + p * 210}%`,
            background: COLORS.coral,
            opacity: 0.9,
            transform: 'skewX(-6deg)',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (kind === 'dark-shutter') {
    const close = inProgress(frame, 0, half);
    const open = inProgress(frame, half, half);
    const amount = frame < half ? close : 1 - open;
    return (
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: COLORS.dark,
            clipPath: `inset(0 0 ${50 - amount * 50}% 0)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: COLORS.dark,
            clipPath: `inset(${50 + amount * 50}% 0 0 0)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            height: Math.max(2, 4 * (1 - amount)),
            background: COLORS.coral,
            transform: 'translateY(-50%)',
            opacity: amount > 0.02 && amount < 0.98 ? 1 : 0,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (kind === 'sweep') {
    const p = progress(frame, 0, DUR, (t) => t * t * (3 - 2 * t));
    return (
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            bottom: '-30%',
            width: '38%',
            left: `${-40 + p * 160}%`,
            background: `linear-gradient(100deg, transparent 0%, ${COLORS.goldSoft} 30%, ${COLORS.paper} 50%, ${COLORS.goldSoft} 70%, transparent 100%)`,
            transform: 'skewX(-14deg)',
            opacity: 0.92,
          }}
        />
      </AbsoluteFill>
    );
  }

  // fold
  const p = progress(frame, 0, DUR, (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2));
  return (
    <AbsoluteFill style={{perspective: 1600}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: COLORS.paper,
          transformOrigin: 'top center',
          transform: `rotateX(${p * 92}deg)`,
          opacity: 1 - p * 0.15,
          boxShadow: '0 40px 80px rgba(40,28,16,0.35)',
        }}
      />
    </AbsoluteFill>
  );
};

const LIST: {at: number; kind: Kind}[] = [
  {at: TIMING.scenes.promise.start, kind: 'iris'},
  {at: TIMING.scenes.removebg.start, kind: 'wipe'},
  {at: TIMING.scenes.photoroom.start, kind: 'panels'},
  {at: TIMING.scenes.picsart.start, kind: 'dark-shutter'},
  {at: TIMING.scenes.free.start, kind: 'sweep'},
  {at: TIMING.scenes.cta.start, kind: 'fold'},
];

/** Full-frame storytelling transitions, layered above the scenes. */
export const SceneTransitions: React.FC = () => (
  <>
    {LIST.map((t) => (
      <Sequence key={t.at} from={Math.max(0, t.at - DUR / 2)} durationInFrames={DUR}>
        <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
          <Transition kind={t.kind} at={t.at} />
        </AbsoluteFill>
      </Sequence>
    ))}
  </>
);
