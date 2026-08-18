import React from 'react';
import { Search } from 'lucide-react';

interface PricingFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
}

export const PricingFilters: React.FC<PricingFiltersProps> = ({ search, onSearchChange }) => {
  return (
    <div className="relative">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
      <input
        type="text"
        placeholder="Buscar produto ou categoria..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-xl text-xs w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-rose-500"
      />
    </div>
  );
};