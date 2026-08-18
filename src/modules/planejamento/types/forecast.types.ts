export interface ProductionSuggestion {
  productId: string;
  productName: string;
  category: string;
  currentStock: number;
  committedInOrders: number;
  projectedDemand: number;
  suggestedQuantity: number;
  unit: string;
  priority: 'ALTA' | 'MEDIA' | 'BAIXA';
  reason: string;
}

export interface MaterialRequirement {
  ingredientId: string;
  ingredientName: string;
  category: string;
  currentStock: number;
  requiredForProduction: number;
  suggestedPurchase: number;
  unit: string;
  estimatedCost: number;
  supplierName?: string;
  isCritical: boolean;
}

export interface DemandMetric {
  period: string;
  actualSales: number;
  projectedSales: number;
  seasonalityFactor: number;
}

export interface CapacityMetric {
  availableHoursPerDay: number;
  allocatedHours: number;
  capacityPercentage: number;
  maxUnitsPerDay: number;
  bottleneckResource?: string;
}

export interface PlanningSummary {
  totalProductionUnits: number;
  totalPurchaseCost: number;
  projectedRevenue: number;
  estimatedProfit: number;
  capacityUtilization: number;
  criticalIngredientsCount: number;
}

export interface ScenarioParameters {
  demandGrowthPercentage: number;
  ingredientCostVariation: number;
  capacityHours: number;
}