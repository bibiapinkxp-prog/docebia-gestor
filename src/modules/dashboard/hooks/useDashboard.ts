import { useState, useEffect, useCallback } from 'react';
import { DashboardMetrics } from '../types';
import { DashboardService } from '../services/DashboardService';
import { useDashboardEvents } from './useDashboardEvents';

export function useDashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics>(() => DashboardService.getMetrics());

  const refreshMetrics = useCallback(() => {
    setMetrics(DashboardService.getMetrics());
  }, []);

  useEffect(() => {
    // Escuta atualizações vindas de qualquer um dos módulos do sistema
    window.addEventListener('storage', refreshMetrics);
    window.addEventListener('stock_updated', refreshMetrics);
    window.addEventListener('finance_updated', refreshMetrics);
    window.addEventListener('orders_updated', refreshMetrics);
    window.addEventListener('production_updated', refreshMetrics);

    return () => {
      window.removeEventListener('storage', refreshMetrics);
      window.removeEventListener('stock_updated', refreshMetrics);
      window.removeEventListener('finance_updated', refreshMetrics);
      window.removeEventListener('orders_updated', refreshMetrics);
      window.removeEventListener('production_updated', refreshMetrics);
    };
  }, [refreshMetrics]);

  useDashboardEvents(refreshMetrics);

  return { metrics, refreshMetrics };
}