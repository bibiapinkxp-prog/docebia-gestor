// useProductionEvents.ts
import { useEffect } from 'react';

export const useProductionEvents = (onEventReceived: () => void) => {
  useEffect(() => {
    const timer = setInterval(() => {
      onEventReceived();
    }, 45000); // Atualização periódiva simulada
    return () => clearInterval(timer);
  }, [onEventReceived]);
};