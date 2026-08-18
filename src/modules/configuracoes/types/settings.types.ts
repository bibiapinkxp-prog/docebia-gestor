export interface CompanySettings {
  name: string;
  logoUrl?: string;
  phone: string;
  instagram: string;
  address: string;
}

export interface FinanceSettings {
  currency: string; // Ex: 'BRL'
  defaultMargin: number; // Porcentagem de margem padrão
  ifoodFee: number; // Taxa iFood em %
}

export interface StockSettings {
  enableLowStockAlerts: boolean;
  defaultMinStock: number;
}

export type PaymentMethod = {
  id: string;
  name: string;
  active: boolean;
  type: 'PIX' | 'CREDIT' | 'DEBIT' | 'CASH' | 'OTHER';
};

export type Category = {
  id: string;
  name: string;
  color?: string;
};

export interface SystemSettings {
  company: CompanySettings;
  finance: FinanceSettings;
  stock: StockSettings;
  categories: Category[];
  paymentMethods: PaymentMethod[];
  theme: 'light' | 'dark' | 'system';
  updatedAt: string;
}

export interface BackupMetadata {
  version: string;
  exportedAt: string;
  appVersion: string;
  totalRecords: number;
}

export interface BackupPayload {
  metadata: BackupMetadata;
  settings: SystemSettings;
  data: Record<string, unknown>; // Dados dos outros módulos
}