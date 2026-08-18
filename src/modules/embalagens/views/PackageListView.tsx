import React, { useState } from 'react';
import { Plus, Package, AlertTriangle, Layers, Wallet, LayoutGrid, List } from 'lucide-react';
import { usePackage } from '../hooks/usePackage';
import { PackagingItem } from '../types/package.types';
import { formatCurrency } from '../utils/packageCalculators';

import { DashboardHeader } from '../../dashboard/components/DashboardHeader';
import { DashboardCard } from '../../dashboard/components/DashboardCard';
import { DashboardSection } from '../../dashboard/components/DashboardSection';
import { PackageFilters } from '../components/PackageFilters';
import { PackageTable } from '../components/PackageTable';
import { PackageCard } from '../components/PackageCard';
import { PackageModal } from '../components/PackageModal';
import { PackageMovementModal } from '../components/PackageMovementModal';
import { PackageHistoryModal } from '../components/PackageHistoryModal';
import { PackageReportsWidget } from '../components/PackageReportsWidget';

export function PackageListView() {
  const {
    packages,
    allPackages,
    metrics,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedStatus,
    setSelectedStatus,
    savePackage,
    deletePackage,
    registerMovement,
    getMovements,
  } = usePackage();

  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PackagingItem | null>(null);

  const [isMovementOpen, setIsMovementOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const handleEdit = (item: PackagingItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleMoveStock = (item: PackagingItem) => {
    setSelectedItem(item);
    setIsMovementOpen(true);
  };

  const handleViewHistory = (item: PackagingItem) => {
    setSelectedItem(item);
    setIsHistoryOpen(true);
  };

  return (
    <div className="w-full text-stone-800 space-y-6 pb-12">
      {/* CABEÇALHO */}
      <DashboardHeader
        title="Gestão de Embalagens"
        subtitle="Controle de estoque, entradas de compras, custos e baixa automática de insumos"
      >
        <button
          onClick={() => {
            setSelectedItem(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-colors shadow-xs cursor-pointer"
        >
          <Plus size={16} />
          Nova Embalagem
        </button>
      </DashboardHeader>

      {/* DASHBOARD DE MÉTRICAS */}
      <DashboardSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardCard
            title="Total de Embalagens"
            subtitle="Itens cadastrados"
            icon={<Package size={18} />}
          >
            <div className="text-2xl font-extrabold text-stone-800">{metrics.totalItems}</div>
          </DashboardCard>

          <DashboardCard
            title="Unidades em Estoque"
            subtitle="Volume total estocado"
            icon={<Layers size={18} />}
          >
            <div className="text-2xl font-extrabold text-stone-800">{metrics.totalUnitsInStock} un</div>
          </DashboardCard>

          <DashboardCard
            title="Estoque Baixo / Zerado"
            subtitle="Atenção para reposição"
            icon={<AlertTriangle size={18} className="text-amber-500" />}
          >
            <div className="text-2xl font-extrabold text-amber-600">
              {metrics.lowStockCount + metrics.outOfStockCount}
            </div>
          </DashboardCard>

          <DashboardCard
            title="Valor em Estoque"
            subtitle="Total imobilizado"
            icon={<Wallet size={18} className="text-emerald-600" />}
          >
            <div className="text-2xl font-extrabold text-stone-800">
              {formatCurrency(metrics.totalStockValue)}
            </div>
          </DashboardCard>
        </div>
      </DashboardSection>

      {/* LISTAGEM & FILTROS */}
      <DashboardSection title="Listagem & Movimentações">
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex-1">
              <PackageFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
              />
            </div>

            {/* Alternador de Exibição */}
            <div className="flex items-center gap-1 bg-white border border-stone-200 p-1 rounded-xl shrink-0 self-end md:self-auto">
              <button
                onClick={() => setViewMode('table')}
                title="Visualização em Tabela"
                className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${
                  viewMode === 'table' ? 'bg-rose-50 text-rose-600' : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                <List size={16} />
              </button>
              <button
                onClick={() => setViewMode('cards')}
                title="Visualização em Cards"
                className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${
                  viewMode === 'cards' ? 'bg-rose-50 text-rose-600' : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>

          {viewMode === 'table' ? (
            <PackageTable
              items={packages}
              onEdit={handleEdit}
              onDelete={deletePackage}
              onMoveStock={handleMoveStock}
              onViewHistory={handleViewHistory}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {packages.map((item) => (
                <PackageCard
                  key={item.id}
                  item={item}
                  onEdit={handleEdit}
                  onDelete={deletePackage}
                  onMoveStock={handleMoveStock}
                  onViewHistory={handleViewHistory}
                />
              ))}
            </div>
          )}
        </div>
      </DashboardSection>

      {/* RELATÓRIOS E INTEGRAÇÕES */}
      <DashboardSection title="Relatórios e Precificação">
        <PackageReportsWidget items={allPackages} />
      </DashboardSection>

      {/* MODAIS */}
      <PackageModal
        isOpen={isModalOpen}
        initialData={selectedItem}
        onClose={() => setIsModalOpen(false)}
        onSave={savePackage}
      />

      <PackageMovementModal
        isOpen={isMovementOpen}
        item={selectedItem}
        onClose={() => setIsMovementOpen(false)}
        onConfirm={registerMovement}
      />

      <PackageHistoryModal
        isOpen={isHistoryOpen}
        item={selectedItem}
        movements={selectedItem ? getMovements(selectedItem.id) : []}
        onClose={() => setIsHistoryOpen(false)}
      />
    </div>
  );
}

export default PackageListView;