import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedGrid, ParticleField, UncroppedRecording } from '../components/Atmosphere';
import { AnimatedCursor, UIHighlightRing } from '../components/InteractivePresenter';
import { FloatingCallout, MaskRevealText } from '../components/KineticTypography';
import { ConnectingLine, StickyNote } from '../components/StickyNotes';
import { COLORS, FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

// Scene F: The Verification Engine (2190 - 2670f)
export const SceneF: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [450, 480], [1, 0], { extrapolateLeft: 'clamp' });
  const stages = [
    'Atomic Claims',
    'Temporal Classification',
    'Research Queries',
    'Tavily Evidence Retrieval',
    'Evidence Assessment',
    'Verdict Generation',
  ];
  const activeIdx = Math.min(5, Math.floor(frame / 75));

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={2250} endAt={2520} foregroundScale={0.86} opacity={0.32} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: 80,
          fontFamily: FONT_SANS,
          color: COLORS.ivory,
        }}
      >
        <div style={{ fontSize: 20, fontFamily: FONT_MONO, color: COLORS.emerald, letterSpacing: '0.18em', marginBottom: 12 }}>
          THE VERIFICATION ENGINE
        </div>
        <MaskRevealText text="Follow the Evidence. Verify Every Claim." fontSize={52} enterFrame={5} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, width: 1480, marginTop: 42 }}>
          {stages.map((s, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <div
                key={s}
                style={{
                  padding: 30,
                  borderRadius: 16,
                  background: isActive ? 'rgba(16, 185, 129, 0.24)' : COLORS.bgCard,
                  border: `2px solid ${isActive ? COLORS.emerald : isDone ? COLORS.emeraldDim : COLORS.bgCardBorder}`,
                  transform: `translateY(${isActive ? -6 : 0}px)`,
                }}
              >
                <div style={{ fontSize: 14, fontFamily: FONT_MONO, color: COLORS.emerald, marginBottom: 10 }}>
                  STAGE 0{idx + 1}
                </div>
                <div style={{ fontSize: 25, fontWeight: 700 }}>{s}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene G: Forensic Report (2670 - 3450f)
export const SceneG: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [750, 780], [1, 0], { extrapolateLeft: 'clamp' });
  const panY = interpolate(frame, [0, 780], [16, -24]);

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={2520} endAt={3300} foregroundScale={0.86} translateY={panY} />
      <FloatingCallout label="FORENSIC INVESTIGATION REPORT" x={70} y={36} enterFrame={10} exitFrame={740} />
      <StickyNote
        title="SUPPORTED"
        body="Corroborated by current primary sources."
        variant="verdict"
        x={1480}
        y={100}
        width={350}
        rotate={1.8}
        enterFrame={40}
        exitFrame={720}
        fromX={80}
      />
      <StickyNote
        title="CONTRADICTED / OUTDATED"
        body="Superseded by newer authoritative evidence."
        variant="warning"
        x={1490}
        y={320}
        width={350}
        rotate={-1.6}
        enterFrame={160}
        exitFrame={720}
        fromX={80}
      />
      <StickyNote
        title="GROUNDED REVISION"
        body="Synthesizes a corrected answer from verified citations."
        variant="evidence"
        x={1480}
        y={560}
        width={350}
        rotate={1.4}
        enterFrame={300}
        exitFrame={720}
        fromX={80}
      />
      <ConnectingLine x1={1240} y1={390} x2={1490} y2={390} color={COLORS.orange} enterFrame={180} exitFrame={700} />
    </AbsoluteFill>
  );
};

// Scene H: Chrome Extension Presenter Choreography (3450 - 3930f)
export const SceneH: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [450, 480], [1, 0], { extrapolateLeft: 'clamp' });
  const panX = interpolate(frame, [0, 480], [20, -25]);

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={4140} endAt={4620} foregroundScale={0.86} translateX={panX} />
      <FloatingCallout label="CHROME EXTENSION (MV3) • LIVE ON CHATGPT" x={70} y={36} enterFrame={10} exitFrame={440} />
      <StickyNote
        title="IN-BROWSER VERIFICATION"
        body="Initiates temporal fact-checking directly inside ChatGPT."
        variant="explanatory"
        x={60}
        y={130}
        width={350}
        rotate={-2}
        enterFrame={30}
        exitFrame={440}
        fromX={-80}
      />
      <StickyNote
        title="SIDE PANEL & VERDICT PILL"
        body="Displays claim-level verdicts, confidence, and grounded sources."
        variant="evidence"
        x={60}
        y={740}
        width={360}
        rotate={1.5}
        enterFrame={150}
        exitFrame={440}
        fromY={60}
      />
      <UIHighlightRing x={1350} y={140} width={440} height={780} enterFrame={120} exitFrame={430} />
      <AnimatedCursor
        points={[
          { frame: 25, x: 880, y: 540 },
          { frame: 140, x: 1520, y: 320, click: true },
          { frame: 280, x: 1520, y: 620, click: true },
        ]}
      />
    </AbsoluteFill>
  );
};

