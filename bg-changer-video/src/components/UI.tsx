import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, FONTS} from '../theme';
import {springAt} from '../utils/anim';

export const Browser: React.FC<{
  url: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  width?: number;
  height?: number;
  typedChars?: number;
  dark?: boolean;
}> = ({url, children, style, width = 1180, height = 620, typedChars, dark = false}) => {
  const shown = typedChars === undefined ? url : url.slice(0, Math.max(0, typedChars));
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 20,
        background: dark ? '#221C17' : COLORS.paper,
        boxShadow: '0 50px 100px -40px rgba(40,28,16,0.55), 0 18px 40px -24px rgba(40,28,16,0.35)',
        border: `1px solid ${dark ? 'rgba(255,252,246,0.08)' : 'rgba(25,20,16,0.08)'}`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          height: 60,
          flexShrink: 0,
          background: dark ? '#2A231D' : '#F2EADC',
          borderBottom: `1px solid ${dark ? 'rgba(255,252,246,0.08)' : COLORS.lineSoft}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 22px',
          gap: 20,
        }}
      >
        <div style={{display: 'flex', gap: 8}}>
          {[COLORS.coral, COLORS.gold, COLORS.teal].map((c) => (
            <div key={c} style={{width: 12, height: 12, borderRadius: '50%', background: c, opacity: 0.85}} />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            maxWidth: 560,
            height: 36,
            borderRadius: 999,
            background: dark ? '#1B1611' : COLORS.paper,
            border: `1px solid ${dark ? 'rgba(255,252,246,0.09)' : COLORS.line}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 18px',
            fontFamily: FONTS.latin,
            fontSize: 17,
            fontWeight: 500,
            color: dark ? '#D8CCBC' : COLORS.inkSoft,
            letterSpacing: 0,
          }}
        >
          <svg width="13" height="16" viewBox="0 0 13 16">
            <rect x="1.5" y="6.5" width="10" height="8.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M4 6.5 V5 a2.5 2.5 0 0 1 5 0 V6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span>{shown}</span>
          {typedChars !== undefined && shown.length < url.length ? (
            <span style={{width: 2, height: 16, background: COLORS.coral, display: 'inline-block'}} />
          ) : null}
        </div>
        <div style={{display: 'flex', gap: 6, marginLeft: 'auto'}}>
          <div style={{width: 26, height: 3, borderRadius: 2, background: dark ? '#5B4E40' : COLORS.line}} />
          <div style={{width: 18, height: 3, borderRadius: 2, background: dark ? '#5B4E40' : COLORS.line}} />
        </div>
      </div>
      <div style={{position: 'relative', flex: 1, overflow: 'hidden'}}>{children}</div>
    </div>
  );
};

export const ToolTag: React.FC<{
  label: string;
  index?: string;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({label, index, color = COLORS.coral, delay = 0, style}) => {
  const frame = useCurrentFrame();
  const p = springAt(frame, delay, 'ui');
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 16px 8px 8px',
        borderRadius: 999,
        background: COLORS.paper,
        border: `1px solid ${COLORS.line}`,
        boxShadow: '0 8px 18px -12px rgba(40,28,16,0.4)',
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        ...style,
      }}
    >
      {index ? (
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: color,
            color: COLORS.paper,
            display: 'grid',
            placeItems: 'center',
            fontFamily: FONTS.latin,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {index}
        </span>
      ) : null}
      <span style={{fontFamily: FONTS.latin, fontSize: 17, fontWeight: 700, letterSpacing: 0.4, color: COLORS.ink}}>
        {label}
      </span>
    </div>
  );
};

export const TypedText: React.FC<{
  text: string;
  start: number;
  cps?: number;
  style?: React.CSSProperties;
  caretColor?: string;
  font?: string;
}> = ({text, start, cps = 16, style, caretColor = COLORS.coral, font}) => {
  const frame = useCurrentFrame();
  const chars = Math.floor(Math.max(0, frame - start) * (cps / 30));
  const shown = text.slice(0, chars);
  const done = chars >= text.length;
  return (
    <div
      style={{
        fontFamily: font ?? FONTS.bengali,
        display: 'flex',
        alignItems: 'baseline',
        ...style,
      }}
    >
      <span>{shown}</span>
      <span
        style={{
          display: 'inline-block',
          width: 3,
          height: '0.92em',
          marginLeft: 3,
          background: caretColor,
          opacity: done ? 0.25 : 1,
          transform: `translateY(0.08em)`,
        }}
      />
    </div>
  );
};

export const Stopwatch: React.FC<{
  size?: number;
  progress: number;
  label?: string;
  style?: React.CSSProperties;
  color?: string;
}> = ({size = 120, progress, label = '1s', style, color = COLORS.coral}) => {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  return (
    <div style={{width: size, height: size, position: 'relative', ...style}}>
      <svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={COLORS.line} strokeWidth="7" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          fontFamily: FONTS.latin,
          fontSize: size * 0.3,
          fontWeight: 700,
          color: COLORS.ink,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Sparkle: React.FC<{size?: number; progress: number; style?: React.CSSProperties; color?: string}> = ({
  size = 22,
  progress,
  style,
  color = COLORS.gold,
}) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    style={{transform: `scale(${progress}) rotate(${progress * 90}deg)`, opacity: progress, ...style}}
  >
    <path d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z" fill={color} />
  </svg>
);

export const PaperPlane: React.FC<{size?: number; style?: React.CSSProperties; color?: string}> = ({
  size = 40,
  style,
  color = COLORS.coral,
}) => (
  <svg viewBox="0 0 40 40" width={size} height={size} style={style}>
    <path d="M2 18 L38 4 L26 36 L18 24 Z" fill={color} />
    <path d="M18 24 L38 4 L21 26 Z" fill={COLORS.coralDeep} opacity="0.6" />
  </svg>
);
