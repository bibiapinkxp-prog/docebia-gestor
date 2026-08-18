import { AutomationRuleEngine } from '../services/AutomationRuleEngine';
import { NotificationManager } from '../services/NotificationManager';

export class ProductionAutomationRules {
  /**
   * Dispara quando um lote de produção é iniciado
   */
  public static onProductionStarted(recipeName: string, batchSize: number): void {
    AutomationRuleEngine.logEvent(
      `Início de Produção: ${recipeName}`,
      'PRODUCTION',
      `Lote com ${batchSize} unidades iniciado na cozinha.`,
      [
        `👩‍🍳 Cozinha: Status alterado para "Em Preparo"`,
        `🥣 Insumos: Reserva de ingredientes bloqueada no estoque`
      ],
      'SUCCESS'
    );
  }

  /**
   * Dispara quando um lote é concluído: atualiza pronta entrega e notifica
   */
  public static onProductionCompleted(recipeName: string, quantity: number, deliveryTime?: string): void {
    AutomationRuleEngine.triggerProductionCompleted(recipeName, quantity);

    if (deliveryTime) {
      NotificationManager.notifyProductionAlert(recipeName, deliveryTime);
    }
  }
}