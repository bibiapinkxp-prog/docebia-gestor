import { useState, useEffect } from 'react';
import { ProductPricing } from '../types/pricing.types';
import { PricingService } from '../services/PricingService';

export const usePricing = () => {
  const [products, setProducts] = useState<ProductPricing[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPricing = async () => {
    setLoading(true);
    const data = await PricingService.getProductsPricing();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPricing();
  }, []);

  return { products, loading, refresh: fetchPricing };
};