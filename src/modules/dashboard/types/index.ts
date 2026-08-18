export interface DashboardMetrics {
  // Vendas e Financeiro
  salesToday: number;
  salesMonth: number;
  expensesMonth: number;
  profitMonth: number;

  // Pedidos e Produção
  pendingOrdersCount: number;
  productionOrdersCount: number;

  // Alertas e Estoque
  criticalStockItems: {
    id: string;
    name: string;
    quantity: number;
    minStock: number;
    unit: string;
  }[];

  // Desempenho de Produtos
  topSellingProducts: {
    name: string;
    totalQuantity: number;
    totalRevenue: number;
  }[];

  // Próximas Produções
  upcomingProductions: {
    id: string;
    productName: string;
    quantity: number;
    dueDate: string;
    status: string;
  }[];

  // Alertas Importantes
  alerts: {
    id: string;
    type: 'warning' | 'danger' | 'info';
    message: string;
  }[];
}