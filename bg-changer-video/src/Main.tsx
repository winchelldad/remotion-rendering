import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {GlobalStyle} from './components/GlobalStyle';
import {SfxLayer} from './components/Sfx';
import {SceneTransitions} from './components/Transitions';
import {Scene01Hook} from './scenes/Scene01Hook';
import {Scene02Promise} from './scenes/Scene02Promise';
import {Scene03RemoveBG} from './scenes/Scene03RemoveBG';
import {Scene04Photoroom} from './scenes/Scene04Photoroom';
import {Scene05Picsart} from './scenes/Scene05Picsart';
import {Scene06Free} from './scenes/Scene06Free';
import {Scene07CTA} from './scenes/Scene07CTA';
import {COLORS, TIMING, VOICEOVER} from './theme';

const SCENES = [
  {key: 'hook', C: Scene01Hook, ...TIMING.scenes.hook},
  {key: 'promise', C: Scene02Promise, ...TIMING.scenes.promise},
  {key: 'removebg', C: Scene03RemoveBG, ...TIMING.scenes.removebg},
  {key: 'photoroom', C: Scene04Photoroom, ...TIMING.scenes.photoroom},
  {key: 'picsart', C: Scene05Picsart, ...TIMING.scenes.picsart},
  {key: 'free', C: Scene06Free, ...TIMING.scenes.free},
  {key: 'cta', C: Scene07CTA, ...TIMING.scenes.cta},
];

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <GlobalStyle />

      {VOICEOVER.render ? <Audio src={staticFile('voiceover.mp3')} volume={1} /> : null}

      {SCENES.map(({key, C, start, end}) => (
        <Sequence key={key} from={start} durationInFrames={end - start}>
          <C />
        </Sequence>
      ))}

      <SfxLayer />
      <SceneTransitions />
    </AbsoluteFill>
  );
};
