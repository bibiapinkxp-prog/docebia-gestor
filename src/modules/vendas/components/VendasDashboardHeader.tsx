import React from 'react';
import { VendaDashboardMetrics } from '../types/venda.types';
import { formatarMoeda } from '../utils/vendaFormatters';
import { DollarSign, ShoppingBag, TrendingUp, Sparkles, PieChart } from 'lucide-react';

interface Props {
  metrics: VendaDashboardMetrics;
  onNovaVendaClick: () => void;
}

export const VendasDashboardHeader: React.FC<Props> = ({ metrics, onNovaVendaClick }) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            PDV & Registro de Vendas <Sparkles size={20} className="text-pink-600 animate-pulse" />
          </h1>
          <p className="text-xs font-semibold text-slate-500">
            Faturamento imediato, baixa automática de estoque e fluxo financeiro sincronizado[cite: 9].
          </p>
        </div>

        <button
          onClick={onNovaVendaClick}
          className="w-full sm:w-auto px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-black rounded-2xl shadow-lg shadow-pink-600/20 transition cursor-pointer flex items-center justify-center gap-2 text-xs"
        >
          ➕ Nova Venda
        </button>
      </div>

      {/* Grid do Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <DollarSign size={13} className="text-pink-600" /> Faturamento Hoje
          </span>
          <p className="text-base font-black text-slate-900">{formatarMoeda(metrics.faturamentoHoje)}</p>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <TrendingUp size={13} className="text-emerald-600" /> Faturamento Mês
          </span>
          <p className="text-base font-black text-slate-900">{formatarMoeda(metrics.faturamentoMes)}</p>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <ShoppingBag size={13} className="text-blue-600" /> Nº de Vendas
          </span>
          <p className="text-base font-black text-slate-900">{metrics.numeroVendas} vendas</p>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 flex items-center gap-1">
            <PieChart size={13} className="text-purple-600" /> Ticket Médio
          </span>
          <p className="text-base font-black text-slate-900">{formatarMoeda(metrics.ticketMedio)}</p>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-3.5 rounded-2xl shadow-xs space-y-1">
          <span className="text-[10px] font-extrabold uppercase text-emerald-100 flex items-center gap-1">
            Lucro Estimado
          </span>
          <p className="text-base font-black">{formatarMoeda(metrics.lucroEstimadoTotal)}</p>
        </div>
      </div>
    </div>
  );
};