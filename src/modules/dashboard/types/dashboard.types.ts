export interface DashboardMetrics {
  totalRevenue?: number;
  monthlyRevenue?: number;
  monthlyExpenses?: number;
  monthlyProfit?: number; // <--- Adicionado
  pendingOrdersCount?: number;
  lowStockItemsCount?: number;
  // ...outras propriedades existentes
}