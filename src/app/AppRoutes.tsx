import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';

// Imports dos Módulos
import DashboardView from '../modules/dashboard/views/DashboardView';
import ProductListView from '../modules/produtos/views/ProductListView';
import StockListView from '../modules/estoque/views/StockListView';
import RecipeListView from '../modules/fichas-tecnicas/views/RecipeListView';
import PricingListView from '../modules/precificacao/views/PricingListView';
import PedidosView from '../modules/pedidos/views/PedidosView';
import ClientesView from '../modules/clientes/views/ClientesView';
import OrdensProducaoView from '../modules/producao/views/OrdensProducaoView';
import PurchaseListView from '../modules/compras/views/PurchaseListView';
import PackageListView from '../modules/embalagens/views/PackageListView';
import FinancialView from '../modules/financeiro/views/FinancialView';
import PlanejamentoView from '../modules/planejamento/views/PlanejamentoView';
import AutomationsView from '../modules/automacoes/views/AutomationsView';
import AssistantPage from '../modules/assistant/views/AssistantPage';
import ConfiguracoesView from '../modules/configuracoes/views/ConfiguracoesView';
import VendasView from '../modules/vendas/views/VendasView';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardView />} />
        <Route path="/clientes" element={<ClientesView />} />
        <Route path="/produtos" element={<ProductListView />} />
        <Route path="/ingredientes" element={<StockListView />} />
        <Route path="/estoque" element={<StockListView />} />
        <Route path="/embalagens" element={<PackageListView />} />
        <Route path="/fichas-tecnicas" element={<RecipeListView />} />
        <Route path="/receitas" element={<RecipeListView />} />
        <Route path="/precificacao" element={<PricingListView />} />
        <Route path="/compras" element={<PurchaseListView />} />
        <Route path="/producao" element={<OrdensProducaoView />} />
        <Route path="/pedidos" element={<PedidosView />} />
        <Route path="/vendas" element={<VendasView />} />
        <Route path="/financeiro" element={<FinancialView />} />
        <Route path="/planejamento" element={<PlanejamentoView />} />
        <Route path="/relatorios" element={<FinancialView />} />
        <Route path="/automacoes" element={<AutomationsView />} />
        <Route path="/automacao" element={<AutomationsView />} />
        <Route path="/assistente" element={<AssistantPage />} />
        <Route path="/configuracoes" element={<ConfiguracoesView />} />

        {/* Fallback para rotas inexistentes */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;