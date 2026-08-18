export const EventTypes = {
  // Clientes
  CUSTOMER_CREATED: 'customer:created',
  CUSTOMER_UPDATED: 'customer:updated',
  CUSTOMER_DELETED: 'customer:deleted',

  // Produtos & Produção
  PRODUCT_CREATED: 'product:created',
  PRODUCT_UPDATED: 'product:updated',
  PRODUCTION_COMPLETED: 'production:completed',
  PRICE_UPDATED: 'price:updated',

  // Pedidos & Vendas
  ORDER_CREATED: 'order:created',
  ORDER_UPDATED: 'order:updated',
  ORDER_STATUS_CHANGED: 'order:status_changed',
  ORDER_COMPLETED: 'order:completed',
  ORDER_CANCELLED: 'order:cancelled',

  // Estoque & Compras
  STOCK_UPDATED: 'stock:updated',
  STOCK_LOW: 'stock:low',
  STOCK_MOVEMENT_CREATED: 'stock:movement_created',
  PURCHASE_CREATED: 'purchase:created',
  PURCHASE_COMPLETED: 'purchase:completed',

  // Financeiro
  FINANCIAL_INCOME_CREATED: 'financial:income_created',
  FINANCIAL_EXPENSE_CREATED: 'financial:expense_created',
  FINANCIAL_TRANSACTION_CREATED: 'financial:transaction_created',
  FINANCIAL_TRANSACTION_UPDATED: 'financial:transaction_updated',
  FINANCIAL_BALANCE_UPDATED: 'financial:balance_updated',
} as const;

export const EVENT_TYPES = EventTypes;

export type EventType = typeof EventTypes[keyof typeof EventTypes];