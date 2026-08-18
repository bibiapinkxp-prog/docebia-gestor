import React from 'react';
import { Search, Filter, X } from 'lucide-react';

interface OrderFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  channelFilter?: string;
  onChannelChange?: (channel: string) => void;
}

export const OrderFilters: React.FC<OrderFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  channelFilter = 'ALL',
  onChannelChange,
}) => {
  const hasActiveFilters = searchTerm !== '' || statusFilter !== 'ALL' || channelFilter !== 'ALL';

  const handleClearFilters = () => {
    onSearchChange('');
    onStatusChange('ALL');
    if (onChannelChange) onChannelChange('ALL');
  };

  return (
    <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex flex-col sm:flex-row gap-3 items-center text-xs">
      {/* Input de Busca */}
      <div className="relative flex-1 w-full">
        <Search size={16} className="absolute left-3 top-2.5 text-stone-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por nº do pedido, cliente ou telefone..."
          className="w-full pl-9 pr-3 py-2 border border-stone-200 rounded-xl font-medium focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none transition"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Select por Status */}
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Filter size={15} className="text-stone-400 shrink-0 hidden sm:block" />
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full sm:w-auto p-2 border border-stone-200 rounded-xl font-bold text-stone-700 bg-white focus:border-rose-500 outline-none"
        >
          <option value="ALL">Todos os Status</option>
          <option value="NOVO">Novo</option>
          <option value="CONFIRMADO">Confirmado</option>
          <option value="EM_PRODUCAO">Em Produção</option>
          <option value="PRONTO">Pronto</option>
          <option value="ENTREGUE">Entregue</option>
          <option value="CANCELADO">Cancelado</option>
        </select>
      </div>

      {/* Select por Canal (Opcional) */}
      {onChannelChange && (
        <div className="w-full sm:w-auto">
          <select
            value={channelFilter}
            onChange={(e) => onChannelChange(e.target.value)}
            className="w-full sm:w-auto p-2 border border-stone-200 rounded-xl font-bold text-stone-700 bg-white focus:border-rose-500 outline-none"
          >
            <option value="ALL">Todos os Canais</option>
            <option value="WHATSAPP">WhatsApp</option>
            <option value="IFOOD">iFood</option>
            <option value="INSTAGRAM">Instagram</option>
            <option value="BALCAO">Balcão</option>
          </select>
        </div>
      )}

      {/* Botão para limpar filtros */}
      {hasActiveFilters && (
        <button
          onClick={handleClearFilters}
          className="text-stone-500 hover:text-rose-600 font-bold px-2 py-1 rounded-lg hover:bg-stone-100 transition whitespace-nowrap"
        >
          Limpar Filtros
        </button>
      )}
    </div>
  );
};

export default OrderFilters;