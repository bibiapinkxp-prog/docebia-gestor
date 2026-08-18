import React from 'react';
import { ProductFiltersState } from '../types/product.types';
import { Search, Filter } from 'lucide-react';

interface Props {
  filters: ProductFiltersState;
  categories: string[];
  onChange: (filters: ProductFiltersState) => void;
}

export const ProductFilters: React.FC<Props> = ({ filters, categories, onChange }) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4 text-xs">
      {/* Pesquisa */}
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Pesquisar por nome do produto ou categoria..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="pl-9 pr-4 py-2.5 w-full bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 font-semibold"
        />
      </div>

      {/* Selects de Filtros */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex items-center gap-1.5 text-slate-500 font-bold mr-1">
          <Filter size={15} /> Filtros:
        </div>

        <select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
          className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="todas">Todas as Categorias</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as any })}
          className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="todos">Todos os Status</option>
          <option value="ativo">Ativos</option>
          <option value="inativo">Inativos</option>
        </select>

        <select
          value={filters.type}
          onChange={(e) => onChange({ ...filters, type: e.target.value as any })}
          className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="todos">Todos os Tipos</option>
          <option value="simples">Produtos Simples</option>
          <option value="combo">Combos</option>
        </select>
      </div>
    </div>
  );
};