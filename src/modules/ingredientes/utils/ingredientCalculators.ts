import { Ingredient, UnitOfMeasure, TechnicalSheetImpact } from '../types/ingredient.types';

/**
 * Converte valor entre unidades do mesmo grupo (Massa/Volume/Unidade)
 */
export function convertQuantity(
  quantity: number,
  fromUnit: UnitOfMeasure,
  toUnit: UnitOfMeasure,
  customFactor: number = 1
): number {
  if (fromUnit === toUnit) return quantity;

  // Peso
  if (fromUnit === 'kg' && toUnit === 'g') return quantity * 1000;
  if (fromUnit === 'g' && toUnit === 'kg') return quantity / 1000;

  // Volume
  if (fromUnit === 'L' && toUnit === 'ml') return quantity * 1000;
  if (fromUnit === 'ml' && toUnit === 'L') return quantity / 1000;

  // Unidades Embaladas -> Unidade Base (ex: 1 lata -> 395g ou 1 caixa -> 27un)
  if (['lata', 'caixa', 'pacote', 'un'].includes(fromUnit) && ['g', 'ml', 'un'].includes(toUnit)) {
    return quantity * customFactor;
  }

  return quantity;
}

/**
 * Calcula o custo por unidade de consumo usada na Ficha Técnica (ex: custo por grama)
 */
export function calculateRecipeUnitCost(ingredient: Ingredient): number {
  const stockCost = ingredient.averageCost; // Custo por stockUnit
  const { stockUnit, recipeUnit, conversionFactor } = ingredient.conversion;

  if (stockUnit === recipeUnit) return stockCost;

  // Exemplo: Stock = 1kg (R$ 28), Recipe = g -> R$ 28 / 1000 = R$ 0,028/g
  if (stockUnit === 'kg' && recipeUnit === 'g') return stockCost / 1000;
  if (stockUnit === 'L' && recipeUnit === 'ml') return stockCost / 1000;

  // Caso seja embalagem
  if (conversionFactor > 0) {
    return stockCost / conversionFactor;
  }

  return stockCost;
}

/**
 * Avalia o impacto financeiro nas Fichas Técnicas caso o custo do ingrediente seja alterado
 */
export function calculatePriceImpactOnRecipes(
  ingredient: Ingredient,
  newPrice: number,
  mockRecipes: Array<{ id: string; name: string; ingredientUsageQty: number }>
): TechnicalSheetImpact[] {
  const oldUnitCost = calculateRecipeUnitCost(ingredient);
  const tempIngredient = { ...ingredient, averageCost: newPrice };
  const newUnitCost = calculateRecipeUnitCost(tempIngredient);

  return mockRecipes.map((recipe) => {
    const oldRecipePartCost = recipe.ingredientUsageQty * oldUnitCost;
    const newRecipePartCost = recipe.ingredientUsageQty * newUnitCost;
    const deltaCost = newRecipePartCost - oldRecipePartCost;

    return {
      recipeId: recipe.id,
      recipeName: recipe.name,
      currentCost: oldRecipePartCost,
      newCost: newRecipePartCost,
      deltaCost: deltaCost,
    };
  });
}