import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Droplets,
  Flame,
  Heart,
  Leaf,
  RefreshCw,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  INGREDIENT_CURIOSITIES,
  type CuriosityIconKind,
} from '../data/ingredientFacts';
import { IngredientGraphic } from './FoodIllustrations';
import { playPop } from '../utils/soundEngine';

interface ChefCuriositiesProps {
  soundEnabled: boolean;
}

const CARDS_PER_PAGE = 4;

function renderTopicIcon(kind: CuriosityIconKind) {
  switch (kind) {
    case 'leaf':
      return <Leaf className="w-4 h-4 text-[#2F855A]" />;
    case 'sun':
      return <Sun className="w-4 h-4 text-[#D97706]" />;
    case 'heart':
      return <Heart className="w-4 h-4 text-[#E85D4A]" />;
    case 'droplets':
      return <Droplets className="w-4 h-4 text-[#0284C7]" />;
    case 'flame':
      return <Flame className="w-4 h-4 text-[#EA580C]" />;
    case 'sparkles':
      return <Sparkles className="w-4 h-4 text-[#9333EA]" />;
  }
}

export const ChefCuriosities: React.FC<ChefCuriositiesProps> = ({ soundEnabled }) => {
  const [page, setPage] = useState(0);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const totalPages = Math.ceil(INGREDIENT_CURIOSITIES.length / CARDS_PER_PAGE);
  const currentCards = INGREDIENT_CURIOSITIES.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE,
  );

  const handleNextPage = () => {
    playPop(soundEnabled);
    setHighlightedId(null);
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section aria-label="Curiosidades da Chefe Laura">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2D241E]">
            Curiosidades da Chefe Laura
          </h2>
          <p className="text-sm sm:text-base text-[#6B5D50] mt-0.5">
            Toque nos ingredientes para descobrir segredos divertidos das receitas!
          </p>
        </div>

        <button
          type="button"
          onClick={handleNextPage}
          className="self-start sm:self-auto px-4 py-2.5 rounded-2xl bg-white hover:bg-[#EFE6D8] border border-[#DFD2C0] font-display text-base font-bold text-[#2D241E] flex items-center gap-2 cursor-pointer transition-transform active:scale-95 shrink-0"
        >
          <RefreshCw className="w-4 h-4 text-[#E85D4A]" />
          <span>Ver Outras ({page + 1}/{totalPages})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {currentCards.map((item) => {
          const isHighlighted = highlightedId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => {
                playPop(soundEnabled);
                setHighlightedId((curr) => (curr === item.id ? null : item.id));
              }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="text-left rounded-[28px] p-5 border-2 flex flex-col gap-3 transition-shadow shadow-sm hover:shadow-md cursor-pointer"
              style={{
                backgroundColor: item.accentBg,
                borderColor: isHighlighted ? '#E85D4A' : item.accentBorder,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-16 h-16 rounded-2xl bg-white/90 border border-white shadow-xs flex items-center justify-center shrink-0">
                  <IngredientGraphic id={item.id} className="w-12 h-12" />
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/85 text-xs font-bold text-[#4A3E35] border border-black/5">
                  {renderTopicIcon(item.iconKind)}
                  <span>{item.tag}</span>
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#2D241E]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A3E35] leading-relaxed mt-1">
                  {item.fact}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
