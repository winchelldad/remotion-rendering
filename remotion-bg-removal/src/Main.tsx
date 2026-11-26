import React from 'react';
import { Sequence } from 'remotion';
import { theme } from './theme';
import { PreviewAudio } from './components/PreviewAudio';
import Scene01_Opening from './scenes/Scene01_Opening';
import Scene02_RemoveBG from './scenes/Scene02_RemoveBG';
import Scene03_Photoroom from './scenes/Scene03_Photoroom';
import Scene04_Picsart from './scenes/Scene04_Picsart';
import Scene05_CTA from './scenes/Scene05_CTA';

export const Main: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: theme.colors.background,
        overflow: 'hidden',
      }}
    >
      <PreviewAudio />

      {/* Scene 1: Opening Hook (0-1.73s) */}
      <Sequence from={0} durationInFrames={52}>
        <Scene01_Opening />
      </Sequence>

{/* Scene 2: remove.bg (1.73-4.18s) */}
      <Sequence from={52} durationInFrames={74}>
        <Scene02_RemoveBG />
      </Sequence>

{/* Scene 3: Photoroom (4.18-11.6s) */}
      <Sequence from={126} durationInFrames={225}>
        <Scene03_Photoroom />
      </Sequence>

{/* Scene 4: Picsart AI (11.6-32.27s) */}
      <Sequence from={351} durationInFrames={623}>
        <Scene04_Picsart />
      </Sequence>

{/* Scene 5: CTA & Closing (32.27-46s) */}
      <Sequence from={974} durationInFrames={406}>
        <Scene05_CTA />
      </Sequence>
    </div>
  );
};
