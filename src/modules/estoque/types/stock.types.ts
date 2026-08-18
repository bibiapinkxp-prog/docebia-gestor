import { WeightUnit } from '../../fichas-tecnicas/types/recipe.types';

export type StockCategory = 'Ingrediente' | 'Embalagem' | 'Produto Acabado';
export type MovementType = 'Entrada' | 'Saída' | 'Ajuste';
export type MovementReason = 'Compra' | 'Produção' | 'Venda' | 'Perda/Avaria' | 'Inventário/Ajuste';

export interface StockItem {
  id: string;
  name: string;
  category: StockCategory;
  unit: WeightUnit; // Tipagem unificada para conversões precisas (g, kg, ml, l, un)
  currentStock: number;
  minStock: number;
  maxStock?: number;
  unitCost: number; // Custo médio ponderado por unidade/g/ml
  
  // Campos específicos para Produto Acabado
  producedCount?: number;
  soldCount?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  category: StockCategory;
  date: string; // ISO String
  type: MovementType;
  quantity: number;
  unit: WeightUnit;
  reason: MovementReason;
  unitCost: number;
  totalValue: number; // quantity * unitCost
  notes?: string;
}

export interface StockMetrics {
  totalItems: number;
  totalIngredients: number;
  totalFinishedProducts: number;
  lowStockAlerts: number;
  totalStockValue: number;
}

export interface StockDeductionRequirement {
  ingredientId: string;
  requiredQuantity: number;
  unit: WeightUnit;
  hasEnoughStock: boolean;
  missingQuantity: number;
}