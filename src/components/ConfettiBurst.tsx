import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ConfettiBurstProps {
  burstKey: number;
}

interface ConfettiPiece {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotate: number;
  size: number;
  color: string;
  shape: 'rect' | 'circle' | 'star';
  delay: number;
  duration: number;
}

const CONFETTI_COLORS = [
  '#E85D4A',
  '#F6AD55',
  '#48BB78',
  '#38BDF8',
  '#F472B6',
  '#A78BFA',
  '#FBBF24',
];

function buildPieces(seed: number): ConfettiPiece[] {
  const pieces: ConfettiPiece[] = [];
  const pseudo = (i: number, mult: number) => {
    const val = Math.sin((i + 1 + seed * 37) * mult) * 10000;
    return val - Math.floor(val);
  };

  // Top shower confetti (42 pieces)
  for (let i = 0; i < 42; i++) {
    const startX = pseudo(i, 12.9898) * 96 + 2;
    const drift = (pseudo(i, 78.233) - 0.5) * 22;
    const shapes: ConfettiPiece['shape'][] = ['rect', 'circle', 'star'];
    pieces.push({
      id: i,
      startX,
      startY: -8 - pseudo(i, 45.164) * 18,
      endX: startX + drift,
      endY: 108,
      rotate: (pseudo(i, 93.719) - 0.5) * 720,
      size: 10 + pseudo(i, 19.31) * 9,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      shape: shapes[i % shapes.length],
      delay: pseudo(i, 31.415) * 0.75,
      duration: 2.5 + pseudo(i, 27.18) * 1.4,
    });
  }

  // Left & right party-popper bursts (16 pieces)
  for (let i = 0; i < 16; i++) {
    const fromLeft = i % 2 === 0;
    const idx = 42 + i;
    const startX = fromLeft ? 4 : 96;
    const startY = 82;
    const spreadX = fromLeft ? 18 + pseudo(idx, 14.3) * 42 : 40 + pseudo(idx, 14.3) * 42;
    const peakY = 12 + pseudo(idx, 52.7) * 42;
    pieces.push({
      id: idx,
      startX,
      startY,
      endX: spreadX,
      endY: peakY,
      rotate: (fromLeft ? 1 : -1) * (280 + pseudo(idx, 63.1) * 360),
      size: 11 + pseudo(idx, 11.7) * 7,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      shape: i % 3 === 0 ? 'star' : 'rect',
      delay: pseudo(idx, 21.9) * 0.18,
      duration: 1.8 + pseudo(idx, 33.4) * 0.8,
    });
  }

  return pieces;
}

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ burstKey }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  const pieces = useMemo(() => buildPieces(burstKey), [burstKey]);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            left: `${p.startX}vw`,
            top: `${p.startY}vh`,
            opacity: 1,
            scale: 0.7,
            rotate: 0,
          }}
          animate={{
            left: `${p.endX}vw`,
            top: `${p.endY}vh`,
            opacity: [1, 1, 0.9, 0],
            scale: [0.8, 1.1, 1, 0.85],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: p.id >= 42 ? 'easeOut' : 'easeIn',
          }}
          className="absolute"
        >
          {p.shape === 'circle' ? (
            <span
              className="block rounded-full shadow-xs"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
              }}
            />
          ) : p.shape === 'star' ? (
            <svg
              width={p.size + 4}
              height={p.size + 4}
              viewBox="0 0 24 24"
              fill={p.color}
            >
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
            </svg>
          ) : (
            <span
              className="block rounded-[3px] shadow-xs"
              style={{
                width: `${p.size}px`,
                height: `${Math.max(6, Math.round(p.size * 0.56))}px`,
                backgroundColor: p.color,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};
