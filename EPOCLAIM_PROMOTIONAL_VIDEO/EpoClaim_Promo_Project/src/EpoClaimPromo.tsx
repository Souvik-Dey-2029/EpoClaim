import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { SceneA, SceneB, SceneC, SceneD, SceneE } from './scenes/ScenesPart1';
import { SceneF, SceneG, SceneH, SceneI, SceneJ, SceneK } from './scenes/ScenesPart2';
import { COLORS } from './theme';

export const EpoClaimPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      <Audio src={staticFile('voiceover.mp3')} volume={1} />
      <Sequence from={0} durationInFrames={270}><SceneA /></Sequence>
      <Sequence from={270} durationInFrames={570}><SceneB /></Sequence>
      <Sequence from={840} durationInFrames={390}><SceneC /></Sequence>
      <Sequence from={1230} durationInFrames={510}><SceneD /></Sequence>
      <Sequence from={1740} durationInFrames={450}><SceneE /></Sequence>
      <Sequence from={2190} durationInFrames={480}><SceneF /></Sequence>
      <Sequence from={2670} durationInFrames={780}><SceneG /></Sequence>
      <Sequence from={3450} durationInFrames={480}><SceneH /></Sequence>
      <Sequence from={3930} durationInFrames={510}><SceneI /></Sequence>
      <Sequence from={4440} durationInFrames={720}><SceneJ /></Sequence>
      <Sequence from={5160} durationInFrames={601}><SceneK /></Sequence>
    </AbsoluteFill>
  );
};
