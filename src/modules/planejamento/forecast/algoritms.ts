import { ProductionSuggestion, MaterialRequirement } from '../types/forecast.types';

export function calculateMRP(
  productionSuggestions: ProductionSuggestion[],
  recipes: Record<string, Array<{ ingredientId: string; name: string; qtyPerUnit: number; unit: string; costPerUnit: number }>>,
  inventory: Record<string, { currentStock: number; category: string; supplier?: string }>
): MaterialRequirement[] {
  const requirementMap: Record<string, { name: string; required: number; unit: string; category: string; cost: number; supplier?: string }> = {};

  // 1. Explodir a árvore de estrutura do produto (Ficha Técnica / B.O.M.)
  productionSuggestions.forEach((prod) => {
    const recipe = recipes[prod.productId] || [];
    recipe.forEach((ing) => {
      const totalNeeded = ing.qtyPerUnit * prod.suggestedQuantity;
      if (!requirementMap[ing.ingredientId]) {
        requirementMap[ing.ingredientId] = {
          name: ing.name,
          required: 0,
          unit: ing.unit,
          category: 'Materia-Prima',
          cost: ing.costPerUnit,
        };
      }
      requirementMap[ing.ingredientId].required += totalNeeded;
    });
  });

  // 2. Subtrair estoque atual para obter a necessidade real de compra
  return Object.entries(requirementMap).map(([ingredientId, item]) => {
    const inv = inventory[ingredientId] || { currentStock: 0, category: 'Insumos' };
    const needed = item.required;
    const current = inv.currentStock;
    const toBuy = Math.max(0, needed - current);

    return {
      ingredientId,
      ingredientName: item.name,
      category: inv.category,
      currentStock: current,
      requiredForProduction: Math.round(needed * 100) / 100,
      suggestedPurchase: Math.round(toBuy * 100) / 100,
      unit: item.unit,
      estimatedCost: Math.round(toBuy * item.cost * 100) / 100,
      supplierName: inv.supplier || 'Fornecedor Padrão',
      isCritical: current < needed,
    };
  });
}