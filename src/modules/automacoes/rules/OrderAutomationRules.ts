import { AutomationRuleEngine } from '../services/AutomationRuleEngine';
import { NotificationManager } from '../services/NotificationManager';

export class OrderAutomationRules {
  /**
   * Trata um novo pedido recebido (ex: iFood ou Manual)
   */
  public static onNewOrderReceived(orderId: string, customerName: string, total: number): void {
    NotificationManager.notifyWhatsAppSent(customerName, orderId);

    AutomationRuleEngine.logEvent(
      `Novo Pedido #${orderId}`,
      'ORDER',
      `Pedido de R$ ${total.toFixed(2)} recebido de ${customerName}.`,
      [
        `📦 Pedidos: Adicionado à fila de produção`,
        `💬 WhatsApp: Mensagem de confirmação enviada ao cliente`,
        `🗓️ Agenda: Prazo de entrega agendado no calendário`
      ],
      'SUCCESS'
    );
  }

  /**
   * Trata a conclusão/entrega de um pedido
   */
  public static onOrderDelivered(orderId: string, customerName: string, amount: number): void {
    AutomationRuleEngine.triggerOrderDelivered(orderId, customerName, amount);
  }
}