// Scene I: Developer Ecosystem (3930 - 4440f)
export const SceneI: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [480, 510], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <UncroppedRecording startFrom={5220} endAt={5580} foregroundScale={0.86} />
      <FloatingCallout label="DEVELOPER ECOSYSTEM" x={70} y={36} enterFrame={10} exitFrame={470} />
      <StickyNote
        title="REST API (v1)"
        body="POST /api/v1/analyze — structured forensic reports."
        variant="technical"
        x={1470}
        y={140}
        width={360}
        rotate={1.5}
        enterFrame={40}
        exitFrame={470}
        fromX={80}
      />
      <StickyNote
        title="TYPESCRIPT & PYTHON SDKs"
        body="Drop-in verification for AI-powered applications."
        variant="technical"
        x={1470}
        y={380}
        width={360}
        rotate={-1.5}
        enterFrame={160}
        exitFrame={470}
        fromX={80}
      />
    </AbsoluteFill>
  );
};

// Scene J: Hackathon Achievement (4440 - 5160f)
export const SceneJ: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardScale = spring({ frame, fps, config: SPRING_SNAPPY });
  const fadeOut = interpolate(frame, [690, 720], [1, 0], { extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, rgba(16,185,129,0.16), ${COLORS.bgDark} 72%)`,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT_SANS,
        color: COLORS.ivory,
        opacity: fadeOut,
      }}
    >
      <AnimatedGrid opacity={0.06} />
      <ParticleField count={20} />
      <div
        style={{
          width: 1140,
          padding: 64,
          borderRadius: 24,
          background: COLORS.bgCard,
          border: `2px solid ${COLORS.emerald}`,
          boxShadow: '0 40px 100px rgba(0,0,0,0.75)',
          transform: `scale(${cardScale})`,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: '0.2em', color: COLORS.emerald, fontWeight: 700, marginBottom: 16 }}>
          GLOBAL AI HACKATHON
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, marginBottom: 42 }}>
          PS06 — Build a Stale-Answer Detector
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 56 }}>
          <div>
            <div style={{ fontSize: 16, color: COLORS.ivoryMuted, marginBottom: 6 }}>PROJECT</div>
            <div style={{ fontSize: 32, fontWeight: 700 }}>EpoClaim</div>
          </div>
          <div>
            <div style={{ fontSize: 16, color: COLORS.ivoryMuted, marginBottom: 6 }}>TEAM</div>
            <div style={{ fontSize: 32, fontWeight: 700 }}>The Lazy One</div>
          </div>
          <div>
            <div style={{ fontSize: 16, color: COLORS.ivoryMuted, marginBottom: 6 }}>EVALUATION SCORE</div>
            <div style={{ fontSize: 36, fontWeight: 800, color: COLORS.emerald }}>71 / 100</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene K: Final Brand Reveal (5160 - 5761f)
export const SceneK: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoScale = spring({ frame: Math.max(0, frame - 90), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, rgba(16,185,129,0.18), ${COLORS.bgDark} 70%)`,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        fontFamily: FONT_SANS,
        color: COLORS.ivory,
      }}
    >
      <AnimatedGrid opacity={0.05} />
      <ParticleField count={24} />
      <Img
        src={staticFile('assets/epoclaim-symbol.png')}
        style={{
          width: 150,
          height: 150,
          marginBottom: 32,
          transform: `scale(${logoScale})`,
          filter: 'drop-shadow(0 0 36px rgba(52, 211, 153, 0.5))',
        }}
      />
      <div style={{ fontSize: 74, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 20 }}>
        EpoClaim
      </div>
      <div style={{ fontSize: 40, color: COLORS.emerald, fontWeight: 600, marginBottom: 32 }}>
        Truth should not become outdated.
      </div>
      <div
        style={{
          fontSize: 24,
          fontFamily: FONT_MONO,
          color: COLORS.ivoryMuted,
          padding: '12px 28px',
          borderRadius: 999,
          border: `1px solid ${COLORS.bgCardBorder}`,
          background: COLORS.bgCard,
        }}
      >
        https://epoclaim.onrender.com
      </div>
    </AbsoluteFill>
  );
};
