import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './shared/components/layout/Sidebar';

// Imports dos Módulos
import DashboardView from './modules/dashboard/views/DashboardView';
import ProductListView from './modules/produtos/views/ProductListView';
import StockListView from './modules/estoque/views/StockListView';
import RecipeListView from './modules/fichas-tecnicas/views/RecipeListView';
import PricingListView from './modules/precificacao/views/PricingListView';
import PedidosView from './modules/pedidos/views/PedidosView';
import ClientesView from './modules/clientes/views/ClientesView';
import OrdensProducaoView from './modules/producao/views/OrdensProducaoView';
import PurchaseListView from './modules/compras/views/PurchaseListView';
import PackageListView from './modules/embalagens/views/PackageListView';
import FinancialView from './modules/financeiro/views/FinancialView';
import PlanejamentoView from './modules/planejamento/views/PlanejamentoView';
import AutomationsView from './modules/automacoes/views/AutomationsView';
import AssistantPage from './modules/assistant/views/AssistantPage';
import ConfiguracoesView from './modules/configuracoes/views/ConfiguracoesView';
import VendasView from './modules/vendas/views/VendasView';

export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Menu Lateral de Navegação */}
      <Sidebar />

      {/* Conteúdo Principal */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardView />} />

          {/* Cadastro & Vendas */}
          <Route path="/clientes" element={<ClientesView />} />
          <Route path="/produtos" element={<ProductListView />} />
          <Route path="/pedidos" element={<PedidosView />} />
          <Route path="/vendas" element={<VendasView />} />

          {/* Insumos, Fichas e Produção */}
          <Route path="/ingredientes" element={<StockListView />} />
          <Route path="/estoque" element={<StockListView />} />
          <Route path="/embalagens" element={<PackageListView />} />
          <Route path="/fichas-tecnicas" element={<RecipeListView />} />
          <Route path="/receitas" element={<RecipeListView />} />
          <Route path="/compras" element={<PurchaseListView />} />
          <Route path="/producao" element={<OrdensProducaoView />} />

          {/* Gestão Financeira & Planejamento */}
          <Route path="/precificacao" element={<PricingListView />} />
          <Route path="/financeiro" element={<FinancialView />} />
          <Route path="/planejamento" element={<PlanejamentoView />} />
          <Route path="/relatorios" element={<FinancialView />} />

          {/* Sistema & Automações */}
          <Route path="/automacoes" element={<AutomationsView />} />
          <Route path="/automacao" element={<AutomationsView />} />
          <Route path="/assistente" element={<AssistantPage />} />
          <Route path="/configuracoes" element={<ConfiguracoesView />} />

          {/* Fallback de segurança para rotas não mapeadas */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}