import { useEffect } from 'react';
import { eventBus } from '@/core/events/EventBus';
import { EVENT_TYPES } from '@/core/events/EventTypes';

interface UseOrderEventsProps {
  onOrderCreated?: (payload: { id: string; total: number; customerId: string }) => void;
  onOrderStatusChanged?: (payload: { id: string; previousStatus: string; newStatus: string }) => void;
}

export const useOrderEvents = (handlers: UseOrderEventsProps = {}) => {
  useEffect(() => {
    const unsubscribes: Array<() => void> = [];

    if (handlers.onOrderCreated) {
      unsubscribes.push(
        eventBus.subscribe(EVENT_TYPES.ORDER_CREATED, handlers.onOrderCreated)
      );
    }

    if (handlers.onOrderStatusChanged) {
      unsubscribes.push(
        eventBus.subscribe(EVENT_TYPES.ORDER_STATUS_CHANGED, handlers.onOrderStatusChanged)
      );
    }

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, [handlers.onOrderCreated, handlers.onOrderStatusChanged]);
};