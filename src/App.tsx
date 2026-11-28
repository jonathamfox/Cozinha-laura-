import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Apple,
  ArrowLeft,
  Award,
  Cake,
  Candy,
  ChefHat,
  Cookie,
  Music,
  Pizza,
  PlusCircle,
  Shuffle,
  Sparkles,
  Star,
  Trash2,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  RECIPES,
  type IngredientId,
  type Recipe,
  type RecipeCategory,
} from './data/recipes';
import { ACHIEVEMENTS, getUnlockedAchievementIds, type AchievementId } from './data/achievements';
import { DishArtwork } from './components/DishArtwork';
import { ChefCuriosities } from './components/ChefCuriosities';
import { IngredientGraphic } from './components/FoodIllustrations';
import { KitchenStage } from './components/KitchenStage';
import { MedalBadge } from './components/MedalBadge';
import { PantryCreator } from './components/PantryCreator';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { VictoryPlate } from './components/VictoryPlate';
import {
  playPop,
  startBackgroundMusic,
  stopBackgroundMusic,
  stopVoice,
} from './utils/soundEngine';

type GameState = 'TITLE_MENU' | 'PANTRY_CREATOR' | 'PLAYING' | 'ROUND_SUMMARY';

const STORAGE_KEY = 'chefe_laura_stars_v1';
const CUSTOM_RECIPES_KEY = 'chefe_laura_custom_recipes_v1';
const MASCOT_IMAGE = '/src/assets/images/chefe_laura_mascot_1795290234607.jpg';

type FilterCategory = 'all' | 'custom' | RecipeCategory;

const CATEGORY_TABS: { id: FilterCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'Todos', icon: <Utensils className="w-5 h-5" /> },
  { id: 'salgados', label: CATEGORY_LABELS.salgados, icon: <Pizza className="w-5 h-5" /> },
  { id: 'bolos', label: CATEGORY_LABELS.bolos, icon: <Cake className="w-5 h-5" /> },
  { id: 'doces', label: CATEGORY_LABELS.doces, icon: <Candy className="w-5 h-5" /> },
  { id: 'bolachas', label: CATEGORY_LABELS.bolachas, icon: <Cookie className="w-5 h-5" /> },
  { id: 'lanches', label: CATEGORY_LABELS.lanches, icon: <Apple className="w-5 h-5" /> },
];

