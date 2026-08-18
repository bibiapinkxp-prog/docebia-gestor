import { StockItem, StockMovement } from '../types/stock.types';

export function getStockStatus(item: StockItem): 'normal' | 'low' | 'out' | 'over' {
  if (item.currentStock <= 0) return 'out';
  if (item.currentStock <= item.minStock) return 'low';
  if (item.maxStock && item.currentStock > item.maxStock) return 'over';
  return 'normal';
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function calculateTotalStockValue(items: StockItem[]): number {
  return items.reduce((acc, item) => acc + item.currentStock * item.unitCost, 0);
}