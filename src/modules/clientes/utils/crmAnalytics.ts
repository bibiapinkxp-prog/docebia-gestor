import { Customer, CustomerKPIs } from '../types/customer.types';
import { calculateCustomerStats } from './customerCalculators';

export function calculateCRMAnalytics(customers: Customer[] = [], allOrders: any[] = []): CustomerKPIs {
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const newCustomersThisMonth = customers.filter((c) => c.createdAt >= firstDayOfMonth).length;

  let totalSpentAll = 0;
  let totalOrdersAll = 0;
  let recurrentCount = 0;
  let totalFrequencySum = 0;
  let customersWithFrequency = 0;

  customers.forEach((customer) => {
    // Reutiliza os dados compilados se já existirem no objeto ou calcula a partir dos pedidos
    const stats = customer.stats || calculateCustomerStats(allOrders.filter((o) => o.customerId === customer.id));

    totalSpentAll += stats.totalSpent || 0;
    totalOrdersAll += stats.totalOrders || 0;

    if ((stats.totalOrders || 0) > 1) {
      recurrentCount++;
    }

    if ((stats.purchaseFrequencyDays || 0) > 0) {
      totalFrequencySum += stats.purchaseFrequencyDays;
      customersWithFrequency++;
    }
  });

  const totalCustomers = customers.length || 1;
  const repurchaseRate = Number(((recurrentCount / totalCustomers) * 100).toFixed(1));
  const averageTicket = totalOrdersAll > 0 ? Number((totalSpentAll / totalOrdersAll).toFixed(2)) : 0;
  const averageValuePerCustomer = Number((totalSpentAll / totalCustomers).toFixed(2));
  const avgDaysBetweenPurchases = customersWithFrequency > 0 ? Math.round(totalFrequencySum / customersWithFrequency) : 0;

  // LTV Simplificado = Ticket Médio * Média de Compras por Cliente
  const avgPurchasesPerCustomer = totalOrdersAll / totalCustomers;
  const ltv = Number((averageTicket * avgPurchasesPerCustomer).toFixed(2));

  return {
    newCustomersThisMonth,
    recurrentCustomers: recurrentCount,
    repurchaseRate,
    averageTicket,
    avgDaysBetweenPurchases,
    averageValuePerCustomer,
    ltv,
  };
}

export default calculateCRMAnalytics;