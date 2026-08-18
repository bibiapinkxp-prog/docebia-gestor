type EventCallback = (payload: any) => void;

export class EventBusService {
  private listeners: Map<string, Set<EventCallback>> = new Map();
  private activeEvents: Set<string> = new Set();

  public subscribe<T = any>(event: string, callback: (payload: T) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }

    const eventListeners = this.listeners.get(event)!;
    eventListeners.add(callback as EventCallback);

    return () => {
      this.unsubscribe(event, callback as EventCallback);
    };
  }

  public unsubscribe(event: string, callback: EventCallback): void {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.delete(callback);
      if (eventListeners.size === 0) {
        this.listeners.delete(event);
      }
    }
  }

  public publish<T = any>(event: string, payload?: T): void {
    if (this.activeEvents.has(event)) {
      console.warn(`[EventBus] Loop de evento detectado para "${event}". Disparo ignorado.`);
      return;
    }

    const eventListeners = this.listeners.get(event);
    if (!eventListeners || eventListeners.size === 0) {
      return;
    }

    this.activeEvents.add(event);
    try {
      eventListeners.forEach((callback) => {
        try {
          callback(payload);
        } catch (error) {
          console.error(`[EventBus] Erro ao executar callback do evento "${event}":`, error);
        }
      });
    } finally {
      this.activeEvents.delete(event);
    }
  }

  public clearAll(): void {
    this.listeners.clear();
    this.activeEvents.clear();
  }
}

// Instância singleton padrão
export const eventBus = new EventBusService();

// Aliases para compatibilidade de imports existentes ({ EventBus })
export const EventBus = eventBus;
export default eventBus;