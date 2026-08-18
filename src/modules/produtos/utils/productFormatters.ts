import { ComboItem } from '../types/product.types';

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
};

export const calculateProductMargin = (price: number, cost: number): number => {
  if (!price || price <= 0) return 0;
  const margin = ((price - cost) / price) * 100;
  return Math.round(margin * 10) / 10;
}

/**
 * Calcula automaticamente o preço de venda e custo total sugeridos para um Combo
 * baseado na soma de seus itens.
 */
export const calculateComboTotals = (items: ComboItem[]) => {
  const totalCost = items.reduce((acc, item) => acc + item.unitCost * item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const marginPercent = calculateProductMargin(totalPrice, totalCost);

  return {
    totalCost: Math.round(totalCost * 100) / 100,
    totalPrice: Math.round(totalPrice * 100) / 100,
    marginPercent,
  };
};