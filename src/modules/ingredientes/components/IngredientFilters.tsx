import React from 'react';
import { Search } from 'lucide-react';
import { IngredientCategory } from '../types/ingredient.types';

interface Props {
  searchTerm: string;
  onSearchChange: (v: string) => void;
  selectedCategory: string;
  onCategoryChange: (v: string) => void;
  selectedStatus: string;
  onStatusChange: (v: string) => void;
}

const CATEGORIES: IngredientCategory[] = [
  'Chocolates',
  'Leites e derivados',
  'Açúcares',
  'Farinhas',
  'Cremes e recheios',
  'Frutas',
  'Castanhas',
  'Confeitos',
  'Essências',
  'Corantes',
  'Bebidas',
  'Conservantes',
  'Outros',
];

export function IngredientFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
}: Props) {
  return (
    <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex flex-col md:flex-row gap-3 text-xs">
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="🔍 Buscar ingrediente por nome, marca ou SKU..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 border border-stone-200 rounded-xl font-medium focus:border-rose-500"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="p-2 border border-stone-200 rounded-xl font-bold text-stone-700 bg-white"
        >
          <option value="all">Todas as Categorias</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="p-2 border border-stone-200 rounded-xl font-bold text-stone-700 bg-white"
        >
          <option value="all">Todos os Status</option>
          <option value="active">Ativos</option>
          <option value="inactive">Inativos</option>
          <option value="normal">Estoque Normal</option>
          <option value="low">Estoque Baixo</option>
          <option value="out">Sem Estoque</option>
        </select>
      </div>
    </div>
  );
}

export default IngredientFilters;