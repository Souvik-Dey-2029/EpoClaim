import React from 'react';
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

export const AnimatedGrid: React.FC<{ speed?: number; opacity?: number }> = ({
  speed = 0.4,
  opacity = 0.08,
}) => {
  const frame = useCurrentFrame();
  const offset = (frame * speed) % 64;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(rgba(52, 211, 153, ${opacity}) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 211, 153, ${opacity}) 1px, transparent 1px)`,
        backgroundSize: '64px 64px',
        backgroundPosition: `${offset}px ${offset * 0.5}px`,
        pointerEvents: 'none',
      }}
    />
  );
};

export const ParticleField: React.FC<{ count?: number }> = ({ count = 24 }) => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: count }, (_, i) => {
    const seed = i * 137.5;
    const x = ((seed * 19) % 1920);
    const baseY = ((seed * 31) % 1080);
    const y = (baseY - frame * (0.3 + (i % 4) * 0.15) + 1080) % 1080;
    const size = 2 + (i % 4);
    const alpha = 0.15 + (i % 5) * 0.07;
    return { x, y, size, alpha, key: i };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {particles.map((p) => (
        <div
          key={p.key}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.key % 5 === 0 ? COLORS.orange : COLORS.emerald,
            opacity: p.alpha,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/**
 * Preserves 100% of the original 1920x966 screen recording with all 4 edges visible.
 * Supports lateral/vertical camera tracking and 3D perspective without cropping.
 */
export const UncroppedRecording: React.FC<{
  startFrom: number;
  endAt: number;
  foregroundScale?: number;
  translateX?: number;
  translateY?: number;
  rotateY?: number;
  rotateX?: number;
  opacity?: number;
}> = ({
  startFrom,
  endAt,
  foregroundScale = 0.88,
  translateX = 0,
  translateY = 0,
  rotateY = 0,
  rotateX = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(Math.sin(frame * 0.025), [-1, 1], [0.28, 0.38]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark, opacity }}>
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <OffthreadVideo
          src={staticFile('source_recording.mp4')}
          startFrom={startFrom}
          endAt={endAt}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: `blur(42px) brightness(${sweep})`,
            transform: 'scale(1.12)',
          }}
        />
      </AbsoluteFill>
      <AnimatedGrid opacity={0.05} />
      <ParticleField count={18} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          perspective: 1800,
        }}
      >
        <div
          style={{
            width: 1920 * foregroundScale,
            height: 966 * foregroundScale,
            borderRadius: 12,
            overflow: 'hidden',
            border: `1.5px solid ${COLORS.bgCardBorder}`,
            boxShadow: '0 32px 90px rgba(0,0,0,0.85), 0 0 40px rgba(52, 211, 153, 0.1)',
            transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          }}
        >
          <OffthreadVideo
            src={staticFile('source_recording.mp4')}
            startFrom={startFrom}
            endAt={endAt}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
