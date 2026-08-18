import { Suggestion } from '../types/assistant.types';

export function aggregateSuggestions(suggestions: Suggestion[]): Suggestion[] {
  const stockCritical = suggestions.filter(s => s.category === 'STOCK' && s.priority === 'HIGH');

  // Se houver mais de 2 itens de estoque crítico, agrupa em 1 card inteligente
  if (stockCritical.length > 2) {
    const nonStockSuggestions = suggestions.filter(s => !(s.category === 'STOCK' && s.priority === 'HIGH'));

    const aggregatedStock: Suggestion = {
      id: 'stock-aggregated-critical',
      title: `Existem ${stockCritical.length} insumos abaixo do estoque mínimo`,
      description: `Vários ingredientes e embalagens estão com estoque crítico para a produção.`,
      reason: `Análise consolidada de insumos identificou múltiplos itens abaixo da margem de segurança.`,
      priority: 'CRITICAL',
      category: 'STOCK',
      createdAt: new Date().toISOString(),
      origin: 'AssistantAggregator:stockGroup',
      status: 'PENDING',
      recommendedAction: 'Agrupar itens em um único pedido de compra.',
      actionButton: {
        label: 'Gerar Lista de Compra',
        href: '/compras/nova'
      }
    };

    return [aggregatedStock, ...nonStockSuggestions];
  }

  return suggestions;
}