import { useEffect } from 'react';
import { eventBus } from '@/core/events/EventBus';
import { EVENT_TYPES } from '@/core/events/EventTypes';

interface UseForecastEventsProps {
  onPlanRecalculated?: () => void;
  onStockUpdated?: () => void;
}

export const useForecastEvents = (handlers: UseForecastEventsProps = {}) => {
  useEffect(() => {
    const unsubscribes: Array<() => void> = [];

    if (handlers.onPlanRecalculated) {
      unsubscribes.push(
        eventBus.subscribe(EVENT_TYPES.ORDER_CREATED, handlers.onPlanRecalculated)
      );
      unsubscribes.push(
        eventBus.subscribe(EVENT_TYPES.ORDER_STATUS_CHANGED, handlers.onPlanRecalculated)
      );
    }

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, [handlers.onPlanRecalculated]);
};