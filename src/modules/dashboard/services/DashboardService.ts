import { DashboardMetrics } from '../types';

export class DashboardService {
  static getMetrics(): DashboardMetrics {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // 1. CARREGAR DADOS DOS OUTROS MÓDULOS (do LocalStorage/Serviços)
    const ordersRaw = localStorage.getItem('@docebia:orders_v1');
    const orders: any[] = ordersRaw ? JSON.parse(ordersRaw) : [];

    const financialRaw = localStorage.getItem('@docebia:financial_transactions_v1');
    const financial: any[] = financialRaw ? JSON.parse(financialRaw) : [];

    const stockRaw = localStorage.getItem('@docebia:stock_ingredients_v1');
    const stock: any[] = stockRaw ? JSON.parse(stockRaw) : [];

    const productionRaw = localStorage.getItem('@docebia:production_orders_v1');
    const production: any[] = productionRaw ? JSON.parse(productionRaw) : [];

    // --- CÁLCULOS DE VENDAS ---
    let salesToday = 0;
    let salesMonth = 0;
    const productSalesMap: Record<string, { quantity: number; revenue: number }> = {};

    orders.forEach((order) => {
      if (order.status === 'cancelado') return;

      const orderDate = new Date(order.createdAt || order.date);
      const orderDateStr = orderDate.toISOString().split('T')[0];
      const orderTotal = Number(order.totalAmount || order.total || 0);

      // Vendas Hoje
      if (orderDateStr === todayStr) {
        salesToday += orderTotal;
      }

      // Vendas Mês
      if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
        salesMonth += orderTotal;
      }

      // Mapeamento de Produtos mais vendidos
      if (Array.isArray(order.items)) {
        order.items.forEach((item: any) => {
          const name = item.productName || item.name || 'Produto sem nome';
          const qty = Number(item.quantity || 1);
          const price = Number(item.unitPrice || item.price || 0) * qty;

          if (!productSalesMap[name]) {
            productSalesMap[name] = { quantity: 0, revenue: 0 };
          }
          productSalesMap[name].quantity += qty;
          productSalesMap[name].revenue += price;
        });
      }
    });

    // --- CÁLCULOS FINANCEIROS (Gastos e Lucro) ---
    let expensesMonth = 0;
    financial.forEach((t) => {
      const tDate = new Date(t.date || t.createdAt);
      if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
        if (t.type === 'despesa' || t.type === 'saida') {
          expensesMonth += Number(t.amount || 0);
        }
      }
    });

    const profitMonth = salesMonth - expensesMonth;

    // --- PEDIDOS PENDENTES E EM PRODUÇÃO ---
    const pendingOrdersCount = orders.filter((o) => o.status === 'pendente' || o.status === 'agendado').length;
    const productionOrdersCount = production.filter((p) => p.status === 'em_producao' || p.status === 'pendente').length;

    // --- ESTOQUE CRÍTICO ---
    const criticalStockItems = stock
      .filter((s) => Number(s.quantity) <= Number(s.minStock || 0))
      .map((s) => ({
        id: s.id,
        name: s.name,
        quantity: Number(s.quantity),
        minStock: Number(s.minStock || 0),
        unit: s.unit || 'un',
      }));

    // --- PRODUTOS MAIS VENDIDOS ---
    const topSellingProducts = Object.entries(productSalesMap)
      .map(([name, data]) => ({
        name,
        totalQuantity: data.quantity,
        totalRevenue: data.revenue,
      }))
      .sort((a, b) => b.totalQuantity - a.totalQuantity)
      .slice(0, 5);

    // --- PRÓXIMAS PRODUÇÕES ---
    const upcomingProductions = production
      .filter((p) => p.status !== 'concluido' && p.status !== 'cancelado')
      .slice(0, 5)
      .map((p) => ({
        id: p.id,
        productName: p.productName || p.description || 'Produção',
        quantity: Number(p.quantity || 1),
        dueDate: p.dueDate || todayStr,
        status: p.status,
      }));

    // --- ALERTAS IMPORTANTES ---
    const alerts: { id: string; type: 'warning' | 'danger' | 'info'; message: string }[] = [];

    if (criticalStockItems.length > 0) {
      alerts.push({
        id: 'alert-stock',
        type: 'danger',
        message: `${criticalStockItems.length} item(ns) estão com estoque abaixo do mínimo!`,
      });
    }

    if (pendingOrdersCount > 0) {
      alerts.push({
        id: 'alert-orders',
        type: 'warning',
        message: `Você possui ${pendingOrdersCount} pedido(s) pendente(s) aguardando atenção.`,
      });
    }

    return {
      salesToday,
      salesMonth,
      expensesMonth,
      profitMonth,
      pendingOrdersCount,
      productionOrdersCount,
      criticalStockItems,
      topSellingProducts,
      upcomingProductions,
      alerts,
    };
  }
}