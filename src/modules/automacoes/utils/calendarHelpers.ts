export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'ORDER_DELIVERY' | 'PRODUCTION_SCHEDULE' | 'STOCK_REPLENISHMENT' | 'REMINDER';
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
}

export class CalendarHelpers {
  /**
   * Formata uma data para o padrão exibido no calendário/agenda (ex: "14 de Ago, 15:30")
   */
  public static formatDateToShortString(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  /**
   * Retorna apenas a string no formato YYYY-MM-DD para comparações simples de dia
   */
  public static toISODateString(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  /**
   * Verifica se duas datas caem no mesmo dia civil
   */
  public static isSameDay(dateA: Date | string, dateB: Date | string): boolean {
    const dA = typeof dateA === 'string' ? new Date(dateA) : dateA;
    const dB = typeof dateB === 'string' ? new Date(dateB) : dateB;

    return (
      dA.getFullYear() === dB.getFullYear() &&
      dA.getMonth() === dB.getMonth() &&
      dA.getDate() === dB.getDate()
    );
  }

  /**
   * Agrupa uma lista de eventos/pedidos por data para exibição agrupada na agenda
   */
  public static groupEventsByDay<T extends { date: string | Date }>(
    events: T[]
  ): Record<string, T[]> {
    return events.reduce((acc, event) => {
      const dateObj = typeof event.date === 'string' ? new Date(event.date) : event.date;
      const dateKey = this.toISODateString(dateObj);

      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(event);
      return acc;
    }, {} as Record<string, T[]>);
  }

  /**
   * Calcula a data/hora ideal de início de produção com base na data final de entrega e tempo estimado em minutos
   */
  public static calculateProductionStartTime(deliveryDate: Date | string, preparationTimeMinutes: number): Date {
    const delivery = typeof deliveryDate === 'string' ? new Date(deliveryDate) : new Date(deliveryDate);
    return new Date(delivery.getTime() - preparationTimeMinutes * 60 * 1000);
  }

  /**
   * Retorna a cor/estilo correspondente ao tipo do evento para o calendário
   */
  public static getEventTypeBadge(type: CalendarEvent['type']): { label: string; colorClass: string } {
    switch (type) {
      case 'ORDER_DELIVERY':
        return { label: 'Entrega Pedido', colorClass: 'bg-rose-100 text-rose-700 border-rose-200' };
      case 'PRODUCTION_SCHEDULE':
        return { label: 'Produção', colorClass: 'bg-purple-100 text-purple-700 border-purple-200' };
      case 'STOCK_REPLENISHMENT':
        return { label: 'Reposição Estoque', colorClass: 'bg-amber-100 text-amber-700 border-amber-200' };
      case 'REMINDER':
      default:
        return { label: 'Lembrete', colorClass: 'bg-stone-100 text-stone-700 border-stone-200' };
    }
  }
}