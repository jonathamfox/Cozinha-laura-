import { RECIPES } from './recipes';

export type AchievementId =
  | 'primeiro_prato'
  | 'pequena_chef'
  | 'confeiteira_bolos'
  | 'mestre_bolachas'
  | 'doceira_real'
  | 'amiga_das_frutas'
  | 'dez_receitas'
  | 'super_chefe_laura';

export type MedalTheme = 'gold' | 'coral' | 'emerald' | 'amber' | 'sky' | 'royal';

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  theme: MedalTheme;
  isUnlocked: (recipeStars: Record<string, number>) => boolean;
}

function countUniqueInCategory(
  stars: Record<string, number>,
  category: string,
): number {
  return RECIPES.filter(
    (r) => r.category === category && (stars[r.id] ?? 0) >= 1,
  ).length;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'primeiro_prato',
    title: 'Primeiro Prato',
    description: 'Preparou sua 1ª receita',
    theme: 'coral',
    isUnlocked: (stars) => Object.values(stars).reduce((a, b) => a + b, 0) >= 1,
  },
  {
    id: 'pequena_chef',
    title: 'Pequena Chef',
    description: '3 receitas diferentes',
    theme: 'gold',
    isUnlocked: (stars) =>
      Object.values(stars).filter((count) => count >= 1).length >= 3,
  },
  {
    id: 'confeiteira_bolos',
    title: 'Rainha dos Bolos',
    description: '2 bolos diferentes',
    theme: 'amber',
    isUnlocked: (stars) => countUniqueInCategory(stars, 'bolos') >= 2,
  },
  {
    id: 'mestre_bolachas',
    title: 'Mestre das Bolachas',
    description: '2 bolachas diferentes',
    theme: 'sky',
    isUnlocked: (stars) => countUniqueInCategory(stars, 'bolachas') >= 2,
  },
  {
    id: 'doceira_real',
    title: 'Doceira Real',
    description: '2 doces diferentes',
    theme: 'royal',
    isUnlocked: (stars) => countUniqueInCategory(stars, 'doces') >= 2,
  },
  {
    id: 'amiga_das_frutas',
    title: 'Amiga das Frutas',
    description: '2 lanches ou frutas',
    theme: 'emerald',
    isUnlocked: (stars) => countUniqueInCategory(stars, 'lanches') >= 2,
  },
  {
    id: 'dez_receitas',
    title: 'Estrela da Cozinha',
    description: '10 receitas diferentes',
    theme: 'gold',
    isUnlocked: (stars) =>
      Object.values(stars).filter((count) => count >= 1).length >= 10,
  },
  {
    id: 'super_chefe_laura',
    title: 'Super Chefe Laura',
    description: '25 receitas diferentes',
    theme: 'royal',
    isUnlocked: (stars) =>
      Object.values(stars).filter((count) => count >= 1).length >= 25,
  },
];

export function getUnlockedAchievementIds(
  recipeStars: Record<string, number>,
): AchievementId[] {
  return ACHIEVEMENTS.filter((a) => a.isUnlocked(recipeStars)).map((a) => a.id);
}
