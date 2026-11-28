import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Flame,
  Plus,
  Snowflake,
  Sparkles,
  Trash2,
  Utensils,
} from 'lucide-react';
import {
  INGREDIENTS,
  type DishVisualStyle,
  type IngredientId,
  type Recipe,
  type RecipeCategory,
  type RecipeStep,
} from '../data/recipes';
import { DishArtwork } from './DishArtwork';
import { IngredientGraphic } from './FoodIllustrations';
import { playPop, playSplash } from '../utils/soundEngine';

interface PantryCreatorProps {
  soundEnabled: boolean;
  onBack: () => void;
  onCreateAndCook: (recipe: Recipe) => void;
}

interface PantryShelf {
  id: string;
  label: string;
  items: IngredientId[];
}

const PANTRY_SHELVES: PantryShelf[] = [
  {
    id: 'frutas_legumes',
    label: 'Frutas e Verduras',
    items: [
      'morango',
      'banana',
      'maca',
      'uva',
      'cenoura',
      'tomatinho',
      'batata',
      'limao',
      'laranja',
      'maracuja',
      'milho',
    ],
  },
  {
    id: 'massas_secos',
    label: 'Massas e Secos',
    items: [
      'farinha',
      'polvilho',
      'tapioca',
      'aveia',
      'fuba',
      'arroz',
      'feijao',
      'macarrao',
      'pao',
      'massa_pizza',
      'acucar',
      'coco',
      'canela',
    ],
  },
  {
    id: 'geladeira_proteinas',
    label: 'Leites, Queijos e Mais',
    items: [
      'ovo',
      'leite',
      'leite_condensado',
      'creme_leite',
      'iogurte',
      'manteiga',
      'queijo',
      'presunto',
      'carne',
      'oleo',
      'molho_tomate',
    ],
  },
  {
    id: 'doces_enfeites',
    label: 'Doces e Enfeites',
    items: [
      'chocolate',
      'doce_leite',
      'goiabada',
      'mel',
      'baunilha',
      'suco_laranja',
      'granulado',
      'confete',
      'manjericao',
      'hortela',
    ],
  },
];

const COOK_OPTIONS: Array<{
  id: 'oven' | 'pan' | 'fridge' | 'none';
  label: string;
  desc: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'oven',
    label: 'No Forno',
    desc: 'Assar quentinho',
    icon: <Flame className="w-6 h-6 text-[#E85D4A]" />,
  },
  {
    id: 'pan',
    label: 'Na Panela',
    desc: 'Cozinhar mexendo',
    icon: <Utensils className="w-6 h-6 text-[#D97706]" />,
  },
  {
    id: 'fridge',
    label: 'Na Geladeira',
    desc: 'Deixar geladinho',
    icon: <Snowflake className="w-6 h-6 text-[#0284C7]" />,
  },
  {
    id: 'none',
    label: 'Sem Fogo',
    desc: 'Pronto na hora!',
    icon: <Sparkles className="w-6 h-6 text-[#2F855A]" />,
  },
];

const STYLE_OPTIONS: Array<{
  style: DishVisualStyle;
  label: string;
  category: RecipeCategory;
  defaultColor: string;
  secondaryColor: string;
  accentColor: string;
}> = [
  {
    style: 'bolo_redondo',
    label: 'Bolo Especial',
    category: 'bolos',
    defaultColor: '#F6AD55',
    secondaryColor: '#5D4037',
    accentColor: '#D97706',
  },
  {
    style: 'pizza',
    label: 'Pizza Criativa',
    category: 'salgados',
    defaultColor: '#F6AD55',
    secondaryColor: '#E53E3E',
    accentColor: '#E85D4A',
  },
  {
    style: 'taca_sobremesa',
    label: 'Taça Doce',
    category: 'doces',
    defaultColor: '#F472B6',
    secondaryColor: '#FDE68A',
    accentColor: '#DB2777',
  },
  {
    style: 'cookie',
    label: 'Bolacha / Biscoito',
    category: 'bolachas',
    defaultColor: '#D69E2E',
    secondaryColor: '#744210',
    accentColor: '#B45309',
  },
  {
    style: 'tigela_creme',
    label: 'Pratinho Mágico',
    category: 'lanches',
    defaultColor: '#68D391',
    secondaryColor: '#F6AD55',
    accentColor: '#2F855A',
  },
];

