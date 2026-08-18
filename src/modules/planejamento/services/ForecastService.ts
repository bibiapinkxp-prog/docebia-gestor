import { ProductionSuggestion, MaterialRequirement, PlanningSummary } from '../types/forecast.types';

export class ForecastService {
  static async fetchCurrentPlanningData(): Promise<{
    suggestions: ProductionSuggestion[];
    purchases: MaterialRequirement[];
    summary: PlanningSummary;
  }> {
    // Simulando chamada de API real agregando Pedidos, Vendas e Estoque
    return new Promise((resolve) => {
      setTimeout(() => {
        const suggestions: ProductionSuggestion[] = [
          {
            productId: 'p1',
            productName: 'Bolo de Pote Ninho c/ Nutella',
            category: 'Bolos de Pote',
            currentStock: 5,
            committedInOrders: 8,
            projectedDemand: 18,
            suggestedQuantity: 15,
            unit: 'un',
            priority: 'ALTA',
            reason: '8 un encomendadas + tendência de alta no fim de semana',
          },
          {
            productId: 'p2',
            productName: 'Cone Trufado Banoffee',
            category: 'Cones Trufados',
            currentStock: 2,
            committedInOrders: 4,
            projectedDemand: 12,
            suggestedQuantity: 10,
            unit: 'un',
            priority: 'ALTA',
            reason: 'Estoque crítico e alta rotatividade no iFood',
          },
          {
            productId: 'p3',
            productName: 'Mini Pudim Tradicional',
            category: 'Sobremesas',
            currentStock: 4,
            committedInOrders: 3,
            projectedDemand: 9,
            suggestedQuantity: 8,
            unit: 'un',
            priority: 'MEDIA',
            reason: 'Demanda constante e insumo de alta durabilidade',
          },
          {
            productId: 'p4',
            productName: 'Brigadeiro Gourmet 20g',
            category: 'Docinhos',
            currentStock: 20,
            committedInOrders: 50,
            projectedDemand: 80,
            suggestedQuantity: 60,
            unit: 'un',
            priority: 'ALTA',
            reason: 'Encomenda confirmada para evento familiar',
          },
        ];

        const purchases: MaterialRequirement[] = [
          {
            ingredientId: 'i1',
            ingredientName: 'Chocolate Nobre ao Leite (Melken/Sicao)',
            category: 'Chocolates & Coberturas',
            currentStock: 0.8,
            requiredForProduction: 2.8,
            suggestedPurchase: 2.0,
            unit: 'kg',
            estimatedCost: 116.0,
            supplierName: 'Distribuidora Central',
            isCritical: true,
          },
          {
            ingredientId: 'i2',
            ingredientName: 'Leite Condensado Moça / Piracanjuba 395g',
            category: 'Laticínios',
            currentStock: 4,
            requiredForProduction: 7,
            suggestedPurchase: 3,
            unit: 'caixas',
            estimatedCost: 23.7,
            supplierName: 'Atacadão',
            isCritical: true,
          },
          {
            ingredientId: 'i3',
            ingredientName: 'Embalagem de Pote Doce 220ml',
            category: 'Embalagens',
            currentStock: 15,
            requiredForProduction: 65,
            suggestedPurchase: 50,
            unit: 'un',
            estimatedCost: 45.0,
            supplierName: 'Embalagens São Vicente',
            isCritical: true,
          },
          {
            ingredientId: 'i4',
            ingredientName: 'Creme de Leite 17%',
            category: 'Laticínios',
            currentStock: 2,
            requiredForProduction: 5,
            suggestedPurchase: 3,
            unit: 'caixas',
            estimatedCost: 11.4,
            supplierName: 'Atacadão',
            isCritical: false,
          },
        ];

        const summary: PlanningSummary = {
          totalProductionUnits: 93,
          totalPurchaseCost: 196.1,
          projectedRevenue: 645.0,
          estimatedProfit: 448.9,
          capacityUtilization: 72,
          criticalIngredientsCount: 3,
        };

        resolve({ suggestions, purchases, summary });
      }, 300);
    });
  }
}