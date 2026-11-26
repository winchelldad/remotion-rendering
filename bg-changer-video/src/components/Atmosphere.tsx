import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {seeded} from '../utils/anim';

type Props = {
  variant?: 'light' | 'dark';
  /** Subtle accent glow position, in percent. */
  glow?: {x: number; y: number; color: string; size?: number};
  dust?: boolean;
  grid?: boolean;
  children?: React.ReactNode;
};

/**
 * Shared atmosphere layer: paper tone, faint editorial grid, soft light,
 * static grain and slow floating dust. Frame-driven, never CSS-animated.
 */
export const Atmosphere: React.FC<Props> = ({
  variant = 'light',
  glow,
  dust = true,
  grid = true,
  children,
}) => {
  const dark = variant === 'dark';
  const base = dark ? COLORS.dark : COLORS.bg;
  return (
    <AbsoluteFill style={{backgroundColor: base, overflow: 'hidden'}}>
      {/* soft ambient light */}
      {glow ? (
        <div
          style={{
            position: 'absolute',
            left: `${glow.x}%`,
            top: `${glow.y}%`,
            width: glow.size ?? 1100,
            height: glow.size ?? 1100,
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, ${glow.color} 0%, transparent 68%)`,
            opacity: dark ? 0.5 : 0.62,
          }}
        />
      ) : null}

      {grid ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(to right, ${
              dark ? 'rgba(255,252,246,0.045)' : COLORS.lineSoft
            } 1px, transparent 1px), linear-gradient(to bottom, ${
              dark ? 'rgba(255,252,246,0.045)' : COLORS.lineSoft
            } 1px, transparent 1px)`,
            backgroundSize: '96px 96px',
            maskImage:
              'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)',
          }}
        />
      ) : null}

      {/* paper texture: fine dot grain (deterministic, cheap, no filter banding) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: dark ? 0.16 : 0.1,
          backgroundImage: dark
            ? 'radial-gradient(rgba(255,252,246,0.5) 0.7px, transparent 0.8px), radial-gradient(rgba(255,252,246,0.32) 0.6px, transparent 0.7px)'
            : 'radial-gradient(rgba(74,56,36,0.55) 0.7px, transparent 0.8px), radial-gradient(rgba(74,56,36,0.3) 0.6px, transparent 0.7px)',
          backgroundSize: '5px 5px, 7px 7px',
          backgroundPosition: '0 0, 3px 4px',
          mixBlendMode: dark ? 'screen' : 'multiply',
        }}
      />

      {dust ? <Dust dark={dark} /> : null}

      {/* vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: dark
            ? 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)'
            : 'radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(72,54,34,0.14) 100%)',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

const DUST_COUNT = 26;

const Dust: React.FC<{dark: boolean}> = ({dark}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {new Array(DUST_COUNT).fill(0).map((_, i) => {
        const x = seeded(i + 1) * 100;
        const baseY = seeded(i + 21) * 100;
        const speed = 0.05 + seeded(i + 41) * 0.1;
        const y = (baseY - (frame * speed) / 12 + 100) % 100;
        const size = 1.5 + seeded(i + 61) * 3;
        const opacity = 0.16 + seeded(i + 81) * 0.24;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: '50%',
              background: dark ? COLORS.goldSoft : '#8B7A5F',
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
