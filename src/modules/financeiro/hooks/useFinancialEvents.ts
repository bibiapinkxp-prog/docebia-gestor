import { useEffect } from 'react';
import * as EventBusModule from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { financialService } from '../services/FinancialService';

interface PurchasePayload {
  purchaseId: string | number;
  supplierName?: string;
  totalAmount: number;
  dueDate?: string;
  paymentMethod?: string;
  category?: string;
  isPaid?: boolean;
}

interface OrderPayload {
  orderId: string | number;
  clientName?: string;
  totalAmount: number;
  marketplaceFee?: number;
  dueDate?: string;
  paymentMethod?: string;
  isPaid?: boolean;
}

export function useFinancialEvents(onRefresh?: () => void) {
  useEffect(() => {
    // Captura flexível do EventBus (suporta export nomeado, default ou módulo direto)
    const bus = (EventBusModule as any).EventBus || (EventBusModule as any).default || EventBusModule;

    const subscribe = (eventType: string, callback: (payload: any) => void) => {
      if (typeof bus?.on === 'function') return bus.on(eventType, callback);
      if (typeof bus?.subscribe === 'function') return bus.subscribe(eventType, callback);
      return () => {};
    };

    const todayIso = new Date().toISOString().split('T')[0];

    // 1. PURCHASE_COMPLETED -> Gera Despesa (Contas a Pagar / Pago)
    const unSubPurchase = subscribe(
      EventTypes.PURCHASE_COMPLETED || 'PURCHASE_COMPLETED',
      (payload: PurchasePayload) => {
        if (!payload || !payload.purchaseId) return;

        console.log('[Financeiro] Compra de insumos detectada:', payload);

        financialService.addOrUpdateTransaction({
          date: todayIso,
          dueDate: payload.dueDate || todayIso,
          type: 'expense',
          description: `Compra - ${payload.supplierName || 'Fornecedor'}`,
          category: payload.category || 'Ingredientes',
          grossAmount: Number(payload.totalAmount || 0),
          discount: 0,
          feeAmount: 0,
          netAmount: Number(payload.totalAmount || 0),
          accountId: 'acc_2', // Conta bancária/PJ padrão
          paymentMethod: payload.paymentMethod || 'Pix',
          status: payload.isPaid ? 'paid' : 'pending',
          origin: 'purchase',
          referenceId: `purchase_${payload.purchaseId}`, // Previne duplicidade
          clientOrSupplier: payload.supplierName || 'Fornecedor',
        });

        onRefresh?.();
      }
    );

    // 2. ORDER_COMPLETED / PAYMENT_RECEIVED -> Gera Receita (Contas a Receber / Pago)
    const unSubOrder = subscribe(
      EventTypes.ORDER_COMPLETED || 'ORDER_COMPLETED',
      (payload: OrderPayload) => {
        if (!payload || !payload.orderId) return;

        console.log('[Financeiro] Pedido/Venda concluído:', payload);

        const grossAmount = Number(payload.totalAmount || 0);
        const feeAmount = Number(payload.marketplaceFee || 0);

        financialService.addOrUpdateTransaction({
          date: todayIso,
          dueDate: payload.dueDate || todayIso,
          type: 'income',
          description: `Pedido #${payload.orderId} - ${payload.clientName || 'Cliente'}`,
          category: 'Venda de produtos',
          grossAmount,
          discount: 0,
          feeAmount,
          netAmount: grossAmount - feeAmount,
          accountId: 'acc_2', // Conta bancária/PJ padrão
          paymentMethod: payload.paymentMethod || 'Pix',
          status: payload.isPaid ? 'paid' : 'pending',
          origin: 'order',
          referenceId: `order_${payload.orderId}`, // Previne duplicidade
          clientOrSupplier: payload.clientName || 'Cliente Balcão',
        });

        onRefresh?.();
      }
    );

    // Unmount / Cleanup
    return () => {
      if (typeof unSubPurchase === 'function') unSubPurchase();
      if (typeof unSubOrder === 'function') unSubOrder();
    };
  }, [onRefresh]);
}