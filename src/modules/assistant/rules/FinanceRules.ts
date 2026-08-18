import { Suggestion } from '../types/assistant.types';
import { DashboardService } from '../../dashboard/services/DashboardService';

export function runFinanceRules(): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const metrics = DashboardService.getMetrics();

  if (metrics.monthlyProfit?.marginPercentage && metrics.monthlyProfit.marginPercentage < 15) {
    suggestions.push({
      id: `finance-low-margin`,
      title: `Margem de lucro mensal abaixo do recomendado (${metrics.monthlyProfit.marginPercentage}%)`,
      description: `Sua margem líquida calculada no mês está inferior à margem de segurança de 15%.`,
      reason: `Despesas fixas/variáveis cresceram acima proporcionalmente das vendas do período.`,
      priority: 'CRITICAL',
      category: 'FINANCE',
      createdAt: new Date().toISOString(),
      origin: 'FinanceRules:lowMargin',
      status: 'PENDING',
      recommendedAction: 'Rever precificação de produtos com custos desatualizados e reduzir despesas.',
      actionButton: {
        label: 'Revisar Precificação',
        href: '/precificacao'
      }
    });
  }

  return suggestions;
}