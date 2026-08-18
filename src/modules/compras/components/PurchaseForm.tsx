import { useState, useEffect, useCallback } from 'react';
import { Purchase } from '../types/purchase.types';
import { PurchaseService } from '../services/PurchaseService';

export function PurchaseForm() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchPurchases = useCallback(async () => {
    try {
      setLoading(true);
      const data = await PurchaseService.getAll();
      setPurchases(data);
    } catch (err) {
      console.error('Erro ao buscar compras:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPurchases();
  }, [fetchPurchases]);

  return { purchases, loading, refetch: fetchPurchases };
}

export default PurchaseForm;