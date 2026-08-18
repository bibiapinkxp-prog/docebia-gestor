import React from 'react';
import { Search, Filter } from 'lucide-react';

interface FilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
}

export function FinancialFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
}: FilterProps) {
  return (
    <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex flex-col sm:flex-row gap-3 text-xs">
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          placeholder="Buscar por descrição, cliente ou fornecedor..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 border border-stone-200 rounded-xl focus:border-rose-500 font-medium"
        />
      </div>

      <div className="flex gap-2">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="p-2 border border-stone-200 rounded-xl font-bold text-stone-700 bg-white"
        >
          <option value="all">Todas as Categorias</option>
          <option value="VENDAS">Vendas / Produtos</option>
          <option value="INGREDIENTES">Ingredientes</option>
          <option value="EMBALAGENS">Embalagens</option>
          <option value="OPERACIONAL">Despesas Operacionais</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="p-2 border border-stone-200 rounded-xl font-bold text-stone-700 bg-white"
        >
          <option value="all">Todos os Status</option>
          <option value="PAGO">Pago / Recebido</option>
          <option value="PENDENTE">Pendente</option>
          <option value="ATRASADO">Atrasado</option>
        </select>
      </div>
    </div>
  );
}

export default FinancialFilters;