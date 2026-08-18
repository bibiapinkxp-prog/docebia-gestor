import { ABCProduct, ProductPerformance } from '../types/report.types';

export class ABCService {
  /**
   * Calcula a Curva ABC de Produtos com base no Faturamento Total
   * Classe A: até 70% do faturamento total
   * Classe B: até 90% do faturamento acumulado
   * Classe C: restantes (10% finais)
   */
  static calculateABC(products: ProductPerformance[]): ABCProduct[] {
    const sorted = [...products].sort((a, b) => b.totalRevenue - a.totalRevenue);
    const totalRevenue = sorted.reduce((sum, p) => sum + p.totalRevenue, 0);

    let cumulativeRevenue = 0;

    return sorted.map((p) => {
      cumulativeRevenue += p.totalRevenue;
      const percentageOfTotal = (p.totalRevenue / totalRevenue) * 100;
      const cumulativePercentage = (cumulativeRevenue / totalRevenue) * 100;

      let classification: 'A' | 'B' | 'C' = 'C';
      if (cumulativePercentage <= 70 || percentageOfTotal >= 20) {
        classification = 'A';
      } else if (cumulativePercentage <= 90) {
        classification = 'B';
      }

      return {
        id: p.id,
        name: p.name,
        revenue: p.totalRevenue,
        percentageOfTotal: Math.round(percentageOfTotal * 10) / 10,
        cumulativePercentage: Math.round(cumulativePercentage * 10) / 10,
        class: classification,
      };
    });
  }
}