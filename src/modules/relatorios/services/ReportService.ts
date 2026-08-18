import { KPIService } from './KPIService';
import { ABCService } from './ABCService';

export class ReportService {
  static async getFullReportData() {
    // Simula requisição assíncrona
    await new Promise((resolve) => setTimeout(resolve, 200));

    const salesMetrics = KPIService.getSalesReportMetrics();
    const financialMetrics = KPIService.getFinancialMetrics();
    const dre = KPIService.getDREData();
    const topProducts = KPIService.getTopProducts();
    const lowProducts = KPIService.getLowSellingProducts();
    const criticalStock = KPIService.getCriticalStockItems();
    const topConsumed = KPIService.getTopConsumedIngredients();
    const abcAnalysis = ABCService.calculateABC([...topProducts, ...lowProducts]);

    return {
      salesMetrics,
      financialMetrics,
      dre,
      topProducts,
      lowProducts,
      criticalStock,
      topConsumed,
      abcAnalysis,
    };
  }
}