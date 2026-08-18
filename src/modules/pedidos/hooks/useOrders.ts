import { useState, useCallback, useMemo } from 'react';
import { orderService } from '../services/OrderService';
import { OrderStatus, Order } from '../types/order.types';

export function useOrders() {
  const [, setTick] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Dispara a re-renderização para atualizar os dados do service
  const refresh = useCallback(() => setTick((t) => t + 1), []);

  // Busca os pedidos do serviço (garantindo que seja um array com fallback)
  const ordersList = useMemo(() => {
    const data = orderService.getOrders();
    return Array.isArray(data) ? data : [];
  }, [refresh]);

  // Resumo de vendas/pedidos
  const summary = useMemo(() => orderService.getSummary(), [refresh]);

  // Filtragem dos pedidos
  const filteredOrders = useMemo(() => {
    return ordersList.filter((order) => {
      const matchesSearch =
        (order.orderNumber?.toString() || '').includes(searchTerm) ||
        (order.customer?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (order.customer?.phone || '').includes(searchTerm);

      const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [ordersList, searchTerm, statusFilter]);

  const changeStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      orderService.updateStatus(orderId, status);
      refresh();
    },
    [refresh]
  );

  return {
    orders: filteredOrders,
    summary,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    changeStatus,
    refresh,
  };
}