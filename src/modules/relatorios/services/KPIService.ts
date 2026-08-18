import {
  SalesReportMetrics,
  FinancialMetrics,
  DREData,
  ProductPerformance,
  CriticalStockItem,
  StockMovementSummary,
} from '../types/report.types';

export class KPIService {
  static getSalesReportMetrics(): SalesReportMetrics {
    return {
      totalRevenue: 14850.00,
      totalOrders: 320,
      itemsSold: 640,
      averageTicket: 46.40,
      growthRevenue: 12.5,
    };
  }

  static getFinancialMetrics(): FinancialMetrics {
    return {
      revenue: 14850.00,
      costs: 5940.00,
      expenses: 2800.00,
      netProfit: 6110.00,
      profitMarginPercent: 41.1,
    };
  }

  static getDREData(): DREData {
    const revenue = 14850.00;
    const costs = 5940.00; // Custos dos produtos/ingredientes
    const grossProfit = revenue - costs;
    const expenses = 2800.00; // Despesas operacionais e fixas
    const netProfit = grossProfit - expenses;

    return {
      grossRevenue: revenue,
      productCosts: costs,
      grossProfit,
      operatingExpenses: expenses,
      netProfit,
      marginPercentage: (netProfit / revenue) * 100,
    };
  }

  static getTopProducts(): ProductPerformance[] {
    return [
      { id: '1', name: 'Bolo de Pote Ninho c/ Nutella', category: 'Bolos de Pote', quantitySold: 210, totalRevenue: 2835.00, profitMargin: 57.0 },
      { id: '2', name: 'Combo Queridinho (Pote + Cone)', category: 'Combos', quantitySold: 145, totalRevenue: 3045.00, profitMargin: 55.7 },
      { id: '3', name: 'Cone Trufado Banoffee', category: 'Cones', quantitySold: 130, totalRevenue: 1170.00, profitMargin: 61.1 },
      { id: '4', name: 'Mini Pudim Gourmet', category: 'Pudins', quantitySold: 95, totalRevenue: 855.00, profitMargin: 64.0 },
    ];
  }

  static getLowSellingProducts(): ProductPerformance[] {
    return [
      { id: '5', name: 'Bolo no Pote Maracujá', category: 'Bolos de Pote', quantitySold: 12, totalRevenue: 162.00, profitMargin: 50.0 },
      { id: '6', name: 'Brigadeiro Tradicional Kit 4', category: 'Kits', quantitySold: 8, totalRevenue: 96.00, profitMargin: 48.0 },
    ];
  }

  static getCriticalStockItems(): CriticalStockItem[] {
    return [
      { id: 'ing-1', name: 'Leite Condensado Moça 395g', type: 'ingrediente', currentStock: 8, minStock: 20, unit: 'un', consumptionRate: 'Alto' },
      { id: 'ing-2', name: 'Creme de Leite Nestle 200g', type: 'ingrediente', currentStock: 5, minStock: 15, unit: 'un', consumptionRate: 'Alto' },
      { id: 'ing-3', name: 'Nutella 3kg', type: 'ingrediente', currentStock: 1, minStock: 2, unit: 'balde', consumptionRate: 'Alto' },
      { id: 'prod-1', name: 'Embalagem Bolo Pote 250ml', type: 'ingrediente', currentStock: 15, minStock: 50, unit: 'un', consumptionRate: 'Médio' },
    ];
  }

  static getTopConsumedIngredients(): StockMovementSummary[] {
    return [
      { ingredientName: 'Leite Condensado 395g', totalConsumed: 120, unit: 'un', totalCost: 780.00 },
      { ingredientName: 'Creme de Leite 200g', totalConsumed: 95, unit: 'un', totalCost: 380.00 },
      { ingredientName: 'Leite em Pó Ninho', totalConsumed: 18, unit: 'kg', totalCost: 810.00 },
      { ingredientName: 'Nutella Balde 3kg', totalConsumed: 4, unit: 'balde', totalCost: 680.00 },
    ];
  }
}