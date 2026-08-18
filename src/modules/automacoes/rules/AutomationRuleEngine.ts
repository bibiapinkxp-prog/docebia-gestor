import { AutomationLogEntry, EventCategory } from '../types/automation.types';

const LOGS_STORAGE_KEY = '@app_automation_logs_v1';

export class AutomationRuleEngine {
  public static getLogs(): AutomationLogEntry[] {
    try {
      const stored = localStorage.getItem(LOGS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : this.getInitialLogs();
    } catch {
      return this.getInitialLogs();
    }
  }

  public static logEvent(
    triggerEvent: string,
    category: EventCategory,
    description: string,
    impacts: string[],
    status: 'SUCCESS' | 'WARNING' | 'ERROR' = 'SUCCESS'
  ): AutomationLogEntry {
    const logs = this.getLogs();
    const newEntry: AutomationLogEntry = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      triggerEvent,
      category,
      description,
      impacts,
      timestamp: new Date().toISOString(),
      status,
    };

    const updated = [newEntry, ...logs].slice(0, 150); // Mantém até 150 logs
    try {
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Erro ao salvar logs de automação:', e);
    }
    return newEntry;
  }

  /**
   * Dispara o fluxo: Pedido entregue → Financeiro + → Estoque - → Cliente + → Dashboard
   */
  public static triggerOrderDelivered(orderId: string, clientName: string, amount: number): void {
    this.logEvent(
      `Pedido #${orderId} Entregue`,
      'ORDER',
      `Pedido entregue para ${clientName}.`,
      [
        `💰 Financeiro: Entrou R$ ${amount.toFixed(2)}`,
        `📦 Estoque: Baixa de insumos/embalagens efetuada`,
        `👤 Cliente: Histórico de compras atualizado`,
        `📊 Dashboard: Métricas de faturamento recalculadas`,
      ]
    );
  }

  /**
   * Dispara o fluxo: Compra confirmada → Estoque + → Financeiro -
   */
  public static triggerPurchaseConfirmed(purchaseId: string, supplier: string, totalCost: number): void {
    this.logEvent(
      `Compra #${purchaseId} Confirmada`,
      'STOCK',
      `Insumos recebidos do fornecedor ${supplier}.`,
      [
        `📦 Estoque: Saldo de ingredientes adicionado (+)`,
        `💸 Financeiro: Lançamento de saída de R$ ${totalCost.toFixed(2)} (-)`,
      ]
    );
  }

  /**
   * Dispara o fluxo: Produção concluída → Ingredientes - → Produto acabado +
   */
  public static triggerProductionCompleted(recipeName: string, quantity: number): void {
    this.logEvent(
      `Lote Produzido: ${recipeName}`,
      'PRODUCTION',
      `Concluída fabricação de ${quantity} unidades.`,
      [
        `🥣 Insumos: Matéria-prima baixada do estoque (-)`,
        `🍰 Pronta Entrega: ${quantity} unidades de ${recipeName} adicionadas (+)`,
      ]
    );
  }

  public static clearLogs(): void {
    localStorage.removeItem(LOGS_STORAGE_KEY);
  }

  private static getInitialLogs(): AutomationLogEntry[] {
    return [
      {
        id: '1',
        triggerEvent: 'Pedido #1042 Entregue',
        category: 'ORDER',
        description: 'Pedido entregue para Ana Paula.',
        impacts: ['Financeiro + R$ 120,00', 'Estoque - 2 caixas de embalagem', 'Dashboard atualizado'],
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        status: 'SUCCESS',
      },
      {
        id: '2',
        triggerEvent: 'Produção Concluída',
        category: 'PRODUCTION',
        description: 'Lote de 30un Brigadeiro Gourmet finalizado.',
        impacts: ['Estoque Insumos - 1kg Leite Condensado', 'Pronta Entrega + 30un Brigadeiro'],
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        status: 'SUCCESS',
      },
      {
        id: '3',
        triggerEvent: 'Compra de Insumos #88',
        category: 'STOCK',
        description: 'Compra confirmada no Atacadão.',
        impacts: ['Estoque + 10kg Chocolate em Pó', 'Financeiro - R$ 180,00'],
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        status: 'SUCCESS',
      },
    ];
  }
}