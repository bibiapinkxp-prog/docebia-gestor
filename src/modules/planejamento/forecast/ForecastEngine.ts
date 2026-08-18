import { ProductionSuggestion, MaterialRequirement, PlanningSummary } from '../types/forecast.types';
import { calculateMRP } from './algoritms';

export class ForecastEngine {
  static generatePlan(
    mockProducts: ProductionSuggestion[],
    mockRecipes: any,
    mockInventory: any
  ): { suggestions: ProductionSuggestion[]; purchases: MaterialRequirement[]; summary: PlanningSummary } {
    const purchases = calculateMRP(mockProducts, mockRecipes, mockInventory);

    const totalProductionUnits = mockProducts.reduce((acc, p) => acc + p.suggestedQuantity, 0);
    const totalPurchaseCost = purchases.reduce((acc, p) => acc + p.estimatedCost, 0);
    const criticalIngredientsCount = purchases.filter((p) => p.isCritical).length;

    return {
      suggestions: mockProducts,
      purchases,
      summary: {
        totalProductionUnits,
        totalPurchaseCost,
        projectedRevenue: totalPurchaseCost * 2.8, // Margem média de confeitaria
        estimatedProfit: totalPurchaseCost * 1.8,
        capacityUtilization: 78, // %
        criticalIngredientsCount,
      },
    };
  }
}