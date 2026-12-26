import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

export interface CursorPoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

export const AnimatedCursor: React.FC<{ points: CursorPoint[] }> = ({ points }) => {
  const frame = useCurrentFrame();
  if (points.length === 0) return null;

  let x = points[0].x;
  let y = points[0].y;
  let clickPulse = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1]);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      x = a.x + (b.x - a.x) * eased;
      y = a.y + (b.y - a.y) * eased;
    } else if (frame > b.frame) {
      x = b.x;
      y = b.y;
    }
    if (b.click && frame >= b.frame && frame <= b.frame + 22) {
      clickPulse = interpolate(frame, [b.frame, b.frame + 22], [1, 0]);
    }
  }

  return (
    <div style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none', zIndex: 60 }}>
      {clickPulse > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -22,
            top: -22,
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: `2.5px solid ${COLORS.emerald}`,
            transform: `scale(${1 + (1 - clickPulse) * 1.5})`,
            opacity: clickPulse,
          }}
        />
      )}
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 3L19 12L12 13.5L9 20L5 3Z"
          fill={COLORS.ivory}
          stroke={COLORS.bgDark}
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
};

export const UIHighlightRing: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  enterFrame?: number;
  exitFrame?: number;
}> = ({ x, y, width, height, color = COLORS.emerald, enterFrame = 0, exitFrame = 99999 }) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) return null;
  const pulse = 0.65 + 0.35 * Math.sin((frame - enterFrame) * 0.14);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        borderRadius: 12,
        border: `2.5px solid ${color}`,
        boxShadow: `0 0 28px ${color}66`,
        opacity: pulse,
        pointerEvents: 'none',
        zIndex: 25,
      }}
    />
  );
};
