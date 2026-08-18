export type CustomerClassification = 'NOVO' | 'RECORRENTE' | 'VIP' | 'INATIVO' | 'EM_RISCO';

export interface Address {
  zipCode: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
}

export interface Preferences {
  favoriteProducts: string[];
  favoriteFlavors: string[];
  dietaryRestrictions: string[];
  notes?: string;
  importantDates: { description: string; date: string }[];
}

export interface LoyaltyAccount {
  points: number; // Exemplo: 420 pontos
  totalEarnedPoints: number;
  totalRedeemedPoints: number;
  cashbackBalance: number;
}

export interface LoyaltyConfig {
  enabled: boolean;
  pointsPerReal: number; // Ex: 1 ponto por R$ 1,00
  redemptionRate: number; // Ex: 100 pontos = R$ 10,00 de desconto
  cashbackPercentage: number;
}

export interface CustomerTimelineItem {
  id: string;
  type: 'CREATED' | 'ORDER' | 'PAYMENT' | 'CANCELLATION' | 'LOYALTY_REDEEM' | 'NOTE';
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface CustomerStats {
  totalOrders: number; // Total de pedidos
  totalSpent: number; // Total gasto (ex: R$ 420,00)
  averageTicket: number; // Ticket médio (ex: R$ 35,00)
  completedPurchasesCount: number; // Quantidade de compras concluídas
  firstOrderDate?: string;
  lastOrderDate?: string; // Última compra
  favoriteProduct?: { productId: string; productName: string; quantity: number }; // Produto favorito destacado
  topProducts: { productId: string; productName: string; quantity: number }[];
  purchaseFrequencyDays: number;
  cancellationCount: number;
  pendingOrdersCount: number;
  openBalance: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  cpf?: string;
  birthDate?: string;
  photoUrl?: string;
  address?: Address;
  notes?: string; // Observações gerais do cadastro
  preferences: Preferences;
  classification: CustomerClassification;
  loyalty: LoyaltyAccount;
  stats?: CustomerStats; // Estatísticas e histórico agregados do cliente
  timeline: CustomerTimelineItem[];
  createdAt: string; // Data de cadastro
  updatedAt: string;
}

export interface CustomerKPIs {
  newCustomersThisMonth: number;
  recurrentCustomers: number;
  repurchaseRate: number;
  averageTicket: number;
  avgDaysBetweenPurchases: number;
  averageValuePerCustomer: number;
  ltv: number;
}