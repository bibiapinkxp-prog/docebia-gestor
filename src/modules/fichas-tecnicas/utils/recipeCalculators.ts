import { Recipe, RecipeSummary } from '../types/recipe.types';

// Função auxiliar para evitar dízimas no JavaScript (ex: 10.00000000002 -> 10)
function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
}

/**
 * Calcula o custo individual de um ingrediente/insumo usado na receita
 * Útil para quando o ingrediente é comprado em embalagem (ex: 1000g) e usado em fração (ex: 395g)
 */
export function calculateItemCost(
  packagePrice: number,
  packageQuantity: number,
  usedQuantity: number
): number {
  if (!packageQuantity || packageQuantity <= 0) return 0;
  const costPerUnit = packagePrice / packageQuantity;
  return roundMoney(costPerUnit * (usedQuantity || 0));
}

export function calculateRecipeSummary(recipe: Partial<Recipe>): RecipeSummary {
  // 1. Soma do custo base (ingredientes + embalagens)
  const ingredientsCost = (recipe.ingredients || []).reduce(
    (acc, i) => acc + (i.totalCost || 0),
    0
  );
  const packagesCost = (recipe.packages || []).reduce(
    (acc, p) => acc + (p.totalCost || 0),
    0
  );
  const baseCost = ingredientsCost + packagesCost;

  // 2. Custo de perdas / desperdícios
  const wastePercentage = recipe.wastePercentage || 0;
  const wasteCost = baseCost * (wastePercentage / 100);

  // 3. Mão de obra (Calculado por minuto trabalhado)
  const laborTime = recipe.laborTimeMinutes || 0;
  const hourlyRate = recipe.laborHourlyRate || 0;
  const laborCost = (laborTime / 60) * hourlyRate;

  // 4. Custos adicionais (Gás, energia, etiquetas, etc.)
  const additionalCosts = recipe.additionalCosts || 0;

  // 5. Custo Total Consolidado
  const totalCost = baseCost + wasteCost + laborCost + additionalCosts;

  // 6. Custo Unitário por Rendimento
  const yieldQuantity =
    recipe.yieldQuantity && recipe.yieldQuantity > 0 ? recipe.yieldQuantity : 1;
  const costPerUnit = totalCost / yieldQuantity;

  // 7. Preço, Lucro e Margem
  const sellingPrice = recipe.sellingPrice || 0;
  const profitPerUnit = sellingPrice - costPerUnit;
  const marginPercentage =
    sellingPrice > 0 ? (profitPerUnit / sellingPrice) * 100 : 0;

  // Retorna os valores arredondados para evitar erros de exibição visual
  return {
    ingredientsCost: roundMoney(ingredientsCost),
    packagesCost: roundMoney(packagesCost),
    wasteCost: roundMoney(wasteCost),
    laborCost: roundMoney(laborCost),
    additionalCosts: roundMoney(additionalCosts),
    totalCost: roundMoney(totalCost),
    costPerUnit: roundMoney(costPerUnit),
    sellingPrice: roundMoney(sellingPrice),
    profitPerUnit: roundMoney(profitPerUnit),
    marginPercentage: roundMoney(marginPercentage),
  };
}