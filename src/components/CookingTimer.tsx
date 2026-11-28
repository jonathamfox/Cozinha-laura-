import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Flame, Snowflake, Sparkles, Utensils } from 'lucide-react';

interface CookingTimerProps {
  cookMethod?: 'oven' | 'pan' | 'fridge';
  cookState: 'idle' | 'cooking' | 'done';
  progress: number;
  totalSeconds?: number;
}

const BURST_PARTICLES = [
  { angle: 0, distance: 66, color: '#FACC15', size: 10 },
  { angle: 36, distance: 72, color: '#E85D4A', size: 9 },
  { angle: 72, distance: 64, color: '#22C55E', size: 11 },
  { angle: 108, distance: 74, color: '#3B82F6', size: 9 },
  { angle: 144, distance: 68, color: '#F472B6', size: 10 },
  { angle: 180, distance: 70, color: '#FACC15', size: 11 },
  { angle: 216, distance: 65, color: '#FB923C', size: 9 },
  { angle: 252, distance: 74, color: '#22C55E', size: 10 },
  { angle: 288, distance: 66, color: '#A855F7', size: 9 },
  { angle: 324, distance: 72, color: '#E85D4A', size: 10 },
];

export const CookingTimer: React.FC<CookingTimerProps> = ({
  cookMethod = 'oven',
  cookState,
  progress,
  totalSeconds = 5,
}) => {
  const isFridge = cookMethod === 'fridge';
  const clampedProgress = Math.max(0, Math.min(100, progress));
  const remainingSeconds =
    cookState === 'done'
      ? 0
      : Math.max(1, Math.ceil(((100 - clampedProgress) / 100) * totalSeconds));

  const isUrgent = cookState === 'cooking' && remainingSeconds <= 2;
  const isHeatingUp = cookState === 'cooking' && clampedProgress >= 45 && !isUrgent;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedProgress / 100) * circumference;

  const ringColor =
    cookState === 'done'
      ? '#2F855A'
      : isUrgent
        ? '#E85D4A'
        : isFridge
          ? '#0284C7'
          : isHeatingUp
            ? '#EA580C'
            : '#F59E0B';

  const statusLabel = (() => {
    if (cookState === 'done') {
      return isFridge ? 'Ding! Bem geladinho!' : 'Ding! Ficou prontinho!';
    }
    if (isUrgent) {
      return 'Quase pronto! Segure a emoção!';
    }
    if (isFridge) {
      return isHeatingUp ? 'Ficando bem fresquinho...' : 'Gelando devagarinho...';
    }
    if (cookMethod === 'oven') {
      return isHeatingUp ? 'Cheirinho bom subindo do forno!' : 'Assando no forno quentinho...';
    }
    return isHeatingUp ? 'Borbulhando na panela!' : 'Cozinhando bem gostoso...';
  })();

  const dialRotation = (clampedProgress / 100) * 360;

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3">
      {/* Animated Kitchen Timer Dial */}
      <div className="relative flex items-center justify-center">
        {/* Expanding celebration shockwave when finished */}
        <AnimatePresence>
          {cookState === 'done' && (
            <>
              <motion.div
                initial={{ scale: 0.75, opacity: 0.9 }}
                animate={{ scale: 1.55, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="absolute w-36 h-36 rounded-full border-4 border-[#48BB78] pointer-events-none"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0.85 }}
                animate={{ scale: 1.35, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                className="absolute w-36 h-36 rounded-full border-4 border-[#FACC15] pointer-events-none"
              />
              {BURST_PARTICLES.map((p, idx) => {
                const rad = (p.angle * Math.PI) / 180;
                const tx = Math.cos(rad) * p.distance;
                const ty = Math.sin(rad) * p.distance;
                return (
                  <motion.span
                    key={idx}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                    animate={{ x: tx, y: ty, scale: [0.6, 1.25, 0], opacity: [1, 1, 0] }}
                    transition={{ duration: 0.85, ease: 'easeOut', delay: idx * 0.02 }}
                    aria-hidden="true"
                    className="absolute rounded-full pointer-events-none z-20"
                    style={{
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      backgroundColor: p.color,
                    }}
                  />
                );
              })}
            </>
          )}
        </AnimatePresence>

        {/* Main Animated Timer Body */}
        <motion.div
          animate={
            cookState === 'done'
              ? { scale: [1, 1.12, 1], rotate: [0, -5, 5, -3, 0] }
              : isUrgent
                ? { scale: [1, 1.07, 1], rotate: [-2.5, 2.5, -2.5] }
                : cookState === 'cooking'
                  ? { scale: [1, 1.025, 1] }
                  : { scale: 1 }
          }
          transition={
            cookState === 'done'
              ? { duration: 0.55 }
              : isUrgent
                ? { repeat: Infinity, duration: 0.38 }
                : { repeat: Infinity, duration: 1.1 }
          }
          className="relative w-36 h-36 flex items-center justify-center"
        >
          {/* Retro Kitchen Timer Ears / Alarm Bells on Top */}
          <motion.span
            aria-hidden="true"
            animate={
              cookState === 'done' || isUrgent
                ? { rotate: [-14, 14, -14] }
                : { rotate: 0 }
            }
            transition={{ repeat: cookState === 'done' ? 3 : Infinity, duration: 0.18 }}
            className="absolute -top-1 left-4 w-7 h-5 rounded-t-full border-3 border-[#2D241E]"
            style={{ backgroundColor: ringColor }}
          />
          <motion.span
            aria-hidden="true"
            animate={
              cookState === 'done' || isUrgent
                ? { rotate: [14, -14, 14] }
                : { rotate: 0 }
            }
            transition={{ repeat: cookState === 'done' ? 3 : Infinity, duration: 0.18 }}
            className="absolute -top-1 right-4 w-7 h-5 rounded-t-full border-3 border-[#2D241E]"
            style={{ backgroundColor: ringColor }}
          />

          {/* Circular Progress Dial SVG */}
          <svg viewBox="0 0 128 128" className="w-36 h-36 drop-shadow-sm" aria-hidden="true">
            <circle cx="64" cy="64" r="58" fill="#FFFDF9" stroke="#E7DFD3" strokeWidth="4" />
            <circle cx="64" cy="64" r={radius} fill="none" stroke="#EFE6D8" strokeWidth="10" />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke={ringColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 64 64)"
              style={{ transition: 'stroke-dashoffset 80ms linear, stroke 200ms ease' }}
            />

            {/* Tick Marks Around Dial */}
            {[0, 90, 180, 270].map((deg) => (
              <line
                key={deg}
                x1="64"
                y1="14"
                x2="64"
                y2="20"
                stroke="#C8B8A2"
                strokeWidth="3"
                strokeLinecap="round"
                transform={`rotate(${deg} 64 64)`}
              />
            ))}

            {/* Sweeping Timer Hand */}
            {cookState === 'cooking' && (
              <g transform={`rotate(${dialRotation} 64 64)`}>
                <line
                  x1="64"
                  y1="64"
                  x2="64"
                  y2="24"
                  stroke={ringColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.45"
                />
                <circle cx="64" cy="22" r="4" fill={ringColor} />
              </g>
            )}
          </svg>

          {/* Center Countdown Number or Done Celebration Badge */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {cookState === 'done' ? (
              <motion.div
                initial={{ scale: 0.4, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                className="w-16 h-16 rounded-full bg-[#2F855A] text-white flex items-center justify-center shadow-md"
              >
                <Check className="w-9 h-9 stroke-[3.5]" />
              </motion.div>
            ) : (
              <>
                <motion.span
                  key={remainingSeconds}
                  initial={{ scale: 1.35, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  className="font-display text-4xl font-bold tabular-nums leading-none"
                  style={{ color: ringColor }}
                >
                  {remainingSeconds}
                </motion.span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6B5D] mt-0.5">
                  {remainingSeconds === 1 ? 'segundo' : 'segundos'}
                </span>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Playful Status Message + Progress Bar */}
      <div className="w-full max-w-sm flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 font-display text-lg font-bold text-[#2D241E]">
          {cookState === 'done' ? (
            <Sparkles className="w-5 h-5 text-[#D97706]" />
          ) : isFridge ? (
            <Snowflake className="w-5 h-5 text-[#0284C7]" />
          ) : cookMethod === 'oven' ? (
            <Flame className="w-5 h-5 text-[#E85D4A]" />
          ) : (
            <Utensils className="w-5 h-5 text-[#D97706]" />
          )}
          <span>{statusLabel}</span>
        </div>

        <div className="w-full h-5 bg-[#EFE6D8] rounded-full overflow-hidden border border-[#DFD2C0] shadow-inner">
          <div
            className="h-full transition-all duration-100 rounded-full"
            style={{
              width: `${clampedProgress}%`,
              backgroundColor: ringColor,
            }}
          />
        </div>
      </div>
    </div>
  );
};