const MAX_INGREDIENTS = 6;

function inferTintFromIngredients(ids: IngredientId[], fallback: string): string {
  if (ids.includes('chocolate')) return '#6B4226';
  if (ids.includes('morango') || ids.includes('goiabada') || ids.includes('molho_tomate')) {
    return '#FDA4AF';
  }
  if (ids.includes('cenoura') || ids.includes('laranja') || ids.includes('suco_laranja')) {
    return '#FDBA74';
  }
  if (ids.includes('limao') || ids.includes('hortela') || ids.includes('manjericao')) {
    return '#A7F3D0';
  }
  if (ids.includes('uva')) return '#DDD6FE';
  return fallback;
}

export const PantryCreator: React.FC<PantryCreatorProps> = ({
  soundEnabled,
  onBack,
  onCreateAndCook,
}) => {
  const [selectedIds, setSelectedIds] = useState<IngredientId[]>([]);
  const [activeShelf, setActiveShelf] = useState<string>(PANTRY_SHELVES[0].id);
  const [cookChoice, setCookChoice] = useState<'oven' | 'pan' | 'fridge' | 'none'>('oven');
  const [styleChoice, setStyleChoice] = useState<DishVisualStyle>('bolo_redondo');
  const [customTitle, setCustomTitle] = useState('');

  const activeStyleInfo =
    STYLE_OPTIONS.find((s) => s.style === styleChoice) || STYLE_OPTIONS[0];

  const suggestedTitle = useMemo(() => {
    if (selectedIds.length === 0) return 'Minha Receita Especial';
    const firstTwo = selectedIds.slice(0, 2).map((id) => INGREDIENTS[id].name);
    return `${activeStyleInfo.label} de ${firstTwo.join(' e ')}`;
  }, [selectedIds, activeStyleInfo.label]);

  const previewRecipe: Recipe = useMemo(() => {
    const primary = inferTintFromIngredients(selectedIds, activeStyleInfo.defaultColor);
    return {
      id: 'preview',
      title: customTitle.trim() || suggestedTitle,
      shortSubtitle: 'Criado no armário',
      category: activeStyleInfo.category,
      visualStyle: styleChoice,
      primaryColor: primary,
      secondaryColor: activeStyleInfo.secondaryColor,
      accentColor: activeStyleInfo.accentColor,
      prepSummary: 'Receita da Laura',
      steps: [],
    };
  }, [selectedIds, activeStyleInfo, customTitle, suggestedTitle, styleChoice]);

  const handleToggleIngredient = (id: IngredientId) => {
    if (selectedIds.includes(id)) {
      playPop(soundEnabled);
      setSelectedIds((prev) => prev.filter((item) => item !== id));
      return;
    }
    if (selectedIds.length >= MAX_INGREDIENTS) {
      playPop(soundEnabled);
      return;
    }
    if (INGREDIENTS[id].liquid) {
      playSplash(soundEnabled);
    } else {
      playPop(soundEnabled);
    }
    setSelectedIds((prev) => [...prev, id]);
  };

  const handleBuildAndStart = () => {
    if (selectedIds.length < 2) return;
    playPop(soundEnabled);

    const id = `custom_${Date.now()}`;
    const title = customTitle.trim() || suggestedTitle;
    const choppablePreferred: IngredientId[] = [
      'morango',
      'banana',
      'maca',
      'cenoura',
      'tomatinho',
      'queijo',
      'limao',
      'laranja',
      'maracuja',
      'goiabada',
      'batata',
      'pao',
      'chocolate',
      'manteiga',
      'coco',
    ];
    const preferredChops = selectedIds.filter((sid) => choppablePreferred.includes(sid));
    const chopIds =
      preferredChops.length > 0
        ? preferredChops.slice(0, 2)
        : selectedIds.slice(0, Math.min(2, selectedIds.length));
    const mixIds = selectedIds.slice(0, Math.min(3, selectedIds.length));
    const bowlColor = inferTintFromIngredients(selectedIds, '#FDE68A');

    const decorateCandidates = selectedIds.filter((itemId) =>
      [
        'morango',
        'granulado',
        'confete',
        'chocolate',
        'banana',
        'uva',
        'queijo',
        'tomatinho',
        'manjericao',
        'hortela',
        'mel',
        'canela',
        'coco',
        'doce_leite',
      ].includes(itemId),
    );
    const decorateIds: IngredientId[] =
      decorateCandidates.length >= 2
        ? decorateCandidates.slice(0, 3)
        : activeStyleInfo.category === 'salgados'
          ? ['queijo', 'tomatinho', 'manjericao']
          : ['granulado', 'morango', 'confete'];

    const steps: RecipeStep[] = [
      {
        id: `${id}_chop`,
        type: 'chop',
        shortLabel: 'Cortar',
        voicePrompt: `Passe a faquinha para preparar ${chopIds
          .map((cid) => INGREDIENTS[cid].name.toLowerCase())
          .join(' e ')}!`,
        items: chopIds.map((cid) => INGREDIENTS[cid]),
      },
      {
        id: `${id}_gather`,
        type: 'gather',
        shortLabel: 'Juntar',
        voicePrompt: 'Arraste os ingredientes do seu armário para dentro da tigela!',
        items: selectedIds.map((gid) => INGREDIENTS[gid]),
        vesselLabel: styleChoice === 'pizza' ? 'Forma' : 'Tigela',
        bowlColor,
      },
      {
        id: `${id}_mix`,
        type: 'mix',
        shortLabel: 'Misturar',
        voicePrompt: 'Passe o dedo na tigela para misturar sua criação!',
        items: mixIds.map((mid) => INGREDIENTS[mid]),
        mixedColor: bowlColor,
      },
    ];

    if (cookChoice !== 'none') {
      steps.push({
        id: `${id}_cook`,
        type: 'cook',
        shortLabel:
          cookChoice === 'oven' ? 'Assar' : cookChoice === 'fridge' ? 'Gelar' : 'Cozinhar',
        voicePrompt:
          cookChoice === 'oven'
            ? 'Hora de assar sua criação no forno!'
            : cookChoice === 'fridge'
              ? 'Coloque na geladeira para ficar fresquinho!'
              : 'Hora de cozinhar sua receita na panela!',
        items: [],
        cookMethod: cookChoice,
      });
    }

    steps.push({
      id: `${id}_decorate`,
      type: 'decorate',
      shortLabel: 'Decorar',
      voicePrompt: 'Dê o toque final com os enfeites no seu prato!',
      items: decorateIds.map((did) => INGREDIENTS[did]),
    });

    const newRecipe: Recipe = {
      id,
      title,
      shortSubtitle: selectedIds.map((sid) => INGREDIENTS[sid].name).join(', '),
      category: activeStyleInfo.category,
      visualStyle: styleChoice,
      primaryColor: inferTintFromIngredients(selectedIds, activeStyleInfo.defaultColor),
      secondaryColor: activeStyleInfo.secondaryColor,
      accentColor: activeStyleInfo.accentColor,
      prepSummary: `${steps.length} passos · Armário`,
      steps,
    };

    onCreateAndCook(newRecipe);
  };

  const currentShelf =
    PANTRY_SHELVES.find((s) => s.id === activeShelf) || PANTRY_SHELVES[0];

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playPop(soundEnabled);
            onBack();
          }}
          className="px-5 py-2.5 rounded-2xl bg-white hover:bg-[#EFE6D8] border border-[#DFD2C0] font-display text-lg font-bold text-[#2D241E] flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar ao Livro
        </button>

        <span className="font-display text-base sm:text-lg font-bold text-[#7A6B5D] tabular-nums">
          {selectedIds.length} de {MAX_INGREDIENTS} ingredientes escolhidos
        </span>
      </div>

      {/* Wooden Cupboard Header + Selected Basket */}
      <section className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#E7DFD3] shadow-sm flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#2D241E]">
              Armário da Chefe Laura
            </h1>
            <p className="text-base sm:text-lg text-[#6B5D50] mt-1">
              Escolha de 2 a {MAX_INGREDIENTS} ingredientes nas prateleiras para inventar sua própria receita!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#FAF7F2] border-2 border-[#E7DFD3] rounded-2xl px-4 py-2.5 shrink-0">
            <DishArtwork recipe={previewRecipe} className="w-16 h-14" />
            <div className="min-w-0 max-w-[200px]">
              <p className="text-xs font-semibold text-[#7A6B5D]">Sua criação</p>
              <p className="font-display text-base font-bold text-[#2D241E] truncate">
                {previewRecipe.title}
              </p>
            </div>
          </div>
        </div>

        {/* Selected Ingredients Tray */}
        <div className="bg-[#FAF7F2] border-2 border-dashed border-[#D6C3A8] rounded-3xl p-4 min-h-[104px] flex flex-wrap items-center justify-between gap-4">
          {selectedIds.length === 0 ? (
            <div className="w-full flex items-center justify-center gap-2 text-[#9A8B7A] font-display text-lg py-2">
              <Plus className="w-5 h-5" />
              Toque nos ingredientes do armário abaixo para colocar aqui!
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 flex-1">
              {selectedIds.map((id) => (
                <motion.button
                  key={id}
                  type="button"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleToggleIngredient(id)}
                  className="bg-white hover:bg-[#FFF1F2] border-2 border-[#C8A67D] rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xs cursor-pointer group"
                >
                  <IngredientGraphic id={id} className="w-10 h-10" />
                  <span className="font-display text-sm font-bold text-[#2D241E]">
                    {INGREDIENTS[id].name}
                  </span>
                  <Trash2 className="w-4 h-4 text-[#9A8B7A] group-hover:text-[#E85D4A]" />
                </motion.button>
              ))}
            </div>
          )}
        </div>

        {/* Cupboard Shelves */}
        <div className="bg-[#EAD4B7] border-4 border-[#C8A67D] rounded-[28px] p-4 sm:p-6 shadow-inner flex flex-col gap-5">
          {/* Shelf Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {PANTRY_SHELVES.map((shelf) => {
              const active = shelf.id === activeShelf;
              return (
                <button
                  key={shelf.id}
                  type="button"
                  onClick={() => {
                    playPop(soundEnabled);
                    setActiveShelf(shelf.id);
                  }}
                  className={`px-4 py-2 rounded-2xl font-display text-base font-bold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#2D241E] text-white border-[#2D241E] shadow-xs'
                      : 'bg-[#FFFDF9] text-[#4A3E35] border-[#D6B48A] hover:bg-white'
                  }`}
                >
                  {shelf.label}
                </button>
              );
            })}
          </div>

          {/* Shelf Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {currentShelf.items.map((id) => {
              const selected = selectedIds.includes(id);
              const limitReached = !selected && selectedIds.length >= MAX_INGREDIENTS;
              return (
                <motion.button
                  key={id}
                  type="button"
                  whileTap={limitReached ? undefined : { scale: 0.92 }}
                  onClick={() => handleToggleIngredient(id)}
                  disabled={limitReached}
                  className={`relative rounded-2xl p-3 border-2 flex flex-col items-center justify-center gap-1.5 min-h-[116px] transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#F0FDF4] border-[#2F855A] shadow-sm'
                      : limitReached
                        ? 'bg-[#FFFDF9]/55 border-[#D6B48A]/50 opacity-50 cursor-not-allowed'
                        : 'bg-[#FFFDF9] hover:bg-white border-[#D6B48A] shadow-xs'
                  }`}
                >
                  <IngredientGraphic id={id} className="w-14 h-14" />
                  <span className="font-display text-sm font-bold text-[#2D241E] text-center leading-tight">
                    {INGREDIENTS[id].name}
                  </span>
                  {selected && (
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#2F855A] text-white flex items-center justify-center shadow">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Dish Style + Cooking Method + Optional Name */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#2D241E] mb-3">
              1. Que formato vai ter o prato?
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {STYLE_OPTIONS.map((opt) => {
                const active = styleChoice === opt.style;
                return (
                  <button
                    key={opt.style}
                    type="button"
                    onClick={() => {
                      playPop(soundEnabled);
                      setStyleChoice(opt.style);
                    }}
                    className={`rounded-2xl p-3 border-2 flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                      active
                        ? 'bg-[#FFFBEB] border-[#F59E0B] shadow-sm'
                        : 'bg-[#FAF7F2] hover:bg-white border-[#E7DFD3]'
                    }`}
                  >
                    <DishArtwork
                      recipe={{
                        ...previewRecipe,
                        visualStyle: opt.style,
                        primaryColor: inferTintFromIngredients(selectedIds, opt.defaultColor),
                        secondaryColor: opt.secondaryColor,
                      }}
                      className="w-16 h-12"
                    />
                    <span className="font-display text-sm font-bold text-[#2D241E]">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#2D241E] mb-3">
                2. Como você quer preparar?
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {COOK_OPTIONS.map((opt) => {
                  const active = cookChoice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playPop(soundEnabled);
                        setCookChoice(opt.id);
                      }}
                      className={`rounded-2xl p-3 border-2 flex items-center gap-3 text-left cursor-pointer transition-all ${
                        active
                          ? 'bg-[#F0FDF4] border-[#2F855A] shadow-sm'
                          : 'bg-[#FAF7F2] hover:bg-white border-[#E7DFD3]'
                      }`}
                    >
                      <span className="w-10 h-10 rounded-xl bg-white border border-[#E7DFD3] flex items-center justify-center shrink-0">
                        {opt.icon}
                      </span>
                      <div>
                        <p className="font-display text-base font-bold text-[#2D241E]">
                          {opt.label}
                        </p>
                        <p className="text-xs text-[#6B5D50]">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-recipe-name"
                className="block font-display text-lg font-bold text-[#2D241E] mb-1.5"
              >
                3. Nome da sua receita (opcional)
              </label>
              <input
                id="custom-recipe-name"
                type="text"
                maxLength={44}
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={suggestedTitle}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border-2 border-[#E7DFD3] focus:border-[#E85D4A] focus:outline-none font-display text-lg text-[#2D241E]"
              />
            </div>
          </div>
        </div>

        {/* Start Cooking Custom Recipe CTA */}
        <div className="pt-2 flex flex-col items-center gap-2">
          <motion.button
            type="button"
            disabled={selectedIds.length < 2}
            whileTap={selectedIds.length >= 2 ? { scale: 0.95 } : undefined}
            onClick={handleBuildAndStart}
            className={`px-10 py-4 rounded-2xl font-display text-2xl font-bold flex items-center gap-3 shadow-md transition-all ${
              selectedIds.length >= 2
                ? 'bg-[#2F855A] hover:bg-[#276749] text-white cursor-pointer'
                : 'bg-[#E2D8CA] text-[#7A6B5D] cursor-not-allowed'
            }`}
          >
            <Utensils className="w-6 h-6" />
            {selectedIds.length < 2
              ? `Escolha mais ${2 - selectedIds.length} ${
                  2 - selectedIds.length === 1 ? 'ingrediente' : 'ingredientes'
                }`
              : 'Cozinhar Minha Receita!'}
          </motion.button>
        </div>
      </section>
    </div>
  );
};
