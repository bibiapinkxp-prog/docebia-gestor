import { Suggestion } from '../types/assistant.types';
import { DashboardService } from '../../dashboard/services/DashboardService';

export function runStockRules(): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const criticalSupplies = DashboardService.getCriticalSupplies() || [];

  criticalSupplies.forEach((item: any) => {
    suggestions.push({
      id: `stock-critical-${item.id || item.name}`,
      title: `Estoque crítico: ${item.name}`,
      description: `O item ${item.name} atingiu a quantidade mínima no estoque.`,
      reason: `Quantidade atual (${item.currentQuantity ?? 0}) está abaixo ou próxima do limite mínimo (${item.minQuantity ?? 5}).`,
      priority: 'HIGH',
      category: 'STOCK',
      createdAt: new Date().toISOString(),
      origin: 'StockRules:minimumQuantity',
      status: 'PENDING',
      recommendedAction: 'Realizar compra de reposição de insumos.',
      actionButton: {
        label: 'Abrir Compras',
        href: '/compras/nova'
      }
    });
  });

  return suggestions;
}