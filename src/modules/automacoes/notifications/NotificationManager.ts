import { NotificationItem } from '../components/NotificationCenter';

export type NotificationCategory = 'WHATSAPP' | 'EMAIL' | 'SYSTEM' | 'ALERT';
export type NotificationSeverity = 'WARNING' | 'INFO' | 'SUCCESS' | 'URGENT';

export interface CreateNotificationPayload {
  title: string;
  message: string;
  type?: NotificationSeverity;
  category?: NotificationCategory;
}

const STORAGE_KEY = '@doce_bia_notifications_v1';

export class NotificationManager {
  /**
   * Obtém todas as notificações salvas no localStorage
   */
  public static getNotifications(): NotificationItem[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return this.getDefaultNotifications();
      return JSON.parse(stored);
    } catch (error) {
      console.error('Erro ao ler notificações do storage:', error);
      return this.getDefaultNotifications();
    }
  }

  /**
   * Dispara uma nova notificação no sistema
   */
  public static notify(payload: CreateNotificationPayload): NotificationItem {
    const currentList = this.getNotifications();

    const newNotification: NotificationItem = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      title: payload.title,
      message: payload.message,
      timestamp: 'Agora',
      read: false,
      type: payload.type || 'INFO',
    };

    const updatedList = [newNotification, ...currentList];
    this.saveNotifications(updatedList);

    return newNotification;
  }

  /**
   * Notificação pré-configurada: Estoque Crítico
   */
  public static notifyLowStock(ingredientName: string, currentQty: number, unit: string): NotificationItem {
    return this.notify({
      title: '⚠️ Estoque Crítico',
      message: `O insumo "${ingredientName}" atingiu a quantidade mínima (${currentQty} ${unit}). Faça a reposição.`,
      type: 'WARNING',
      category: 'ALERT',
    });
  }

  /**
   * Notificação pré-configurada: Confirmação de Pedido por WhatsApp
   */
  public static notifyWhatsAppSent(customerName: string, orderId: string): NotificationItem {
    return this.notify({
      title: '💬 Mensagem WhatsApp Enviada',
      message: `Confirmação automática do pedido #${orderId} enviada para ${customerName}.`,
      type: 'SUCCESS',
      category: 'WHATSAPP',
    });
  }

  /**
   * Notificação pré-configurada: Lembrete de Produção
   */
  public static notifyProductionAlert(productName: string, deliveryTime: string): NotificationItem {
    return this.notify({
      title: '🚨 Hora de Produção',
      message: `Iniciar preparo de "${productName}" para entrega prevista às ${deliveryTime}.`,
      type: 'URGENT',
      category: 'SYSTEM',
    });
  }

  /**
   * Marca uma notificação individual como lida
   */
  public static markAsRead(id: string): NotificationItem[] {
    const notifications = this.getNotifications().map((item) =>
      item.id === id ? { ...item, read: true } : item
    );
    this.saveNotifications(notifications);
    return notifications;
  }

  /**
   * Marca todas as notificações como lidas
   */
  public static markAllAsRead(): NotificationItem[] {
    const notifications = this.getNotifications().map((item) => ({
      ...item,
      read: true,
    }));
    this.saveNotifications(notifications);
    return notifications;
  }

  /**
   * Remove todas as notificações da central
   */
  public static clearAll(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Erro ao limpar notificações:', error);
    }
  }

  /**
   * Persiste no localStorage
   */
  private static saveNotifications(notifications: NotificationItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch (error) {
      console.error('Erro ao salvar notificações no storage:', error);
    }
  }

  /**
   * Mock inicial de notificações
   */
  private static getDefaultNotifications(): NotificationItem[] {
    return [
      {
        id: 'notif_default_1',
        title: 'Estoque de Leite Condensado',
        message: 'Qtd. atual abaixo do limite configurado para produção do fim de semana.',
        timestamp: 'Há 20 min',
        read: false,
        type: 'WARNING',
      },
      {
        id: 'notif_default_2',
        title: 'Automação iFood Ativa',
        message: 'Status de novos pedidos sincronizados automaticamente com a produção.',
        timestamp: 'Há 1 hora',
        read: true,
        type: 'INFO',
      },
    ];
  }
}

export default NotificationManager;