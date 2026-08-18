export type FinancialPeriod = 'today' | 'last7' | 'thisMonth' | 'lastMonth' | 'last30' | 'thisYear' | 'custom';

export type TransactionType = 'income' | 'expense' | 'transfer';

export type AccountType = 'cash' | 'bank' | 'digital_wallet' | 'card_machine' | 'other';

export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'scheduled' | 'cancelled';

export type OriginType = 'manual' | 'order' | 'purchase' | 'recurrent';

export type RecurrencePeriod = 'weekly' | 'monthly' | 'yearly' | 'custom';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  initialBalance: number;
  currentBalance: number;
  status: 'active' | 'inactive';
}

export interface FinancialCategory {
  id: string;
  name: string;
  type: 'income' | 'expense';
  isSystem?: boolean;
  status: 'active' | 'inactive';
}

export interface Transaction {
  id: string;
  date: string;
  dueDate?: string;
  type: TransactionType;
  description: string;
  category: string;
  grossAmount: number;
  discount: number;
  feeAmount: number;
  netAmount: number;
  accountId: string;
  paymentMethod: string;
  status: PaymentStatus;
  origin: OriginType;
  referenceId?: string; // ID do Pedido ou Compra original para evitar duplicidade
  clientOrSupplier?: string;
  observations?: string;
  recurrence?: RecurrencePeriod;
  isRecurrent?: boolean;
}

export interface AccountTransfer {
  id: string;
  date: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  description: string;
}

export interface FinancialSummary {
  faturamento: number;
  receitas: number;
  despesas: number;
  lucroLiquido: number;
  contasAPagar: number;
  contasAReceber: number;
  saldoDisponivel: number;
  margemLucro: number;
}

export interface DREStatement {
  receitaBruta: number;
  descontos: number;
  taxas: number;
  receitaLiquida: number;
  custoProdutosVendidos: number; // CPV
  lucroBruto: number;
  despesasOperacionais: number;
  lucroOperacional: number;
  outrasDespesas: number;
  lucroLiquido: number;
}