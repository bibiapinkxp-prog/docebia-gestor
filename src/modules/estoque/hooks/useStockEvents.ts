import { useEffect, useRef } from 'react';
import { eventBus } from '@/core/events/EventBus';
import { EVENT_TYPES } from '@/core/events/EventTypes';

export interface StockUpdatedPayload {
  itemId: string;
  quantity: number;
  newTotal?: number;
}

export interface StockLowPayload {
  itemId: string;
  name: string;
  currentQuantity: number;
  minStock: number;
}

interface UseStockEventsProps {
  onStockUpdated?: (payload: StockUpdatedPayload) => void;
  onStockLow?: (payload: StockLowPayload) => void;
}

/**
 * Hook para escutar eventos globais de estoque acionados por
 * vendas, ordens de produção ou lançamentos manuais.
 */
export const useStockEvents = (handlers: UseStockEventsProps = {}) => {
  // Guarda referências atualizadas para evitar re-subscrições desnecessárias ao renderizar
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    const unsubscribes: Array<() => void> = [];

    // Listener para atualização de estoque
    const handleStockUpdated = (payload: StockUpdatedPayload) => {
      handlersRef.current.onStockUpdated?.(payload);
    };

    // Listener para estoque baixo/crítico
    const handleStockLow = (payload: StockLowPayload) => {
      handlersRef.current.onStockLow?.(payload);
    };

    if (handlers.onStockUpdated) {
      unsubscribes.push(
        eventBus.subscribe(EVENT_TYPES.STOCK_UPDATED, handleStockUpdated)
      );
    }

    if (handlers.onStockLow) {
      unsubscribes.push(
        eventBus.subscribe(EVENT_TYPES.STOCK_LOW, handleStockLow)
      );
    }

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, [handlers.onStockUpdated, handlers.onStockLow]);
};

export default useStockEvents;