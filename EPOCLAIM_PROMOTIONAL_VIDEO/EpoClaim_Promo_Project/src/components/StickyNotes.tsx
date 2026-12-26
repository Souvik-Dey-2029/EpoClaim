import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

export type StickyVariant =
  | 'claim'
  | 'evidence'
  | 'warning'
  | 'verdict'
  | 'explanatory'
  | 'technical'
  | 'headline';

const VARIANT_STYLES: Record<StickyVariant, { accent: string; bg: string; badge: string }> = {
  claim: { accent: COLORS.ivory, bg: 'rgba(13, 40, 30, 0.94)', badge: 'CLAIM' },
  evidence: { accent: COLORS.emerald, bg: 'rgba(8, 36, 26, 0.95)', badge: 'EVIDENCE' },
  warning: { accent: COLORS.orange, bg: 'rgba(40, 22, 14, 0.94)', badge: 'STALE / WARNING' },
  verdict: { accent: COLORS.emerald, bg: 'rgba(6, 30, 20, 0.96)', badge: 'VERDICT' },
  explanatory: { accent: COLORS.emeraldDim, bg: COLORS.bgCard, badge: 'NOTE' },
  technical: { accent: '#60A5FA', bg: 'rgba(10, 26, 38, 0.94)', badge: 'SYSTEM' },
  headline: { accent: COLORS.emerald, bg: 'rgba(4, 20, 14, 0.96)', badge: 'KEY POINT' },
};

export const StickyNote: React.FC<{
  title: string;
  body: string;
  variant?: StickyVariant;
  accentOverride?: string;
  x: number;
  y: number;
  width?: number;
  rotate?: number;
  enterFrame?: number;
  exitFrame?: number;
  fromX?: number;
  fromY?: number;
  pinned?: boolean;
  zIndex?: number;
}> = ({
  title,
  body,
  variant = 'explanatory',
  accentOverride,
  x,
  y,
  width = 340,
  rotate = -1.5,
  enterFrame = 0,
  exitFrame = 99999,
  fromX = 0,
  fromY = 40,
  pinned = true,
  zIndex = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame + 20) return null;

  const enterP = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: SPRING_SNAPPY,
  });
  const exitP =
    frame > exitFrame
      ? interpolate(frame, [exitFrame, exitFrame + 18], [1, 0], { extrapolateRight: 'clamp' })
      : 1;

  const floatY = Math.sin((frame + enterFrame) * 0.055) * 4;
  const style = VARIANT_STYLES[variant];
  const accent = accentOverride ?? style.accent;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        padding: '18px 22px',
        borderRadius: 14,
        background: style.bg,
        border: `1.5px solid ${accent}`,
        boxShadow: `0 22px 54px rgba(0,0,0,0.72), 0 0 28px ${accent}25`,
        backdropFilter: 'blur(12px)',
        transform: `translate(${(1 - enterP) * fromX}px, ${(1 - enterP) * fromY + floatY}px) rotate(${rotate * enterP}deg) scale(${(0.84 + 0.16 * enterP) * (0.9 + 0.1 * exitP)})`,
        opacity: enterP * exitP,
        fontFamily: FONT_SANS,
        color: COLORS.ivory,
        zIndex,
      }}
    >
      {pinned && (
        <div
          style={{
            position: 'absolute',
            top: -6,
            left: '50%',
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: accent,
            transform: 'translateX(-50%)',
            boxShadow: `0 0 10px ${accent}`,
          }}
        />
      )}
      <div
        style={{
          fontSize: 12,
          fontFamily: FONT_MONO,
          fontWeight: 700,
          letterSpacing: '0.14em',
          color: accent,
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: 18, lineHeight: 1.4, fontWeight: 500 }}>{body}</div>
    </div>
  );
};

export const ConnectingLine: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  enterFrame?: number;
  exitFrame?: number;
}> = ({ x1, y1, x2, y2, color = COLORS.emerald, enterFrame = 15, exitFrame = 99999 }) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame + 20) return null;

  const progress = interpolate(frame - enterFrame, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitP =
    frame > exitFrame
      ? interpolate(frame, [exitFrame, exitFrame + 15], [1, 0], { extrapolateRight: 'clamp' })
      : 1;
  const len = Math.hypot(x2 - x1, y2 - y1);

  return (
    <svg
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15, opacity: exitP }}
      width={1920}
      height={1080}
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={len}
        strokeDashoffset={len * (1 - progress)}
        strokeLinecap="round"
      />
      <circle cx={x1} cy={y1} r={5 * progress} fill={color} />
      <circle cx={x2} cy={y2} r={5 * progress} fill={color} />
    </svg>
  );
};
