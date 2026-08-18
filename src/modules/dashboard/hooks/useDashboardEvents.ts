import { useEffect } from 'react';
import { DashboardService } from '../services/DashboardService';

// Tenta importar o EventBus com fallback gracioso caso o módulo ainda não exista no projeto
let EventBusModule: any = null;
let EventTypes: any = {};

try {
  EventBusModule = require('@/core/events/EventBus');
  EventTypes = require('@/core/events/EventTypes').EventTypes || {};
} catch (e) {
  // Caso o diretório @/core/events não exista, utiliza fallback nativo por CustomEvents
}

export function useDashboardEvents(onUpdate: () => void) {
  useEffect(() => {
    // 1. Tenta conectar ao EventBus da aplicação se disponível
    const bus =
      EventBusModule?.EventBus ||
      EventBusModule?.default ||
      EventBusModule;

    const unsubs: Array<() => void> = [];

    const subscribeBus = (eventType: string, handler: (payload?: any) => void) => {
      if (typeof bus?.on === 'function') {
        bus.on(eventType, handler);
        return () => bus.off?.(eventType, handler);
      }
      if (typeof bus?.subscribe === 'function') {
        return bus.subscribe(eventType, handler);
      }
      return null;
    };

    // --- INSCRIÇÕES NO EVENTBUS ---
    const orderCompletedUnsub = subscribeBus(
      EventTypes.ORDER_COMPLETED || 'ORDER_COMPLETED',
      (payload) => {
        if (typeof (DashboardService as any).handleOrderCompleted === 'function') {
          (DashboardService as any).handleOrderCompleted(payload);
        }
        onUpdate();
      }
    );
    if (orderCompletedUnsub) unsubs.push(orderCompletedUnsub);

    const stockUnsub = subscribeBus(
      EventTypes.STOCK_UPDATED || 'STOCK_UPDATED',
      (payload) => {
        if (typeof (DashboardService as any).handleStockUpdated === 'function') {
          (DashboardService as any).handleStockUpdated(payload);
        }
        onUpdate();
      }
    );
    if (stockUnsub) unsubs.push(stockUnsub);

    const financeUnsub = subscribeBus(
      EventTypes.FINANCIAL_BALANCE_UPDATED || 'FINANCIAL_BALANCE_UPDATED',
      (payload) => {
        if (typeof (DashboardService as any).handleFinancialUpdate === 'function') {
          (DashboardService as any).handleFinancialUpdate(payload);
        }
        onUpdate();
      }
    );
    if (financeUnsub) unsubs.push(financeUnsub);

    // Outros eventos genéricos
    [
      EventTypes.ORDER_CREATED || 'ORDER_CREATED',
      EventTypes.PURCHASE_COMPLETED || 'PURCHASE_COMPLETED',
      EventTypes.PRODUCTION_COMPLETED || 'PRODUCTION_COMPLETED',
      EventTypes.PAYMENT_RECEIVED || 'PAYMENT_RECEIVED',
    ].forEach((evtName) => {
      const unsub = subscribeBus(evtName, onUpdate);
      if (unsub) unsubs.push(unsub);
    });

    // 2. FALLBACK NATIVO: Ouvintes de eventos do DOM/Browser (window.addEventListener)
    const handleNativeUpdate = () => onUpdate();

    window.addEventListener('storage', handleNativeUpdate);
    window.addEventListener('stock_updated', handleNativeUpdate);
    window.addEventListener('finance_updated', handleNativeUpdate);
    window.addEventListener('orders_updated', handleNativeUpdate);
    window.addEventListener('production_updated', handleNativeUpdate);

    // --- CLEANUP (Desmontagem do componente) ---
    return () => {
      // Remove inscrições do EventBus
      unsubs.forEach((unsub) => unsub());

      // Remove ouvintes nativos do Browser
      window.removeEventListener('storage', handleNativeUpdate);
      window.removeEventListener('stock_updated', handleNativeUpdate);
      window.removeEventListener('finance_updated', handleNativeUpdate);
      window.removeEventListener('orders_updated', handleNativeUpdate);
      window.removeEventListener('production_updated', handleNativeUpdate);
    };
  }, [onUpdate]);
}

export default useDashboardEvents;