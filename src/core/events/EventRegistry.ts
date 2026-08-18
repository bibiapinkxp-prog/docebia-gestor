import { EventTypes, EventType } from './EventTypes';

export interface EventMetadata {
  type: EventType;
  description: string;
  responsibleModule: string;
  expectedPayloadKeys: string[];
}

// Partial permite que o registro exista mesmo se algum tipo novo em EventTypes não estiver mapeado aqui ainda
export const EventRegistry: Partial<Record<EventType, EventMetadata>> = {
  [EventTypes.PURCHASE_COMPLETED]: {
    type: EventTypes.PURCHASE_COMPLETED,
    description: 'Notifica a finalização e recebimento de uma compra de suprimentos',
    responsibleModule: 'Compras',
    expectedPayloadKeys: ['purchaseId', 'supplierId', 'total', 'date'],
  },
  [EventTypes.PRODUCTION_COMPLETED]: {
    type: EventTypes.PRODUCTION_COMPLETED,
    description: 'Notifica a conclusão de um lote de produção de receita',
    responsibleModule: 'Produção',
    expectedPayloadKeys: ['productionId', 'recipeId', 'quantity'],
  },
  [EventTypes.ORDER_COMPLETED]: {
    type: EventTypes.ORDER_COMPLETED,
    description: 'Notifica o faturamento e entrega de um pedido de cliente',
    responsibleModule: 'Pedidos',
    expectedPayloadKeys: ['orderId', 'customerId', 'total'],
  },
  [EventTypes.STOCK_MOVEMENT_CREATED]: {
    type: EventTypes.STOCK_MOVEMENT_CREATED,
    description: 'Registra uma nova entrada ou saída no livro razão de estoque',
    responsibleModule: 'Estoque',
    expectedPayloadKeys: ['movementId', 'itemId', 'itemType', 'quantity', 'type'],
  },
  [EventTypes.FINANCIAL_EXPENSE_CREATED]: {
    type: EventTypes.FINANCIAL_EXPENSE_CREATED,
    description: 'Registra um novo lançamento de contas a pagar no financeiro',
    responsibleModule: 'Financeiro',
    expectedPayloadKeys: ['transactionId', 'amount', 'category', 'dueDate'],
  },
  // Mapeamento mantido para todos os demais tipos...
};

export default EventRegistry;