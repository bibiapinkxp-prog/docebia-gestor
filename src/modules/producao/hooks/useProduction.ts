// useProduction.ts
import { useState, useEffect } from 'react';
import { ProductionOrder } from '../types/production.types';
import { ProductionService } from '../services/ProductionService';

export const useProduction = () => {
  const [orders, setOrders] = useState<ProductionOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchOrders = async () => {
    setLoading(true);
    const data = await ProductionService.getOrders();
    setOrders(data);
    setLoading(false);
  };

  const completeOrder = async (orderId: string) => {
    await ProductionService.completeOrder(orderId);
    await fetchOrders();
  };

  const createOrder = async (productId: string, productName: string, qty: number) => {
    await ProductionService.createOrder(productId, productName, qty);
    await fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return { orders, loading, refresh: fetchOrders, completeOrder, createOrder };
};