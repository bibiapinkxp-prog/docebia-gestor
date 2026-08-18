import React, { useState, useMemo } from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { usePurchase } from '../hooks/usePurchase';
import { PurchaseSummary } from '../components/PurchaseSummary';
import { PurchaseFilters } from '../components/PurchaseFilters';
import { PurchaseHistory } from '../components/PurchaseHistory';

// Ajustados os imports dos componentes
import PurchaseModal from "../components/PurchaseModal";
import PurchaseForm from "../components/PurchaseForm";

export const PurchaseListView: React.FC = () => {
  const { purchases, loading, refetch } = usePurchase();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('todos');

  // Filtra as compras dinamicamente por fornecedor/ingrediente e por status
  const filteredPurchases = useMemo(() => {
    return purchases.filter((purchase) => {
      const matchesSearch =
        purchase.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        purchase.items.some((item) =>
          item.ingredientName.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesStatus =
        selectedStatus === 'todos' || purchase.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [purchases, searchTerm, selectedStatus]);

  const handleSuccess = () => {
    setIsModalOpen(false);
    refetch(); // Atualiza a lista após registrar uma nova compra
  };

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-pink-100 text-pink-600 rounded-xl">
            <ShoppingCart size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Gestão de Compras
            </h1>
            <p className="text-sm text-slate-500">
              Acompanhamento de pedidos de insumos, fornecedores e integração com estoque/financeiro.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold shadow-sm transition"
        >
          <Plus size={18} />
          Nova Compra
        </button>
      </div>

      {/* Cartões de Indicadores (KPIs) */}
      <PurchaseSummary purchases={purchases} />

      {/* Barra de Filtros e Busca */}
      <PurchaseFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
      />

      {/* Histórico e Listagem de Compras */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 font-medium">
          Carregando compras...
        </div>
      ) : (
        <PurchaseHistory purchases={filteredPurchases} />
      )}

      {/* Modal para Cadastro de Nova Compra */}
      <PurchaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Registrar Nova Compra"
      >
        <PurchaseForm
          onSuccess={handleSuccess}
          onCancel={() => setIsModalOpen(false)}
        />
      </PurchaseModal>
    </div>
  );
};

export default PurchaseListView;