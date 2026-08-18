import React from 'react';
import { Search } from 'lucide-react';
import { StockCategory } from '../types/stock.types';

interface StockFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: StockCategory | 'Todas';
  onCategoryChange: (category: StockCategory | 'Todas') => void;
}

export function StockFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: StockFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      <div className="relative w-full sm:w-80">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="Buscar ingrediente ou produto..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400 bg-white"
        />
      </div>

      <div className="flex gap-1.5 w-full sm:w-auto">
        {(['Todas', 'Ingrediente', 'Produto Acabado'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-3 py-2 rounded-xl font-bold transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default StockFilters;