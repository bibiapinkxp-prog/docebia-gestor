import React from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

interface RecipeFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  sortBy: 'cost' | 'margin' | 'none';
  onSortByChange: (value: 'cost' | 'margin' | 'none') => void;
}

export const RecipeFilters: React.FC<RecipeFiltersProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortByChange,
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-stone-200 shadow-xs text-xs">
      {/* Busca */}
      <div className="relative w-full md:w-80">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="Pesquisar ficha técnica..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400 font-medium"
        />
      </div>

      {/* Selects de Filtro e Ordenação */}
      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
        <div className="flex items-center gap-1.5 border border-stone-200 rounded-xl px-2.5 py-1.5 bg-stone-50/50">
          <Filter size={14} className="text-stone-400" />
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="bg-transparent font-semibold text-stone-700 outline-none cursor-pointer"
          >
            <option value="Todas">Todas as Categorias</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="border border-stone-200 rounded-xl px-3 py-2 bg-white font-semibold text-stone-700 outline-none cursor-pointer"
        >
          <option value="Todos">Todos os Status</option>
          <option value="Ativa">Ativas</option>
          <option value="Inativa">Inativas</option>
        </select>

        <div className="flex items-center gap-1.5 border border-stone-200 rounded-xl px-2.5 py-1.5 bg-white">
          <ArrowUpDown size={14} className="text-stone-400" />
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as any)}
            className="bg-transparent font-semibold text-stone-700 outline-none cursor-pointer"
          >
            <option value="none">Sem Ordenação</option>
            <option value="cost">Ordenar por Custo (Menor primeiro)</option>
            <option value="margin">Ordenar por Margem (Maior primeiro)</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RecipeFilters;