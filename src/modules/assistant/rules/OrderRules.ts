import { Suggestion } from '../types/assistant.types';
import { DashboardService } from '../../dashboard/services/DashboardService';

export function runOrderRules(): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const todayOrders = DashboardService.getTodayOrdersToDeliver() || [];

  const unpaidOrders = todayOrders.filter((o: any) => o.paymentStatus === 'PENDING' || o.status === 'Pendente');

  if (unpaidOrders.length > 0) {
    suggestions.push({
      id: `orders-unpaid-today`,
      title: `${unpaidOrders.length} pedido(s) de hoje sem confirmação de pagamento`,
      description: `Existem pedidos com entrega agendada para hoje que ainda não constam como pagos.`,
      reason: `Entregas agendadas requerem verificação do status financeiro para evitar prejuízos.`,
      priority: 'HIGH',
      category: 'ORDERS',
      createdAt: new Date().toISOString(),
      origin: 'OrderRules:unpaidOrders',
      status: 'PENDING',
      recommendedAction: 'Cobrar ou verificar comprovantes no módulo de Pedidos.',
      actionButton: {
        label: 'Ver Pedidos',
        href: '/pedidos'
      }
    });
  }

  return suggestions;
}