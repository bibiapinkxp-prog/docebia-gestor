export type ProductionStatus = 'planejada' | 'em_andamento' | 'concluida' | 'cancelada';

export interface RequiredIngredient {
  ingredientId: string;
  name: string;
  requiredQuantity: number;
  unit: 'g' | 'kg' | 'ml' | 'l' | 'un';
  currentStock: number;
  hasSufficientStock: boolean;
}

export interface ProductionOrder {
  id: string;
  code: string; // Ex: OP-2026-001
  productId: string;
  productName: string;
  targetQuantity: number; // Ex: 20 unidades
  status: ProductionStatus;
  startDate: string;
  completionDate?: string;
  recipeYieldBase: number; // Quantidade base da receita
  requiredIngredients: RequiredIngredient[];
  notes?: string;
  wasteLossCount?: number; // Perdas / Avarias
}

export interface ProductionSummaryData {
  totalOrders: number;
  inProgressOrders: number;
  completedOrders: number;
  totalPlannedUnits: number;
}