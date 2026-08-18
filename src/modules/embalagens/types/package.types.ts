export type PackagingCategory = 'Potes' | 'Tampas' | 'Sacolas' | 'Caixas' | 'Etiquetas' | 'Fitas' | 'Outros';

export type PackagingStatus = 'NORMAL' | 'LOW' | 'OUT_OF_STOCK';

export type MovementType = 'IN_PURCHASE' | 'IN_MANUAL' | 'OUT_SALE' | 'OUT_PRODUCTION' | 'OUT_LOSS' | 'OUT_MANUAL' | 'ADJUSTMENT';

export interface PackagingMovement {
  id: string;
  packageId: string;
  type: MovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  unitCost: number;
  totalValue: number;
  reason?: string;
  referenceId?: string; // ID da venda, pedido de compra ou ordem de produção
  timestamp: string;
}

export interface PackagingItem {
  id: string;
  name: string;
  category: PackagingCategory;
  unit: string; // un, pct, rolo, etc.
  unitCost: number;
  currentStock: number;
  minStock: number;
  status: PackagingStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PackagingSummaryMetrics {
  totalItems: number;
  totalUnitsInStock: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalStockValue: number;
}

export interface TopUsedPackaging {
  packageId: string;
  name: string;
  category: PackagingCategory;
  totalUsedQuantity: number;
  totalCost: number;
}