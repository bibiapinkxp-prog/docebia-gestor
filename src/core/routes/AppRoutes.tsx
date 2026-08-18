import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout Principal
import MainLayout from '../../shared/components/layout/MainLayout';

// Views / Páginas dos Módulos
import DashboardView from '../../modules/dashboard/views/DashboardView';
import ClientesView from '../../modules/clientes/views/ClientesView';
import ProductListView from '../../modules/produtos/views/ProductListView';
import StockListView from '../../modules/estoque/views/StockListView';
import PackageListView from '../../modules/embalagens/views/PackageListView';
import RecipeListView from '../../modules/fichas-tecnicas/views/RecipeListView';
import PricingListView from '../../modules/precificacao/views/PricingListView';
import PurchaseListView from '../../modules/compras/views/PurchaseListView';
import OrdensProducaoView from '../../modules/producao/views/OrdensProducaoView';
import PedidosView from '../../modules/pedidos/views/PedidosView';
import PlanejamentoView from '../../modules/planejamento/views/PlanejamentoView';
import FinancialView from '../../modules/financeiro/views/FinancialView';
import VendasView from '../../modules/vendas/views/VendasView';
import AutomationsView from '../../modules/automacoes/views/AutomationsView';
import AssistantPage from '../../modules/assistant/views/AssistantPage';
import ConfiguracoesView from '../../modules/configuracoes/views/ConfiguracoesView';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Redirecionamento Inicial */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* Mapeamento Completo de Rotas Absolutas */}
        <Route path="dashboard" element={<DashboardView />} />
        <Route path="clientes" element={<ClientesView />} />
        <Route path="produtos" element={<ProductListView />} />
        <Route path="ingredientes" element={<StockListView />} />
        <Route path="estoque" element={<StockListView />} />
        <Route path="embalagens" element={<PackageListView />} />
        <Route path="fichas-tecnicas" element={<RecipeListView />} />
        <Route path="receitas" element={<RecipeListView />} />
        <Route path="precificacao" element={<PricingListView />} />
        <Route path="compras" element={<PurchaseListView />} />
        <Route path="producao" element={<OrdensProducaoView />} />
        <Route path="pedidos" element={<PedidosView />} />
        <Route path="planejamento" element={<PlanejamentoView />} />
        <Route path="financeiro" element={<FinancialView />} />
        <Route path="vendas" element={<VendasView />} />
        <Route path="relatorios" element={<FinancialView />} />
        <Route path="automacoes" element={<AutomationsView />} />
        <Route path="automacao" element={<AutomationsView />} />
        <Route path="assistente" element={<AssistantPage />} />
        <Route path="configuracoes" element={<ConfiguracoesView />} />

        {/* Fallback apenas para URLs inválidas */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;