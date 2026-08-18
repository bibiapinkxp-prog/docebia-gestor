import React, { useState, useCallback } from 'react';
import { DashboardService } from '../services/DashboardService';
import { useDashboardEvents } from '../hooks/useDashboardEvents';
import DashboardHeader from "../components/DashboardHeader";
import { DashboardWidget } from '../components/DashboardWidget';
import { AlertCenter } from '../components/AlertCenter';
import { DashboardGrid } from '../components/DashboardGrid';
import { DashboardSection } from '../components/DashboardSection';

// Widgets Importados
import { SalesTodayWidget } from '../widgets/SalesTodayWidget';
import { ProductionTodayWidget } from '../widgets/ProductionTodayWidget';
import { OrdersTodayWidget } from '../widgets/OrdersTodayWidget';
import { InboundSupplyWidget } from '../widgets/InboundSupplyWidget';
import { AlertWidget } from '../widgets/AlertWidget';
import { FinanceTodayWidget } from '../widgets/FinanceTodayWidget';
import { SummaryTodayWidget } from '../widgets/SummaryTodayWidget';
import { GoalsWidget } from '../widgets/GoalsWidget';
import { RemindersWidget } from '../widgets/RemindersWidget';
import { WeeklyPerformanceWidget } from '../widgets/WeeklyPerformanceWidget';

export function DashboardView() {
  // Chamadas seguras protegidas com verificação e fallbacks
  const [metrics, setMetrics] = useState(() => DashboardService.getMetrics?.() || {});
  const [, setLayoutConfigs] = useState(() => 
    typeof DashboardService.getLayoutConfig === 'function' 
      ? DashboardService.getLayoutConfig() 
      : {}
  );
  const [, setTick] = useState(0);

  const refreshDashboard = useCallback(() => {
    setTick((prev) => prev + 1);
  }, []);

  const handleRefresh = useCallback(() => {
    if (typeof DashboardService.getMetrics === 'function') {
      setMetrics(DashboardService.getMetrics());
    }
    refreshDashboard();
  }, [refreshDashboard]);

  // Inscrição em tempo real nos eventos do sistema
  useDashboardEvents(handleRefresh);

  // Dados operacionais read-only com fallbacks seguros
  const productions = DashboardService.getTodayProductions?.() || [];
  const deliveries = DashboardService.getTodayOrdersToDeliver?.() || [];
  const criticalSupplies = DashboardService.getCriticalSupplies?.() || [];
  const alerts = DashboardService.getImportantAlerts?.() || [];
  const finance = DashboardService.getTodayFinance?.() || { income: 0, expense: 0 };
  const summary = DashboardService.getTodaySummary?.() || { totalOrders: 0, pending: 0, completed: 0 };
  const goals = DashboardService.getDayGoals?.() || [];
  const reminders = DashboardService.getReminders?.() || [];
  const weekly = DashboardService.getWeeklyPerformance?.() || [];

  const totalCriticalItems =
    (metrics?.stockCritical?.criticalIngredientsCount || 0) +
    (metrics?.stockCritical?.criticalPackagingCount || 0);

  const handleResetLayout = () => {
    if (typeof DashboardService.restoreDefaultLayout === 'function') {
      setLayoutConfigs(DashboardService.restoreDefaultLayout());
    }
  };

  return (
    <div className="w-full text-stone-800 space-y-8 pb-10">
      {/* 1. CABEÇALHO DA DASHBOARD */}
      <DashboardHeader
        title="Minha Rotina de Hoje"
        subtitle="Centro de comando operacional e financeiro da confeitaria"
        onResetLayout={handleResetLayout}
      />

      {/* 2. MÉTRICAS PANORÂMICAS */}
      <DashboardSection title="Visão Geral do Mês">
        <DashboardGrid columns={4}>
          <SalesTodayWidget
            amount={`R$ ${(metrics?.salesToday?.totalAmount ?? 0).toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
            })}`}
          />

          <DashboardWidget title="Lucro do Mês" subtitle="Margem de rentabilidade" icon="📊">
            <div className="text-2xl font-extrabold text-emerald-600">
              R$ {(metrics?.monthlyProfit?.netProfit ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-[11px] text-stone-400 font-medium mt-1">
              Margem Líquida: {metrics?.monthlyProfit?.marginPercentage ?? 0}%
            </p>
          </DashboardWidget>

          <DashboardWidget title="Gastos do Mês" subtitle="Compras e despesas" icon="💸">
            <div className="text-2xl font-extrabold text-rose-500">
              R$ {(metrics?.monthlyExpenses?.total ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-[11px] text-stone-400 font-medium mt-1">Fixo + Variável + Compras</p>
          </DashboardWidget>

          <DashboardWidget title="Saldo em Caixa" subtitle="Disponibilidade imediata" icon="💳">
            <div className="text-2xl font-extrabold text-stone-800">
              R$ {(metrics?.cashFlow?.currentBalance ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-[11px] text-stone-400 font-medium mt-1">Atualizado automaticamente</p>
          </DashboardWidget>
        </DashboardGrid>
      </DashboardSection>

      {/* 3. MONITORAMENTO DE CRÍTICOS E ALERTAS */}
      <DashboardSection title="Central de Atenção & Estoque">
        <DashboardGrid columns={2}>
          <AlertCenter alerts={metrics?.alerts || []} />

          <DashboardWidget title="Estoque Crítico" subtitle="Ingredientes e embalagens para repor" icon="⚠️">
            <div className="flex items-center justify-between py-3 border-b border-stone-100">
              <span className="text-xs font-semibold text-stone-600">Itens em nível crítico:</span>
              <span className="font-extrabold text-rose-600 text-xl">{totalCriticalItems}</span>
            </div>
            <a
              href="/estoque/ingredientes"
              className="mt-4 block text-center text-xs font-bold text-rose-500 hover:text-rose-600 hover:bg-rose-100/60 bg-rose-50 py-2.5 rounded-xl transition-all duration-150"
            >
              Ir para o Estoque →
            </a>
          </DashboardWidget>
        </DashboardGrid>
      </DashboardSection>

      {/* 4. GRID OPERACIONAL MULTICOLUNA */}
      <DashboardSection title="Operação Diária">
        <DashboardGrid columns={3}>
          {/* COLUNA 1: OPERACIONAL */}
          <div className="space-y-5">
            <ProductionTodayWidget count={productions.length} />
            <InboundSupplyWidget items={criticalSupplies} />
            <RemindersWidget notes={reminders} />
          </div>

          {/* COLUNA 2: PEDIDOS E METAS */}
          <div className="space-y-5">
            <OrdersTodayWidget count={deliveries.length} />
            <AlertWidget alerts={alerts} />
            <GoalsWidget goals={goals} />
          </div>

          {/* COLUNA 3: FINANCEIRO E DESEMPENHO */}
          <div className="space-y-5">
            <FinanceTodayWidget
              total={`R$ ${(finance.income ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
            />
            <SummaryTodayWidget
              ordersCount={summary.totalOrders ?? 0}
              pendingCount={summary.pending ?? 0}
              salesTotal={`R$ ${(finance.income ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
            />
            <WeeklyPerformanceWidget data={weekly} />
          </div>
        </DashboardGrid>
      </DashboardSection>
    </div>
  );
}

export default DashboardView;