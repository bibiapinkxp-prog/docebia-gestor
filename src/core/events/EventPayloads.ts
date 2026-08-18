import { EventTypes } from './EventTypes';

export interface EventPayloads {
  [EventTypes.CUSTOMER_CREATED]: { id: string; name?: string; cliente?: any };
  [EventTypes.CUSTOMER_UPDATED]: { id: string; name?: string; cliente?: any };
  [EventTypes.CUSTOMER_DELETED]: { id: string };

  [EventTypes.ORDER_CREATED]: { id: string; total?: number; customerId?: string; pedido?: any };
  [EventTypes.ORDER_UPDATED]: { id: string; status?: string; pedido?: any };
  [EventTypes.ORDER_STATUS_CHANGED]: { id: string; previousStatus?: string; newStatus?: string };
  [EventTypes.ORDER_CANCELLED]: { id: string; reason?: string };

  [EventTypes.STOCK_UPDATED]: { itemId?: string; id?: string; quantity?: number; quantidade?: number; item?: any };
  [EventTypes.STOCK_LOW]: { itemId?: string; id?: string; name?: string; currentQuantity?: number; item?: any };

  [EventTypes.FINANCIAL_TRANSACTION_CREATED]: { id?: string; amount?: number; valor?: number; type?: 'income' | 'expense' | 'entrada' | 'saida'; lancamento?: any };
  [EventTypes.FINANCIAL_TRANSACTION_UPDATED]: { id?: string; amount?: number; valor?: number; lancamento?: any };

  [key: string]: Record<string, any>;
}