import React from 'react';
import { useReportData } from '../hooks/useReportData';
import { ReportFilter } from '../components/ReportFilter';
import { KPICard } from '../components/KPICard';
import { ReportCard } from '../components/ReportCard';
import { ReportTable } from '../components/ReportTable';
import { ExportButton } from '../components/ExportButton';
import { ABCAnalysis } from '../components/ABCAnalysis';
import { AreaChartComponent } from '../charts/AreaChartComponent';
import { formatCurrency, formatPercentage } from '../utils/reportFormatters';
import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  FileSpreadsheet,
  PieChart,
  PackageCheck,
  Calculator,
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { loading, data, filters, setFilters } = useReportData();

  if (loading || !data) {
    return <div className="p-8 text-center font-bold text-slate-500 text-xs">Carregando inteligência de dados...</div>;
  }

  const { salesMetrics, financialMetrics, dre, topProducts, lowProducts, criticalStock, topConsumed, abcAnalysis } = data;

  return (
    <div className="p-4 md:p-6 space-y-6 bg-slate-100 min-h-screen text-xs text-slate-800">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Relatórios & DRE Simplificada <PieChart size={22} className="text-pink-600" />
          </h1>
          <p className="text-xs font-semibold text-slate-500">
            Acompanhe vendas, lucratividade real, giro de estoque e balanço financeiro simplificado[cite: 8].
          </p>
        </div>

        <ExportButton reportName="relatorio_geral_vendas" dataToExport={topProducts} />
      </div>

      {/* Filtros Globais */}
      <ReportFilter filters={filters} onChange={setFilters} />

      {/* KPI Cards Superiores - Vendas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Faturamento Total"
          value={formatCurrency(salesMetrics.totalRevenue)}
          growth={salesMetrics.growthRevenue}
          subtitle="vs. período anterior"
          icon={<DollarSign size={18} />}
        />
        <KPICard
          title="Quantidade de Pedidos"
          value={salesMetrics.totalOrders.toString()}
          subtitle={`${salesMetrics.itemsSold} itens vendidos`}
          icon={<ShoppingBag size={18} />}
        />
        <KPICard
          title="Ticket Médio"
          value={formatCurrency(salesMetrics.averageTicket)}
          subtitle="Por pedido concluído"
          icon={<TrendingUp size={18} />}
        />
        <KPICard
          title="Lucro Líquido Real"
          value={formatCurrency(financialMetrics.netProfit)}
          subtitle={`Margem: ${financialMetrics.profitMarginPercent}%`}
          icon={<Calculator size={18} />}
        />
      </div>

      {/* DRE Simplificada & Desempenho do Mês */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* DRE Simplificada */}
        <div className="lg:col-span-1">
          <ReportCard title="DRE Simplificada" subtitle="Demonstração do Resultado do Exercício">
            <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3 font-semibold">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-slate-400">Faturamento Bruto</span>
                <span className="font-extrabold text-white">{formatCurrency(dre.grossRevenue)}</span>
              </div>

              <div className="flex justify-between items-center text-rose-400">
                <span>(-) Custos (Ingredientes/Insumos)</span>
                <span className="font-bold">- {formatCurrency(dre.productCosts)}</span>
              </div>

              <div className="flex justify-between items-center py-1 bg-slate-800/60 px-2 rounded-lg font-bold text-slate-200">
                <span>(=) Lucro Bruto</span>
                <span>{formatCurrency(dre.grossProfit)}</span>
              </div>

              <div className="flex justify-between items-center text-rose-400">
                <span>(-) Despesas Operacionais e Fixas</span>
                <span className="font-bold">- {formatCurrency(dre.operatingExpenses)}</span>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-700 text-emerald-400 font-black text-sm">
                <span>(=) LUCRO LÍQUIDO</span>
                <span>{formatCurrency(dre.netProfit)}</span>
              </div>

              <div className="text-right text-[10px] text-slate-400 font-bold">
                Margem Líquida: <strong className="text-emerald-400">{formatPercentage(dre.marginPercentage)}</strong>
              </div>
            </div>
          </ReportCard>
        </div>

        {/* Gráfico de Vendas & Faturamento */}
        <div className="lg:col-span-2">
          <ReportCard title="Evolução do Faturamento" subtitle="Visão consolidada de vendas ao longo do período">
            <AreaChartComponent />
          </ReportCard>
        </div>
      </div>

      {/* Produtos Mais e Menos Vendidos & Curva ABC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Produtos Mais e Menos Vendidos */}
        <ReportCard title="Desempenho de Produtos" subtitle="Mais e menos vendidos no período">
          <div className="space-y-4">
            <div>
              <h4 className="font-extrabold text-emerald-700 mb-2 flex items-center gap-1.5">
                <TrendingUp size={15} /> Produtos Mais Vendidos
              </h4>
              <ReportTable
                columns={[
                  { header: 'Produto', accessor: 'name' },
                  { header: 'Qtd Vendida', accessor: 'quantitySold' },
                  { header: 'Faturamento', accessor: 'totalRevenue', render: (r) => formatCurrency(r.totalRevenue) },
                  { header: 'Margem', accessor: 'profitMargin', render: (r) => `${r.profitMargin}%` },
                ]}
                data={topProducts}
              />
            </div>

            <div className="pt-2 border-t border-slate-100">
              <h4 className="font-extrabold text-rose-700 mb-2 flex items-center gap-1.5">
                <AlertTriangle size={15} /> Produtos Menos Vendidos (Atenção)
              </h4>
              <ReportTable
                columns={[
                  { header: 'Produto', accessor: 'name' },
                  { header: 'Qtd Vendida', accessor: 'quantitySold' },
                  { header: 'Faturamento', accessor: 'totalRevenue', render: (r) => formatCurrency(r.totalRevenue) },
                ]}
                data={lowProducts}
              />
            </div>
          </div>
        </ReportCard>

        {/* Análise Curva ABC */}
        <ReportCard title="Curva ABC de Vendas" subtitle="Classificação dos produtos por relevância no faturamento">
          <ABCAnalysis data={abcAnalysis} />
        </ReportCard>
      </div>

      {/* Relatórios de Estoque Crítico & Consumo de Ingredientes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Estoque Crítico */}
        <ReportCard title="Estoque Crítico / Reposição Urgentíssima" subtitle="Itens abaixo da margem mínima recomendada">
          <ReportTable
            columns={[
              { header: 'Item / Insumo', accessor: 'name' },
              { header: 'Estoque Atual', accessor: 'currentStock', render: (r) => `${r.currentStock} ${r.unit}` },
              { header: 'Mínimo', accessor: 'minStock', render: (r) => `${r.minStock} ${r.unit}` },
              {
                header: 'Giro',
                accessor: 'consumptionRate',
                render: (r) => (
                  <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-extrabold rounded-md text-[10px]">
                    {r.consumptionRate}
                  </span>
                ),
              },
            ]}
            data={criticalStock}
          />
        </ReportCard>

        {/* Maiores Consumos de Ingredientes */}
        <ReportCard title="Ingredientes com Maior Consumo" subtitle="Principais insumos utilizados na produção do período">
          <ReportTable
            columns={[
              { header: 'Ingrediente', accessor: 'ingredientName' },
              { header: 'Consumo Total', accessor: 'totalConsumed', render: (r) => `${r.totalConsumed} ${r.unit}` },
              { header: 'Custo Consumido', accessor: 'totalCost', render: (r) => formatCurrency(r.totalCost) },
            ]}
            data={topConsumed}
          />
        </ReportCard>
      </div>
    </div>
  );
};

export default ReportsView;