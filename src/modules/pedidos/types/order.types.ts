export type OrderStatus = 'NOVO' | 'CONFIRMADO' | 'EM_PRODUCAO' | 'PRONTO' | 'ENTREGUE' | 'CANCELADO';

export type PaymentMethod = 'PIX' | 'DINHEIRO' | 'CARTAO_CREDITO' | 'CARTAO_DEBITO' | 'LINK_PAGAMENTO' | 'OUTRO';

export type SalesChannel = 'IFOOD' | 'WHATSAPP' | 'INSTAGRAM' | 'BALCAO' | 'TELEFONE' | 'OUTRO';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  notes?: string;
}

export interface CustomerData {
  id?: string;
  name: string;
  phone: string;
  address?: string;
  neighborhood?: string;
  city?: string;
}

export interface DeliveryData {
  type: 'DELIVERY' | 'RETIRADA' | 'CONSUMO_LOCAL';
  fee: number;
  deliveryDate: string; // YYYY-MM-DD
  deliveryTime: string; // HH:mm
  addressNote?: string;
  courierName?: string;
}

export interface Order {
  id: string;
  orderNumber: number;
  customer: CustomerData;
  items: OrderItem[];
  
  // Financeiro do Pedido
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  isPaid: boolean;
  
  // Rastreabilidade e Canal
  channel: SalesChannel;
  status: OrderStatus;
  
  // Datas e Horários
  createdAt: string;
  delivery: DeliveryData;
  notes?: string;

  // Flags de Integração Automatizada
  integratedToStock: boolean;
  integratedToFinance: boolean;
  integratedToCustomer: boolean;
}

export interface OrderSummary {
  totalOrders: number;
  totalRevenue: number;
  pendingCount: number;
  inProductionCount: number;
  readyCount: number;
  deliveredCount: number;
}