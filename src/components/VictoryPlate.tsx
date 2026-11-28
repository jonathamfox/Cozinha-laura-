import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Check, Heart, RotateCcw, Star, Volume2 } from 'lucide-react';
import type { Recipe } from '../data/recipes';
import { ACHIEVEMENTS, getUnlockedAchievementIds, type AchievementId } from '../data/achievements';
import { DishArtwork } from './DishArtwork';
import { ConfettiBurst } from './ConfettiBurst';
import { MedalBadge } from './MedalBadge';
import {
  playConfettiPopper,
  playEatBite,
  playPop,
  playVictoryFanfare,
  prefetchPhrases,
  speakFamilyPraise,
  stopVoice,
  type FamilyVoiceRole,
} from '../utils/soundEngine';

interface VictoryPlateProps {
  recipe: Recipe;
  recipeStars: Record<string, number>;
  newlyUnlockedIds: AchievementId[];
  soundEnabled: boolean;
  onCookAgain: () => void;
  onChooseAnother: () => void;
}

type TasterId = FamilyVoiceRole;

interface FamilyTaster {
  id: TasterId;
  name: string;
  praises: string[];
  accentBg: string;
  accentBorder: string;
}

const FAMILY_TASTERS: FamilyTaster[] = [
  {
    id: 'mamae',
    name: 'Mamãe',
    praises: [
      'Que delícia, minha filha! Ficou maravilhoso!',
      'Uau, Laura! Você cozinha com muito amor!',
      'Hum, que cheirinho bom! A mamãe amou!',
      'Está perfeito, meu amor! Nota mil!',
      'Nossa, que capricho! Parece comida de restaurante!',
      'Que orgulho de você, Chefe Laura! Está divino!',
      'Amei cada pedacinho, filha! Posso repetir?',
      'Você tem mãos de fada na cozinha, querida!',
      'Que sabor incrível! O melhor que já provei!',
      'Parabéns, princesa! Esse prato está dos deuses!',
    ],
    accentBg: '#FFF1F2',
    accentBorder: '#FDA4AF',
  },
  {
    id: 'papai',
    name: 'Papai',
    praises: [
      'Nota dez, Chefe Laura! Que prato incrível!',
      'Uau, filhota! O papai ficou impressionado!',
      'Isso aqui está bom demais! Parabéns, campeã!',
      'Que obra de arte na cozinha! Mandou muito bem!',
      'Hum, o papai quer aprender essa receita com você!',
      'Espetacular, Laura! Você é uma verdadeira mestre-cuca!',
      'Que sabor fantástico! Nota dez com louvor!',
      'Sensacional, minha filha! Superou tudo!',
      'O papai adorou! Nunca comi algo tão gostoso!',
      'Bravíssimo, Chefe! Esse tempero está perfeito!',
    ],
    accentBg: '#EFF6FF',
    accentBorder: '#93C5FD',
  },
  {
    id: 'irmao',
    name: 'Irmão',
    praises: [
      'Caramba, Laura! Isso aqui tá muito bom, quero mais!',
      'Mano do céu, ficou irado! Manda outro prato!',
      'Nossa, tá top demais! Você manda muito bem!',
      'Que isso, irmãzinha?! Tá bom pra caramba!',
      'Sério, ficou épico! Melhor lanche da vida!',
      'Uou, arrasou muito! Posso comer tudo?',
      'Sinistro de bom! Tô impressionado de verdade!',
      'Valeu, Chefe! Esse aqui ganhou dez de dez!',
      'Cara, tá delicioso demais! Faz de novo depois!',
      'Show de bola! Você é a melhor cozinheira da casa!',
    ],
    accentBg: '#F0FDF4',
    accentBorder: '#86EFAC',
  },
];

