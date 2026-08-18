import { useEffect } from 'react';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';

interface UseCustomerEventsProps {
  onCustomerCreated?: (payload: any) => void;
  onCustomerUpdated?: (payload: any) => void;
}

export const useCustomerEvents = (handlers: UseCustomerEventsProps = {}) => {
  useEffect(() => {
    const unsubscribes: Array<() => void> = [];

    if (handlers.onCustomerCreated) {
      unsubscribes.push(
        eventBus.subscribe(EventTypes.CUSTOMER_CREATED, handlers.onCustomerCreated)
      );
    }

    if (handlers.onCustomerUpdated) {
      unsubscribes.push(
        eventBus.subscribe(EventTypes.CUSTOMER_UPDATED, handlers.onCustomerUpdated)
      );
    }

    return () => {
      unsubscribes.forEach((unsub) => {
        if (typeof unsub === 'function') unsub();
      });
    };
  }, [handlers.onCustomerCreated, handlers.onCustomerUpdated]);
};