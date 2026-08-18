export type UnitOfMeasure = 'g' | 'kg' | 'ml' | 'L' | 'un' | 'pacote' | 'lata' | 'caixa';

export type IngredientCategory =
  | 'Chocolates'
  | 'Leites e derivados'
  | 'Açúcares'
  | 'Farinhas'
  | 'Cremes e recheios'
  | 'Frutas'
  | 'Castanhas'
  | 'Confeitos'
  | 'Essências'
  | 'Corantes'
  | 'Bebidas'
  | 'Conservantes'
  | 'Outros';

export type MovementType = 'COMPRA' | 'PRODUCAO' | 'AJUSTE' | 'PERDA' | 'RETORNO';

export interface UnitConversion {
  purchaseUnit: UnitOfMeasure;
  stockUnit: UnitOfMeasure;
  recipeUnit: UnitOfMeasure;
  conversionFactor: number; // Ex: 1 lata = 395g -> fator 395
}

export interface SupplierPriceHistory {
  supplierId: string;
  supplierName: string;
  price: number;
  unit: UnitOfMeasure;
  date: string;
}

export interface BatchInfo {
  id: string;
  batchNumber: string;
  quantity: number;
  entryDate: string;
  expirationDate: string;
}

export interface MovementHistory {
  id: string;
  date: string;
  type: MovementType;
  quantity: number; // Positivo para entrada, negativo para saída
  unit: UnitOfMeasure;
  balanceAfter: number;
  description: string;
  referenceId?: string; // ID do Pedido/Compra/Produção
}

export interface TechnicalSheetImpact {
  recipeId: string;
  recipeName: string;
  currentCost: number;
  newCost: number;
  deltaCost: number;
}

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  brand?: string;
  sku?: string;
  description?: string;
  active: boolean;

  // Unidades e Conversão
  conversion: UnitConversion;

  // Controle de Estoque Integrado
  currentStock: number; // Sempre na stockUnit
  minStock: number;

  // Controle Financeiro & Custos
  lastPurchasePrice: number;
  averageCost: number; // Por stockUnit
  lowestCost: number;
  highestCost: number;
  lastPurchaseDate?: string;

  // Relacionamentos e Rastreabilidade
  primarySupplierName?: string;
  supplierHistory: SupplierPriceHistory[];
  batches: BatchInfo[];
  movements: MovementHistory[];
  usedInRecipeIds: string[]; // IDs de Fichas Técnicas onde é usado

  createdAt: string;
  updatedAt: string;
}

export interface IngredientSummary {
  totalCount: number;
  totalStockValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  averageIngredientCost: number;
  expiringIn7DaysCount: number;
}