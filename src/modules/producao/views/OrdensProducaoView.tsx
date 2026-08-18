import React, { useState } from 'react';
import { useProduction } from '../hooks/useProduction';
import { ProductionSummary } from '../components/ProductionSummary';
import { ProductionTable } from '../components/ProductionTable';
import { ProductionDetails } from '../components/ProductionDetails';
import { ProductionForm } from '../components/ProductionForm';
import { ProductionOrder } from '../types/production.types';
import { ChefHat } from 'lucide-react';

export const OrdensProducaoView: React.FC = () => {
  const { orders, loading, completeOrder, createOrder } = useProduction();
  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(null);

  const activeOrder = selectedOrder || orders[0];

  if (loading) {
    return <div className="p-8 text-center text-slate-500 font-bold text-xs">Carregando ordens de produção...</div>;
  }

  return (
    <div className="p-4 md:p-6 space-y-6 bg-slate-100 min-h-screen text-xs text-slate-800">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          Ordens de Produção <ChefHat size={22} className="text-pink-600" />
        </h1>
        <p className="text-xs font-semibold text-slate-500">
          Planejamento de receitas, escalonamento automático de ingredientes e baixa dupla no estoque.
        </p>
      </div>

      {/* Resumo */}
      <ProductionSummary orders={orders} />

      {/* Layout Principal em Colunas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Formulário de Criação + Tabela de Ordens */}
        <div className="space-y-4">
          <ProductionForm onSubmit={createOrder} />
          <ProductionTable
            orders={orders}
            selectedOrderId={activeOrder?.id}
            onSelectOrder={setSelectedOrder}
          />
        </div>

        {/* Detalhamento da Ordem Ativa e Cálculo Automático de Insumos */}
        <div className="lg:col-span-2">
          {activeOrder ? (
            <ProductionDetails order={activeOrder} onComplete={completeOrder} />
          ) : (
            <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center text-slate-400">
              Nenhuma ordem selecionada.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrdensProducaoView;