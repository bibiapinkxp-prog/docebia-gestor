import { PackagingItem, PackagingStatus, PackagingSummaryMetrics } from '../types/package.types';

export function getPackagingStatus(currentStock: number, minStock: number): PackagingStatus {
  if (currentStock <= 0) return 'OUT_OF_STOCK';
  if (currentStock <= minStock) return 'LOW';
  return 'NORMAL';
}

export function calculateSummaryMetrics(items: PackagingItem[]): PackagingSummaryMetrics {
  return items.reduce(
    (acc, item) => {
      acc.totalItems += 1;
      acc.totalUnitsInStock += item.currentStock;
      acc.totalStockValue += item.currentStock * item.unitCost;

      if (item.status === 'LOW') acc.lowStockCount += 1;
      if (item.status === 'OUT_OF_STOCK') acc.outOfStockCount += 1;

      return acc;
    },
    {
      totalItems: 0,
      totalUnitsInStock: 0,
      lowStockCount: 0,
      outOfStockCount: 0,
      totalStockValue: 0,
    }
  );
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}