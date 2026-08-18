import { RequiredIngredient } from '../types/production.types';

export interface BaseRecipeItem {
  ingredientId: string;
  name: string;
  baseQuantity: number; // Quantidade para a receita base (ex: 10 unidades)
  unit: 'g' | 'kg' | 'ml' | 'l' | 'un';
  currentStock: number;
}

/**
 * Escala os ingredientes e embalagens proporcionalmente à quantidade a produzir.
 * Exemplo: Se a receita rende 10 unidades e precisamos de 20, o fator é 2.
 */
export function calculateRequiredIngredients(
  targetQuantity: number,
  recipeBaseYield: number,
  recipeItems: BaseRecipeItem[]
): RequiredIngredient[] {
  const factor = targetQuantity / (recipeBaseYield > 0 ? recipeBaseYield : 1);

  return recipeItems.map((item) => {
    const requiredQuantity = Math.round(item.baseQuantity * factor * 100) / 100;
    return {
      ingredientId: item.ingredientId,
      name: item.name,
      requiredQuantity,
      unit: item.unit,
      currentStock: item.currentStock,
      hasSufficientStock: item.currentStock >= requiredQuantity,
    };
  });
}