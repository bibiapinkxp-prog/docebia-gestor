import React from 'react';
import { Search, Filter } from 'lucide-react';
import { PurchaseStatus } from '../types/purchase.types';

interface Props {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
}

export function PurchaseFilters({
  searchTerm,
  onSearchChange,
  selectedStatus,
  onStatusChange,
}: Props) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
      {/* Busca por Fornecedor / Item */}
      <div className="relative w-full md:w-80">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por fornecedor ou item..."
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-pink-500 outline-none"
        />
      </div>

      {/* Filtro por Status */}
      <div className="flex items-center gap-2 w-full md:w-auto">
        <Filter size={16} className="text-slate-400" />
        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full md:w-auto px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white font-medium text-slate-700 outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="todos">Todos os Status</option>
          <option value="recebido">Recebido</option>
          <option value="pendente">Pendente</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>
    </div>
  );
}

export default PurchaseFilters;