function getCardPreviewIngredients(recipe: Recipe): IngredientId[] {
  const gatherItems = recipe.steps.find((s) => s.type === 'gather')?.items ?? [];
  const chopItems = recipe.steps.find((s) => s.type === 'chop')?.items ?? [];
  const decorateItems = recipe.steps.find((s) => s.type === 'decorate')?.items ?? [];

  const seen = new Set<IngredientId>();
  const combined: IngredientId[] = [];
  for (const item of [...gatherItems, ...chopItems, ...decorateItems]) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      combined.push(item.id);
    }
  }

  // Prefer immediately recognizable ingredients over cooking oil when >3 items exist
  const filtered =
    combined.length > 3 ? combined.filter((id) => id !== 'oleo') : combined;
  return filtered.slice(0, 3);
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [mascotError, setMascotError] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [recipeStars, setRecipeStars] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [customRecipes, setCustomRecipes] = useState<Recipe[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_RECIPES_KEY);
      return saved ? (JSON.parse(saved) as Recipe[]) : [];
    } catch {
      return [];
    }
  });
  const [newlyUnlockedIds, setNewlyUnlockedIds] = useState<AchievementId[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recipeStars));
    } catch {
      // Ignore storage write errors
    }
  }, [recipeStars]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_RECIPES_KEY, JSON.stringify(customRecipes));
    } catch {
      // Ignore storage write errors
    }
  }, [customRecipes]);

  // Start or stop gentle looping soundtrack cleanly (and unlock on first user interaction)
  useEffect(() => {
    if (!soundEnabled || !musicEnabled) {
      stopBackgroundMusic();
      return;
    }

    const handleFirstInteraction = () => {
      if (soundEnabled && musicEnabled) {
        startBackgroundMusic();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
    };
  }, [soundEnabled, musicEnabled]);

  const totalStars = Object.values(recipeStars).reduce((sum, count) => sum + count, 0);
  const unlockedAchievementIds = getUnlockedAchievementIds(recipeStars);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (!next) {
      stopBackgroundMusic();
      stopVoice();
    } else {
      playPop(true);
      if (musicEnabled) {
        startBackgroundMusic();
      }
    }
  };

  const handleToggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    playPop(soundEnabled);
    if (next && soundEnabled) {
      startBackgroundMusic();
    } else {
      stopBackgroundMusic();
    }
  };

  const handleStartRecipe = (recipe: Recipe) => {
    playPop(soundEnabled);
    setSelectedRecipe(recipe);
    setStepIndex(0);
    setGameState('PLAYING');
  };

  const handleOpenPantryCreator = () => {
    playPop(soundEnabled);
    setGameState('PANTRY_CREATOR');
  };

  const handleCreateCustomRecipe = (newRecipe: Recipe) => {
    setCustomRecipes((prev) => [newRecipe, ...prev].slice(0, 12));
    setSelectedRecipe(newRecipe);
    setStepIndex(0);
    setGameState('PLAYING');
  };

  const handleDeleteCustomRecipe = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playPop(soundEnabled);
    setCustomRecipes((prev) => prev.filter((r) => r.id !== id));
    if (activeCategory === 'custom' && customRecipes.length <= 1) {
      setActiveCategory('all');
    }
  };

  const handleStepComplete = () => {
    if (!selectedRecipe) return;
    if (stepIndex + 1 < selectedRecipe.steps.length) {
      setStepIndex((prev) => prev + 1);
    } else {
      const beforeUnlocked = getUnlockedAchievementIds(recipeStars);
      const updatedStars = {
        ...recipeStars,
        [selectedRecipe.id]: (recipeStars[selectedRecipe.id] ?? 0) + 1,
      };
      const afterUnlocked = getUnlockedAchievementIds(updatedStars);
      const newlyUnlocked = afterUnlocked.filter((id) => !beforeUnlocked.includes(id));

      setRecipeStars(updatedStars);
      setNewlyUnlockedIds(newlyUnlocked);
      setGameState('ROUND_SUMMARY');
    }
  };

  const handleBackToMenu = () => {
    playPop(soundEnabled);
    setGameState('TITLE_MENU');
    setSelectedRecipe(null);
    setStepIndex(0);
  };

  const handleCookAgain = () => {
    if (!selectedRecipe) return;
    playPop(soundEnabled);
    setStepIndex(0);
    setGameState('PLAYING');
  };

  const allAvailableRecipes = [...customRecipes, ...RECIPES];

  const handleSurpriseRecipe = () => {
    const pool =
      activeCategory === 'all'
        ? allAvailableRecipes
        : activeCategory === 'custom'
          ? customRecipes
          : RECIPES.filter((r) => r.category === activeCategory);
    const fallbackPool = pool.length > 0 ? pool : RECIPES;
    const unplayed = fallbackPool.filter((r) => (recipeStars[r.id] ?? 0) === 0);
    const candidates = unplayed.length > 0 ? unplayed : fallbackPool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen) {
      handleStartRecipe(chosen);
    }
  };

  const filteredRecipes =
    activeCategory === 'all'
      ? allAvailableRecipes
      : activeCategory === 'custom'
        ? customRecipes
        : RECIPES.filter((recipe) => recipe.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D241E] flex flex-col">
      {/* Top Bar Contract: Brand wordmark — Concise status/nav — 1 Primary Action */}
      <header className="w-full border-b border-[#E7DFD3] bg-[#FAF7F2]/95 sticky top-0 z-30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={handleBackToMenu}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#2D241E] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#E85D4A] transition-colors"
          >
            Cozinha da Chefe Laura
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#6B5D50]">
            <button
              type="button"
              onClick={handleBackToMenu}
              className="hover:text-[#2D241E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Livro de Receitas
            </button>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums text-[#2D241E]">
              <Star className="w-4 h-4 text-[#D97706] fill-[#F6AD55]" />
              {totalStars} {totalStars === 1 ? 'Prato' : 'Pratos'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums text-[#2D241E]">
              <Award className="w-4 h-4 text-[#D97706]" />
              {unlockedAchievementIds.length}/{ACHIEVEMENTS.length} Medalhas
            </span>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton />

            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundEnabled}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#EFE6D8] border border-[#DFD2C0] text-sm font-bold text-[#2D241E] flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-[#2F855A]" />
                  <span className="hidden sm:inline">Som Ligado</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-[#7A6B5D]" />
                  <span className="hidden sm:inline">Sem Som</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10">
        {gameState === 'TITLE_MENU' && (
          <div className="flex flex-col gap-10">
            {/* Hero Welcome with Chefe Laura Illustration */}
            <section className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#E7DFD3] shadow-sm grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 sm:gap-10 items-center">
              <div className="w-48 h-48 sm:w-60 sm:h-60 mx-auto rounded-[28px] overflow-hidden border-4 border-[#EFE6D8] bg-[#FAF7F2] shrink-0">
                {!mascotError ? (
                  <img
                    src={MASCOT_IMAGE}
                    alt="Chefe Laura com chapéu de cozinheira e colher de pau"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#E85D4A]">
                    <ChefHat className="w-16 h-16" />
                    <span className="font-display text-lg font-bold text-[#2D241E]">
                      Chefe Laura
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#2D241E] leading-tight text-balance">
                  Olá, Chefe Laura! O que vamos cozinhar hoje?
                </h1>
                <p className="text-lg sm:text-xl text-[#6B5D50] max-w-xl">
                  Escolha um prato gostoso abaixo para cortar os ingredientes, misturar tudo na
                  tigela e preparar receitas de verdade.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <button
                    type="button"
                    onClick={handleOpenPantryCreator}
                    className="px-6 py-3 rounded-2xl bg-[#2F855A] hover:bg-[#276749] text-white font-display text-lg font-bold flex items-center gap-2.5 shadow-sm cursor-pointer transition-transform active:scale-95"
                  >
                    <PlusCircle className="w-5 h-5" />
                    Criar Receita no Armário
                  </button>

                  <button
                    type="button"
                    onClick={handleSurpriseRecipe}
                    className="px-6 py-3 rounded-2xl bg-[#E85D4A] hover:bg-[#D64937] text-white font-display text-lg font-bold flex items-center gap-2.5 shadow-sm cursor-pointer transition-transform active:scale-95"
                  >
                    <Shuffle className="w-5 h-5" />
                    Receita Surpresa!
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMusic}
                    aria-pressed={musicEnabled && soundEnabled}
                    className={`px-5 py-3 rounded-2xl border font-display text-lg font-bold flex items-center gap-2.5 cursor-pointer transition-all active:scale-95 ${
                      musicEnabled && soundEnabled
                        ? 'bg-[#F0FDF4] hover:bg-[#DCFCE7] border-[#86EFAC] text-[#276749]'
                        : 'bg-[#FAF7F2] hover:bg-[#EFE6D8] border-[#DFD2C0] text-[#6B5D50]'
                    }`}
                  >
                    <Music className="w-5 h-5" />
                    <span>{musicEnabled && soundEnabled ? 'Música: Ligada' : 'Música: Desligada'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Recipe Book Selection Grid with Category Tabs */}
            <section aria-label="Receitas para preparar">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2D241E]">
                  Escolha sua receita
                </h2>
                <span className="text-sm font-semibold text-[#7A6B5D] tabular-nums">
                  {filteredRecipes.length} {filteredRecipes.length === 1 ? 'receita' : 'receitas'} · {allAvailableRecipes.length} no livro
                </span>
              </div>

              {/* Intuitive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Categorias de receitas"
                className="flex flex-wrap items-center gap-2.5 mb-6"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  const count =
                    tab.id === 'all'
                      ? allAvailableRecipes.length
                      : RECIPES.filter((r) => r.category === tab.id).length;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        playPop(soundEnabled);
                        setActiveCategory(tab.id);
                      }}
                      className={`px-4 py-2.5 rounded-2xl font-display text-base sm:text-lg font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        isActive
                          ? 'bg-[#2D241E] text-white border-[#2D241E] shadow-sm'
                          : 'bg-white text-[#4A3E35] border-[#E7DFD3] hover:bg-[#EFE6D8]'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                      <span className="text-xs opacity-75 tabular-nums">({count})</span>
                    </button>
                  );
                })}

                {customRecipes.length > 0 && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === 'custom'}
                    onClick={() => {
                      playPop(soundEnabled);
                      setActiveCategory('custom');
                    }}
                    className={`px-4 py-2.5 rounded-2xl font-display text-base sm:text-lg font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      activeCategory === 'custom'
                        ? 'bg-[#2D241E] text-white border-[#2D241E] shadow-sm'
                        : 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A] hover:bg-[#FEF3C7]'
                    }`}
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>Minhas Criações</span>
                    <span className="text-xs opacity-75 tabular-nums">({customRecipes.length})</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRecipes.map((recipe) => {
                  const stars = recipeStars[recipe.id] ?? 0;
                  const hasImgError = Boolean(imageErrors[recipe.id]);
                  const isCustom = recipe.id.startsWith('custom_');
                  const previewIngredients = getCardPreviewIngredients(recipe);

                  return (
                    <motion.div
                      key={recipe.id}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleStartRecipe(recipe)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleStartRecipe(recipe);
                        }
                      }}
                      className="relative group bg-white rounded-[28px] p-4 border border-[#E7DFD3] shadow-sm hover:border-[#C8B8A2] text-left flex flex-col justify-between gap-4 transition-colors cursor-pointer"
                    >
                      {isCustom && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteCustomRecipe(recipe.id, e)}
                          aria-label={`Remover ${recipe.title}`}
                          className="absolute top-6 right-6 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-[#FFF1F2] border border-[#E7DFD3] flex items-center justify-center text-[#7A6B5D] hover:text-[#E85D4A] shadow-xs cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}

                      <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-gradient-to-b from-[#FFFDF9] to-[#F7EFE4] border border-[#EFE6D8] flex items-center justify-center">
                        {recipe.dishImage && !hasImgError ? (
                          <img
                            src={recipe.dishImage}
                            alt={recipe.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImageErrors((prev) => ({ ...prev, [recipe.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <DishArtwork
                            recipe={recipe}
                            className="w-48 h-36 -mt-3 transition-transform duration-300 group-hover:scale-105"
                          />
                        )}

                        {previewIngredients.length > 0 && (
                          <div
                            aria-hidden="true"
                            className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5"
                          >
                            {previewIngredients.map((ingId) => (
                              <span
                                key={ingId}
                                className="w-10 h-10 rounded-full bg-white/95 border border-[#E7DFD3] shadow-xs flex items-center justify-center p-1"
                              >
                                <IngredientGraphic id={ingId} className="w-8 h-8" />
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-end justify-between gap-3 px-1">
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-bold text-[#2D241E] truncate">
                            {recipe.title}
                          </h3>
                          <p className="text-sm text-[#6B5D50] mt-0.5 line-clamp-2">
                            {recipe.prepSummary} · {recipe.shortSubtitle}
                          </p>
                          {stars > 0 && (
                            <p className="text-xs font-semibold text-[#B7791F] mt-1.5 flex items-center gap-1 tabular-nums">
                              <Star className="w-3.5 h-3.5 fill-[#F6AD55] text-[#D97706]" />
                              Preparado {stars} {stars === 1 ? 'vez' : 'vezes'}
                            </p>
                          )}
                        </div>

                        <span
                          className="px-4 py-2.5 rounded-2xl text-white font-display text-base font-bold shrink-0 whitespace-nowrap shadow-sm"
                          style={{ backgroundColor: recipe.accentColor }}
                        >
                          Cozinhar
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Curiosidades da Chefe Laura */}
            <ChefCuriosities soundEnabled={soundEnabled} />

            {/* Medalhas da Chefe Laura */}
            <section aria-label="Quadro de medalhas">
              <div className="flex items-baseline justify-between mb-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2D241E]">
                  Medalhas da Chefe Laura
                </h2>
                <span className="text-sm font-semibold text-[#7A6B5D] tabular-nums">
                  {unlockedAchievementIds.length} de {ACHIEVEMENTS.length} conquistadas
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {ACHIEVEMENTS.map((achievement) => (
                  <MedalBadge
                    key={achievement.id}
                    achievement={achievement}
                    unlocked={unlockedAchievementIds.includes(achievement.id)}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {gameState === 'PANTRY_CREATOR' && (
          <PantryCreator
            soundEnabled={soundEnabled}
            onBack={handleBackToMenu}
            onCreateAndCook={handleCreateCustomRecipe}
          />
        )}

        {gameState === 'PLAYING' && selectedRecipe && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleBackToMenu}
                className="px-5 py-2.5 rounded-2xl bg-white hover:bg-[#EFE6D8] border border-[#DFD2C0] font-display text-lg font-bold text-[#2D241E] flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar às Receitas
              </button>
            </div>

            <KitchenStage
              recipe={selectedRecipe}
              step={selectedRecipe.steps[stepIndex]}
              stepIndex={stepIndex}
              totalSteps={selectedRecipe.steps.length}
              soundEnabled={soundEnabled}
              onStepComplete={handleStepComplete}
            />
          </div>
        )}

        {gameState === 'ROUND_SUMMARY' && selectedRecipe && (
          <VictoryPlate
            recipe={selectedRecipe}
            recipeStars={recipeStars}
            newlyUnlockedIds={newlyUnlockedIds}
            soundEnabled={soundEnabled}
            onCookAgain={handleCookAgain}
            onChooseAnother={handleBackToMenu}
          />
        )}
      </main>
      <OfflineIndicator />
    </div>
  );
}
