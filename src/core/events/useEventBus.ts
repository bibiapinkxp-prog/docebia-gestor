import { useEffect } from 'react';
import { eventBus } from './EventBus';

export const useEventBus = <T = any>(
  event: string,
  callback: (payload: T) => void
): void => {
  useEffect(() => {
    const unsubscribe = eventBus.subscribe<T>(event, callback);
    return () => {
      unsubscribe();
    };
  }, [event, callback]);
};