import { ShoppingListItem } from '../types/automation.types';
import { DashboardService } from '../../dashboard/services/DashboardService';

export class ShoppingListService {
  /**
   * Varre o estoque e gera a lista consolidada de compras
   */
  public static generateConsolidatedList(): ShoppingListItem[] {
    const criticalSupplies = DashboardService.getCriticalSupplies() || [];

    return criticalSupplies.map((item: any) => {
      const current = item.currentQuantity ?? 0;
      const min = item.minQuantity ?? 10;
      const suggested = Math.max(min * 2 - current, min);

      return {
        ingredientId: item.id || item.name,
        ingredientName: item.name,
        currentStock: current,
        minStock: min,
        suggestedQuantity: suggested,
        unit: item.unit || 'un',
        lastSupplier: item.supplier || 'Fornecedor Principal',
        lastPricePaid: item.lastPrice || 0,
        lastPurchaseDate: item.lastPurchaseDate || new Date().toISOString().split('T')[0]
      };
    });
  }
}