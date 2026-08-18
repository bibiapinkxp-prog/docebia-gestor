export type DateRangePreset = 'hoje' | '7dias' | '30dias' | 'este_mes' | 'mes_anterior' | 'personalizado';

export interface ReportFilterState {
  preset: DateRangePreset;
  startDate: string;
  endDate: string;
  category?: string;
}

export interface SalesReportMetrics {
  totalRevenue: number;
  totalOrders: number;
  itemsSold: number;
  averageTicket: number;
  growthRevenue: number; // Porcentagem em relação ao período anterior
}

export interface ProductPerformance {
  id: string;
  name: string;
  category: string;
  quantitySold: number;
  totalRevenue: number;
  profitMargin: number;
}

export interface FinancialMetrics {
  revenue: number;
  costs: number; // Custos dos produtos/ingredientes
  expenses: number; // Despesas operacionais (aluguel, luz, taxas)
  netProfit: number;
  profitMarginPercent: number;
}

export interface DREData {
  grossRevenue: number;
  productCosts: number;
  grossProfit: number;
  operatingExpenses: number;
  netProfit: number;
  marginPercentage: number;
}

export interface CriticalStockItem {
  id: string;
  name: string;
  type: 'produto' | 'ingrediente';
  currentStock: number;
  minStock: number;
  unit: string;
  consumptionRate: string; // ex: "Alto", "Médio"
}

export interface StockMovementSummary {
  ingredientName: string;
  totalConsumed: number;
  unit: string;
  totalCost: number;
}

export interface ABCProduct {
  id: string;
  name: string;
  revenue: number;
  percentageOfTotal: number;
  cumulativePercentage: number;
  class: 'A' | 'B' | 'C';
}