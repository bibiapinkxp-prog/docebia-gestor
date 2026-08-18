import { useState, useEffect, useCallback } from 'react';
import { Customer } from '../types/customer.types';
import { CustomerService } from '../services/CustomerService';
import { useCustomerEvents } from './useCustomerEvents';

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await CustomerService.getAll();
      setCustomers(data);
    } catch (err) {
      console.error('Erro ao carregar clientes:', err);
      setError('Não foi possível carregar a lista de clientes.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  // Atualiza automaticamente o estado em tempo real caso um cliente seja criado ou atualizado
  useCustomerEvents({
    onCustomerCreated: () => fetchCustomers(),
    onCustomerUpdated: () => fetchCustomers(),
  });

  return {
    customers,
    loading,
    error,
    refetch: fetchCustomers,
    setCustomers,
  };
}

export default useCustomers;