import { ProductionSuggestion, MaterialRequirement, ScenarioParameters } from '../types/forecast.types';

export class ScenarioSimulator {
  static simulate(
    baseSuggestions: ProductionSuggestion[],
    basePurchases: MaterialRequirement[],
    params: ScenarioParameters
  ) {
    const growthFactor = 1 + params.demandGrowthPercentage / 100;
    const costFactor = 1 + params.ingredientCostVariation / 100;

    const simulatedSuggestions = baseSuggestions.map((item) => ({
      ...item,
      suggestedQuantity: Math.round(item.suggestedQuantity * growthFactor),
    }));

    const simulatedPurchases = basePurchases.map((item) => ({
      ...item,
      requiredForProduction: Math.round(item.requiredForProduction * growthFactor * 100) / 100,
      suggestedPurchase: Math.round(item.suggestedPurchase * growthFactor * 100) / 100,
      estimatedCost: Math.round(item.estimatedCost * growthFactor * costFactor * 100) / 100,
    }));

    return {
      suggestions: simulatedSuggestions,
      purchases: simulatedPurchases,
    };
  }
}