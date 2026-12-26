import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS, SPRING_SNAPPY } from '../theme';

export const MaskRevealText: React.FC<{
  text: string;
  fontSize?: number;
  color?: string;
  enterFrame?: number;
  fontWeight?: number;
}> = ({ text, fontSize = 72, color = COLORS.ivory, enterFrame = 0, fontWeight = 800 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - enterFrame), fps, config: SPRING_SNAPPY });

  return (
    <div style={{ overflow: 'hidden', display: 'inline-block' }}>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize,
          fontWeight,
          color,
          letterSpacing: '-0.02em',
          transform: `translateY(${(1 - p) * 105}%)`,
          opacity: p,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const WordTransform: React.FC<{
  fromWord: string;
  toWord: string;
  switchFrame: number;
  fontSize?: number;
  fromColor?: string;
  toColor?: string;
}> = ({
  fromWord,
  toWord,
  switchFrame,
  fontSize = 84,
  fromColor = COLORS.orange,
  toColor = COLORS.emerald,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isSecond = frame >= switchFrame;
  const p = spring({
    frame: Math.max(0, frame - (isSecond ? switchFrame : 0)),
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <div
      style={{
        fontFamily: FONT_SANS,
        fontSize,
        fontWeight: 900,
        letterSpacing: '-0.03em',
        color: isSecond ? toColor : fromColor,
        transform: `scale(${0.92 + 0.08 * p})`,
        opacity: p,
        textShadow: '0 10px 34px rgba(0,0,0,0.85)',
      }}
    >
      {isSecond ? toWord : fromWord}
    </div>
  );
};

export const FloatingCallout: React.FC<{
  label: string;
  x: number;
  y: number;
  accent?: string;
  enterFrame?: number;
  exitFrame?: number;
}> = ({ label, x, y, accent = COLORS.emerald, enterFrame = 0, exitFrame = 99999 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame + 20) return null;

  const p = spring({ frame: Math.max(0, frame - enterFrame), fps, config: SPRING_SNAPPY });
  const exitP =
    frame > exitFrame
      ? interpolate(frame, [exitFrame, exitFrame + 16], [1, 0], { extrapolateRight: 'clamp' })
      : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        padding: '10px 22px',
        borderRadius: 999,
        background: 'rgba(4, 20, 14, 0.9)',
        border: `1.5px solid ${accent}`,
        color: COLORS.ivory,
        fontFamily: FONT_MONO,
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: '0.14em',
        transform: `translateY(${(1 - p) * -16}px) scale(${0.9 + 0.1 * p})`,
        opacity: p * exitP,
        boxShadow: '0 12px 32px rgba(0,0,0,0.6)',
        zIndex: 30,
      }}
    >
      {label}
    </div>
  );
};
