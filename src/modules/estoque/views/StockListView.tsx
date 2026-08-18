import React, { useState, useEffect, useMemo } from 'react';
import { Package, AlertTriangle, DollarSign, Plus } from 'lucide-react';
import { StockService } from '../services/StockService';
import { StockItem, StockCategory } from '../types/stock.types';
import { useStockEvents } from '../hooks/useStockEvents';
import { formatCurrency } from '../utils/stockCalculators';

// Importação dos componentes do módulo
import StockSummaryCard from '../components/StockSummaryCard';
import StockAlerts from '../components/StockAlerts';
import StockFilters from '../components/StockFilters';
import StockTable from '../components/StockTable';

export const StockListView: React.FC = () => {
  const [items, setItems] = useState<StockItem[]>(() => StockService.getItems());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<StockCategory | 'Todas'>('Todas');

  // Recarrega os itens do serviço de estoque
  const reloadItems = () => {
    setItems(StockService.getItems());
  };

  // Ouve eventos globais de atualização e alerta de estoque
  useStockEvents({
    onStockUpdated: () => reloadItems(),
    onStockLow: () => reloadItems(),
  });

  // Atualiza a lista inicial ao montar o componente
  useEffect(() => {
    reloadItems();
  }, []);

  // Handlers para ações na tabela/cards
  const handleEdit = (item: StockItem) => {
    // Integração com modal/fluxo de edição
    console.log('Editar item:', item);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este item do estoque?')) {
      StockService.deleteItem(id);
      reloadItems();
    }
  };

  const handleMoveStock = (item: StockItem) => {
    // Integração com modal de movimentação (Entrada/Saída)
    console.log('Movimentar estoque do item:', item);
  };

  // Cálculo de resumos financeiros e de volume
  const totalValue = useMemo(() => {
    return items.reduce((acc, item) => acc + item.currentStock * item.unitCost, 0);
  }, [items]);

  const lowStockCount = useMemo(() => {
    return items.filter((item) => item.currentStock <= item.minStock).length;
  }, [items]);

  // Aplicação dos filtros de busca e categoria
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchTerm, selectedCategory]);

  return (
    <div className="p-6 space-y-6 bg-stone-50/50 min-h-screen">
      {/* Cabeçalho da Página */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800 flex items-center gap-2">
            <Package className="text-rose-500" size={28} />
            Gestão de Estoque
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Acompanhe insumos, produtos acabados e alertas de reposição em tempo real.
          </p>
        </div>

        <button
          onClick={() => console.log('Novo item')}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus size={16} />
          Novo Item
        </button>
      </div>

      {/* Cards de Resumo Consolidado */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StockSummaryCard
          title="Total de Itens Cadastrados"
          value={items.length}
          subtitle="Ingredientes e produtos"
          icon={<Package size={20} />}
        />
        <StockSummaryCard
          title="Valor Total em Estoque"
          value={formatCurrency(totalValue)}
          subtitle="Capital imobilizado"
          icon={<DollarSign size={20} className="text-emerald-600" />}
          variant="success"
        />
        <StockSummaryCard
          title="Itens com Estoque Baixo"
          value={lowStockCount}
          subtitle="Necessitam de atenção"
          icon={<AlertTriangle size={20} className="text-amber-600" />}
          variant={lowStockCount > 0 ? 'warning' : 'default'}
        />
      </div>

      {/* Alertas Urgentes de Reposição */}
      <StockAlerts items={items} onMoveStock={handleMoveStock} />

      {/* Barra de Filtros e Busca */}
      <StockFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Tabela Interativa de Itens */}
      <StockTable
        items={filteredItems}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onMoveStock={handleMoveStock}
      />
    </div>
  );
};

export default StockListView;