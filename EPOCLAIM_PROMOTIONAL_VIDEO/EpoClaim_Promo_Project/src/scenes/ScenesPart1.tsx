import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { UncroppedRecording } from '../components/Atmosphere';
import { AnimatedCursor, UIHighlightRing } from '../components/InteractivePresenter';
import { FloatingCallout, MaskRevealText, WordTransform } from '../components/KineticTypography';
import { ConnectingLine, StickyNote } from '../components/StickyNotes';
import { COLORS } from '../theme';

// Scene A: AI Answers Age (0 - 270f)
export const SceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [245, 270], [1, 0], { extrapolateLeft: 'clamp' });
  const panX = interpolate(frame, [0, 270], [-14, 14]);

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={0} endAt={270} foregroundScale={0.86} translateX={panX} />
      <FloatingCallout label="TEMPORAL FACT VERIFICATION" x={70} y={42} enterFrame={15} exitFrame={235} />
      <div style={{ position: 'absolute', bottom: 38, left: 70, display: 'flex', gap: 28 }}>
        <MaskRevealText text="AI ANSWERS AGE." fontSize={62} color={COLORS.ivory} enterFrame={10} />
        <MaskRevealText text="TRUTH SHOULD NOT." fontSize={62} color={COLORS.emerald} enterFrame={115} />
      </div>
    </AbsoluteFill>
  );
};

// Scene B: The Problem with Coordinated Sticky Notes (270 - 840f)
export const SceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const rotY = interpolate(frame, [0, 570], [-1.8, 1.8]);
  const panX = interpolate(frame, [0, 570], [20, -20]);
  const fadeOut = interpolate(frame, [540, 570], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={300} endAt={870} foregroundScale={0.84} translateX={panX} rotateY={rotY} />
      <div style={{ position: 'absolute', top: 36, left: 70 }}>
        <WordTransform fromWord="CONFIDENCE" toWord="EVIDENCE" switchFrame={240} fontSize={54} />
      </div>
      <StickyNote
        title="OUTDATED CLAIM"
        body="AI models can confidently present yesterday's information as today's truth."
        variant="warning"
        x={55}
        y={130}
        width={350}
        rotate={-2.2}
        enterFrame={25}
        exitFrame={510}
        fromX={-90}
      />
      <StickyNote
        title="REALITY SHIFT"
        body="Technologies update, regulations change, and new discoveries emerge."
        variant="evidence"
        x={1500}
        y={150}
        width={350}
        rotate={2}
        enterFrame={110}
        exitFrame={510}
        fromX={90}
      />
      <StickyNote
        title="TRUE THEN. WRONG NOW?"
        body="Static answers freeze facts at training cutoff."
        variant="explanatory"
        x={1480}
        y={740}
        width={360}
        rotate={-1.5}
        enterFrame={220}
        exitFrame={520}
        fromY={70}
      />
      <ConnectingLine x1={405} y1={210} x2={1500} y2={230} color={COLORS.orange} enterFrame={135} exitFrame={500} />
      <ConnectingLine x1={1670} y1={310} x2={1660} y2={740} color={COLORS.emerald} enterFrame={250} exitFrame={500} />
    </AbsoluteFill>
  );
};

// Scene C: Introducing EpoClaim (840 - 1230f)
export const SceneC: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [360, 390], [1, 0], { extrapolateLeft: 'clamp' });
  const panY = interpolate(frame, [0, 390], [12, -12]);

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={870} endAt={1260} foregroundScale={0.88} translateY={panY} />
      <div style={{ position: 'absolute', top: 32, left: 70 }}>
        <MaskRevealText text="INTRODUCING EPOCLAIM" fontSize={52} color={COLORS.emerald} enterFrame={5} />
      </div>
      <StickyNote
        title="ATOMIC DECOMPOSITION"
        body="Dissects compound AI responses into verifiable propositions."
        variant="claim"
        x={60}
        y={780}
        width={360}
        rotate={-1.6}
        enterFrame={45}
        exitFrame={350}
        fromX={-80}
      />
      <StickyNote
        title="LIVE WEB CONSENSUS"
        body="Brings grounded, timestamped evidence back into the conversation."
        variant="evidence"
        x={1490}
        y={780}
        width={360}
        rotate={1.6}
        enterFrame={120}
        exitFrame={350}
        fromX={80}
      />
    </AbsoluteFill>
  );
};

// Scene D: Investigate an Answer (1230 - 1740f)
export const SceneD: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [480, 510], [1, 0], { extrapolateLeft: 'clamp' });
  const panX = interpolate(frame, [0, 510], [-16, 16]);

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={1260} endAt={1770} foregroundScale={0.86} translateX={panX} />
      <FloatingCallout label="ANSWER WORKSPACE • CLAIM EXTRACTION" x={70} y={36} enterFrame={10} exitFrame={470} />
      <StickyNote
        title="CLAIM 01"
        body="Isolated factual assertion extracted from response."
        variant="claim"
        x={1480}
        y={110}
        width={360}
        rotate={1.8}
        enterFrame={60}
        exitFrame={460}
        fromX={90}
      />
      <StickyNote
        title="CLAIM 02"
        body="Evaluated independently with zero evidence bleeding."
        variant="claim"
        x={1490}
        y={340}
        width={360}
        rotate={-1.4}
        enterFrame={150}
        exitFrame={460}
        fromX={90}
      />
      <StickyNote
        title="CLAIM 03"
        body="Time-sensitive entities flagged for temporal audit."
        variant="warning"
        x={1480}
        y={570}
        width={360}
        rotate={1.2}
        enterFrame={240}
        exitFrame={460}
        fromX={90}
      />
      <ConnectingLine x1={1200} y1={420} x2={1480} y2={190} color={COLORS.emerald} enterFrame={80} exitFrame={450} />
      <ConnectingLine x1={1200} y1={480} x2={1490} y2={420} color={COLORS.emerald} enterFrame={170} exitFrame={450} />
      <AnimatedCursor
        points={[
          { frame: 20, x: 420, y: 420 },
          { frame: 130, x: 960, y: 540, click: true },
          { frame: 260, x: 1480, y: 200 },
        ]}
      />
      <UIHighlightRing x={760} y={480} width={380} height={90} enterFrame={110} exitFrame={220} />
    </AbsoluteFill>
  );
};

// Scene E: Real-World AI Interaction (1740 - 2190f)
export const SceneE: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [420, 450], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={1800} endAt={2250} foregroundScale={0.88} />
      <FloatingCallout label="REAL-WORLD AI INTERACTION" x={70} y={36} accent={COLORS.orange} enterFrame={10} exitFrame={410} />
      <StickyNote
        title="AI RESPONSE"
        body="Convincing structure, but temporal validity is unverified."
        variant="warning"
        x={60}
        y={760}
        width={370}
        rotate={-1.8}
        enterFrame={35}
        exitFrame={410}
        fromY={60}
      />
      <StickyNote
        title="NEXT: VERIFICATION"
        body="Routing claims into EpoClaim's 6-stage temporal pipeline."
        variant="evidence"
        x={1480}
        y={760}
        width={370}
        rotate={1.5}
        enterFrame={180}
        exitFrame={410}
        fromX={80}
      />
      <ConnectingLine x1={430} y1={820} x2={1480} y2={820} color={COLORS.emerald} enterFrame={200} exitFrame={400} />
    </AbsoluteFill>
  );
};
