import React from 'react';
import {COLORS} from '../theme';

const Svg: React.FC<{viewBox?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({
  viewBox = '0 0 400 300',
  children,
  style,
}) => (
  <svg
    viewBox={viewBox}
    preserveAspectRatio="xMidYMid slice"
    style={{width: '100%', height: '100%', display: 'block', ...style}}
  >
    {children}
  </svg>
);

/** Cluttered "before" room — the kind of background people want gone. */
export const BusyRoom: React.FC = () => (
  <Svg viewBox="0 0 400 480">
    <defs>
      <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B79A8C" />
        <stop offset="100%" stopColor="#8E7266" />
      </linearGradient>
      <linearGradient id="room-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A9C9C4" />
        <stop offset="100%" stopColor="#E7D9B6" />
      </linearGradient>
    </defs>
    <rect width="400" height="480" fill="url(#room-wall)" />
    <rect y="360" width="400" height="120" fill="#6F564C" />
    <rect y="352" width="400" height="10" fill="#5C443B" />
    {/* window */}
    <rect x="236" y="62" width="128" height="186" rx="4" fill="url(#room-window)" />
    <rect x="236" y="62" width="128" height="186" rx="4" fill="none" stroke="#5E463D" strokeWidth="7" />
    <line x1="300" y1="62" x2="300" y2="248" stroke="#5E463D" strokeWidth="6" />
    <line x1="236" y1="155" x2="364" y2="155" stroke="#5E463D" strokeWidth="6" />
    <rect x="226" y="44" width="148" height="22" rx="3" fill="#6B4F44" />
    {/* curtains */}
    <path d="M226 44 q18 100 4 214 l-24 0 0 -214 Z" fill="#7A4E4A" />
    <path d="M374 44 q-18 100 -4 214 l24 0 0 -214 Z" fill="#7A4E4A" />
    {/* shelf + books */}
    <rect x="24" y="88" width="150" height="12" rx="2" fill="#5A4238" />
    <rect x="34" y="44" width="16" height="44" fill="#B8563F" />
    <rect x="54" y="50" width="12" height="38" fill="#D9B26A" />
    <rect x="70" y="38" width="18" height="50" fill="#4E7A70" />
    <rect x="92" y="52" width="10" height="36" fill="#E1D3B4" />
    <rect x="112" y="46" width="20" height="42" fill="#7E5B72" />
    {/* lamp */}
    <path d="M60 318 l52 0 -10 34 -32 0 Z" fill="#D9A441" />
    <rect x="83" y="352" width="6" height="94" fill="#4A352C" />
    <ellipse cx="86" cy="450" rx="30" ry="7" fill="#3E2C25" opacity="0.5" />
    {/* plant */}
    <path d="M312 480 q-6 -80 10 -104 q20 30 12 104 Z" fill="#3F6053" />
    <path d="M326 480 q22 -66 54 -74 q-8 46 -34 74 Z" fill="#4C7462" />
    <path d="M306 480 q-30 -58 -58 -60 q4 40 32 60 Z" fill="#35564A" />
    <path d="M300 470 l40 0 -6 10 -28 0 Z" fill="#8E5B3F" />
    {/* frame on wall */}
    <rect x="150" y="150" width="62" height="78" fill="#E8DDC7" stroke="#5C443B" strokeWidth="5" />
    <circle cx="181" cy="180" r="14" fill="#C98A6B" />
    <path d="M156 222 l20 -26 14 14 10 -18 18 30 Z" fill="#6E8B7C" />
    {/* rug */}
    <ellipse cx="200" cy="452" rx="170" ry="34" fill="#6C4F49" opacity="0.55" />
  </Svg>
);

/** Wide, landscape version of the cluttered room (for browser previews). */
export const BusyRoomWide: React.FC = () => (
  <Svg viewBox="0 0 400 260">
    <defs>
      <linearGradient id="roomw-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B79A8C" />
        <stop offset="100%" stopColor="#8E7266" />
      </linearGradient>
      <linearGradient id="roomw-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A9C9C4" />
        <stop offset="100%" stopColor="#E7D9B6" />
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#roomw-wall)" />
    <rect y="212" width="400" height="48" fill="#6F564C" />
    <rect y="206" width="400" height="8" fill="#5C443B" />
    {/* window */}
    <rect x="268" y="52" width="108" height="132" rx="3" fill="url(#roomw-window)" />
    <rect x="268" y="52" width="108" height="132" rx="3" fill="none" stroke="#5E463D" strokeWidth="6" />
    <line x1="322" y1="52" x2="322" y2="184" stroke="#5E463D" strokeWidth="5" />
    <line x1="268" y1="118" x2="376" y2="118" stroke="#5E463D" strokeWidth="5" />
    <path d="M258 46 q14 72 2 152 l-18 0 0 -152 Z" fill="#7A4E4A" />
    <path d="M386 46 q-14 72 -2 152 l18 0 0 -152 Z" fill="#7A4E4A" />
    {/* shelf */}
    <rect x="18" y="70" width="120" height="9" rx="2" fill="#5A4238" />
    <rect x="26" y="34" width="13" height="36" fill="#B8563F" />
    <rect x="43" y="40" width="10" height="30" fill="#D9B26A" />
    <rect x="57" y="30" width="15" height="40" fill="#4E7A70" />
    <rect x="76" y="42" width="9" height="28" fill="#E1D3B4" />
    <rect x="93" y="36" width="17" height="34" fill="#7E5B72" />
    {/* wall art */}
    <rect x="156" y="58" width="54" height="68" fill="#E8DDC7" stroke="#5C443B" strokeWidth="4" />
    <circle cx="183" cy="84" r="12" fill="#C98A6B" />
    <path d="M161 121 l17 -22 12 12 9 -15 16 25 Z" fill="#6E8B7C" />
    {/* lamp + plant */}
    <path d="M46 172 l44 0 -8 26 -28 0 Z" fill="#D9A441" />
    <rect x="65" y="198" width="6" height="46" fill="#4A352C" />
    <path d="M318 260 q-4 -54 8 -72 q16 22 10 72 Z" fill="#3F6053" />
    <path d="M330 260 q18 -46 44 -52 q-6 32 -28 52 Z" fill="#4C7462" />
    <rect x="310" y="252" width="38" height="8" fill="#8E5B3F" />
    {/* rug */}
    <ellipse cx="200" cy="244" rx="150" ry="16" fill="#6C4F49" opacity="0.5" />
  </Svg>
);

/** Dusk Dubai — Burj Khalifa skyline. */
export const Dubai: React.FC = () => (
  <Svg>
    <defs>
      <linearGradient id="dubai-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2C5F63" />
        <stop offset="52%" stopColor="#C97A63" />
        <stop offset="100%" stopColor="#F2C08A" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#dubai-sky)" />
    <circle cx="312" cy="92" r="30" fill="#F7DCA8" opacity="0.9" />
    <circle cx="312" cy="92" r="46" fill="#F7DCA8" opacity="0.16" />
    {/* distant towers */}
    <g fill="#2B4A4E" opacity="0.6">
      <rect x="18" y="196" width="26" height="104" />
      <rect x="50" y="214" width="18" height="86" />
      <rect x="74" y="186" width="30" height="114" />
      <rect x="300" y="200" width="24" height="100" />
      <rect x="330" y="176" width="34" height="124" />
      <rect x="368" y="208" width="22" height="92" />
    </g>
    {/* burj khalifa */}
    <g fill="#22383C">
      <path d="M196 42 l5 46 1 22 5 14 -1 26 6 12 -1 34 5 16 0 88 -40 0 0 -88 5 -16 -1 -34 6 -12 -1 -26 5 -14 1 -22 Z" />
      <rect x="182" y="28" width="2.5" height="18" />
      <rect x="140" y="152" width="26" height="148" />
      <rect x="232" y="146" width="30" height="154" />
      <rect x="120" y="196" width="18" height="104" />
      <rect x="266" y="188" width="22" height="112" />
    </g>
    {/* dunes */}
    <path d="M0 300 L0 268 q90 -26 190 -8 q120 22 210 6 l0 34 Z" fill="#20383A" />
    <path d="M0 300 L0 286 q120 -20 232 2 q100 18 168 2 l0 10 Z" fill="#172A2C" />
  </Svg>
);

/** Paris — Eiffel tower at golden hour. */
export const Paris: React.FC = () => (
  <Svg>
    <defs>
      <linearGradient id="paris-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#77939B" />
        <stop offset="55%" stopColor="#D9A79B" />
        <stop offset="100%" stopColor="#F4D9C0" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#paris-sky)" />
    <ellipse cx="86" cy="72" rx="54" ry="14" fill="#F7E6D8" opacity="0.5" />
    <ellipse cx="330" cy="112" rx="66" ry="13" fill="#F7E6D8" opacity="0.32" />
    {/* rooftops */}
    <g fill="#7A5C5A">
      <rect x="0" y="238" width="82" height="62" />
      <path d="M0 238 l14 -18 14 18 14 -18 14 18 14 -18 14 18 Z" />
      <rect x="318" y="226" width="82" height="74" />
      <path d="M318 226 l12 -16 12 16 12 -16 12 16 12 -16 12 16 Z" />
    </g>
    {/* eiffel */}
    <g fill="#3B2B2C">
      <path d="M198 40 l4 52 4 26 -3 24 12 40 6 30 12 54 8 34 -82 0 8 -34 12 -54 6 -30 12 -40 -3 -24 4 -26 4 -52 Z" />
      <rect x="193" y="24" width="2.5" height="18" />
    </g>
    <path d="M172 300 q10 -46 28 -46 q18 0 28 46 Z" fill="#C6A08F" />
    <rect x="170" y="205" width="60" height="6" fill="#3B2B2C" />
    <rect x="178" y="250" width="44" height="7" fill="#3B2B2C" />
    <g fill="#F2D7A2">
      <circle cx="186" cy="128" r="2" />
      <circle cx="214" cy="160" r="2" />
      <circle cx="196" cy="196" r="2" />
    </g>
  </Svg>
);

/** Taj Mahal — ivory against a warm sky. */
export const Taj: React.FC = () => (
  <Svg>
    <defs>
      <linearGradient id="taj-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5E8A86" />
        <stop offset="55%" stopColor="#BFC9B7" />
        <stop offset="100%" stopColor="#F1D9AE" />
      </linearGradient>
      <linearGradient id="taj-marble" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDF7EA" />
        <stop offset="100%" stopColor="#DCCDB4" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#taj-sky)" />
    <circle cx="86" cy="76" r="28" fill="#F6E3B9" opacity="0.85" />
    {/* minarets */}
    <g fill="#EFE5D2">
      <rect x="112" y="120" width="11" height="128" />
      <rect x="277" y="120" width="11" height="128" />
      <circle cx="117.5" cy="114" r="8" />
      <circle cx="282.5" cy="114" r="8" />
      <rect x="130" y="130" width="7" height="118" opacity="0.7" />
      <rect x="263" y="130" width="7" height="118" opacity="0.7" />
    </g>
    {/* main building */}
    <rect x="138" y="176" width="124" height="78" fill="url(#taj-marble)" />
    <rect x="128" y="246" width="144" height="14" fill="#E4D7C0" />
    <rect x="120" y="258" width="160" height="10" fill="#D8C8AC" />
    {/* dome */}
    <path d="M200 82 q-34 22 -38 66 q0 12 4 22 l68 0 q4 -10 4 -22 q-4 -44 -38 -66 Z" fill="#FBF3E2" />
    <path d="M200 82 q34 22 38 66 q0 12 -4 22 l-20 0 q6 -40 -14 -70 Z" fill="#E6D8BF" opacity="0.75" />
    <rect x="197" y="64" width="6" height="20" fill="#C9A86E" />
    <circle cx="200" cy="60" r="5" fill="#C9A86E" />
    {/* arches */}
    <g fill="#C4B39A">
      <path d="M162 254 l0 -34 q0 -14 12 -14 q12 0 12 14 l0 34 Z" />
      <path d="M214 254 l0 -34 q0 -14 12 -14 q12 0 12 14 l0 34 Z" />
    </g>
    <path d="M190 254 l0 -40 q0 -16 10 -16 q10 0 10 16 l0 40 Z" fill="#B7A58B" />
    {/* water */}
    <rect y="268" width="400" height="32" fill="#8FB0A6" />
    <rect y="268" width="400" height="32" fill="#FFFFFF" opacity="0.12" />
    <g stroke="#F7EEDC" strokeWidth="3" opacity="0.35">
      <line x1="150" y1="280" x2="250" y2="280" />
      <line x1="166" y1="288" x2="234" y2="288" />
      <line x1="140" y1="294" x2="260" y2="294" />
    </g>
  </Svg>
);

/** Modern office interior. */
export const Office: React.FC = () => (
  <Svg>
    <defs>
      <linearGradient id="office-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DCCFBB" />
        <stop offset="100%" stopColor="#B9A88F" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#office-wall)" />
    <rect x="34" y="34" width="230" height="150" fill="#9DB5B0" />
    <g stroke="#EFE7D8" strokeWidth="4" opacity="0.85">
      {new Array(8).fill(0).map((_, i) => (
        <line key={i} x1="34" y1={44 + i * 18} x2="264" y2={44 + i * 18} />
      ))}
    </g>
    <rect x="34" y="34" width="230" height="150" fill="none" stroke="#8A7860" strokeWidth="7" />
    <rect x="290" y="90" width="72" height="112" fill="#6E5F4D" />
    <rect x="300" y="102" width="52" height="66" fill="#CFC2AC" />
    {/* desk */}
    <rect x="0" y="226" width="400" height="14" fill="#8A6A4C" />
    <rect x="0" y="240" width="400" height="60" fill="#6F533B" />
    {/* laptop */}
    <path d="M120 226 l18 -56 78 0 18 56 Z" fill="#3B3630" />
    <path d="M132 222 l14 -44 62 0 14 44 Z" fill="#7E9C97" />
    {/* plant + cup */}
    <rect x="330" y="196" width="18" height="30" fill="#B5654C" />
    <path d="M339 196 q-4 -42 -26 -50 q2 30 20 50 Z" fill="#4C7462" />
    <path d="M339 196 q6 -46 30 -54 q0 34 -24 54 Z" fill="#3F6053" />
    <rect x="66" y="204" width="26" height="22" rx="4" fill="#F1E8D8" />
    <path d="M92 208 q12 0 12 8 q0 8 -12 8" fill="none" stroke="#F1E8D8" strokeWidth="5" />
  </Svg>
);

/** Clean white studio — the classic e-commerce look. */
export const WhiteStudio: React.FC = () => (
  <Svg>
    <defs>
      <linearGradient id="white-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FEFDFB" />
        <stop offset="62%" stopColor="#F2EADE" />
        <stop offset="100%" stopColor="#DED3C3" />
      </linearGradient>
      <radialGradient id="white-spot" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="300" fill="url(#white-bg)" />
    <ellipse cx="200" cy="120" rx="210" ry="150" fill="url(#white-spot)" />
    <ellipse cx="200" cy="264" rx="126" ry="18" fill="#B9AC99" opacity="0.6" />
    <line x1="0" y1="244" x2="400" y2="244" stroke="#CDC1AF" strokeWidth="2" />
    <rect y="244" width="400" height="56" fill="#F4ECDF" opacity="0.55" />
  </Svg>
);
