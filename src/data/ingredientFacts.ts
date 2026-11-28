import type { IngredientId } from './ingredients';

export type CuriosityIconKind = 'leaf' | 'sun' | 'heart' | 'sparkles' | 'droplets' | 'flame';

export interface IngredientCuriosity {
  id: IngredientId;
  title: string;
  tag: string;
  fact: string;
  accentBg: string;
  accentBorder: string;
  iconKind: CuriosityIconKind;
}

export const INGREDIENT_CURIOSITIES: IngredientCuriosity[] = [
  {
    id: 'morango',
    title: 'Morango',
    tag: 'Fruta',
    fact: 'É a única fruta que guarda suas sementinhas do lado de fora! Cada moranguinho tem cerca de 200 sementes.',
    accentBg: '#FFF1F2',
    accentBorder: '#FECDD3',
    iconKind: 'heart',
  },
  {
    id: 'banana',
    title: 'Banana',
    tag: 'Fruta',
    fact: 'A banana nasce em cachos gigantes e dá energia rapidinho para correr, pular e brincar!',
    accentBg: '#FEFCE8',
    accentBorder: '#FEF08A',
    iconKind: 'sun',
  },
  {
    id: 'cenoura',
    title: 'Cenoura',
    tag: 'Da Horta',
    fact: 'A cenoura cresce escondida debaixo da terra e deixa o bolo bem laranjinha e cheio de vitamina A!',
    accentBg: '#FFF7ED',
    accentBorder: '#FED7AA',
    iconKind: 'leaf',
  },
  {
    id: 'milho',
    title: 'Milho',
    tag: 'Grão',
    fact: 'Quando o milho esquenta na panela, a gotinha de água lá dentro vira vapor e faz um POP gigante virando pipoca!',
    accentBg: '#FEFCE8',
    accentBorder: '#FDE68A',
    iconKind: 'flame',
  },
  {
    id: 'chocolate',
    title: 'Chocolate',
    tag: 'Do Cacau',
    fact: 'O chocolate nasce das sementes de uma fruta chamada cacau que cresce direto no tronco da árvore!',
    accentBg: '#FDF8F4',
    accentBorder: '#E6CCB2',
    iconKind: 'sparkles',
  },
  {
    id: 'mel',
    title: 'Mel',
    tag: 'Da Natureza',
    fact: 'As abelhinhas visitam milhares de flores para produzir um único potinho de mel bem docinho!',
    accentBg: '#FFFBEB',
    accentBorder: '#FDE68A',
    iconKind: 'sun',
  },
  {
    id: 'tomatinho',
    title: 'Tomatinho',
    tag: 'Fruta da Horta',
    fact: 'Mesmo indo na pizza e na salada, na natureza o tomatinho é na verdade uma fruta vermelhinha!',
    accentBg: '#FFF1F2',
    accentBorder: '#FECACA',
    iconKind: 'leaf',
  },
  {
    id: 'queijo',
    title: 'Queijo',
    tag: 'Laticínio',
    fact: 'O queijo é feito com leite fresquinho e derrete formando fios gostosos quando vai ao forno!',
    accentBg: '#FFFBEB',
    accentBorder: '#FDE68A',
    iconKind: 'sparkles',
  },
  {
    id: 'ovo',
    title: 'Ovo',
    tag: 'Da Fazenda',
    fact: 'O ovo funciona como uma cola mágica na cozinha: ele junta a farinha e deixa o bolo bem fofinho!',
    accentBg: '#FAF7F2',
    accentBorder: '#E7DFD3',
    iconKind: 'heart',
  },
  {
    id: 'limao',
    title: 'Limão',
    tag: 'Cítrico',
    fact: 'O limão tem sabor azedinho e muita vitamina C, deixando sucos e doces super refrescantes!',
    accentBg: '#F0FDF4',
    accentBorder: '#BBF7D0',
    iconKind: 'droplets',
  },
  {
    id: 'laranja',
    title: 'Laranja',
    tag: 'Cítrico',
    fact: 'Cada laranja vem dividida em gominhos prontos, guardando suco docinho dentro da casca!',
    accentBg: '#FFF7ED',
    accentBorder: '#FED7AA',
    iconKind: 'droplets',
  },
  {
    id: 'maca',
    title: 'Maçã',
    tag: 'Fruta',
    fact: 'A maçã faz "croc-croc" quando mordemos porque é cheia de águinha e fibras saudáveis!',
    accentBg: '#FFF1F2',
    accentBorder: '#FECDD3',
    iconKind: 'heart',
  },
  {
    id: 'leite',
    title: 'Leite',
    tag: 'Laticínio',
    fact: 'O leite tem cálcio que ajuda nossos ossos e dentinhos a ficarem fortes todos os dias!',
    accentBg: '#F0F9FF',
    accentBorder: '#BAE6FD',
    iconKind: 'droplets',
  },
  {
    id: 'coco',
    title: 'Coco',
    tag: 'Tropical',
    fact: 'O coco verde guarda água fresquinha lá dentro, e a parte branquinha vira coco ralado para bolos!',
    accentBg: '#F0FDF4',
    accentBorder: '#BBF7D0',
    iconKind: 'sun',
  },
  {
    id: 'aveia',
    title: 'Aveia',
    tag: 'Grão',
    fact: 'A aveia é um cereal fofinho que dá energia duradoura para estudar e brincar sem cansar!',
    accentBg: '#FAF7F2',
    accentBorder: '#E2D8CA',
    iconKind: 'leaf',
  },
  {
    id: 'canela',
    title: 'Canela',
    tag: 'Tempero',
    fact: 'A canela vem da casca perfumada de uma árvore e deixa bolos e bananas com cheirinho delicioso!',
    accentBg: '#FDF8F4',
    accentBorder: '#E6CCB2',
    iconKind: 'sparkles',
  },
];
