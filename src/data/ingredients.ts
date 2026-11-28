export type IngredientId =
  | 'massa_pizza'
  | 'molho_tomate'
  | 'queijo'
  | 'tomatinho'
  | 'manjericao'
  | 'morango'
  | 'banana'
  | 'maca'
  | 'uva'
  | 'suco_laranja'
  | 'hortela'
  | 'ovo'
  | 'aveia'
  | 'canela'
  | 'mel'
  | 'cenoura'
  | 'oleo'
  | 'farinha'
  | 'chocolate'
  | 'granulado'
  | 'acucar'
  | 'leite'
  | 'manteiga'
  | 'coco'
  | 'limao'
  | 'laranja'
  | 'fuba'
  | 'milho'
  | 'maracuja'
  | 'leite_condensado'
  | 'doce_leite'
  | 'goiabada'
  | 'batata'
  | 'arroz'
  | 'feijao'
  | 'macarrao'
  | 'pao'
  | 'presunto'
  | 'polvilho'
  | 'tapioca'
  | 'iogurte'
  | 'baunilha'
  | 'confete'
  | 'creme_leite'
  | 'carne';

export interface IngredientItem {
  id: IngredientId;
  name: string;
  liquid?: boolean;
}

export const INGREDIENTS: Record<IngredientId, IngredientItem> = {
  massa_pizza: { id: 'massa_pizza', name: 'Massa' },
  molho_tomate: { id: 'molho_tomate', name: 'Molho de Tomate', liquid: true },
  queijo: { id: 'queijo', name: 'Queijo' },
  tomatinho: { id: 'tomatinho', name: 'Tomatinho' },
  manjericao: { id: 'manjericao', name: 'Manjericão' },
  morango: { id: 'morango', name: 'Morango' },
  banana: { id: 'banana', name: 'Banana' },
  maca: { id: 'maca', name: 'Maçã' },
  uva: { id: 'uva', name: 'Uvas' },
  suco_laranja: { id: 'suco_laranja', name: 'Suco de Laranja', liquid: true },
  hortela: { id: 'hortela', name: 'Hortelã' },
  ovo: { id: 'ovo', name: 'Ovo' },
  aveia: { id: 'aveia', name: 'Aveia' },
  canela: { id: 'canela', name: 'Canela' },
  mel: { id: 'mel', name: 'Mel', liquid: true },
  cenoura: { id: 'cenoura', name: 'Cenoura' },
  oleo: { id: 'oleo', name: 'Óleo', liquid: true },
  farinha: { id: 'farinha', name: 'Farinha' },
  chocolate: { id: 'chocolate', name: 'Chocolate', liquid: true },
  granulado: { id: 'granulado', name: 'Granulado' },
  acucar: { id: 'acucar', name: 'Açúcar' },
  leite: { id: 'leite', name: 'Leite', liquid: true },
  manteiga: { id: 'manteiga', name: 'Manteiga' },
  coco: { id: 'coco', name: 'Coco Ralado' },
  limao: { id: 'limao', name: 'Limão' },
  laranja: { id: 'laranja', name: 'Laranja' },
  fuba: { id: 'fuba', name: 'Fubá' },
  milho: { id: 'milho', name: 'Milho' },
  maracuja: { id: 'maracuja', name: 'Maracujá' },
  leite_condensado: { id: 'leite_condensado', name: 'Leite Condensado', liquid: true },
  doce_leite: { id: 'doce_leite', name: 'Doce de Leite', liquid: true },
  goiabada: { id: 'goiabada', name: 'Goiabada' },
  batata: { id: 'batata', name: 'Batata' },
  arroz: { id: 'arroz', name: 'Arroz' },
  feijao: { id: 'feijao', name: 'Feijão' },
  macarrao: { id: 'macarrao', name: 'Macarrão' },
  pao: { id: 'pao', name: 'Pão' },
  presunto: { id: 'presunto', name: 'Presunto' },
  polvilho: { id: 'polvilho', name: 'Polvilho' },
  tapioca: { id: 'tapioca', name: 'Goma de Tapioca' },
  iogurte: { id: 'iogurte', name: 'Iogurte', liquid: true },
  baunilha: { id: 'baunilha', name: 'Baunilha', liquid: true },
  confete: { id: 'confete', name: 'Confeitos' },
  creme_leite: { id: 'creme_leite', name: 'Creme de Leite', liquid: true },
  carne: { id: 'carne', name: 'Carninha Moída' },
};
