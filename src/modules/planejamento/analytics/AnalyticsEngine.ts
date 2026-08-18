import { DemandMetric, ProductionSuggestion, MaterialRequirement } from '../types/forecast.types';

export class AnalyticsEngine {
  /**
   * Calcula a média móvel ponderada com base no histórico recente de vendas.
   */
  static calculateWeightedMovingAverage(history: number[], weights: number[]): number {
    if (!history.length || history.length !== weights.length) return 0;
    const sumWeight = weights.reduce((acc, w) => acc + w, 0);
    const weightedSum = history.reduce((acc, val, idx) => acc + val * weights[idx], 0);
    return weightedSum / sumWeight;
  }

  /**
   * Avalia a tendência percentual entre dois períodos.
   */
  static calculateTrendPercentage(previous: number, current: number): number {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - previous) / previous) * 100);
  }

  /**
   * Classifica a prioridade de produção de acordo com a urgência dos pedidos e o nível de estoque.
   */
  static evaluateProductionPriority(
    currentStock: number,
    committed: number,
    suggested: number
  ): 'ALTA' | 'MEDIA' | 'BAIXA' {
    const deficit = committed - currentStock;
    if (deficit > 0) return 'ALTA';
    if (suggested > currentStock * 1.5) return 'MEDIA';
    return 'BAIXA';
  }
}