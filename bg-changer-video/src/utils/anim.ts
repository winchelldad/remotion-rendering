import {interpolate, spring, Easing} from 'remotion';
import {EASE, FPS, SPRINGS} from '../theme';

type SpringPreset = keyof typeof SPRINGS;

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

/** 0→1 progress with a custom easing curve. */
export const progress = (
  frame: number,
  start: number,
  duration: number,
  easing: (t: number) => number = EASE.out,
) => {
  if (duration <= 0) return frame >= start ? 1 : 0;
  return interpolate(frame, [start, start + duration], [0, 1], {
    ...CLAMP,
    easing,
  });
};

export const outProgress = (frame: number, start: number, duration: number) =>
  progress(frame, start, duration, EASE.out);

export const inProgress = (frame: number, start: number, duration: number) =>
  progress(frame, start, duration, EASE.in);

/** Spring progress clamped to 0..1, with configurable preset. */
export const springAt = (
  frame: number,
  delay: number,
  preset: SpringPreset = 'settle',
  overrides: Partial<(typeof SPRINGS)[SpringPreset]> = {},
) =>
  spring({
    frame: frame - delay,
    fps: FPS,
    config: {...SPRINGS[preset], ...overrides},
  });

/** Range helper without boilerplate. */
export const range = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing: (t: number) => number = EASE.out,
) =>
  interpolate(frame, input, output, {
    ...CLAMP,
    easing,
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic pseudo-random in [0,1) for particles — no Math.random. */
export const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Word stagger delay: readable, narration-friendly cadence. */
export const wordDelay = (index: number, stagger = 3.2) => index * stagger;

/**
 * Camera move: slow, continuous, deterministic. Returns a transform string.
 */
export const camera = (
  frame: number,
  duration: number,
  from = 1.055,
  to = 1,
  drift = 10,
) => {
  const p = progress(frame, 0, duration, Easing.bezier(0.25, 0.1, 0.25, 1));
  const zoom = lerp(from, to, p);
  return `scale(${zoom}) translate3d(${(1 - p) * drift}px, ${(1 - p) * drift * 0.4}px, 0)`;
};
