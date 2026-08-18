import { useState, useEffect, useCallback } from 'react';
import { Product, ProductFiltersState } from '../types/product.types';
import { ProductService } from '../services/ProductService';

export const useProduct = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<ProductFiltersState>({
    search: '',
    category: 'todas',
    status: 'todos',
    type: 'todos',
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const data = await ProductService.getProducts();
    setProducts(data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const saveProduct = async (product: Partial<Product>) => {
    await ProductService.saveProduct(product);
    await fetchProducts();
  };

  const deleteProduct = async (id: string) => {
    await ProductService.deleteProduct(id);
    await fetchProducts();
  };

  const filteredProducts = (products || []).filter((p) => {
    if (!p) return false;

    const searchTerm = (filters?.search || '').toLowerCase();
    const productName = (p.name || '').toLowerCase();
    const productCategory = (p.category || '').toLowerCase();

    const matchesSearch =
      productName.includes(searchTerm) ||
      productCategory.includes(searchTerm);

    const matchesCategory =
      filters.category === 'todas' || p.category === filters.category;
    const matchesStatus =
      filters.status === 'todos' || p.status === filters.status;
    const matchesType =
      filters.type === 'todos' || p.type === filters.type;

    return matchesSearch && matchesCategory && matchesStatus && matchesType;
  });

  const categories = Array.from(
    new Set(
      (products || [])
        .map((p) => p?.category)
        .filter((cat): cat is string => Boolean(cat))
    )
  );

  return {
    products: filteredProducts,
    allProducts: products,
    loading,
    filters,
    setFilters,
    categories,
    saveProduct,
    deleteProduct,
    refresh: fetchProducts,
  };
};