import React from 'react';
import { Search, Filter } from 'lucide-react';
import { PackagingCategory, PackagingStatus } from '../types/package.types';

interface PackageFiltersProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
}

export function PackageFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
}: PackageFiltersProps) {
  const categories: PackagingCategory[] = ['Potes', 'Tampas', 'Sacolas', 'Caixas', 'Etiquetas', 'Fitas', 'Outros'];

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white p-4 rounded-2xl border border-rose-100/70 shadow-xs">
      <div className="relative w-full sm:w-72">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="Buscar embalagem..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 bg-stone-50/50"
        />
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Filter size={16} className="text-stone-400 shrink-0" />
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="text-xs rounded-xl border border-stone-200 p-2 bg-stone-50/50 text-stone-700 focus:outline-none focus:border-rose-400"
        >
          <option value="ALL">Todas as Categorias</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="text-xs rounded-xl border border-stone-200 p-2 bg-stone-50/50 text-stone-700 focus:outline-none focus:border-rose-400"
        >
          <option value="ALL">Todos os Status</option>
          <option value="NORMAL">Normal</option>
          <option value="LOW">Estoque Baixo</option>
          <option value="OUT_OF_STOCK">Sem Estoque</option>
        </select>
      </div>
    </div>
  );
}

export default PackageFilters;