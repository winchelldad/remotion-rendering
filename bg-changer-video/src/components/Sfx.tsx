import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {TIMING} from '../theme';

type Hit = {at: number; src: string; volume: number};

const T = TIMING.cues;

const HITS: Hit[] = [
  // scene entrances — varied, never the same whoosh twice
  {at: 2, src: 'whoosh_wide.wav', volume: 0.16},
  {at: T.promise - 4, src: 'whoosh_c.wav', volume: 0.22},
  {at: T.removebgIntro - 4, src: 'whoosh_b.wav', volume: 0.2},
  {at: T.photoroomIntro - 4, src: 'whoosh_d.wav', volume: 0.2},
  {at: T.picsartIntro - 4, src: 'whoosh_a.wav', volume: 0.2},
  {at: T.freeLimits - 9, src: 'whoosh_e.wav', volume: 0.18},
  {at: T.comment - 4, src: 'whoosh_c.wav', volume: 0.2},
  // micro interactions
  {at: T.removebgUrl + 2, src: 'click.wav', volume: 0.3},
  {at: T.removebgUrl + 30, src: 'pluck.wav', volume: 0.2},
  {at: T.upload, src: 'pop.wav', volume: 0.26},
  {at: T.gone + 2, src: 'chime.wav', volume: 0.22},
  {at: T.oneSecond, src: 'tick.wav', volume: 0.24},
  {at: T.photoroomUrl + 2, src: 'click.wav', volume: 0.28},
  {at: T.anyBackground, src: 'pop.wav', volume: 0.2},
  {at: T.threeBackgrounds, src: 'pluck.wav', volume: 0.2},
  {at: T.threeBackgrounds + 22, src: 'pluck.wav', volume: 0.16},
  {at: T.picsartName, src: 'pop.wav', volume: 0.22},
  {at: T.tajAppears, src: 'chime_soft.wav', volume: 0.26},
  {at: T.real, src: 'pluck.wav', volume: 0.2},
  {at: T.picsartFree, src: 'thump.wav', volume: 0.22},
  {at: T.comment + 26, src: 'pop.wav', volume: 0.2},
  {at: T.linkSent + 2, src: 'swipe.wav', volume: 0.2},
  {at: T.follow + 6, src: 'chime_soft.wav', volume: 0.24},
];

/** Minimal, soft SFX only. Mapped to meaningful beats, not every animation. */
export const SfxLayer: React.FC = () => (
  <>
    {HITS.map((h, i) => (
      <Sequence key={`${h.src}-${i}`} from={Math.max(0, h.at)} durationInFrames={30}>
        <Audio src={staticFile(`sfx/${h.src}`)} volume={h.volume} />
      </Sequence>
    ))}
  </>
);
