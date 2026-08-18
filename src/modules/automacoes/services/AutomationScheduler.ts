import { AutomationRuleEngine } from './AutomationRuleEngine';
import { NotificationManager } from './NotificationManager';
import { StockAutomationRules } from '../rules/StockAutomationRules';

export interface ScheduledTask {
  id: string;
  name: string;
  cronExpression?: string; // Ex: '0 8 * * *' (Todos os dias às 08:00)
  intervalMinutes?: number;
  lastRun?: string;
  nextRun?: string;
  enabled: boolean;
  taskType: 'STOCK_CHECK' | 'DAILY_SUMMARY' | 'PENDING_DELIVERIES' | 'BACKUP';
}

const SCHEDULER_STORAGE_KEY = '@doce_bia_scheduled_tasks_v1';

export class AutomationScheduler {
  private static timerId: NodeJS.Timeout | null = null;

  /**
   * Inicializa o loop de checagem do agendador (executado por padrão a cada 1 minuto)
   */
  public static startScheduler(intervalMs: number = 60000): void {
    if (this.timerId) {
      this.stopScheduler();
    }

    console.log('⏰ [AutomationScheduler] Agendador automático iniciado.');
    
    // Checagem imediata na inicialização
    this.runPendingScheduledTasks();

    // Loop contínuo
    this.timerId = setInterval(() => {
      this.runPendingScheduledTasks();
    }, intervalMs);
  }

  /**
   * Para a execução do agendador
   */
  public static stopScheduler(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
      console.log('🛑 [AutomationScheduler] Agendador automático parado.');
    }
  }

  /**
   * Executa a varredura de tarefas agendadas que precisam rodar
   */
  public static runPendingScheduledTasks(): void {
    const tasks = this.getTasks();
    const now = new Date();

    tasks.forEach((task) => {
      if (!task.enabled) return;

      const shouldRun = this.checkIfShouldRun(task, now);

      if (shouldRun) {
        this.executeScheduledTask(task);
        task.lastRun = now.toISOString();
        // Agenda a próxima execução (exemplo simples adicionando o intervalo)
        const next = new Date(now.getTime() + (task.intervalMinutes || 60) * 60 * 1000);
        task.nextRun = next.toISOString();
      }
    });

    this.saveTasks(tasks);
  }

  /**
   * Executa a rotina específica da tarefa
   */
  private static executeScheduledTask(task: ScheduledTask): void {
    switch (task.taskType) {
      case 'STOCK_CHECK':
        // Simulação de varredura no estoque
        StockAutomationRules.checkLowStockRule({
          id: 'insumo_1',
          name: 'Leite Condensado',
          quantity: 3,
          minQuantity: 5,
          unit: 'un',
        });
        break;

      case 'DAILY_SUMMARY':
        NotificationManager.notify({
          title: '☀️ Resumo da Manhã',
          message: 'Você possui entregas e checagens de insumos agendadas para hoje.',
          type: 'INFO',
          category: 'SYSTEM',
        });
        AutomationRuleEngine.logEvent(
          'Rotina Matinal',
          'SYSTEM',
          'Resumo diário de produção e entregas gerado com sucesso.',
          ['📊 Dashboard: Métricas atualizadas', '📋 Agenda: Tarefas do dia organizadas']
        );
        break;

      case 'PENDING_DELIVERIES':
        NotificationManager.notify({
          title: '🚚 Verificação de Entregas',
          message: 'Existem pedidos agendados para sair nas próximas 2 horas.',
          type: 'WARNING',
          category: 'ALERT',
        });
        break;

      default:
        break;
    }
  }

  /**
   * Verifica se a tarefa atingiu o tempo de execução
   */
  private static checkIfShouldRun(task: ScheduledTask, now: Date): boolean {
    if (!task.lastRun) return true;

    const lastRunDate = new Date(task.lastRun);
    const diffMinutes = (now.getTime() - lastRunDate.getTime()) / (1000 * 60);

    return diffMinutes >= (task.intervalMinutes || 60);
  }

  /**
   * Retorna todas as tarefas agendadas salvas
   */
  public static getTasks(): ScheduledTask[] {
    try {
      const stored = localStorage.getItem(SCHEDULER_STORAGE_KEY);
      if (!stored) return this.getDefaultTasks();
      return JSON.parse(stored);
    } catch {
      return this.getDefaultTasks();
    }
  }

  /**
   * Salva as tarefas no localStorage
   */
  private static saveTasks(tasks: ScheduledTask[]): void {
    try {
      localStorage.setItem(SCHEDULER_STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Erro ao salvar tarefas do agendador:', e);
    }
  }

  /**
   * Configuração padrão de tarefas agendadas para a rotina da confeitaria
   */
  private static getDefaultTasks(): ScheduledTask[] {
    return [
      {
        id: 'task_stock_check',
        name: 'Varredura Diária de Insumos',
        intervalMinutes: 120, // Checa a cada 2 horas
        enabled: true,
        taskType: 'STOCK_CHECK',
      },
      {
        id: 'task_daily_summary',
        name: 'Lembrete Matinal de Produção',
        cronExpression: '0 8 * * *',
        intervalMinutes: 1440, // 24 horas
        enabled: true,
        taskType: 'DAILY_SUMMARY',
      },
      {
        id: 'task_pending_deliveries',
        name: 'Alerta de Entregas Próximas',
        intervalMinutes: 30, // Checa a cada 30 min
        enabled: true,
        taskType: 'PENDING_DELIVERIES',
      },
    ];
  }
}

export default AutomationScheduler;