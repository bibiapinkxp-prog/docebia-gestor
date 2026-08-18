import { useState, useMemo, useCallback } from 'react';
import { StockService } from '../services/StockService';
import { StockItem, StockMovement, StockCategory } from '../types/stock.types';

export function useStock() {
  const [items, setItems] = useState<StockItem[]>(() => StockService.getItems());
  const [movements, setMovements] = useState<StockMovement[]>(() => StockService.getMovements());
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<StockCategory | 'Todas'>('Todas');

  const refreshData = useCallback(() => {
    setItems(StockService.getItems());
    setMovements(StockService.getMovements());
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchTerm, selectedCategory]);

  const metrics = useMemo(() => StockService.getMetrics(), [items]);

  const handleSaveItem = (itemData: Omit<StockItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
    StockService.saveItem(itemData);
    refreshData();
  };

  const handleDeleteItem = (id: string) => {
    StockService.deleteItem(id);
    refreshData();
  };

  const handleRegisterMovement = (movement: Omit<StockMovement, 'id' | 'totalValue'>) => {
    StockService.registerMovement(movement);
    refreshData();
  };

  return {
    items: filteredItems,
    allItems: items,
    movements,
    metrics,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    saveItem: handleSaveItem,
    deleteItem: handleDeleteItem,
    registerMovement: handleRegisterMovement,
  };
}