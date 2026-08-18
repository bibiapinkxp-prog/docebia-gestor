import { AutomationRuleEngine } from '../services/AutomationRuleEngine';

export class FinanceAutomationRules {
  /**
   * Registra entrada de caixa automática por venda realizada
   */
  public static registerAutomaticIncome(orderId: string, amount: number, paymentMethod: string): void {
    AutomationRuleEngine.logEvent(
      `Receita Automática #${orderId}`,
      'FINANCE',
      `Entrada de R$ ${amount.toFixed(2)} via ${paymentMethod}.`,
      [
        `💰 Fluxo de Caixa: Lançamento de Entrada (+)`,
        `📊 DRE / Faturamento: Recalculado para o mês vigente`
      ],
      'SUCCESS'
    );
  }

  /**
   * Registra saída automática por compra confirmada
   */
  public static registerAutomaticExpense(purchaseId: string, supplier: string, totalCost: number): void {
    AutomationRuleEngine.triggerPurchaseConfirmed(purchaseId, supplier, totalCost);
  }
}