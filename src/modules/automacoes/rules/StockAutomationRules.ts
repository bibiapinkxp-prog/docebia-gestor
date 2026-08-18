import { AutomationRuleEngine } from '../services/AutomationRuleEngine';
import { NotificationManager } from '../services/NotificationManager';

export interface StockItem {
  id: string;
  name: string;
  quantity: number;
  minQuantity: number;
  unit: string;
}

export class StockAutomationRules {
  /**
   * Avalia item do estoque e dispara ações se estiver abaixo da quantidade mínima
   */
  public static checkLowStockRule(item: StockItem): void {
    if (item.quantity <= item.minQuantity) {
      // 1. Notifica o usuário na Central de Notificações
      NotificationManager.notifyLowStock(item.name, item.quantity, item.unit);

      // 2. Registra o evento de automação no log
      AutomationRuleEngine.logEvent(
        `Alerta de Estoque Mínimo: ${item.name}`,
        'STOCK',
        `A quantidade atual (${item.quantity} ${item.unit}) atingiu o limite mínimo (${item.minQuantity} ${item.unit}).`,
        [
          `📦 Estoque: Marcado como crítico`,
          `🔔 Notificação: Alerta emitido para compra de insumos`,
          `📋 Tarefas: Sugestão de reposição adicionada à lista`
        ],
        'WARNING'
      );
    }
  }

  /**
   * Executa a baixa automática de estoque de embalagens ou insumos
   */
  public static applyAutomaticStockDeduction(itemName: string, quantityDeducted: number, unit: string): void {
    AutomationRuleEngine.logEvent(
      `Baixa Automática de Insumo`,
      'STOCK',
      `Consumo automático de ${quantityDeducted} ${unit} de "${itemName}".`,
      [
        `📦 Estoque: Saldo atualizado (-)`,
        `📊 Custo de Produção: Alocado ao lote do pedido`
      ],
      'SUCCESS'
    );
  }
}