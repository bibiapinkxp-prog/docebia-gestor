import { CustomerClassification, CustomerStats } from '../types/customer.types';

export function calculateCustomerStats(orders: any[]): CustomerStats {
  const completedOrders = orders.filter((o) => o.status === 'COMPLETED' || o.status === 'DELIVERED');
  const cancelledOrders = orders.filter((o) => o.status === 'CANCELLED');
  const pendingOrders = orders.filter((o) => o.status === 'PENDING' || o.status === 'PREPARING');

  const totalSpent = completedOrders.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const totalOrders = completedOrders.length;
  const averageTicket = totalOrders > 0 ? totalSpent / totalOrders : 0;

  const dates = completedOrders
    .map((o) => new Date(o.createdAt).getTime())
    .sort((a, b) => a - b);

  const firstOrderDate = dates.length > 0 ? new Date(dates[0]).toISOString() : undefined;
  const lastOrderDate = dates.length > 0 ? new Date(dates[dates.length - 1]).toISOString() : undefined;

  // Produtos mais comprados
  const productMap: Record<string, { name: string; qty: number }> = {};
  completedOrders.forEach((o) => {
    (o.items || []).forEach((item: any) => {
      const pId = item.productId || item.id || item.name;
      if (!productMap[pId]) {
        productMap[pId] = { name: item.productName || item.name || 'Produto sem nome', qty: 0 };
      }
      productMap[pId].qty += item.quantity || 1;
    });
  });

  const topProducts = Object.entries(productMap)
    .map(([productId, val]) => ({ productId, productName: val.name, quantity: val.qty }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  // Produto favorito principal
  const favoriteProduct = topProducts.length > 0 ? topProducts[0] : undefined;

  // Frequência de compra (média de dias)
  let purchaseFrequencyDays = 0;
  if (dates.length > 1) {
    const totalDays = (dates[dates.length - 1] - dates[0]) / (1000 * 60 * 60 * 24);
    purchaseFrequencyDays = Math.round(totalDays / (dates.length - 1));
  }

  // Valor em aberto
  const openBalance = pendingOrders.reduce((acc, curr) => acc + (curr.total || 0), 0);

  return {
    totalOrders,
    totalSpent,
    averageTicket,
    completedPurchasesCount: totalOrders,
    firstOrderDate,
    lastOrderDate,
    favoriteProduct,
    topProducts,
    purchaseFrequencyDays,
    cancellationCount: cancelledOrders.length,
    pendingOrdersCount: pendingOrders.length,
    openBalance,
  };
}

export function classifyCustomer(stats: CustomerStats): CustomerClassification {
  if (stats.totalOrders === 0) return 'NOVO';
  if (stats.totalSpent >= 1000 || stats.totalOrders >= 10) return 'VIP';
  
  if (stats.lastOrderDate) {
    const daysSinceLastPurchase = (Date.now() - new Date(stats.lastOrderDate).getTime()) / (1000 * 60 * 60 * 24);
    if (daysSinceLastPurchase > 90) return 'INATIVO';
    if (daysSinceLastPurchase > 45) return 'EM_RISCO';
  }

  return stats.totalOrders > 1 ? 'RECORRENTE' : 'NOVO';
}