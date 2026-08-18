export type PaymentMethod = 'pix' | 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'boleto' | 'transferencia';
export type PurchaseStatus = 'pendente' | 'recebido' | 'cancelado';

export interface PurchaseItem {
  id: string;
  ingredientId: string;
  ingredientName: string;
  unit: 'kg' | 'g' | 'l' | 'ml' | 'un';
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Purchase {
  id: string;
  supplierId?: string;
  supplierName: string;
  purchaseDate: string; // YYYY-MM-DD
  dueDate?: string; // Data de Vencimento
  items: PurchaseItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: PurchaseStatus;
  notes?: string;
  createdAt: string;
}

export interface PurchaseSummaryKPIs {
  totalSpentMonth: number;
  totalPurchasesMonth: number;
  pendingPaymentAmount: number;
}