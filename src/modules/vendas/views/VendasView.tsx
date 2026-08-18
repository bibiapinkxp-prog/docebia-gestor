import React, { useState } from 'react';
import { useVendas } from '../hooks/useVendas';
import { VendasDashboardHeader } from '../components/VendasDashboardHeader';
import { HistoricoVendasTable } from '../components/HistoricoVendasTable';
import { NovaVendaModal } from '../components/NovaVendaModal';
import { DetalheVendaModal } from '../components/DetalheVendaModal';
import { Venda } from '../types/venda.types';

export const VendasView: React.FC = () => {
  const { vendas, metrics, catalogo, loading, filtros, setFiltros, registrarVenda, cancelarVenda } = useVendas();
  
  const [isNovaVendaOpen, setIsNovaVendaOpen] = useState(false);
  const [vendaSelecionada, setVendaSelecionada] = useState<Venda | null>(null);

  if (loading || !metrics) {
    return <div className="p-8 text-center font-bold text-slate-500 text-xs">Sincronizando PDV e estoque...</div>;
  }

  return (
    <div className="p-4 md:p-6 space-y-6 bg-slate-100 min-h-screen text-xs text-slate-800">
      {/* 1. Dashboard e Ação Nova Venda */}
      <VendasDashboardHeader metrics={metrics} onNovaVendaClick={() => setIsNovaVendaOpen(true)} />

      {/* 2. Tabela do Histórico de Vendas Realizadas */}
      <HistoricoVendasTable
        vendas={vendas}
        filtros={filtros}
        onFiltrosChange={setFiltros}
        onSelecionarVenda={(venda) => setVendaSelecionada(venda)}
      />

      {/* 3. Modal PDV Nova Venda */}
      <NovaVendaModal
        isOpen={isNovaVendaOpen}
        onClose={() => setIsNovaVendaOpen(false)}
        catalogoProdutos={catalogo}
        onSalvarVenda={registrarVenda}
      />

      {/* 4. Modal Detalhes & Estorno */}
      <DetalheVendaModal
        venda={vendaSelecionada}
        onClose={() => setVendaSelecionada(null)}
        onCancelarVenda={cancelarVenda}
      />
    </div>
  );
};

export default VendasView;