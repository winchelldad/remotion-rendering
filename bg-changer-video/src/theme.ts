import { Easing } from 'remotion';

export const FPS = 30;

/** Voiceover is supplied in public/voiceover.mp3 and baked into the render. */
export const VOICEOVER = {preview: true, render: true};

/** Art direction: "Warm Editorial Studio" — a photography-print look. */
export const COLORS = {
  bg: '#F3EDE3',
  bgDeep: '#E9E0D2',
  paper: '#FFFCF6',
  ink: '#191410',
  inkSoft: '#5E5548',
  inkFaint: '#9C9182',
  coral: '#EF5A3C',
  coralDeep: '#C33F26',
  coralSoft: '#F9C6B8',
  teal: '#0E6F69',
  tealSoft: '#BBD9D3',
  gold: '#D9A441',
  goldSoft: '#F0D9A8',
  line: 'rgba(25,20,16,0.14)',
  lineSoft: 'rgba(25,20,16,0.07)',
  checkerA: '#DED5C7',
  checkerB: '#F7F1E7',
  white: '#FFFFFF',
  dark: '#15110E',
} as const;

export const FONTS = {
  bengali: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
  latin: "'Space Grotesk', 'Hind Siliguri', sans-serif",
} as const;

/** All easing lives here. */
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  outSoft: Easing.bezier(0.22, 0.9, 0.28, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  linear: Easing.linear,
} as const;

/** Spring presets — deliberately varied, never one-size-fits-all. */
export const SPRINGS = {
  /** Big set pieces: controlled, almost no bounce. */
  heavy: { damping: 200, mass: 1.1, stiffness: 90 },
  /** Medium objects: a whisper of overshoot. */
  settle: { damping: 30, stiffness: 130, mass: 0.9 },
  /** Small UI: quick and responsive. */
  ui: { damping: 34, stiffness: 320, mass: 0.55 },
  /** Type: fast entry, minimal bounce. */
  type: { damping: 42, stiffness: 180, mass: 0.7 },
  /** Playful accent for stamps / swatches. */
  pop: { damping: 14, stiffness: 190, mass: 0.6 },
} as const;

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 24,
  xl: 34,
  pill: 999,
} as const;

export const SHADOW = {
  print: '0 30px 60px -22px rgba(50,38,24,0.45), 0 8px 18px -8px rgba(50,38,24,0.25)',
  soft: '0 18px 40px -20px rgba(50,38,24,0.32)',
  lift: '0 40px 80px -30px rgba(40,28,16,0.5)',
  ui: '0 10px 24px -14px rgba(40,28,16,0.35)',
} as const;

/** Scene boundaries derived from BG.srt (seconds → frames @30fps). */
export const sec = (s: number) => Math.round(s * FPS);

export const TIMING = {
  /** Voiceover is 46.60s — keep the audio tail intact. */
  totalFrames: sec(46.6),
  scenes: {
    hook: {start: sec(0), end: sec(2.21)},
    promise: {start: sec(2.21), end: sec(4.79)},
    removebg: {start: sec(4.79), end: sec(12.84)},
    photoroom: {start: sec(12.84), end: sec(22.37)},
    picsart: {start: sec(22.37), end: sec(32.27)},
    free: {start: sec(32.27), end: sec(40.19)},
    cta: {start: sec(40.19), end: sec(46.33)},
  },
  cues: {
    hook: 0,
    promise: sec(2.21),
    removebgIntro: sec(4.79),
    removebgUrl: sec(7.16),
    upload: sec(8.72),
    gone: sec(9.84),
    oneSecond: sec(11.6),
    photoroomIntro: sec(12.84),
    photoroomUrl: sec(14.64),
    anyBackground: sec(16.03),
    threeBackgrounds: sec(19.22),
    picsartIntro: sec(22.37),
    picsartName: sec(23.46),
    picsartPrompt: sec(24.77),
    look: sec(27.5),
    tajAppears: sec(28.25),
    real: sec(30.77),
    remember: sec(32.27),
    freeLimits: sec(33.15),
    picsartFree: sec(38.16),
    comment: sec(40.19),
    linkSent: sec(43.09),
    follow: sec(44.29),
  },
} as const;
