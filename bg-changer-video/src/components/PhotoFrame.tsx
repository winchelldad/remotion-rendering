import React from 'react';
import {COLORS, FONTS} from '../theme';

/** Stylised portrait silhouette — used instead of stock imagery. */
export const Subject: React.FC<{
  height?: number | string;
  style?: React.CSSProperties;
  rim?: string;
}> = ({height = '78%', style, rim = COLORS.coral}) => (
  <svg
    viewBox="0 0 320 400"
    style={{
      height,
      width: 'auto',
      display: 'block',
      filter: 'drop-shadow(0 12px 18px rgba(20,14,10,0.28))',
      ...style,
    }}
  >
    <defs>
      <linearGradient id="subj-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3A2E26" />
        <stop offset="55%" stopColor="#221A15" />
        <stop offset="100%" stopColor="#120E0B" />
      </linearGradient>
      <linearGradient id="subj-hair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#241B15" />
        <stop offset="100%" stopColor="#0D0A08" />
      </linearGradient>
      <linearGradient id="subj-rim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={rim} stopOpacity="0" />
        <stop offset="100%" stopColor={rim} stopOpacity="0.95" />
      </linearGradient>
    </defs>
    {/* shoulders */}
    <path d="M22 400 C30 322 82 282 160 282 C238 282 290 322 298 400 Z" fill="url(#subj-body)" />
    {/* neck */}
    <path d="M136 236 h48 v58 q-24 16 -48 0 Z" fill="#2A211B" />
    {/* head */}
    <ellipse cx="160" cy="180" rx="62" ry="78" fill="url(#subj-body)" />
    {/* hair */}
    <path d="M98 182 C94 112 120 86 160 86 C202 86 226 114 222 182 C222 146 206 128 186 126 C162 124 142 140 134 176 C130 156 122 148 118 152 C110 162 108 172 98 182 Z" fill="url(#subj-hair)" />
    <circle cx="224" cy="112" r="30" fill="url(#subj-hair)" />
    <circle cx="224" cy="112" r="30" fill="none" stroke={rim} strokeOpacity="0.22" strokeWidth="3" />
    {/* rim light on the right edge */}
    <path d="M276 330 C266 356 264 378 266 400" fill="none" stroke="url(#subj-rim)" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
    {/* earring */}
    <circle cx="213" cy="224" r="5.5" fill={COLORS.gold} />
    <circle cx="213" cy="235" r="2.4" fill={COLORS.gold} />
  </svg>
);

export const Checker: React.FC<{size?: number; style?: React.CSSProperties}> = ({size = 26, style}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `conic-gradient(${COLORS.checkerA} 25%, ${COLORS.checkerB} 0 50%, ${COLORS.checkerA} 0 75%, ${COLORS.checkerB} 0)`,
      backgroundSize: `${size}px ${size}px`,
      ...style,
    }}
  />
);

/** A printed photograph: paper border, soft shadow, optional caption. */
export const PhotoFrame: React.FC<{
  width: number;
  height: number;
  rotate?: number;
  caption?: string;
  children?: React.ReactNode;
  subject?: boolean;
  subjectHeight?: string;
  subjectRim?: string;
  style?: React.CSSProperties;
  shadow?: boolean;
  padding?: number;
  innerRadius?: number;
}> = ({
  width,
  height,
  rotate = 0,
  caption,
  children,
  subject = false,
  subjectHeight = '78%',
  subjectRim,
  style,
  shadow = true,
  padding = 14,
  innerRadius = 2,
}) => {
  const contentHeight = caption ? height - padding * 2 - 34 : height - padding * 2;
  return (
    <div
      style={{
        width,
        height,
        background: COLORS.paper,
        padding,
        borderRadius: 5,
        transform: `rotate(${rotate}deg)`,
        boxShadow: shadow ? '0 34px 70px -26px rgba(45,32,18,0.52), 0 10px 20px -12px rgba(45,32,18,0.3)' : undefined,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: contentHeight,
          overflow: 'hidden',
          borderRadius: innerRadius,
          background: COLORS.bgDeep,
        }}
      >
        {children}
        {subject ? (
          <Subject
            height={subjectHeight}
            rim={subjectRim}
            style={{position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)'}}
          />
        ) : null}
        {/* print gloss */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(118deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 34%, rgba(255,255,255,0) 66%, rgba(255,255,255,0.06) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
      {caption ? (
        <div
          style={{
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 2,
            fontFamily: FONTS.latin,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2.4,
            textTransform: 'uppercase',
            color: COLORS.inkSoft,
          }}
        >
          <span style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{caption}</span>
          <span style={{color: COLORS.coral}}>●</span>
        </div>
      ) : null}
    </div>
  );
};

/** Mouse pointer used in tool demos. */
export const Cursor: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <svg viewBox="0 0 28 34" width={34} height={42} style={{position: 'absolute', ...style}}>
    <path
      d="M3 2 L3 26 L9.4 20.2 L13.6 30.4 L18.4 28.4 L14.2 18.2 L22 17.4 Z"
      fill={COLORS.ink}
      stroke={COLORS.paper}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);
