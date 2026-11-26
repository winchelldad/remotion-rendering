import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {FPS, TIMING} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition
      id="Main"
      component={Main}
      durationInFrames={TIMING.totalFrames}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
