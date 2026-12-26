import React from 'react';
import { Composition } from 'remotion';
import { EpoClaimPromo } from './EpoClaimPromo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EpoClaimPromo"
        component={EpoClaimPromo}
        durationInFrames={5761}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