function renderTasterAvatar(id: TasterId) {
  switch (id) {
    case 'mamae':
      return (
        <svg viewBox="0 0 80 80" className="w-20 h-20" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FFE4E6" />
          <path d="M18 44 C18 20, 62 20, 62 44 C64 56, 58 64, 54 64 L26 64 C22 64, 16 56, 18 44 Z" fill="#5D4037" />
          <circle cx="40" cy="42" r="17" fill="#FBD3B6" />
          <path d="M23 36 C28 24, 52 24, 57 36 C49 32, 31 32, 23 36 Z" fill="#5D4037" />
          <circle cx="34" cy="41" r="2.3" fill="#2D241E" />
          <circle cx="46" cy="41" r="2.3" fill="#2D241E" />
          <circle cx="30" cy="46" r="3" fill="#FDA4AF" opacity="0.7" />
          <circle cx="50" cy="46" r="3" fill="#FDA4AF" opacity="0.7" />
          <path d="M34 49 Q40 54 46 49" stroke="#C53030" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'papai':
      return (
        <svg viewBox="0 0 80 80" className="w-20 h-20" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#DBEAFE" />
          <circle cx="40" cy="42" r="18" fill="#FBD3B6" />
          <path d="M22 36 C22 22, 58 22, 58 36 C50 30, 30 30, 22 36 Z" fill="#4A3525" />
          <circle cx="34" cy="41" r="4.5" fill="none" stroke="#2D3748" strokeWidth="2" />
          <circle cx="46" cy="41" r="4.5" fill="none" stroke="#2D3748" strokeWidth="2" />
          <line x1="38.5" y1="41" x2="41.5" y2="41" stroke="#2D3748" strokeWidth="2" />
          <circle cx="34" cy="41" r="1.8" fill="#2D241E" />
          <circle cx="46" cy="41" r="1.8" fill="#2D241E" />
          <path d="M34 49 Q40 54 46 49" stroke="#744210" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'irmao':
      return (
        <svg viewBox="0 0 80 80" className="w-20 h-20" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#DCFCE7" />
          <circle cx="40" cy="44" r="17" fill="#FBD3B6" />
          <path d="M23 36 C25 22, 55 22, 57 36 Z" fill="#2F855A" />
          <rect x="23" y="33" width="38" height="5" rx="2.5" fill="#276749" />
          <circle cx="34" cy="44" r="2.3" fill="#2D241E" />
          <circle cx="46" cy="44" r="2.3" fill="#2D241E" />
          <circle cx="30" cy="49" r="2.5" fill="#FCA5A5" opacity="0.65" />
          <circle cx="50" cy="49" r="2.5" fill="#FCA5A5" opacity="0.65" />
          <path d="M34 51 Q40 56 46 51" stroke="#9B2C2C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}

export const VictoryPlate: React.FC<VictoryPlateProps> = ({
  recipe,
  recipeStars,
  newlyUnlockedIds,
  soundEnabled,
  onCookAgain,
  onChooseAnother,
}) => {
  const [selectedTasters, setSelectedTasters] = useState<TasterId[]>([]);
  const [praiseIndexByTaster, setPraiseIndexByTaster] = useState<Record<TasterId, number>>(() => ({
    mamae: Math.floor(Math.random() * 10),
    papai: Math.floor(Math.random() * 10),
    irmao: Math.floor(Math.random() * 10),
  }));
  const [imgError, setImgError] = useState(false);
  const [confettiBurstKey, setConfettiBurstKey] = useState(1);

  const unlockedIds = getUnlockedAchievementIds(recipeStars);
  const sortedAchievements = [...ACHIEVEMENTS].sort((a, b) => {
    const aNew = newlyUnlockedIds.includes(a.id) ? 2 : unlockedIds.includes(a.id) ? 1 : 0;
    const bNew = newlyUnlockedIds.includes(b.id) ? 2 : unlockedIds.includes(b.id) ? 1 : 0;
    return bNew - aNew;
  });

  useEffect(() => {
    prefetchPhrases([], soundEnabled);
    playConfettiPopper(soundEnabled);
    playVictoryFanfare(soundEnabled);
    return () => {
      stopVoice();
    };
  }, [recipe.id, soundEnabled]);

  const handleSelectTaster = (taster: FamilyTaster) => {
    const alreadyTasted = selectedTasters.includes(taster.id);
    let praiseIdx = praiseIndexByTaster[taster.id];

    if (alreadyTasted) {
      // Tapping again cycles to the next of the 10 praises and speaks it aloud!
      praiseIdx = (praiseIdx + 1) % taster.praises.length;
      setPraiseIndexByTaster((prev) => ({ ...prev, [taster.id]: praiseIdx }));
      playPop(soundEnabled);
    } else {
      playEatBite(soundEnabled);
    }

    const spokenPraise = taster.praises[praiseIdx];
    speakFamilyPraise(taster.id, spokenPraise, soundEnabled);

    if (!alreadyTasted) {
      const next = [...selectedTasters, taster.id];
      setSelectedTasters(next);

      if (next.length === 3) {
        setConfettiBurstKey((k) => k + 1);
        playConfettiPopper(soundEnabled);
        playVictoryFanfare(soundEnabled);
      }
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-[36px] p-6 sm:p-10 shadow-sm border border-[#E7DFD3] flex flex-col items-center gap-6 text-center relative">
      <ConfettiBurst burstKey={confettiBurstKey} />
      {/* 3 Earned Gold Stars */}
      <div className="flex items-center gap-3">
        {[0, 1, 2].map((idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: idx * 0.12, type: 'spring', stiffness: 320, damping: 16 }}
          >
            <Star className="w-11 h-11 text-[#D97706] fill-[#F6AD55]" />
          </motion.div>
        ))}
      </div>

      <div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2D241E]">
          Parabéns, Chefe Laura!
        </h2>
        <p className="font-display text-xl text-[#6B5D50] mt-1">
          Sua {recipe.title} ficou pronta!
        </p>
      </div>

      {/* Finished Dish Picture */}
      <div className="relative w-full max-w-md aspect-[4/3] rounded-[28px] overflow-hidden border-4 border-[#EFE6D8] shadow-sm bg-[#FAF7F2]">
        {recipe.dishImage && !imgError ? (
          <img
            src={recipe.dishImage}
            alt={recipe.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 bg-gradient-to-b from-[#FFFDF9] to-[#F7EFE4]">
            <DishArtwork recipe={recipe} className="w-60 h-48" />
            <span className="font-display text-xl font-bold text-[#2D241E]">{recipe.title}</span>
          </div>
        )}
      </div>

      {/* Select 3 People to Taste: Mamãe, Papai, Irmão */}
      <section aria-label="Escolher quem vai experimentar" className="w-full pt-2 border-t border-[#EFE6D8]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-2xl font-bold text-[#2D241E]">
            Selecione as 3 pessoas para experimentar!
          </h3>
          <span className="text-sm font-semibold text-[#6B5D50] tabular-nums">
            {selectedTasters.length} de 3 provaram
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FAMILY_TASTERS.map((taster) => {
            const tasted = selectedTasters.includes(taster.id);
            const currentPraise = taster.praises[praiseIndexByTaster[taster.id]];
            return (
              <motion.button
                key={taster.id}
                type="button"
                onClick={() => handleSelectTaster(taster)}
                whileTap={{ scale: 0.94 }}
                className="relative rounded-3xl p-4 border-2 flex flex-col items-center gap-2 cursor-pointer transition-all shadow-sm"
                style={{
                  backgroundColor: tasted ? taster.accentBg : '#FFFDF9',
                  borderColor: tasted ? taster.accentBorder : '#E7DFD3',
                }}
              >
                {!tasted && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-[28px] border-[3px] border-[#F59E0B] animate-guide-ring"
                  />
                )}
                {renderTasterAvatar(taster.id)}
                <span className="font-display text-xl font-bold text-[#2D241E] flex items-center gap-1.5">
                  {taster.name}
                  {tasted && <Volume2 className="w-4 h-4 text-[#2F855A]" />}
                </span>
                <span className="text-sm font-semibold text-[#4A3E35] leading-snug">
                  {tasted ? `“${currentPraise}”` : 'Toque para servir'}
                </span>
                {tasted && (
                  <span className="text-[11px] font-semibold text-[#7A6B5D]">
                    Toque para outro elogio
                  </span>
                )}

                {tasted && (
                  <span className="absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full bg-[#2F855A] text-white flex items-center justify-center shadow">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {selectedTasters.length === 3 && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-4 py-2.5 px-5 rounded-2xl bg-[#F0FDF4] border border-[#86EFAC] inline-flex items-center gap-2 font-display text-lg font-bold text-[#276749]"
          >
            <Heart className="w-5 h-5 fill-[#E85D4A] text-[#E85D4A]" />
            Mamãe, Papai e Irmão adoraram!
          </motion.div>
        )}
      </section>

      {/* Shiny Medals & Achievements Showcase */}
      <section aria-label="Medalhas da Chefe Laura" className="w-full pt-4 border-t border-[#EFE6D8]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-2xl font-bold text-[#2D241E]">
            {newlyUnlockedIds.length > 0 ? 'Nova Medalha Conquistada!' : 'Suas Medalhas Brilhantes'}
          </h3>
          <span className="text-sm font-semibold text-[#6B5D50] tabular-nums">
            {unlockedIds.length} de {ACHIEVEMENTS.length} medalhas
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {sortedAchievements.map((achievement, idx) => (
            <MedalBadge
              key={achievement.id}
              achievement={achievement}
              unlocked={unlockedIds.includes(achievement.id)}
              isNew={newlyUnlockedIds.includes(achievement.id)}
              delayIndex={idx}
            />
          ))}
        </div>
      </section>

      {/* Main Action Buttons */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={onChooseAnother}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#E85D4A] hover:bg-[#D64937] text-white font-display text-xl font-bold shadow-sm flex items-center justify-center gap-3 cursor-pointer transition-transform active:scale-95"
        >
          <BookOpen className="w-6 h-6" />
          Fazer Outra Receita
        </button>

        <button
          type="button"
          onClick={onCookAgain}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#EFE6D8] hover:bg-[#E4D7C4] text-[#2D241E] font-display text-xl font-bold flex items-center justify-center gap-3 cursor-pointer transition-transform active:scale-95"
        >
          <RotateCcw className="w-6 h-6" />
          Fazer de Novo
        </button>
      </div>
    </div>
  );
};
