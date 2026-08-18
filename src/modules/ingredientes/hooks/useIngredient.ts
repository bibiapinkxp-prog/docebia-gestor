import { useState, useCallback, useMemo } from 'react';
import { ingredientService } from '../services/IngredientService';
import { Ingredient, IngredientCategory } from '../types/ingredient.types';

export function useIngredient() {
  const [, setTick] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);

  const refresh = useCallback(() => {
    setTick((t) => t + 1);
  }, []);

  const ingredients = useMemo(() => ingredientService.getIngredients(), [refresh]);
  const summary = useMemo(() => ingredientService.getSummary(), [refresh]);

  const filteredIngredients = useMemo(() => {
    return ingredients.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.brand && item.brand.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.sku && item.sku.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      let matchesStatus = true;
      if (selectedStatusFilter === 'active') matchesStatus = item.active;
      if (selectedStatusFilter === 'inactive') matchesStatus = !item.active;
      if (selectedStatusFilter === 'normal') matchesStatus = item.currentStock > item.minStock;
      if (selectedStatusFilter === 'low') matchesStatus = item.currentStock > 0 && item.currentStock <= item.minStock;
      if (selectedStatusFilter === 'out') matchesStatus = item.currentStock === 0;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [ingredients, searchTerm, selectedCategory, selectedStatusFilter]);

  return {
    ingredients: filteredIngredients,
    allIngredients: ingredients,
    summary,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedStatusFilter,
    setSelectedStatusFilter,
    selectedIngredient,
    setSelectedIngredient,
    refresh,
  };
}