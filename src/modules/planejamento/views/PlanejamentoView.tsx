import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  ShoppingCart, 
  PackageCheck, 
  DollarSign, 
  Sliders, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { ForecastService } from '../services/ForecastService';
import { useForecastEvents } from '../hooks/useForecastEvents';

type TabType = 'semanal' | 'producao' | 'compras' | 'financeiro' | 'simulador' | 'tendencias';

interface TabConfig {
  id: TabType;
  label: string;
  icon: React.ElementType;
}

const TABS: TabConfig[] = [
  { id: 'semanal', label: '1. Planejamento Semanal', icon: Calendar },
  { id: 'producao', label: '2. Previsão de Produção', icon: PackageCheck },
  { id: 'compras', label: '3. Previsão de Compras', icon: ShoppingCart },
  { id: 'financeiro', label: '4. Previsão Financeira', icon: DollarSign },
  { id: 'simulador', label: '5. Simulador', icon: Sliders },
  { id: 'tendencias', label: '6. Tendências', icon: BarChart3 },
];

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

export const PlanejamentoPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('semanal');
  const [, setLastUpdated] = useState<Date>(new Date());

  useForecastEvents(() => {
    setLastUpdated(new Date());
  });

  const [simParams, setSimParams] = useState({
    priceChangePercent: 5,
    costChangePercent: -10,
    extraOrdersCount: 20,
    extraFixedExpenses: 0
  });

  const simResult = ForecastService.simulateScenario(15000, 8000, 500, 320, simParams);

  const handleSimParamChange = (field: keyof typeof simParams, value: string) => {
    const parsed = value === '' ? 0 : parseFloat(value);
    setSimParams((prev) => ({
      ...prev,
      [field]: isNaN(parsed) ? 0 : parsed
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <TrendingUp className="text-pink-600" size={24} />
            Planejamento Inteligente & Forecast
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Previsões baseadas em histórico e regras estatísticas (Média Ponderada e Regressão Linear).
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-amber-50 border border-amber-200 text-amber-800 px-3 py-2 rounded-xl">
          <AlertCircle size={16} className="text-amber-600 shrink-0" />
          <span>Todas as projeções são estimativas informativas baseadas no ERP.</span>
        </div>
      </div>

      {/* Navegação por Abas */}
      <div className="flex gap-2 border-b border-slate-200 overflow-x-auto pb-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-pink-600 text-white shadow-sm' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Planejamento Semanal */}
      {activeTab === 'semanal' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-3">Produção Sugerida da Semana</h3>
            <ul className="text-xs space-y-2 text-slate-600">
              <li className="flex justify-between"><span>Bolo de Pote Ninho c/ Nutella</span> <span className="font-bold">120 un</span></li>
              <li className="flex justify-between"><span>Mini Pudim Tradicional</span> <span className="font-bold">80 un</span></li>
              <li className="flex justify-between"><span>Banoffee na Taça</span> <span className="font-bold">45 un</span></li>
            </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-3">Capacidade Produtiva Utilizada</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-600 font-semibold">
                <span>Ocupação da Cozinha</span>
                <span>72%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3">
                <div className="bg-pink-600 h-3 rounded-full" style={{ width: '72%' }}></div>
              </div>
              <p className="text-[11px] text-slate-400">Margem segura disponível para encomendas extras.</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-3">Resumo Financeiro Previsto (7 dias)</h3>
            <div className="text-xs space-y-2">
              <div className="flex justify-between text-emerald-600 font-semibold"><span>Recebimentos Previstos:</span> <span>{formatCurrency(4850)}</span></div>
              <div className="flex justify-between text-rose-600 font-semibold"><span>Contas Previstas:</span> <span>{formatCurrency(1920)}</span></div>
              <hr className="border-slate-100 my-1" />
              <div className="flex justify-between text-slate-800 font-bold"><span>Saldo Projetado:</span> <span>+{formatCurrency(2930)}</span></div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Simulador */}
      {activeTab === 'simulador' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-slate-800 text-base">Simulador de Cenários (Em Memória)</h3>
            <p className="text-xs text-slate-500">Ajuste as variáveis abaixo. Nenhum dado real da sua confeitaria será alterado.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Aumento de Preço (%)</label>
              <input 
                type="number" 
                value={simParams.priceChangePercent} 
                onChange={(e) => handleSimParamChange('priceChangePercent', e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Custo Insumos (%)</label>
              <input 
                type="number" 
                value={simParams.costChangePercent} 
                onChange={(e) => handleSimParamChange('costChangePercent', e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Pedidos Extras (Qtd)</label>
              <input 
                type="number" 
                value={simParams.extraOrdersCount} 
                onChange={(e) => handleSimParamChange('extraOrdersCount', e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Despesa Extra (R$)</label>
              <input 
                type="number" 
                value={simParams.extraFixedExpenses} 
                onChange={(e) => handleSimParamChange('extraFixedExpenses', e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Resultado da Simulação */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <span className="text-[11px] text-slate-400 block font-semibold">Impacto no Faturamento</span>
              <span className={`text-sm font-bold ${simResult.revenueImpact >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {simResult.revenueImpact >= 0 ? `+${formatCurrency(simResult.revenueImpact)}` : formatCurrency(simResult.revenueImpact)}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-semibold">Impacto nos Custos</span>
              <span className={`text-sm font-bold ${simResult.costImpact <= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {simResult.costImpact <= 0 ? formatCurrency(simResult.costImpact) : `+${formatCurrency(simResult.costImpact)}`}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-semibold">Lucro Adicional Estimado</span>
              <span className={`text-sm font-bold ${simResult.profitImpact >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {simResult.profitImpact >= 0 ? `+${formatCurrency(simResult.profitImpact)}` : formatCurrency(simResult.profitImpact)}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-semibold">Capacidade de Produção</span>
              <span className="text-sm font-bold text-slate-800">{simResult.capacityUtilizationPercent}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanejamentoPage;