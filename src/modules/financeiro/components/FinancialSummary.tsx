import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Clock, ArrowDownLeft, Wallet, Percent } from 'lucide-react';
import { FinancialSummary as IFinancialSummary } from '../types';
import { formatCurrency } from '../utils/financialCalculations';

interface Props {
  summary: IFinancialSummary;
}

export const FinancialSummaryCard: React.FC<Props> = ({ summary }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs space-y-1">
        <div className="flex justify-between items-center text-stone-400">
          <span>Faturamento</span>
          <TrendingUp size={16} className="text-emerald-500" />
        </div>
        <span className="text-base font-black text-stone-800 block">{formatCurrency(summary.faturamento)}</span>
      </div>

      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs space-y-1">
        <div className="flex justify-between items-center text-stone-400">
          <span>Receitas (Efetivadas)</span>
          <ArrowDownLeft size={16} className="text-emerald-500" />
        </div>
        <span className="text-base font-black text-emerald-600 block">{formatCurrency(summary.receitas)}</span>
      </div>

      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs space-y-1">
        <div className="flex justify-between items-center text-stone-400">
          <span>Despesas (Pagas)</span>
          <TrendingDown size={16} className="text-rose-500" />
        </div>
        <span className="text-base font-black text-rose-600 block">{formatCurrency(summary.despesas)}</span>
      </div>

      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs space-y-1">
        <div className="flex justify-between items-center text-stone-400">
          <span>Lucro Líquido</span>
          <DollarSign size={16} className="text-rose-500" />
        </div>
        <span className={`text-base font-black block ${summary.lucroLiquido >= 0 ? 'text-stone-800' : 'text-rose-600'}`}>
          {formatCurrency(summary.lucroLiquido)}
        </span>
      </div>

      <div className="bg-amber-50/60 p-3.5 rounded-2xl border border-amber-200/80 space-y-1">
        <div className="flex justify-between items-center text-amber-700">
          <span>Contas a Pagar</span>
          <Clock size={16} className="text-amber-600" />
        </div>
        <span className="text-base font-black text-amber-800 block">{formatCurrency(summary.contasAPagar)}</span>
      </div>

      <div className="bg-blue-50/60 p-3.5 rounded-2xl border border-blue-200/80 space-y-1">
        <div className="flex justify-between items-center text-blue-700">
          <span>Contas a Receber</span>
          <Clock size={16} className="text-blue-600" />
        </div>
        <span className="text-base font-black text-blue-800 block">{formatCurrency(summary.contasAReceber)}</span>
      </div>

      <div className="bg-stone-900 text-white p-3.5 rounded-2xl shadow-xs space-y-1">
        <div className="flex justify-between items-center text-stone-400">
          <span>Saldo Em Carteiras</span>
          <Wallet size={16} className="text-rose-400" />
        </div>
        <span className="text-base font-black text-rose-300 block">{formatCurrency(summary.saldoDisponivel)}</span>
      </div>

      <div className="bg-rose-50 p-3.5 rounded-2xl border border-rose-100 space-y-1">
        <div className="flex justify-between items-center text-rose-500">
          <span>Margem de Lucro</span>
          <Percent size={16} />
        </div>
        <span className="text-base font-black text-rose-600 block">{summary.margemLucro.toFixed(1)}%</span>
      </div>
    </div>
  );
};