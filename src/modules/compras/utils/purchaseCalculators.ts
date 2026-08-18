import { PurchaseItem } from '../types/purchase.types';

export function calculateItemTotal(quantity: number, unitPrice: number): number {
  return (quantity || 0) * (unitPrice || 0);
}

export function calculatePurchaseTotal(items: PurchaseItem[]): number {
  return items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
}