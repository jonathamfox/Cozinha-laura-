import React from 'react';
import { motion } from 'motion/react';
import { Apple, Award, Cake, Candy, ChefHat, Cookie, Crown, Lock, Star } from 'lucide-react';
import type { Achievement, MedalTheme } from '../data/achievements';

interface MedalBadgeProps {
  achievement: Achievement;
  unlocked: boolean;
  isNew?: boolean;
  delayIndex?: number;
}

const THEME_PALETTE: Record<
  MedalTheme,
  { ribbon: string; ribbonDark: string; rim: string; core: string; glow: string }
> = {
  gold: {
    ribbon: '#E85D4A',
    ribbonDark: '#B83B2A',
    rim: '#D97706',
    core: '#FBBF24',
    glow: 'rgba(251, 191, 36, 0.38)',
  },
  coral: {
    ribbon: '#2F855A',
    ribbonDark: '#22543D',
    rim: '#E85D4A',
    core: '#F59E0B',
    glow: 'rgba(232, 93, 74, 0.32)',
  },
  emerald: {
    ribbon: '#D97706',
    ribbonDark: '#92400E',
    rim: '#2F855A',
    core: '#34D399',
    glow: 'rgba(52, 211, 153, 0.32)',
  },
  amber: {
    ribbon: '#2563EB',
    ribbonDark: '#1E40AF',
    rim: '#D97706',
    core: '#FCD34D',
    glow: 'rgba(252, 211, 77, 0.35)',
  },
  sky: {
    ribbon: '#E85D4A',
    ribbonDark: '#9B2C2C',
    rim: '#2563EB',
    core: '#60A5FA',
    glow: 'rgba(96, 165, 250, 0.34)',
  },
  royal: {
    ribbon: '#9333EA',
    ribbonDark: '#6B21A8',
    rim: '#D97706',
    core: '#FDE047',
    glow: 'rgba(253, 224, 71, 0.45)',
  },
};

function renderMedalIcon(id: Achievement['id'], unlocked: boolean) {
  if (!unlocked) {
    return <Lock className="w-6 h-6 text-[#9A8B7A]" />;
  }
  const iconClass = 'w-7 h-7 text-[#2D241E] stroke-[2.4]';
  switch (id) {
    case 'primeiro_prato':
      return <ChefHat className={iconClass} />;
    case 'pequena_chef':
      return <Award className={iconClass} />;
    case 'confeiteira_bolos':
      return <Cake className={iconClass} />;
    case 'mestre_bolachas':
      return <Cookie className={iconClass} />;
    case 'doceira_real':
      return <Candy className={iconClass} />;
    case 'amiga_das_frutas':
      return <Apple className={iconClass} />;
    case 'dez_receitas':
      return <Star className={iconClass} />;
    case 'super_chefe_laura':
      return <Crown className={iconClass} />;
  }
}

export const MedalBadge: React.FC<MedalBadgeProps> = ({
  achievement,
  unlocked,
  isNew = false,
  delayIndex = 0,
}) => {
  const palette = THEME_PALETTE[achievement.theme];

  return (
    <motion.div
      initial={isNew ? { scale: 0.65, opacity: 0, y: 12 } : { opacity: 1, scale: 1 }}
      animate={
        isNew
          ? { scale: [0.65, 1.08, 1], opacity: 1, y: 0 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ delay: delayIndex * 0.1, duration: 0.4 }}
      className={`relative rounded-3xl p-4 flex flex-col items-center text-center gap-2 border transition-colors ${
        unlocked
          ? isNew
            ? 'bg-[#FFFBEB] border-[#F59E0B] shadow-md'
            : 'bg-[#FFFDF9] border-[#E7DFD3] shadow-sm'
          : 'bg-[#F6F1EA] border-[#E7DFD3] opacity-65'
      }`}
    >
      {isNew && (
        <span className="font-display text-xs font-bold text-[#B45309] tracking-wide">
          Nova Medalha!
        </span>
      )}

      {/* Shiny Medal Visual */}
      <div className="relative w-20 h-24 flex flex-col items-center justify-start">
        {/* Ribbon */}
        <svg viewBox="0 0 80 34" className="w-14 h-7 -mb-2 z-0" aria-hidden="true">
          <path
            d="M16 0 L34 0 L40 28 L24 28 Z"
            fill={unlocked ? palette.ribbon : '#D6C9B8'}
          />
          <path
            d="M46 0 L64 0 L56 28 L40 28 Z"
            fill={unlocked ? palette.ribbonDark : '#C4B5A2'}
          />
        </svg>

        {/* Scalloped Shiny Coin */}
        <div
          className="relative w-16 h-16 rounded-full flex items-center justify-center overflow-hidden z-10 border-4"
          style={{
            backgroundColor: unlocked ? palette.core : '#E6DDD0',
            borderColor: unlocked ? palette.rim : '#C8B9A6',
            boxShadow: unlocked ? `0 6px 18px ${palette.glow}` : 'none',
          }}
        >
          {/* Inner Metallic Ring */}
          <div
            className="w-12 h-12 rounded-full border-2 flex items-center justify-center"
            style={{
              borderColor: unlocked ? 'rgba(255,255,255,0.65)' : 'rgba(154,139,122,0.35)',
              background: unlocked
                ? 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65), transparent 62%)'
                : 'none',
            }}
          >
            {renderMedalIcon(achievement.id, unlocked)}
          </div>

          {/* Animated Glossy Sheen Sweep */}
          {unlocked && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-7 bg-white/60 animate-medal-shine"
            />
          )}
        </div>
      </div>

      <div className="min-w-0">
        <p className="font-display text-base font-bold text-[#2D241E] leading-tight">
          {achievement.title}
        </p>
        <p className="text-xs font-medium text-[#6B5D50] mt-0.5 leading-snug">
          {achievement.description}
        </p>
      </div>
    </motion.div>
  );
};
